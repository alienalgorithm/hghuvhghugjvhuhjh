/* 2023 年 10 月济南市历下区燕山学校九年级（上）月考数学 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-9-math-a-yanshan-oct-2023"] = {
  "q": {
    "1": {
      "answer": "A",
      "knowledge": [
        {
          "name": "成比例线段的定义与检验",
          "content": "四条线段 $a$，$b$，$c$，$d$ 中，如果两条线段的比等于另外两条线段的比，就说这四条线段成比例。把四条线段按从小到大排好后，最短线段与最长线段的乘积等于中间两条线段的乘积，这四条线段就成比例。"
        }
      ],
      "keys": [
        {
          "q": "四条线段成比例",
          "m": "把每组四个数从小到大排好，看“最小数乘最大数”是否等于“中间两个数的积”。",
          "at": [
            [
              1,
              "把四条线段按从小到大排列，检查最小数与最大数的积是否等于中间两个数的积"
            ]
          ]
        }
      ],
      "idea": "四组数都已经按从小到大排好，直接比较每组“首尾两数之积”和“中间两数之积”。",
      "steps": [
        {
          "title": "逐项比较乘积",
          "work": [
            "把四条线段按从小到大排列，检查最小数与最大数的积是否等于中间两个数的积",
            "A 项：$2\\times 6=12$，$3\\times 4=12$，$2\\times 6=3\\times 4$，即 $\\dfrac{2}{3}=\\dfrac{4}{6}$，四条线段成比例",
            "B 项：$2\\times 5=10$，$3\\times 4=12$，$10\\ne 12$，不成比例",
            "C 项：$1\\times 4=4$，$2\\times 3=6$，$4\\ne 6$，不成比例",
            "D 项：$3\\times 9=27$，$4\\times 6=24$，$27\\ne 24$，不成比例"
          ],
          "why": "按大小排好以后，只有“最小配最大、中间配中间”才可能让两个乘积相等，不用反复试不同的顺序。"
        }
      ],
      "end": [
        1,
        "即 $\\dfrac{2}{3}=\\dfrac{4}{6}$，四条线段成比例"
      ],
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "最小数 $2$ 乘最大数 $6$ 等于 $12$，中间两数 $3$ 乘 $4$ 也等于 $12$，四条线段成比例。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "四个数是连续整数，最小乘最大得 $10$，中间两数相乘得 $12$，两个积不相等。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "四个数每次加 $1$，容易误以为规律整齐就成比例，其实 $1\\times 4=4$ 不等于 $2\\times 3=6$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "后两数 $6:9=2:3$，但前两数 $3:4$ 不等于 $2:3$，最小乘最大得 $27$，中间两数之积得 $24$。"
        }
      ],
      "pitfalls": [
        "把相邻两数的差相等当成成比例，例如看到 $1,2,3,4$ 每次加 $1$ 就错选 C。成比例看的是比值相等，不是差相等。"
      ],
      "summary": "判断四条线段是否成比例：先统一单位并从小到大排列，再看最小乘最大是否等于中间两个数的乘积。"
    },
    "2": {
      "answer": "B",
      "knowledge": [
        {
          "name": "比例的基本性质",
          "content": "若 $\\dfrac{a}{c}=\\dfrac{b}{d}$（$c\\ne 0$，$d\\ne 0$），交叉相乘得 $ad=bc$。反过来，由等积式 $ad=bc$（字母都不为 $0$）也能化成对应的比例式。判断比例变形对不对时用。"
        }
      ],
      "keys": [
        {
          "q": "$\\frac{a}{2}=\\frac{b}{3}\\ (a\\ne 0, b\\ne 0)$",
          "m": "交叉相乘得到 $3a=2b$，这是检验四个选项的基准等式。",
          "at": [
            [
              1,
              "$\\because\\dfrac{a}{2}=\\dfrac{b}{3}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "变形错误的是",
          "m": "题目要选变形错的那一项，不是选对的。"
        }
      ],
      "idea": "先把已知比例式交叉相乘化成等积式 $3a=2b$，再把四个选项分别与 $3a=2b$ 对照。",
      "steps": [
        {
          "title": "化成等积式",
          "work": [
            "$\\because\\dfrac{a}{2}=\\dfrac{b}{3}$",
            "$\\therefore 3a=2b$（比例的基本性质，交叉相乘）"
          ],
          "why": "等积式 $3a=2b$ 一眼就能看出 $a$ 配 $3$、$b$ 配 $2$，最容易对照四个选项。"
        },
        {
          "title": "对照四个选项的变形",
          "work": [
            "由 $3a=2b$ 两边都除以 $3b$（$b\\ne 0$），得 $\\dfrac{a}{b}=\\dfrac{2}{3}$，A 项正确",
            "由 $3a=2b$ 两边都除以 $2a$（$a\\ne 0$），得 $\\dfrac{b}{a}=\\dfrac{3}{2}$，C 项正确",
            "D 项就是 $3a=2b$，D 项正确",
            "B 项写成 $2a=3b$，把系数 $2$ 和 $3$ 写反了，变形错误"
          ],
          "why": "只要把每个比例式再交叉相乘，看是不是变回 $3a=2b$，就不会判错。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "B 项写成 $2a=3b$，把系数 $2$ 和 $3$ 写反了，变形错误"
      ],
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "交叉相乘得 $3a=2b$，与已知等式一致。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "把分子和同侧分母直接相乘了。$\\dfrac{a}{2}=\\dfrac{b}{3}$ 交叉相乘应得 $3a=2b$，不是 $2a=3b$。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "交叉相乘得 $2b=3a$，与已知等式一致。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "正是 $\\dfrac{a}{2}=\\dfrac{b}{3}$ 交叉相乘的结果。"
        }
      ],
      "check": "取满足条件的一组数 $a=2$，$b=3$ 代入 B 项：左边 $2a=4$，右边 $3b=9$，$4\\ne 9$，B 项错误；代入 A、C、D 项两边都相等。",
      "pitfalls": [
        "没有看清“错误的是”，顺手把第一个对的选项 A 选成答案。",
        "把 $\\dfrac{a}{2}=\\dfrac{b}{3}$ 误乘成同侧相乘 $2a=3b$。交叉相乘时，左边的分子 $a$ 要乘右边的分母 $3$。"
      ],
      "summary": "判断比例变形正误：先交叉相乘写成等积式，再把每个选项也交叉相乘，看结果是否完全相同。"
    },
    "3": {
      "answer": "D",
      "knowledge": [
        {
          "name": "平行线分线段成比例的基本事实",
          "content": "两条直线被一组平行线所截，所得的对应线段成比例。题中出现三条平行线和两条相交直线、已知三条线段或比值求第四条线段时用。"
        }
      ],
      "keys": [
        {
          "q": "$l_1\\parallel l_2\\parallel l_3$",
          "m": "三条平行线截直线 $a$ 和直线 $b$，左右两侧被截出的对应线段成比例。",
          "at": [
            [
              1,
              "$\\because l_1\\parallel l_2\\parallel l_3$"
            ]
          ]
        },
        {
          "q": "$\\frac{AB}{BC}=\\frac{2}{3}$",
          "m": "左侧上段 $AB$ 与下段 $BC$ 的比是 $2:3$，右侧对应段 $DE$ 与 $EF$ 的比也是 $2:3$。",
          "at": [
            [
              1,
              "$\\dfrac{2}{3}=\\dfrac{4}{EF}$"
            ]
          ]
        },
        {
          "q": "$DE=4$",
          "m": "代入比例式，只剩 $EF$ 一个未知数。",
          "at": [
            [
              1,
              "$\\dfrac{2}{3}=\\dfrac{4}{EF}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$EF$ 的长",
          "m": "列比例式求出 $EF$。"
        }
      ],
      "idea": "由三条平行线写出对应线段的比例式 $\\dfrac{AB}{BC}=\\dfrac{DE}{EF}$，代入已知数求 $EF$。",
      "steps": [
        {
          "title": "列比例式求 $EF$",
          "work": [
            "$\\because l_1\\parallel l_2\\parallel l_3$",
            "$\\therefore\\dfrac{AB}{BC}=\\dfrac{DE}{EF}$（两条直线被一组平行线所截，所得的对应线段成比例）",
            "$\\dfrac{2}{3}=\\dfrac{4}{EF}$（代入 $\\dfrac{AB}{BC}=\\dfrac{2}{3}$，$DE=4$）",
            "$2EF=12$（交叉相乘）",
            "$EF=6$（两边都除以 $2$）"
          ],
          "why": "$AB$ 和 $DE$ 都在 $l_1$ 与 $l_2$ 之间，$BC$ 和 $EF$ 都在 $l_2$ 与 $l_3$ 之间，正好一一对应。"
        }
      ],
      "end": [
        1,
        "$EF=6$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把下段与全长的比误写成 $\\dfrac{3}{5}=\\dfrac{4}{EF}$，会错算出 $\\dfrac{20}{3}$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "把对应比 $\\dfrac{EF}{DE}=\\dfrac{3}{2}$ 直接当成了 $EF$ 的长，漏乘了 $DE=4$，实际上 $EF=4\\times\\dfrac{3}{2}=6$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "把 $DE=4$ 当成了 $EF$ 的 $4$ 倍，不符合 $AB:BC=2:3$。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "$DE:EF=4:6=2:3$，与 $AB:BC=2:3$ 相等。"
        }
      ],
      "pitfalls": [
        "把左右两边的上下顺序写反，列成 $\\dfrac{AB}{BC}=\\dfrac{EF}{DE}$，会错算成 $EF=\\dfrac{8}{3}$。"
      ],
      "summary": "三条平行线截两条直线，先按“上段比下段”或“上段比全长”对齐左右两侧，再列比例式求解。"
    },
    "4": {
      "answer": "C",
      "knowledge": [
        {
          "name": "两角分别相等的两个三角形相似",
          "content": "一个三角形的两个角分别等于另一个三角形的两个角，这两个三角形相似。太阳光下人与树都垂直于地面，影顶重合时，人与影子、树与树影构成的两个直角三角形相似。"
        },
        {
          "name": "相似三角形的对应边成比例",
          "content": "两个三角形相似时，对应边的比相等。测高问题里，人的身高与树高的比等于人的影长与树影总长的比。"
        }
      ],
      "keys": [
        {
          "q": "身高为 $1.6\\text{m}$",
          "m": "小直角三角形的竖直边长是 $1.6\\text{ m}$。",
          "at": [
            [
              2,
              "$\\dfrac{1.6}{EB}=\\dfrac{0.8}{4}$"
            ]
          ]
        },
        {
          "q": "影子顶端正好与树的影子顶端重合",
          "m": "人顶、树顶和影子顶端 $A$ 在同一条光线上，两个三角形共用 $\\angle A$。",
          "at": [
            [
              1,
              "$\\because\\angle CAD=\\angle BAE$（公共角）"
            ]
          ]
        },
        {
          "q": "$BC=3.2\\text{m}$，$CA=0.8\\text{m}$",
          "m": "$CA=0.8\\text{ m}$ 是人的影长，树影总长是 $BA=BC+CA$，不能只用 $BC$。",
          "at": [
            [
              2,
              "$\\therefore BA=BC+CA=3.2+0.8=4$（m）"
            ]
          ]
        },
        {
          "q": "人和大树都垂直于地面，点 $C$ 在线段 $BA$ 上",
          "src": "题图",
          "m": "得到两个直角 $\\angle ACD=\\angle ABE=90^\\circ$，且 $B$，$C$，$A$ 三点依次在同一直线上。",
          "at": [
            [
              1,
              "$\\because CD\\perp BA$，$EB\\perp BA$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "树的高度",
          "m": "设树顶为点 $E$，求大树 $EB$ 的长。"
        }
      ],
      "idea": "给学生头顶标点 $D$、树顶标点 $E$，先证 $\\triangle ACD\\sim\\triangle ABE$，再求出树影全长 $BA$，列比例式求 $EB$。",
      "steps": [
        {
          "title": "证明 $\\triangle ACD\\sim\\triangle ABE$",
          "work": [
            "设学生头顶为点 $D$，大树顶端为点 $E$",
            "$\\because CD\\perp BA$，$EB\\perp BA$（学生和大树都垂直于地面）",
            "$\\therefore\\angle ACD=\\angle ABE=90^\\circ$（垂直的定义）",
            "又 $\\because\\angle CAD=\\angle BAE$（公共角）",
            "$\\therefore\\triangle ACD\\sim\\triangle ABE$（两角分别相等的两个三角形相似）"
          ],
          "why": "两个直角三角形有公共锐角 $\\angle A$，立刻能判定相似。"
        },
        {
          "title": "先求树影总长 $BA$，再求树高 $EB$",
          "work": [
            "$\\because$ 点 $C$ 在线段 $BA$ 上，$BC=3.2\\text{ m}$，$CA=0.8\\text{ m}$",
            "$\\therefore BA=BC+CA=3.2+0.8=4$（m）",
            "$\\because\\triangle ACD\\sim\\triangle ABE$",
            "$\\therefore\\dfrac{CD}{EB}=\\dfrac{CA}{BA}$（相似三角形的对应边成比例）",
            "$\\dfrac{1.6}{EB}=\\dfrac{0.8}{4}$（代入 $CD=1.6$，$CA=0.8$，$BA=4$）",
            "$\\dfrac{1.6}{EB}=\\dfrac{1}{5}$（将右边约分）",
            "$EB=1.6\\times 5=8$（m）（交叉相乘）"
          ],
          "why": "$\\triangle ABE$ 的水平边是整条树影 $BA$，必须把 $BC$ 和 $CA$ 加起来。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$EB=1.6\\times 5=8$（m）"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把 $BC-CA=2.4$ 误当成树影长，算成 $1.6\\times(2.4\\div 0.8)=4.8\\text{ m}$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "直接用 $BC=3.2\\text{ m}$ 当树影长，漏加了 $CA=0.8\\text{ m}$，算成 $1.6\\times(3.2\\div 0.8)=6.4\\text{ m}$。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "树影总长 $BA=4\\text{ m}$ 是人影长 $CA=0.8\\text{ m}$ 的 $5$ 倍，树高是身高 $1.6\\text{ m}$ 的 $5$ 倍，即 $8\\text{ m}$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "树影是人影的 $5$ 倍，身高 $1.6\\text{ m}$ 乘 $5$ 是 $8\\text{ m}$，不是 $10\\text{ m}$。"
        }
      ],
      "pitfalls": [
        "把人和树的距离 $BC=3.2\\text{ m}$ 当成大树的影长，忘加 $CA=0.8\\text{ m}$，会错选 B。"
      ],
      "summary": "影顶重合测高：大三角形的底边是整条树影长（两段之和），再按“小高比大高等于小影比大影”列比例式。"
    },
    "5": {
      "answer": "B",
      "knowledge": [
        {
          "name": "相似三角形面积的比等于相似比的平方",
          "content": "两个三角形相似时，面积的比等于对应边之比的平方。反过来，已知两个相似三角形面积的比，把前后两项分别开平方，就得到对应边的比。"
        },
        {
          "name": "平行四边形的对边平行且相等",
          "content": "平行四边形的两组对边分别平行且相等。有平行就能得到相等的内错角证相似，有相等就能把 $AB$ 换成 $CD$。"
        }
      ],
      "keys": [
        {
          "q": "平行四边形 $ABCD$",
          "m": "得到 $CD\\parallel AB$ 和 $CD=AB$，既能证相似，又能把 $AB$ 换成 $CD$。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是平行四边形"
            ],
            [
              3,
              "$\\because CD=AB=5k$"
            ]
          ]
        },
        {
          "q": "$S_{\\triangle DEF}:S_{\\triangle ABF}=4:25$",
          "m": "$4=2^2$，$25=5^2$，开平方就得到相似比 $DE:BA=2:5$。",
          "at": [
            [
              2,
              "$\\because S_{\\triangle DEF}:S_{\\triangle BAF}=4:25$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$DE:EC=$",
          "m": "求出 $DE$ 与 $CD$ 的比后，还要用 $EC=CD-DE$ 算出 $EC$。"
        }
      ],
      "idea": "先由平行证 $\\triangle DEF\\sim\\triangle BAF$，再把面积比开平方得到 $DE:AB$，最后利用 $CD=AB$ 算出 $DE:EC$。",
      "steps": [
        {
          "title": "证明 $\\triangle DEF\\sim\\triangle BAF$",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是平行四边形",
            "$\\therefore CD\\parallel AB$，$CD=AB$（平行四边形的对边平行且相等）",
            "$\\because$ 点 $E$ 在边 $CD$ 上，$\\therefore DE\\parallel AB$",
            "$\\therefore\\angle FDE=\\angle FBA$，$\\angle FED=\\angle FAB$（两直线平行，内错角相等）",
            "$\\therefore\\triangle DEF\\sim\\triangle BAF$（两角分别相等的两个三角形相似）"
          ],
          "why": "$DE$ 和 $AB$ 平行，且 $AE$ 与 $BD$ 相交于点 $F$，构成对顶的“8 字形”相似三角形。"
        },
        {
          "title": "由面积比求 $DE:AB$",
          "work": [
            "$\\because\\triangle DEF\\sim\\triangle BAF$",
            "$\\therefore\\dfrac{S_{\\triangle DEF}}{S_{\\triangle BAF}}=\\left(\\dfrac{DE}{BA}\\right)^2$（相似三角形面积的比等于相似比的平方）",
            "$\\because S_{\\triangle DEF}:S_{\\triangle BAF}=4:25$",
            "$\\therefore\\left(\\dfrac{DE}{AB}\\right)^2=\\dfrac{4}{25}$",
            "$\\therefore\\dfrac{DE}{AB}=\\dfrac{2}{5}$（线段长度为正数，取算术平方根）"
          ],
          "why": "题目给的是面积比，要求的却是线段比，必须对面积比开平方。"
        },
        {
          "title": "求 $DE:EC$",
          "work": [
            "设 $DE=2k$（$k>0$），则 $AB=5k$",
            "$\\because CD=AB=5k$",
            "$\\therefore EC=CD-DE=5k-2k=3k$",
            "$\\therefore DE:EC=2k:3k=2:3$"
          ],
          "why": "点 $E$ 把 $CD$ 分成 $DE$ 和 $EC$ 两段，用 $CD=AB$ 把 $5k$ 移到 $CD$ 上，就能求出 $EC$。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "$\\therefore DE:EC=2k:3k=2:3$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "$2:5$ 是 $DE:AB$（即 $DE:CD$）的比，不是 $DE:EC$ 的比。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "$DE$ 占 $CD$ 的 $2$ 份，$CD$ 共 $5$ 份，$EC$ 占剩下的 $3$ 份，所以 $DE:EC=2:3$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "$3:5$ 是 $EC:CD$ 的比，不是 $DE:EC$ 的比。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "把前项和后项写反了，$3:2$ 是 $EC:DE$。"
        }
      ],
      "pitfalls": [
        "求出 $DE:AB=2:5$ 就直接选 A，没有看清题目问的是 $DE:EC$ 而不是 $DE:CD$。",
        "写相似时照抄面积比里的字母顺序写成 $\\triangle DEF\\sim\\triangle ABF$。应按内错角对应顶点写成 $\\triangle DEF\\sim\\triangle BAF$。"
      ],
      "summary": "平行四边形里的“8 字形”相似：面积比开平方得对应边比，再结合对边相等做线段减法求分段比。"
    },
    "6": {
      "answer": "A",
      "knowledge": [
        {
          "name": "用列表法求概率",
          "content": "从若干个相同物品中一次抽取两张，相当于不放回地连续抽两张，不会抽到同一张。用表格列出所有等可能的结果，所求概率等于符合条件的结果数除以总结果数。"
        }
      ],
      "keys": [
        {
          "q": "四张卡片",
          "m": "第 1 张有 $4$ 种抽法。",
          "at": [
            [
              1,
              "第 1 张有 $4$ 种抽法"
            ]
          ]
        },
        {
          "q": "除卡片正面的内容不同外，其余完全相同",
          "m": "每张卡片被抽到的机会均等，可以用“符合的结果数除以总结果数”求概率。",
          "at": [
            [
              1,
              "共有 $12$ 种等可能的结果"
            ]
          ]
        },
        {
          "q": "一次抽取两张卡片",
          "m": "两张卡片不能是同一张，表格的对角线要划掉，第 2 张只剩 $3$ 种抽法。",
          "at": [
            [
              1,
              "一次抽取两张相当于不放回抽两张，不能抽到同一张"
            ]
          ]
        },
        {
          "goal": true,
          "q": "恰好抽到写有“文化自信”和“理论自信”的卡片的概率",
          "m": "在表格里找出包含这两张卡片的结果数，再除以总结果数。"
        }
      ],
      "idea": "用字母 $A$，$B$，$C$，$D$ 代表四张卡片，列出不放回抽取两张的表格，数出总结果数和符合条件的结果数。",
      "steps": [
        {
          "title": "列表列出所有等可能结果",
          "work": [
            "用 $A$，$B$，$C$，$D$ 分别表示“道路自信”“理论自信”“制度自信”“文化自信”",
            "一次抽取两张相当于不放回抽两张，不能抽到同一张，第 1 张有 $4$ 种抽法，第 2 张有 $3$ 种抽法",
            "列表见下方图解，去掉对角线上相同的 $4$ 格，共有 $12$ 种等可能的结果"
          ],
          "why": "用字母列表可以把所有组合整齐摆出来，不会漏掉或重复数。"
        },
        {
          "title": "数出符合条件的结果数并求概率",
          "work": [
            "恰好抽到“理论自信”($B$) 和“文化自信”($D$) 的结果有 $(B,D)$ 和 $(D,B)$，共 $2$ 种（图解中红色阴影格）",
            "$\\therefore P=\\dfrac{2}{12}=\\dfrac{1}{6}$"
          ],
          "why": "表格中区分先后顺序，所以 $(B,D)$ 和 $(D,B)$ 都算符合条件的结果，分子和分母按同一标准计数。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore P=\\dfrac{2}{12}=\\dfrac{1}{6}$"
      ],
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "共有 $12$ 种等可能结果，符合条件的有 $2$ 种，$\\dfrac{2}{12}=\\dfrac{1}{6}$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "总结果数不是 $5$ 或 $10$，四个卡片选两张有 $6$ 种无序搭配，不是 $5$ 种。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "把总结果数误当成 $4$，或者按抽一张卡片的概率 $\\dfrac{1}{4}$ 来算。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "漏减了其他搭配，或者只算了第 2 张抽中的概率 $\\dfrac{1}{3}$。"
        }
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 424 220\"><rect x=\"336\" y=\"94\" width=\"76\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"184\" y=\"170\" width=\"76\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><line x1=\"12\" y1=\"12\" x2=\"12\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"108\" y1=\"12\" x2=\"108\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"184\" y1=\"12\" x2=\"184\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"260\" y1=\"12\" x2=\"260\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"336\" y1=\"12\" x2=\"336\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"412\" y1=\"12\" x2=\"412\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"12\" x2=\"412\" y2=\"12\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"56\" x2=\"412\" y2=\"56\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"94\" x2=\"412\" y2=\"94\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"132\" x2=\"412\" y2=\"132\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"170\" x2=\"412\" y2=\"170\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"208\" x2=\"412\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"12\" x2=\"108\" y2=\"56\" stroke=\"#1f2937\" stroke-width=\"1\"/><text x=\"103\" y=\"28\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"end\" fill=\"#1f2937\">第2张</text><text x=\"17\" y=\"50\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\">第1张</text><text x=\"146\" y=\"40\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">A</text><text x=\"60\" y=\"80\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">A</text><text x=\"222\" y=\"40\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">B</text><text x=\"60\" y=\"118\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">B</text><text x=\"298\" y=\"40\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">C</text><text x=\"60\" y=\"156\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">C</text><text x=\"374\" y=\"40\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">D</text><text x=\"60\" y=\"194\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">D</text><text x=\"146\" y=\"80\" font-family=\"Times New Roman, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">—</text><text x=\"222\" y=\"80\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(A, B)</text><text x=\"298\" y=\"80\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(A, C)</text><text x=\"374\" y=\"80\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(A, D)</text><text x=\"146\" y=\"118\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(B, A)</text><text x=\"222\" y=\"118\" font-family=\"Times New Roman, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">—</text><text x=\"298\" y=\"118\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(B, C)</text><text x=\"374\" y=\"118\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#e11d48\">(B, D)</text><text x=\"146\" y=\"156\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(C, A)</text><text x=\"222\" y=\"156\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(C, B)</text><text x=\"298\" y=\"156\" font-family=\"Times New Roman, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">—</text><text x=\"374\" y=\"156\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(C, D)</text><text x=\"146\" y=\"194\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(D, A)</text><text x=\"222\" y=\"194\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#e11d48\">(D, B)</text><text x=\"298\" y=\"194\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(D, C)</text><text x=\"374\" y=\"194\" font-family=\"Times New Roman, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">—</text></svg>",
          "caption": "一次抽取两张卡片的列表：$A$ 道路自信，$B$ 理论自信，$C$ 制度自信，$D$ 文化自信",
          "legend": [
            {
              "color": "#e11d48",
              "style": "fill",
              "label": "恰好抽到“理论自信”($B$) 和“文化自信”($D$) 的 $2$ 种结果"
            }
          ]
        }
      ],
      "check": "不区分先后顺序直接列举所有两张组合：$AB$，$AC$，$AD$，$BC$，$BD$，$CD$，共 $6$ 种等可能组合，其中 $BD$ 占 $1$ 种，概率为 $\\dfrac{1}{6}$，结果一致。",
      "pitfalls": [
        "把“一次抽取两张”当成放回抽取，表格没去掉对角线，把分母算成 $16$，会错算成 $\\dfrac{2}{16}=\\dfrac{1}{8}$。",
        "表格分母按有序数成 $12$，分子却只数了 $(B,D)$ 这 $1$ 种，会错算成 $\\dfrac{1}{12}$。"
      ],
      "summary": "一次抽取两张求概率：按不放回列表，去掉对角线，分子和分母都按有序数，再约分。"
    },
    "7": {
      "answer": "D",
      "knowledge": [
        {
          "name": "一元二次方程根的判别式",
          "content": "对于一元二次方程 $ax^2+bx+c=0$（$a\\ne 0$），$\\Delta=b^2-4ac$。当 $\\Delta>0$ 时有两个不相等的实数根；当 $\\Delta=0$ 时有两个相等的实数根；当 $\\Delta<0$ 时没有实数根。"
        }
      ],
      "keys": [
        {
          "q": "$x^2+mx+m=0$",
          "m": "二次项系数 $a=1$，一次项系数 $b=m$，常数项 $c=m$。因为 $a=1\\ne 0$，无论 $m$ 取什么值都是一元二次方程。",
          "at": [
            [
              1,
              "方程中 $a=1$，$b=m$，$c=m$"
            ]
          ]
        },
        {
          "q": "有两个相等的实数根",
          "m": "说明根的判别式 $\\Delta=b^2-4ac=0$。",
          "at": [
            [
              1,
              "$\\therefore\\Delta=b^2-4ac=0$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$m$ 的值",
          "m": "解关于 $m$ 的方程，注意不要漏掉 $m=0$。"
        }
      ],
      "idea": "写出 $a$，$b$，$c$ 的值，令判别式 $\\Delta=0$，用因式分解解出 $m$。",
      "steps": [
        {
          "title": "令判别式等于 $0$ 并解方程",
          "work": [
            "方程中 $a=1$，$b=m$，$c=m$",
            "$\\because$ 方程 $x^2+mx+m=0$ 有两个相等的实数根",
            "$\\therefore\\Delta=b^2-4ac=0$（一元二次方程有两个相等实数根的条件）",
            "$m^2-4\\times 1\\times m=0$（代入 $a=1$，$b=m$，$c=m$）",
            "$m^2-4m=0$",
            "$m(m-4)=0$（提取公因式 $m$）",
            "$\\therefore m_1=0$，$m_2=4$"
          ],
          "why": "二次项系数是常数 $1$，不需要舍去 $m=0$，解出的两个值都成立。"
        }
      ],
      "end": [
        1,
        "$\\therefore m_1=0$，$m_2=4$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "方程 $m^2-4m=0$ 有两个实数解 $0$ 和 $4$，并不是不存在。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "解 $m^2-4m=0$ 时两边直接除以 $m$，或者误以为 $m$ 不能等于 $0$，漏掉了 $m=0$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "漏掉了 $m-4=0$ 对应的解 $m=4$。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "$m=0$ 时方程为 $x^2=0$，$m=4$ 时方程为 $(x+2)^2=0$，都有两个相等的实数根。"
        }
      ],
      "check": "分别代入检验：$m=0$ 时方程是 $x^2=0$，根为 $x_1=x_2=0$；$m=4$ 时方程是 $x^2+4x+4=0$，即 $(x+2)^2=0$，根为 $x_1=x_2=-2$，两个值都符合。",
      "pitfalls": [
        "习惯性地把 $m=0$ 舍去，会错选 B。只有当 $m$ 在二次项系数的位置上时才要排除 $m=0$，本题二次项系数是 $1$，所以 $m=0$ 成立。"
      ],
      "summary": "已知一元二次方程有两个相等实数根：令 $b^2-4ac=0$，用提公因式法解出全部解，再看二次项系数是否为 $0$。"
    },
    "8": {
      "answer": "B",
      "knowledge": [
        {
          "name": "相似三角形的对应角相等",
          "content": "两个三角形相似时，对应顶点位置的角相等。知道一个三角形的角，就能直接写出另一个三角形对应角的度数。"
        },
        {
          "name": "三角形内角和定理",
          "content": "三角形三个内角的和等于 $180^\\circ$。知道一个角的度数，另外两个角的和就是 $180^\\circ$ 减去这个角。"
        },
        {
          "name": "等腰直角三角形的性质",
          "content": "两条直角边相等的直角三角形是等腰直角三角形，等腰直角三角形的两个锐角都是 $45^\\circ$。正方形网格里，小正方形的对角线与网格线夹角是 $45^\\circ$。"
        }
      ],
      "keys": [
        {
          "q": "$\\triangle ABC$、$\\triangle EDF$ 的顶点都在正方形网格的格点上",
          "m": "可以利用网格线的垂直关系和格点距离，求出 $\\angle DEF$ 的度数。",
          "at": [
            [
              1,
              "延长 $FE$ 到下方 $1$ 格处的格点 $G$（图中红色虚线）"
            ]
          ]
        },
        {
          "q": "$\\triangle ABC\\sim\\triangle EDF$",
          "m": "第一个字母 $A$ 对应第一个字母 $E$，所以 $\\angle BAC=\\angle DEF$。",
          "at": [
            [
              2,
              "$\\because\\triangle ABC\\sim\\triangle EDF$"
            ]
          ]
        },
        {
          "q": "$EF$ 沿竖直网格线向上，$ED$ 是 $1\\times 1$ 小正方形的对角线",
          "src": "题图",
          "m": "向下延长 $FE$ 一格到格点 $G$，就能得到 $EG=GD=1$ 的等腰直角三角形 $EGD$。",
          "at": [
            [
              1,
              "$EG=1$，$GD=1$，$\\angle EGD=90^\\circ$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\angle ABC+\\angle ACB$ 的度数",
          "m": "先求 $\\angle BAC$，再用 $180^\\circ-\\angle BAC$ 算出另外两角的和。"
        }
      ],
      "idea": "先在网格里作辅助线段 $EG$ 求出 $\\angle DEF=135^\\circ$，再由相似得 $\\angle BAC=135^\\circ$，最后用三角形内角和求 $\\angle ABC+\\angle ACB$。",
      "steps": [
        {
          "title": "利用网格求 $\\angle DEF$",
          "work": [
            "延长 $FE$ 到下方 $1$ 格处的格点 $G$（图中红色虚线），点 $G$ 恰好在线段 $BC$ 上，线段 $GD$ 长为 $1$ 格",
            "由正方形网格的特点得 $EG=1$，$GD=1$，$\\angle EGD=90^\\circ$",
            "$\\therefore\\triangle EGD$ 是等腰直角三角形（橙色阴影）",
            "$\\therefore\\angle GED=45^\\circ$（等腰直角三角形的两个锐角都是 $45^\\circ$，图中红色角弧）",
            "$\\because$ 点 $F$，$E$，$G$ 在同一条竖直网格线上",
            "$\\therefore\\angle DEF=180^\\circ-\\angle GED=180^\\circ-45^\\circ=135^\\circ$（平角是 $180^\\circ$，图中蓝色角弧）"
          ],
          "why": "$\\angle ABC$ 和 $\\angle ACB$ 单个度数都不好直接看出来，但 $\\triangle EDF$ 的 $\\angle DEF$ 贴着网格线和小正方形对角线，度数一眼就能算清。"
        },
        {
          "title": "由相似与内角和求 $\\angle ABC+\\angle ACB$",
          "work": [
            "$\\because\\triangle ABC\\sim\\triangle EDF$",
            "$\\therefore\\angle BAC=\\angle DEF=135^\\circ$（相似三角形的对应角相等）",
            "在 $\\triangle ABC$ 中，$\\angle ABC+\\angle ACB+\\angle BAC=180^\\circ$（三角形内角和等于 $180^\\circ$）",
            "$\\therefore\\angle ABC+\\angle ACB=180^\\circ-135^\\circ=45^\\circ$"
          ],
          "why": "不需要分别求 $\\angle ABC$ 和 $\\angle ACB$，用 $180^\\circ$ 减去 $\\angle BAC$ 就直接得到两角的和。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore\\angle ABC+\\angle ACB=180^\\circ-135^\\circ=45^\\circ$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把小正方形对角线与网格线的夹角误当成 $30^\\circ$，不是 $45^\\circ$。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "$\\angle BAC=\\angle DEF=135^\\circ$，另外两角的和是 $180^\\circ-135^\\circ=45^\\circ$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "网格里 $1\\times 1$ 小正方形对角线构成的锐角是 $45^\\circ$，不是 $60^\\circ$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "错估了 $\\angle DEF$ 的度数，误把 $\\angle DEF$ 当成 $105^\\circ$。"
        }
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 340.69\"><polygon points=\"170.34,164.41 170.34,223.72 229.66,223.72\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><line x1=\"51.72\" y1=\"283.03\" x2=\"51.72\" y2=\"45.79\" stroke=\"#d1d5db\" stroke-width=\"0.9\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"111.03\" y1=\"283.03\" x2=\"111.03\" y2=\"45.79\" stroke=\"#d1d5db\" stroke-width=\"0.9\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"170.34\" y1=\"283.03\" x2=\"170.34\" y2=\"45.79\" stroke=\"#d1d5db\" stroke-width=\"0.9\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"229.66\" y1=\"283.03\" x2=\"229.66\" y2=\"45.79\" stroke=\"#d1d5db\" stroke-width=\"0.9\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"288.97\" y1=\"283.03\" x2=\"288.97\" y2=\"45.79\" stroke=\"#d1d5db\" stroke-width=\"0.9\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"348.28\" y1=\"283.03\" x2=\"348.28\" y2=\"45.79\" stroke=\"#d1d5db\" stroke-width=\"0.9\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"51.72\" y1=\"283.03\" x2=\"348.28\" y2=\"283.03\" stroke=\"#d1d5db\" stroke-width=\"0.9\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"51.72\" y1=\"223.72\" x2=\"348.28\" y2=\"223.72\" stroke=\"#d1d5db\" stroke-width=\"0.9\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"51.72\" y1=\"164.41\" x2=\"348.28\" y2=\"164.41\" stroke=\"#d1d5db\" stroke-width=\"0.9\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"51.72\" y1=\"105.1\" x2=\"348.28\" y2=\"105.1\" stroke=\"#d1d5db\" stroke-width=\"0.9\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"51.72\" y1=\"45.79\" x2=\"348.28\" y2=\"45.79\" stroke=\"#d1d5db\" stroke-width=\"0.9\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"170.34,283.03 51.72,223.72 348.28,223.72\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"170.34,164.41 229.66,223.72 170.34,45.79\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"170.34\" y1=\"164.41\" x2=\"170.34\" y2=\"223.72\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"170.34,214.72 179.34,214.72 179.34,223.72\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M170.34,154.41 A10,10 0 0,1 177.42,171.48\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M178.12,172.19 A11,11 0 0,1 170.34,175.41\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"170.34\" cy=\"283.03\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"165.34\" y=\"301.03\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"51.72\" cy=\"223.72\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"34.72\" y=\"228.72\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"348.28\" cy=\"223.72\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"355.28\" y=\"228.72\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"229.66\" cy=\"223.72\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"233.66\" y=\"240.72\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"170.34\" cy=\"164.41\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"152.34\" y=\"168.41\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"170.34\" cy=\"45.79\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"152.34\" y=\"50.79\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"170.34\" cy=\"223.72\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"152.34\" y=\"240.72\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">G</text><text x=\"183.34\" y=\"162.41\" font-family=\"Times New Roman, serif\" font-size=\"11\" fill=\"#2563eb\">135°</text><text x=\"177.34\" y=\"198.41\" font-family=\"Times New Roman, serif\" font-size=\"11\" fill=\"#e11d48\">45°</text></svg>",
          "caption": "延长 $FE$ 到格点 $G$，构造等腰直角三角形 $EGD$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助线段 $EG$ 及 $\\angle GED=45^\\circ$、直角 $\\angle EGD$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "等腰直角三角形 $EGD$（$EG=GD=1$）"
            },
            {
              "color": "#2563eb",
              "style": "mark",
              "label": "$\\angle DEF=180^\\circ-45^\\circ=135^\\circ$"
            }
          ]
        }
      ],
      "check": "换一种看法：由 $\\triangle ABC\\sim\\triangle EDF$ 得 $\\angle ABC=\\angle EDF$，$\\angle ACB=\\angle EFD$，所以 $\\angle ABC+\\angle ACB=\\angle EDF+\\angle EFD$。而 $\\angle GED$ 是 $\\triangle EDF$ 的外角，等于 $\\angle EDF+\\angle EFD=45^\\circ$，结果一致。",
      "pitfalls": [
        "试图单独求 $\\angle ABC$ 和 $\\angle ACB$ 的度数，卡在半路。遇到求两角之和，优先找第三个角并用 $180^\\circ$ 去减。"
      ],
      "summary": "网格相似求两角之和：在格点三角形里找贴近网格线与 $45^\\circ$ 对角线的角，用相似转化后再用内角和求差。"
    },
    "9": {
      "answer": "A",
      "knowledge": [
        {
          "name": "相似三角形的对应边成比例",
          "content": "路灯、人垂直于地面时，人与影子、路灯与路灯到影顶的距离构成两个相似直角三角形，因此“身高比灯高等于人影长比灯脚到影顶的距离”。"
        }
      ],
      "keys": [
        {
          "q": "右边的影子长为 $3\\text{m}$，左边的影子长为 $1.5\\text{m}$",
          "m": "图解中右侧影子 $FG=3\\text{ m}$，左侧影子 $FH=1.5\\text{ m}$。",
          "at": [
            [
              1,
              "$FG=3\\text{ m}$"
            ],
            [
              1,
              "$FH=1.5\\text{ m}$"
            ],
            [
              2,
              "$\\dfrac{1.8}{h}=\\dfrac{3}{x+3}$"
            ],
            [
              2,
              "$\\dfrac{1.8}{h}=\\dfrac{1.5}{12-x+1.5}$"
            ]
          ]
        },
        {
          "q": "身高 $1.80\\text{m}$",
          "m": "小亮的身高 $EF=1.8\\text{ m}$。",
          "at": [
            [
              2,
              "$\\dfrac{1.8}{h}=\\dfrac{3}{x+3}$"
            ],
            [
              2,
              "$\\dfrac{1.8}{h}=\\dfrac{1.5}{12-x+1.5}$"
            ]
          ]
        },
        {
          "q": "两盏路灯的高相同",
          "m": "两盏路灯的高度可以设成同一个未知数 $h$，这样左右两个比例式左边相等，就能先消掉 $h$ 求出位置 $x$。",
          "at": [
            [
              2,
              "设两盏路灯的高 $AB=CD=h\\text{ m}$"
            ],
            [
              3,
              "$\\therefore\\dfrac{3}{x+3}=\\dfrac{1.5}{13.5-x}$"
            ]
          ]
        },
        {
          "q": "两盏路灯之间的距离为 $12\\text{m}$",
          "m": "设小亮距左灯 $BF=x\\text{ m}$，则距右灯 $DF=(12-x)\\text{ m}$。",
          "at": [
            [
              2,
              "设小亮与左边路灯的距离 $BF=x\\text{ m}$，则与右边路灯的距离 $DF=(12-x)\\text{ m}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "则路灯的高为",
          "m": "先求 $x$，再代入比例式求 $h$。"
        }
      ],
      "idea": "给路灯、小亮和影顶标上字母，左右两侧各得一组相似直角三角形，利用两盏路灯等高联立求出小亮的位置 $x$，再代入求出灯高 $h$。",
      "steps": [
        {
          "title": "标字母，证明左右两组三角形相似",
          "work": [
            "在图解中，记左边路灯为 $AB$，右边路灯为 $CD$，小亮为 $EF$，右侧影子为 $FG=3\\text{ m}$，左侧影子为 $FH=1.5\\text{ m}$",
            "$\\because AB\\perp BD$，$EF\\perp BD$，$CD\\perp BD$（路灯和人都垂直于地面）",
            "$\\therefore\\angle GFE=\\angle GBA=90^\\circ$，$\\angle HFE=\\angle HDC=90^\\circ$（垂直的定义）",
            "在 $\\triangle GFE$（红色阴影）和 $\\triangle GBA$ 中，$\\angle GFE=\\angle GBA$，$\\angle FGE=\\angle BGA$（公共角）",
            "$\\therefore\\triangle GFE\\sim\\triangle GBA$（两角分别相等的两个三角形相似）",
            "在 $\\triangle HFE$（蓝色阴影）和 $\\triangle HDC$ 中，$\\angle HFE=\\angle HDC$，$\\angle FHE=\\angle DHC$（公共角）",
            "$\\therefore\\triangle HFE\\sim\\triangle HDC$（两角分别相等的两个三角形相似）"
          ],
          "why": "原图没有标字母，先给每个端点命名，才能把左灯照出的右影子和右灯照出的左影子分清。"
        },
        {
          "title": "设未知数，列出两个比例式",
          "work": [
            "设两盏路灯的高 $AB=CD=h\\text{ m}$，设小亮与左边路灯的距离 $BF=x\\text{ m}$，则与右边路灯的距离 $DF=(12-x)\\text{ m}$",
            "$\\because\\triangle GFE\\sim\\triangle GBA$",
            "$\\therefore\\dfrac{EF}{AB}=\\dfrac{FG}{BG}$（相似三角形的对应边成比例）",
            "即 $\\dfrac{1.8}{h}=\\dfrac{3}{x+3}$（$BG=BF+FG=x+3$）",
            "$\\because\\triangle HFE\\sim\\triangle HDC$",
            "$\\therefore\\dfrac{EF}{CD}=\\dfrac{FH}{DH}$（相似三角形的对应边成比例）",
            "即 $\\dfrac{1.8}{h}=\\dfrac{1.5}{12-x+1.5}$（$DH=DF+FH=12-x+1.5=13.5-x$）"
          ],
          "why": "左边路灯照出的是小亮右边的影子，所以 $FG=3$ 要和左灯到影顶的距离 $BG=x+3$ 配对。"
        },
        {
          "title": "先求 $x$，再求灯高 $h$",
          "work": [
            "$\\because$ 两个比例式的左边都是 $\\dfrac{1.8}{h}$",
            "$\\therefore\\dfrac{3}{x+3}=\\dfrac{1.5}{13.5-x}$",
            "$3(13.5-x)=1.5(x+3)$（交叉相乘）",
            "$2(13.5-x)=x+3$（两边都除以 $1.5$）",
            "$27-2x=x+3$（去括号）",
            "$3x=24$（移项、合并同类项）",
            "$x=8$（两边都除以 $3$）",
            "将 $x=8$ 代入 $\\dfrac{1.8}{h}=\\dfrac{3}{x+3}$，得 $\\dfrac{1.8}{h}=\\dfrac{3}{11}$",
            "$3h=19.8$（交叉相乘）",
            "$h=6.6$（m）（两边都除以 $3$）"
          ],
          "why": "借助等量代换先把 $h$ 消去，得到只含 $x$ 的一元一次方程，算起来更顺手。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "$h=6.6$（m）"
      ],
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "小亮距左灯 $8\\text{ m}$、距右灯 $4\\text{ m}$，算得灯高 $h=6.6\\text{ m}$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "与准确结果 $6.6\\text{ m}$ 相差 $0.1\\text{ m}$，不符合比例式计算结果。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "与准确结果 $6.6\\text{ m}$ 相差 $0.2\\text{ m}$，计算错误。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "与准确结果 $6.6\\text{ m}$ 相差 $0.3\\text{ m}$，计算错误。"
        }
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 290.78\"><polygon points=\"277.39,237.22 363.48,237.22 277.39,185.57\" fill=\"#e11d48\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"277.39,237.22 234.35,237.22 277.39,185.57\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><line x1=\"47.83\" y1=\"237.22\" x2=\"392.17\" y2=\"237.22\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"47.83\" y1=\"237.22\" x2=\"47.83\" y2=\"47.83\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"392.17\" y1=\"237.22\" x2=\"392.17\" y2=\"47.83\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"277.39\" y1=\"237.22\" x2=\"277.39\" y2=\"185.57\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"47.83\" y1=\"47.83\" x2=\"363.48\" y2=\"237.22\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"392.17\" y1=\"47.83\" x2=\"234.35\" y2=\"237.22\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"47.83,229.22 55.83,229.22 55.83,237.22\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"392.17,229.22 384.17,229.22 384.17,237.22\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"277.39,230.22 284.39,230.22 284.39,237.22\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"47.83\" cy=\"47.83\" r=\"3.5\" fill=\"#1f2937\"/><text x=\"31.83\" y=\"51.83\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"47.83\" cy=\"237.22\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"41.83\" y=\"255.22\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"392.17\" cy=\"47.83\" r=\"3.5\" fill=\"#1f2937\"/><text x=\"399.17\" y=\"51.83\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"392.17\" cy=\"237.22\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"395.17\" y=\"255.22\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"277.39\" cy=\"185.57\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"273.39\" y=\"174.57\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"277.39\" cy=\"237.22\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"272.39\" y=\"255.22\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"363.48\" cy=\"237.22\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"355.48\" y=\"255.22\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">G</text><circle cx=\"234.35\" cy=\"237.22\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"226.35\" y=\"255.22\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">H</text><text x=\"250.88\" y=\"232.33\" font-family=\"Times New Roman, serif\" font-size=\"11\" fill=\"#2563eb\">1.5</text><text x=\"317.43\" y=\"231.22\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">3</text><text x=\"283.39\" y=\"213.96\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#1f2937\">1.8</text></svg>",
          "caption": "给两盏路灯、小亮和两个影子的端点标上字母",
          "legend": [
            {
              "color": "#e11d48",
              "style": "fill",
              "label": "右侧影子 $\\triangle GFE$（$FG=3\\text{ m}$），与 $\\triangle GBA$ 相似"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "左侧影子 $\\triangle HFE$（$FH=1.5\\text{ m}$），与 $\\triangle HDC$ 相似"
            }
          ]
        }
      ],
      "check": "用等比性质验算：由 $\\dfrac{1.8}{h}=\\dfrac{3}{BF+3}=\\dfrac{1.5}{DF+1.5}$，把分子相加、分母相加得 $\\dfrac{1.8}{h}=\\dfrac{3+1.5}{(BF+DF)+3+1.5}=\\dfrac{4.5}{12+4.5}=\\dfrac{4.5}{16.5}=\\dfrac{3}{11}$，解得 $h=6.6$，正确。",
      "pitfalls": [
        "把左右影子配反，让左灯配左影子 $1.5\\text{ m}$。灯在左侧时，光线经过头顶照向右侧，所以左灯照出的是右边的影子 $3\\text{ m}$。",
        "列分母时漏加影子长，直接写成 $\\dfrac{1.8}{h}=\\dfrac{3}{x}$。大三角形的底边是 $BG=BF+FG=x+3$。"
      ],
      "summary": "双路灯等高求灯高：左右各写一组相似比例式，利用左边都是“身高比灯高”消去灯高求位置，再回代求灯高。"
    },
    "10": {
      "answer": "D",
      "knowledge": [
        {
          "name": "相似三角形的判定（AA 与 SAS）",
          "content": "两角分别相等的两个三角形相似；两边成比例且夹角相等的两个三角形相似。对顶的“8 字形”三角形证出相似后，把比例式改写，常常又能证出另一对“8 字形”三角形相似。"
        },
        {
          "name": "直角三角形斜边上的中线等于斜边的一半",
          "content": "在直角三角形中，斜边上的中点到三个顶点的距离相等。题中既有直角三角形又有斜边中点时，立刻想到这一性质。"
        }
      ],
      "keys": [
        {
          "q": "$\\triangle ABC\\sim\\triangle ADE$",
          "m": "对应角相等得 $\\angle ADE=\\angle ABC$，对应边成比例得 $\\dfrac{DE}{AE}=\\dfrac{BC}{AC}$。",
          "at": [
            [
              1,
              "$\\because\\triangle ABC\\sim\\triangle ADE$"
            ],
            [
              4,
              "$\\because\\triangle ABC\\sim\\triangle ADE$"
            ]
          ]
        },
        {
          "q": "$\\angle BAC=\\angle DAE=90^\\circ$",
          "m": "在 $\\mathrm{Rt}\\triangle ADE$ 中，两个锐角互余，$\\angle ADO+\\angle AEO=90^\\circ$；在 $\\mathrm{Rt}\\triangle ABC$ 中可用勾股定理求 $BC$。",
          "at": [
            [
              2,
              "$\\because\\angle DAE=90^\\circ$"
            ],
            [
              4,
              "$\\because\\angle BAC=90^\\circ$，$AB=4$，$AC=3$"
            ]
          ]
        },
        {
          "q": "$AB=4$，$AC=3$",
          "m": "由勾股定理求得 $BC=5$，从而知道 $\\triangle ABC$ 与 $\\triangle ADE$ 三边的比都是 $4:3:5$。",
          "at": [
            [
              4,
              "$\\therefore BC=\\sqrt{AB^2+AC^2}=\\sqrt{4^2+3^2}=5$"
            ]
          ]
        },
        {
          "q": "$F$ 是 $DE$ 的中点",
          "m": "证出 $\\angle DBE=90^\\circ$ 后，$BF$ 就是 $\\mathrm{Rt}\\triangle DBE$ 斜边 $DE$ 上的中线，所以 $BF=DF=EF=\\dfrac{1}{2}DE$。",
          "at": [
            [
              3,
              "$\\because\\angle DBE=90^\\circ$，点 $F$ 是斜边 $DE$ 的中点"
            ]
          ]
        },
        {
          "q": "点 $E$ 是射线 $CB$ 上的动点",
          "m": "结论要对动点 $E$ 都成立，只要在一般位置（例如图解中点 $O$ 在线段 $DF$ 上）不成立，该结论就错。",
          "at": [
            [
              5,
              "当点 $O$ 在线段 $DF$ 上时"
            ]
          ]
        },
        {
          "goal": true,
          "q": "其中正确的是",
          "m": "逐一检验①②③④四个结论。"
        }
      ],
      "idea": "先由相似证 $\\triangle AOD\\sim\\triangle EOB$，倒比再证 $\\triangle BOD\\sim\\triangle EOA$（结论②）；接着用对应角证出 $\\angle DBE=90^\\circ$，再用斜边中线性质检验③④，最后用外角检验①。",
      "steps": [
        {
          "title": "先证 $\\triangle AOD\\sim\\triangle EOB$，再证结论②",
          "work": [
            "$\\because\\triangle ABC\\sim\\triangle ADE$",
            "$\\therefore\\angle ADE=\\angle ABC$（相似三角形的对应角相等），即 $\\angle ADO=\\angle EBO$",
            "又 $\\because\\angle AOD=\\angle EOB$（对顶角相等）",
            "$\\therefore\\triangle AOD\\sim\\triangle EOB$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{OD}{OB}=\\dfrac{OA}{OE}$（相似三角形的对应边成比例）",
            "$\\therefore\\dfrac{OD}{OA}=\\dfrac{OB}{OE}$（比例的性质，交换两内项）",
            "又 $\\because\\angle BOD=\\angle EOA$（对顶角相等）",
            "$\\therefore\\triangle BOD\\sim\\triangle EOA$（两边成比例且夹角相等的两个三角形相似，图解中橙色与绿色三角形）",
            "结论②正确"
          ],
          "why": "交叉的两条线段 $AB$ 和 $DE$ 构成左右、上下两对三角形；先用已知等角证上下相似，再把比例变形就得到左右相似。"
        },
        {
          "title": "证明 $\\angle DBE=90^\\circ$",
          "work": [
            "$\\because\\triangle BOD\\sim\\triangle EOA$",
            "$\\therefore\\angle OBD=\\angle OEA$（相似三角形的对应角相等）",
            "$\\because\\angle DAE=90^\\circ$",
            "$\\therefore\\angle ADO+\\angle OEA=90^\\circ$（直角三角形的两个锐角互余）",
            "$\\because\\angle EBO=\\angle ADO$（第 1 步已得），$\\angle OBD=\\angle OEA$",
            "$\\therefore\\angle DBE=\\angle OBD+\\angle EBO=\\angle OEA+\\angle ADO=90^\\circ$（图解中红色直角）"
          ],
          "why": "把 $\\angle DBE$ 拆成 $\\angle OBD$ 和 $\\angle EBO$，分别换成 $\\mathrm{Rt}\\triangle ADE$ 的两个锐角，就能看出这两个角的和是 $90^\\circ$。"
        },
        {
          "title": "用斜边中线性质检验结论③",
          "work": [
            "$\\because\\angle DBE=90^\\circ$，点 $F$ 是斜边 $DE$ 的中点",
            "$\\therefore BF=DF=EF=\\dfrac{1}{2}DE$（直角三角形斜边上的中线等于斜边的一半，图解中蓝色短刻度）",
            "$\\because BF=DF$",
            "$\\therefore\\angle FDB=\\angle FBD$（等边对等角）",
            "$\\therefore\\angle FDB+\\angle FBE=\\angle FBD+\\angle FBE=\\angle DBE=90^\\circ$",
            "结论③正确"
          ],
          "why": "直角三角形配斜边中点，立刻得到等腰三角形 $\\triangle BDF$，把 $\\angle FDB$ 换成 $\\angle FBD$ 后正好拼成直角 $\\angle DBE$。"
        },
        {
          "title": "用三边比例检验结论④",
          "work": [
            "$\\because\\angle BAC=90^\\circ$，$AB=4$，$AC=3$",
            "$\\therefore BC=\\sqrt{AB^2+AC^2}=\\sqrt{4^2+3^2}=5$（勾股定理）",
            "$\\because\\triangle ABC\\sim\\triangle ADE$",
            "$\\therefore\\dfrac{DE}{AE}=\\dfrac{BC}{AC}=\\dfrac{5}{3}$（相似三角形的对应边成比例）",
            "$\\therefore DE=\\dfrac{5}{3}AE$",
            "$\\because BF=\\dfrac{1}{2}DE$（第 3 步已证）",
            "$\\therefore BF=\\dfrac{1}{2}\\times\\dfrac{5}{3}AE=\\dfrac{5}{6}AE$",
            "结论④正确"
          ],
          "why": "$BF$ 是 $DE$ 的一半，$DE$ 又和 $AE$ 成固定比 $\\dfrac{5}{3}$，两步合起来就把 $BF$ 和 $AE$ 连上了。"
        },
        {
          "title": "检验结论①",
          "work": [
            "当点 $O$ 在线段 $DF$ 上时，$\\angle BDO=\\angle OAE$（由 $\\triangle BOD\\sim\\triangle EOA$ 得）",
            "在 $\\mathrm{Rt}\\triangle DBE$ 和 $\\mathrm{Rt}\\triangle DAE$ 中，$\\angle FEB=90^\\circ-\\angle BDO=90^\\circ-\\angle OAE=\\angle OAD$（等角的余角相等）",
            "$\\because BF=EF$，$\\therefore\\angle FBE=\\angle FEB$（等边对等角）",
            "$\\therefore\\angle OFB=\\angle FBE+\\angle FEB=2\\angle FEB=2\\angle OAD$（三角形的外角等于与它不相邻的两个内角的和）",
            "$\\because\\angle OAD>0^\\circ$，$\\therefore\\angle OFB\\ne\\angle OAD$",
            "而 $\\triangle AOD\\sim\\triangle FOB$ 需要对应角 $\\angle OAD=\\angle OFB$，因此结论①错误",
            "综上，正确的结论是②③④"
          ],
          "why": "通过等腰三角形 $\\triangle FBE$ 的外角算出 $\\angle OFB=2\\angle OAD$，直接说明对应角不相等，就能排除①。"
        }
      ],
      "crux": 2,
      "end": [
        5,
        "正确的结论是②③④"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把①误判为正确，且漏掉了正确的④。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "把①误判为正确，且漏掉了正确的②。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "漏掉了正确的④，没有把 $BF=\\dfrac{1}{2}DE$ 和 $DE=\\dfrac{5}{3}AE$ 结合起来。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "②③④全部成立，①的对应角不相等，不成立。"
        }
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 430 269.17\"><polygon points=\"57.38,211.78 136.56,152.4 57.38,126.01\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"314.72,211.78 136.56,152.4 263.25,57.38\" fill=\"#16a34a\" fill-opacity=\"0.15\" stroke=\"none\"/><line x1=\"263.25\" y1=\"57.38\" x2=\"57.38\" y2=\"211.78\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"57.38\" y1=\"211.78\" x2=\"379.05\" y2=\"211.78\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"379.05\" y1=\"211.78\" x2=\"263.25\" y2=\"57.38\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"263.25\" y1=\"57.38\" x2=\"57.38\" y2=\"126.01\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"263.25\" y1=\"57.38\" x2=\"314.72\" y2=\"211.78\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"57.38\" y1=\"126.01\" x2=\"314.72\" y2=\"211.78\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"57.38\" y1=\"211.78\" x2=\"57.38\" y2=\"126.01\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"57.38\" y1=\"211.78\" x2=\"186.05\" y2=\"168.89\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"256.05,62.78 261.45,69.98 268.65,64.58\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"256.61,59.6 258.82,66.24 265.46,64.02\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"57.38,200.78 68.38,200.78 68.38,211.78\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><line x1=\"123.3\" y1=\"142.71\" x2=\"120.14\" y2=\"152.19\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><line x1=\"251.96\" y1=\"185.6\" x2=\"248.8\" y2=\"195.08\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><line x1=\"120.14\" y1=\"185.6\" x2=\"123.3\" y2=\"195.08\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><circle cx=\"263.25\" cy=\"57.38\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"259.25\" y=\"47.38\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"57.38\" cy=\"211.78\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"43.38\" y=\"227.78\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"379.05\" cy=\"211.78\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"385.05\" y=\"226.78\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"57.38\" cy=\"126.01\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"39.38\" y=\"130.01\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"314.72\" cy=\"211.78\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"309.72\" y=\"229.78\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"136.56\" cy=\"152.4\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"125.56\" y=\"143.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"186.05\" cy=\"168.89\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"190.05\" y=\"160.89\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text></svg>",
          "caption": "证明 $\\triangle BOD\\sim\\triangle EOA$ 与 $\\angle DBE=90^\\circ$ 后的关键关系",
          "legend": [
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\triangle BOD$，与绿色 $\\triangle EOA$ 相似（结论②）"
            },
            {
              "color": "#16a34a",
              "style": "fill",
              "label": "$\\triangle EOA$，与橙色 $\\triangle BOD$ 相似（结论②）"
            },
            {
              "color": "#e11d48",
              "style": "mark",
              "label": "证得的直角 $\\angle DBE=90^\\circ$"
            },
            {
              "color": "#2563eb",
              "style": "mark",
              "label": "斜边中线性质：$BF=DF=EF=\\dfrac{1}{2}DE$（结论③④）"
            }
          ]
        }
      ],
      "pitfalls": [
        "证出 $\\triangle AOD\\sim\\triangle EOB$ 后，没有继续把 $\\dfrac{OD}{OB}=\\dfrac{OA}{OE}$ 改写成 $\\dfrac{OD}{OA}=\\dfrac{OB}{OE}$，就找不到②和 $\\angle DBE=90^\\circ$。",
        "把 $\\triangle AOD\\sim\\triangle EOB$ 记混，误以为把 $E$ 换成中点 $F$ 也能相似，从而错把①当成正确。"
      ],
      "summary": "两相似直角三角形共顶点旋转模型：先证一对“8 字形”相似，再倒比证另一对“8 字形”相似，由此得到新的直角，再结合斜边中线性质推导角度与线段比。"
    },
    "11": {
      "answer": "$8$",
      "knowledge": [
        {
          "name": "比例的等比性质",
          "content": "如果 $\\dfrac{a}{b}=\\dfrac{c}{d}=\\dfrac{e}{f}=k$，且 $b+d+f\\ne 0$，那么 $\\dfrac{a+c+e}{b+d+f}=k$。也可以直接写成 $a=kb$，$c=kd$，$e=kf$ 后相加。"
        }
      ],
      "keys": [
        {
          "q": "$\\frac{a}{b}=\\frac{c}{d}=\\frac{e}{f}=2$",
          "m": "每个分子都是对应分母的 $2$ 倍，即 $a=2b$，$c=2d$，$e=2f$。",
          "at": [
            [
              1,
              "$\\therefore a=2b$，$c=2d$，$e=2f$"
            ]
          ]
        },
        {
          "q": "$b+d+f=4$",
          "m": "分母之和已知，整体代入就能算出 $a+c+e$。",
          "at": [
            [
              1,
              "$=2\\times 4=8$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$a+c+e=$",
          "m": "把 $a$，$c$，$e$ 都换成 $b$，$d$，$f$ 的 $2$ 倍再整体代入。"
        }
      ],
      "idea": "把 $a$，$c$，$e$ 分别表示成 $2b$，$2d$，$2f$，提公因式 $2$ 后整体代入 $b+d+f=4$。",
      "steps": [
        {
          "title": "表示分子并整体代入",
          "work": [
            "$\\because\\dfrac{a}{b}=\\dfrac{c}{d}=\\dfrac{e}{f}=2$",
            "$\\therefore a=2b$，$c=2d$，$e=2f$（等式两边分别乘各自的分母）",
            "$\\therefore a+c+e=2b+2d+2f$",
            "$=2(b+d+f)$（提取公因式 $2$）",
            "$=2\\times 4=8$（代入 $b+d+f=4$）"
          ],
          "why": "不知道每个字母具体是多少，提取公因式后正好出现已知的整体 $b+d+f$。"
        }
      ],
      "end": [
        1,
        "$=2\\times 4=8$"
      ],
      "check": "取满足条件的一组数 $b=1$，$d=1$，$f=2$（和为 $4$），则 $a=2$，$c=2$，$e=4$，和为 $2+2+4=8$，正确。",
      "pitfalls": [
        "误以为要把三个比值 $2$ 相加得 $6$，算成 $6\\times 4=24$。每个分子都只乘 $2$，提出公因式后系数仍是 $2$。"
      ],
      "summary": "已知连等比值和分母之和求分子之和：用等比性质，或把每个分子写成“比值乘分母”再整体代入。"
    },
    "12": {
      "answer": "$12$",
      "knowledge": [
        {
          "name": "用频率估计概率",
          "content": "大量重复试验中，事件发生的频率稳定在某个常数附近，可以把这个常数估计为该事件的概率。总球数乘摸到黄球的概率，就得到黄球个数的估计值。"
        }
      ],
      "keys": [
        {
          "q": "$40$ 个黄、白两种颜色的球",
          "m": "球的总个数是 $40$。",
          "at": [
            [
              1,
              "$40\\times 0.30=12$"
            ]
          ]
        },
        {
          "q": "多次摸球试验",
          "m": "试验次数足够多，可以用稳定的频率估计摸到黄球的概率。",
          "at": [
            [
              1,
              "摸到黄球的概率约是 $0.30$"
            ]
          ]
        },
        {
          "q": "摸到黄球的频率稳定在 $0.30$ 左右",
          "m": "说明黄球大约占全部 $40$ 个球的 $0.30$。",
          "at": [
            [
              1,
              "摸到黄球的概率约是 $0.30$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "布袋中黄球可能有",
          "m": "用球的总个数乘估计的概率。"
        }
      ],
      "idea": "把稳定的频率 $0.30$ 当作摸到黄球的概率，用总数 $40$ 乘 $0.30$。",
      "steps": [
        {
          "title": "由频率估计黄球个数",
          "work": [
            "多次摸球后频率稳定在 $0.30$ 左右，所以摸到黄球的概率约是 $0.30$",
            "布袋中黄球可能有 $40\\times 0.30=12$（个）（黄球个数等于总个数乘摸到黄球的概率）"
          ],
          "why": "除颜色外球都相同，每个球被摸到的机会相等，黄球占比就等于摸到黄球的概率。"
        }
      ],
      "end": [
        1,
        "$40\\times 0.30=12$"
      ],
      "pitfalls": [
        "算出白球个数 $40\\times(1-0.30)=28$ 填进空格，要看清题目问的是黄球还是白球。"
      ],
      "summary": "频率估计个数：先用稳定频率当作概率，再用总个数乘这个概率。"
    },
    "13": {
      "answer": "$5\\sqrt{5}-5$",
      "knowledge": [
        {
          "name": "黄金分割",
          "content": "点 $P$ 把线段 $AB$ 分成两条线段 $AP$ 和 $PB$（$AP>PB$），如果 $\\dfrac{AP}{AB}=\\dfrac{PB}{AP}$，点 $P$ 就叫线段 $AB$ 的黄金分割点。较长线段 $AP=\\dfrac{\\sqrt{5}-1}{2}AB$，较短线段 $PB=\\dfrac{3-\\sqrt{5}}{2}AB$。"
        }
      ],
      "keys": [
        {
          "q": "$P$ 为 $AB$ 的黄金分割点（$AP>PB$）",
          "m": "$AP$ 是较长线段，直接套用公式 $AP=\\dfrac{\\sqrt{5}-1}{2}AB$。",
          "at": [
            [
              1,
              "$\\because$ 点 $P$ 是线段 $AB$ 的黄金分割点，且 $AP>PB$"
            ]
          ]
        },
        {
          "q": "$AB$ 的长度为 $10\\text{cm}$",
          "m": "把 $AB=10$ 代入黄金分割公式。",
          "at": [
            [
              1,
              "$=\\dfrac{\\sqrt{5}-1}{2}\\times 10$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$AP$ 的长度",
          "m": "化简结果，不要漏掉乘法分配律。"
        }
      ],
      "idea": "确认 $AP$ 是较长线段，直接代入公式 $AP=\\dfrac{\\sqrt{5}-1}{2}AB$ 计算。",
      "steps": [
        {
          "title": "代入黄金分割公式求 $AP$",
          "work": [
            "$\\because$ 点 $P$ 是线段 $AB$ 的黄金分割点，且 $AP>PB$",
            "$\\therefore AP=\\dfrac{\\sqrt{5}-1}{2}AB$（黄金分割中较长线段与全长的比是 $\\dfrac{\\sqrt{5}-1}{2}$）",
            "$=\\dfrac{\\sqrt{5}-1}{2}\\times 10$（代入 $AB=10$）",
            "$=5(\\sqrt{5}-1)$（约去分母 $2$，$10\\div 2=5$）",
            "$=5\\sqrt{5}-5$（cm）（去括号）"
          ],
          "why": "题目已说明 $AP>PB$，直接选用较长线段的公式一步就能算出。"
        }
      ],
      "end": [
        1,
        "$=5\\sqrt{5}-5$"
      ],
      "pitfalls": [
        "记反分子符号写成 $\\dfrac{\\sqrt{5}+1}{2}AB$，算出的数比全长 $10$ 还大，明显不对。",
        "去括号时漏乘 $-1$，把 $5(\\sqrt{5}-1)$ 错写成 $5\\sqrt{5}-1$。"
      ],
      "summary": "黄金分割求线段长：先看清要求较长段还是较短段，较长段直接用全长乘 $\\dfrac{\\sqrt{5}-1}{2}$。"
    },
    "14": {
      "answer": "$3\\sqrt{10}$",
      "knowledge": [
        {
          "name": "直角三角形斜边上的高分出的相似三角形",
          "content": "直角三角形斜边上的高把原三角形分成两个小直角三角形，这两个小直角三角形互相相似，也分别与原直角三角形相似。已知斜边上的高和一段斜边，求另一段斜边或直角边时用。"
        },
        {
          "name": "勾股定理",
          "content": "直角三角形两条直角边的平方和等于斜边的平方。求出直角三角形的两条直角边后，用勾股定理求斜边。"
        }
      ],
      "keys": [
        {
          "q": "$\\angle ACB=90^\\circ$",
          "m": "$\\angle ACD+\\angle BCD=90^\\circ$，可以和 $\\angle A+\\angle ACD=90^\\circ$ 推出 $\\angle A=\\angle BCD$。",
          "at": [
            [
              1,
              "$\\because\\angle ACB=90^\\circ$"
            ]
          ]
        },
        {
          "q": "$CD\\perp AB$ 于点 $D$",
          "m": "得到两个直角 $\\angle ADC=\\angle CDB=90^\\circ$。",
          "at": [
            [
              1,
              "$\\because CD\\perp AB$"
            ]
          ]
        },
        {
          "q": "$CD=3$，$BD=1$",
          "m": "代入比例式先求出 $AD$，再用勾股定理求 $AC$。",
          "at": [
            [
              2,
              "$\\dfrac{AD}{3}=\\dfrac{3}{1}$"
            ],
            [
              2,
              "$AC=\\sqrt{AD^2+CD^2}=\\sqrt{9^2+3^2}=\\sqrt{81+9}=\\sqrt{90}=3\\sqrt{10}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$AC$ 的长",
          "m": "先求 $AD$，再在 $\\mathrm{Rt}\\triangle ACD$ 中求斜边 $AC$。"
        }
      ],
      "idea": "先证 $\\triangle ACD\\sim\\triangle CBD$，用比例式求出 $AD=9$，再在 $\\mathrm{Rt}\\triangle ACD$ 中用勾股定理求 $AC$。",
      "steps": [
        {
          "title": "证明 $\\triangle ACD\\sim\\triangle CBD$",
          "work": [
            "$\\because CD\\perp AB$",
            "$\\therefore\\angle ADC=\\angle CDB=90^\\circ$（垂直的定义）",
            "在 $\\mathrm{Rt}\\triangle ACD$ 中，$\\angle A+\\angle ACD=90^\\circ$（直角三角形的两个锐角互余）",
            "$\\because\\angle ACB=90^\\circ$",
            "$\\therefore\\angle BCD+\\angle ACD=90^\\circ$",
            "$\\therefore\\angle A=\\angle BCD$（同角的余角相等）",
            "$\\therefore\\triangle ACD\\sim\\triangle CBD$（两角分别相等的两个三角形相似）"
          ],
          "why": "已知边 $CD$ 和 $BD$ 在右边的小直角三角形里，要求的 $AC$ 在左边的小直角三角形里，证这两个小三角形相似就能把已知传过去。"
        },
        {
          "title": "先求 $AD$，再用勾股定理求 $AC$",
          "work": [
            "$\\because\\triangle ACD\\sim\\triangle CBD$",
            "$\\therefore\\dfrac{AD}{CD}=\\dfrac{CD}{BD}$（相似三角形的对应边成比例）",
            "$\\dfrac{AD}{3}=\\dfrac{3}{1}$（代入 $CD=3$，$BD=1$）",
            "$AD=9$（交叉相乘）",
            "在 $\\mathrm{Rt}\\triangle ACD$ 中，$\\angle ADC=90^\\circ$",
            "$AC=\\sqrt{AD^2+CD^2}=\\sqrt{9^2+3^2}=\\sqrt{81+9}=\\sqrt{90}=3\\sqrt{10}$（勾股定理，将 $\\sqrt{90}=\\sqrt{9\\times 10}$ 化简）"
          ],
          "why": "求出 $AD=9$ 后，$\\mathrm{Rt}\\triangle ACD$ 的两条直角边都知道了，用勾股定理直接算出斜边 $AC$。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$AC=\\sqrt{AD^2+CD^2}=\\sqrt{9^2+3^2}=\\sqrt{81+9}=\\sqrt{90}=3\\sqrt{10}$"
      ],
      "check": "换一条路验算：先在 $\\mathrm{Rt}\\triangle BCD$ 中算 $BC=\\sqrt{3^2+1^2}=\\sqrt{10}$；由 $\\angle ACB=\\angle CDB=90^\\circ$ 和公共角 $\\angle B$ 得 $\\triangle ACB\\sim\\triangle CDB$，故 $\\dfrac{AC}{CD}=\\dfrac{BC}{BD}$，得 $AC=3\\sqrt{10}$，一致。",
      "pitfalls": [
        "把 $\\sqrt{90}$ 留在答案里没有化成最简二次根式 $3\\sqrt{10}$。",
        "写比例式时把对应边配错，列成 $\\dfrac{AD}{BD}=\\dfrac{CD}{CD}$ 而错得 $AD=1$。"
      ],
      "summary": "直角三角形作斜边上的高，先用“同角的余角相等”证两个小直角三角形相似，再用比例式和勾股定理求边长。"
    },
    "15": {
      "answer": "C",
      "knowledge": [
        {
          "name": "两边成比例且夹角相等的两个三角形相似",
          "content": "两个三角形有一对角相等，且夹这个角的两条边对应成比例，这两个三角形相似。用中文说“与……相似”而没有用“$\\sim$”号时，对应顶点没有固定，要把两种配对方式都算一遍。"
        }
      ],
      "keys": [
        {
          "q": "$AB=8\\text{cm}$，$BC=16\\text{cm}$",
          "m": "动点 $P$ 走完 $AB$ 需 $8\\div 2=4$ 秒，动点 $Q$ 走完 $BC$ 需 $16\\div 4=4$ 秒，所以运动时间满足 $0<t<4$。",
          "at": [
            [
              1,
              "$0<t<4$"
            ]
          ]
        },
        {
          "q": "动点 $P$ 从点 $A$ 开始沿 $AB$ 边运动，速度为 $2\\text{cm/s}$",
          "m": "$t$ 秒后 $AP=2t$，注意 $BP$ 是剩下的那一段，即 $BP=8-2t$。",
          "at": [
            [
              1,
              "$BP=AB-AP=(8-2t)\\text{ cm}$"
            ]
          ]
        },
        {
          "q": "动点 $Q$ 从点 $B$ 开始沿 $BC$ 边运动，速度为 $4\\text{cm/s}$",
          "m": "$t$ 秒后 $BQ=4t$。",
          "at": [
            [
              1,
              "$BQ=4t\\text{ cm}$"
            ]
          ]
        },
        {
          "q": "$\\triangle QBP$ 与 $\\triangle ABC$ 相似",
          "m": "题目用的是中文“相似”，不是符号“$\\sim$”，夹公共角 $\\angle B$ 的两边有两种对应方式，必须分类讨论。",
          "at": [
            [
              2,
              "情况①：$\\triangle QBP\\sim\\triangle ABC$"
            ],
            [
              2,
              "情况②：$\\triangle QBP\\sim\\triangle CBA$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "经过（  ）秒",
          "m": "算出两种情况的时间，并检查是否都在 $0<t<4$ 范围内。"
        }
      ],
      "idea": "用 $t$ 表示 $BP$ 和 $BQ$，两个三角形有公共角 $\\angle B$，按夹公共角的两边两种对应方式分别列比例式求解。",
      "steps": [
        {
          "title": "用时间 $t$ 表示 $BP$ 和 $BQ$",
          "work": [
            "设经过 $t$ 秒时 $\\triangle QBP$ 与 $\\triangle ABC$ 相似",
            "点 $P$ 走完 $AB$ 需要 $8\\div 2=4$ 秒，点 $Q$ 走完 $BC$ 需要 $16\\div 4=4$ 秒，且 $t=0$ 或 $t=4$ 时构不成三角形，所以 $0<t<4$",
            "$AP=2t\\text{ cm}$，所以 $BP=AB-AP=(8-2t)\\text{ cm}$",
            "$BQ=4t\\text{ cm}$",
            "在 $\\triangle QBP$ 和 $\\triangle ABC$ 中，$\\angle PBQ=\\angle ABC$（公共角）"
          ],
          "why": "点 $P$ 是从点 $A$ 出发的，要求 $\\triangle QBP$ 的边 $BP$，必须用总长 $8$ 减去走过的 $2t$。"
        },
        {
          "title": "分两种对应关系列比例式求解",
          "work": [
            "情况①：$\\triangle QBP\\sim\\triangle ABC$（图解第一幅中红色虚线 $PQ$，点 $Q$ 对应点 $A$，点 $P$ 对应点 $C$）",
            "$\\dfrac{BQ}{BA}=\\dfrac{BP}{BC}$（夹公共角的两边对应成比例）",
            "$\\dfrac{4t}{8}=\\dfrac{8-2t}{16}$（代入 $BQ=4t$，$BA=8$，$BP=8-2t$，$BC=16$）",
            "$8t=8-2t$（两边都乘 $16$）",
            "$10t=8$（移项、合并同类项）",
            "$t=0.8$（满足 $0<t<4$）",
            "情况②：$\\triangle QBP\\sim\\triangle CBA$（图解第二幅中蓝色虚线 $PQ$，点 $Q$ 对应点 $C$，点 $P$ 对应点 $A$）",
            "$\\dfrac{BQ}{BC}=\\dfrac{BP}{BA}$（夹公共角的两边对应成比例）",
            "$\\dfrac{4t}{16}=\\dfrac{8-2t}{8}$（代入各边长）",
            "$2t=8-2t$（两边都乘 $8$）",
            "$4t=8$（移项、合并同类项）",
            "$t=2$（满足 $0<t<4$）",
            "综上，经过 $2$ 秒或 $0.8$ 秒时，两个三角形相似"
          ],
          "why": "公共角 $\\angle B$ 固定对应 $\\angle B$，剩下两个顶点 $P$ 和 $Q$ 可以分别对应 $A$ 和 $C$，也可以反过来对应，所以恰好有两种情况。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "经过 $2$ 秒或 $0.8$ 秒时，两个三角形相似"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "只算了 $PQ\\parallel AC$（即 $\\triangle QBP\\sim\\triangle CBA$）这一种情况，漏掉了 $t=0.8$ 秒。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "$t=4$ 秒时点 $P$ 到达点 $B$，线段 $BP$ 长为 $0$，构不成三角形。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "两种对应关系分别解出 $t=0.8$ 秒和 $t=2$ 秒，都在 $0<t<4$ 范围内。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "$t=4$ 秒构不成三角形，且漏掉了 $t=0.8$ 秒。"
        }
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 237.86\"><polygon points=\"144.9,73.32 89.25,43.12 51.26,163.92\" fill=\"#e11d48\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"41.76,194.12 89.25,43.12 367.5,194.12\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"51.26\" y1=\"163.92\" x2=\"144.9\" y2=\"73.32\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M57.86,142.93 A22,22 0 0,1 67.07,148.62\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M339.5,194.12 A28,28 0 0,1 342.89,180.76\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"41.76\" cy=\"194.12\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"25.76\" y=\"208.12\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"89.25\" cy=\"43.12\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"83.25\" y=\"33.12\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"367.5\" cy=\"194.12\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"373.5\" y=\"206.12\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"51.26\" cy=\"163.92\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"33.26\" y=\"167.92\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">P</text><circle cx=\"144.9\" cy=\"73.32\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"150.9\" y=\"66.32\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">Q</text></svg>",
          "caption": "情况①：$t=0.8$ 秒时，$BP=6.4\\text{ cm}$，$BQ=3.2\\text{ cm}$，$\\triangle QBP\\sim\\triangle ABC$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "$t=0.8$ 秒时的线段 $PQ$ 与 $\\triangle QBP$"
            },
            {
              "color": "#2563eb",
              "style": "mark",
              "label": "相等的对应角 $\\angle BPQ=\\angle C$"
            }
          ]
        },
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 237.86\"><polygon points=\"228.37,118.62 89.25,43.12 65.51,118.62\" fill=\"#2563eb\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"41.76,194.12 89.25,43.12 367.5,194.12\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"65.51\" y1=\"118.62\" x2=\"228.37\" y2=\"118.62\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M70.31,103.36 A16,16 0 0,1 81.51,118.62\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M47.16,176.95 A18,18 0 0,1 59.76,194.12\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"41.76\" cy=\"194.12\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"25.76\" y=\"208.12\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"89.25\" cy=\"43.12\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"83.25\" y=\"33.12\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"367.5\" cy=\"194.12\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"373.5\" y=\"206.12\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"65.51\" cy=\"118.62\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"47.51\" y=\"122.62\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">P</text><circle cx=\"228.37\" cy=\"118.62\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"234.37\" y=\"111.62\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">Q</text></svg>",
          "caption": "情况②：$t=2$ 秒时，$BP=4\\text{ cm}$，$BQ=8\\text{ cm}$，$\\triangle QBP\\sim\\triangle CBA$（此时 $PQ\\parallel AC$）",
          "legend": [
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "$t=2$ 秒时的线段 $PQ$ 与 $\\triangle QBP$"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "相等的对应角 $\\angle BPQ=\\angle A$"
            }
          ]
        }
      ],
      "pitfalls": [
        "只想到 $PQ\\parallel AC$ 的情况，漏掉反过来对应的 $t=0.8$ 秒，会错选 A。",
        "把 $BP$ 错写成 $2t$。点 $P$ 从点 $A$ 向点 $B$ 运动，$2t$ 是 $AP$，$BP$ 应为 $8-2t$。"
      ],
      "summary": "动点相似问题看到中文“相似”而非“$\\sim$”：先找公共角，再把夹这个角的两边正、反配对各列一次比例式，并检验时间范围。"
    },
    "16": {
      "answer": "$22$",
      "knowledge": [
        {
          "name": "中心对称图形的性质",
          "content": "中心对称图形绕对称中心旋转 $180^\\circ$ 后与自身重合，对应线段长度相等。正方形内形成中心对称图形时，左上角与右下角的小正方形大小相等，且点 $E$ 与点 $F$ 关于正方形中心对称，满足 $FD=BE$。"
        },
        {
          "name": "一线三直角相似模型",
          "content": "一条直线上有三个直角顶点（或者中间夹一个直角、两侧各有一个直角），相邻两个直角三角形的锐角互余可推出对应锐角相等，从而证得两个直角三角形相似。"
        },
        {
          "name": "勾股定理",
          "content": "在直角三角形中，斜边的平方等于两条直角边的平方和。求正方形面积就是求边长的平方，不需要把边长开方。"
        }
      ],
      "keys": [
        {
          "q": "边长为 $7$ 的正方形 $ABCD$",
          "m": "$AB=BC=CD=AD=7$，四个角都是 $90^\\circ$，最后用 $AF+FD=7$ 列方程。",
          "at": [
            [
              2,
              "$MR=AB=7$"
            ],
            [
              3,
              "$\\because AF+FD=AD=7$"
            ]
          ]
        },
        {
          "q": "形成一个中心对称图形",
          "m": "左上角和右下角的小正方形大小相同，中间两个斜放的小正方形也大小相同，且点 $E$ 与点 $F$ 对称，所以 $FD=BE$。",
          "at": [
            [
              3,
              "$\\because$ 整个图形是中心对称图形"
            ]
          ]
        },
        {
          "q": "左上角和右下角是两个相同的小正方形，中间斜放着两个拼在一起的相同小正方形",
          "src": "题图",
          "m": "中间拼成的长方形宽是小正方形边长 $NF$，长是 $NE=2NF$，且 $\\angle FNE=90^\\circ$。",
          "at": [
            [
              1,
              "$\\therefore\\angle FNE=90^\\circ$"
            ],
            [
              2,
              "$\\therefore\\dfrac{NF}{EN}=\\dfrac{1}{2}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "放入的四个小正方形的面积之和",
          "m": "求出角上小正方形边长 $a$ 和中间小正方形边长的平方 $NF^2$，算 $2a^2+2NF^2$。"
        }
      ],
      "idea": "给左上角小正方形的顶点标 $M$，$N$，延长 $MN$ 交 $BC$ 于 $R$，构造一线三直角相似 $\\triangle FMN\\sim\\triangle NRE$；用 $a$ 表示 $AF$ 和 $BE$，结合中心对称 $FD=BE$ 和 $AF+FD=7$ 求出 $a=1$，再算四个小正方形的面积和。",
      "steps": [
        {
          "title": "作辅助线，证明 $\\triangle FMN\\sim\\triangle NRE$",
          "work": [
            "在图解中，记左上角小正方形在 $AD$ 上的顶点为 $M$，内部顶点为 $N$，延长 $MN$ 交 $BC$ 于点 $R$（图中红色虚线）",
            "$\\because$ 四边形 $ABCD$ 和左上角小正方形都是正方形",
            "$\\therefore AD\\parallel BC$，$AB\\perp BC$，$MN\\perp AD$，所以 $MR\\perp BC$（两条平行线中的一条垂直于第三条直线，另一条也垂直）",
            "$\\therefore\\angle FMN=\\angle NRE=90^\\circ$（垂直的定义）",
            "又 $\\because$ 中间是两个拼在一起的小正方形，$\\therefore\\angle FNE=90^\\circ$（正方形的四个角都是直角）",
            "$\\because\\angle MNF+\\angle ENR=180^\\circ-\\angle FNE=90^\\circ$（平角是 $180^\\circ$），且在 $\\mathrm{Rt}\\triangle FMN$ 中 $\\angle MNF+\\angle MFN=90^\\circ$（直角三角形的两个锐角互余）",
            "$\\therefore\\angle MFN=\\angle ENR$（同角的余角相等）",
            "$\\therefore\\triangle FMN\\sim\\triangle NRE$（两角分别相等的两个三角形相似，图解中橙色与蓝色三角形）"
          ],
          "why": "中间斜放的正方形在点 $N$ 处有直角，把 $MN$ 向下延长到底边 $BC$，就在竖直线 $MR$ 上凑出了“一线三直角”相似。"
        },
        {
          "title": "设角上小正方形边长为 $a$，用 $a$ 表示 $MF$ 和 $ER$",
          "work": [
            "设左上角小正方形的边长 $AM=MN=a$",
            "$\\because\\angle BAM=\\angle B=\\angle MRB=90^\\circ$，$\\therefore$ 四边形 $ABRM$ 是矩形（有三个角是直角的四边形是矩形）",
            "$\\therefore BR=AM=a$，$MR=AB=7$（矩形的对边相等）",
            "$\\therefore NR=MR-MN=7-a$",
            "$\\because$ 中间是两个相同的正方形并排拼成，$\\therefore\\dfrac{NF}{EN}=\\dfrac{1}{2}$",
            "$\\because\\triangle FMN\\sim\\triangle NRE$",
            "$\\therefore\\dfrac{MN}{RE}=\\dfrac{FM}{NR}=\\dfrac{NF}{EN}=\\dfrac{1}{2}$（相似三角形的对应边成比例）",
            "$\\therefore RE=2MN=2a$，$FM=\\dfrac{1}{2}NR=\\dfrac{7-a}{2}$"
          ],
          "why": "两个相似三角形的斜边比正好是 $1:2$，所以每一组对应直角边都是 $1:2$，所有相关线段都能用 $a$ 表示。"
        },
        {
          "title": "利用中心对称和边长 $7$ 列方程求 $a$",
          "work": [
            "$AF=AM+FM=a+\\dfrac{7-a}{2}=\\dfrac{7+a}{2}$",
            "$BE=BR+RE=a+2a=3a$",
            "$\\because$ 整个图形是中心对称图形，点 $E$ 与点 $F$ 关于正方形 $ABCD$ 的中心对称",
            "$\\therefore FD=BE=3a$（中心对称图形的对应线段相等）",
            "$\\because AF+FD=AD=7$",
            "$\\therefore\\dfrac{7+a}{2}+3a=7$",
            "$7+a+6a=14$（两边都乘 $2$）",
            "$7a=7$（移项、合并同类项）",
            "$a=1$（两边都除以 $7$）"
          ],
          "why": "$AF$ 和 $BE$ 分别在上下两条边上，利用中心对称把 $BE$ 翻到上边 $FD$，就能凑成整条边 $AD=7$。"
        },
        {
          "title": "求四个小正方形的面积之和",
          "work": [
            "当 $a=1$ 时，$MN=1$，$FM=\\dfrac{7-1}{2}=3$",
            "在 $\\mathrm{Rt}\\triangle FMN$ 中，$NF^2=MN^2+FM^2=1^2+3^2=10$（勾股定理）",
            "角上两个小正方形的面积之和为 $2\\times a^2=2\\times 1^2=2$",
            "中间两个小正方形的面积之和为 $2\\times NF^2=2\\times 10=20$",
            "$\\therefore$ 四个小正方形的面积之和为 $2+20=22$"
          ],
          "why": "正方形的面积就是边长的平方，算出 $NF^2=10$ 直接乘 $2$，不需要开方。"
        }
      ],
      "crux": 1,
      "end": [
        4,
        "$\\therefore$ 四个小正方形的面积之和为 $2+20=22$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 380\"><polygon points=\"209.27,55.12 93.66,55.12 93.66,93.66\" fill=\"#f59e0b\" fill-opacity=\"0.17\" stroke=\"none\"/><polygon points=\"93.66,93.66 170.73,324.88 93.66,324.88\" fill=\"#2563eb\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"55.12,55.12 55.12,324.88 324.88,324.88 324.88,55.12\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"55.12,55.12 55.12,93.66 93.66,93.66 93.66,55.12\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"324.88,324.88 286.34,324.88 286.34,286.34 324.88,286.34\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"93.66,93.66 209.27,55.12 286.34,286.34 170.73,324.88\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"132.2\" y1=\"209.27\" x2=\"247.8\" y2=\"170.73\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"93.66\" y1=\"93.66\" x2=\"93.66\" y2=\"324.88\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"101.66,55.12 101.66,63.12 93.66,63.12\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"101.25,91.13 103.78,98.72 96.19,101.25\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"93.66,316.88 101.66,316.88 101.66,324.88\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"55.12\" cy=\"55.12\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"39.12\" y=\"51.12\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"55.12\" cy=\"324.88\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"39.12\" y=\"338.88\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"324.88\" cy=\"324.88\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"330.88\" y=\"338.88\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"324.88\" cy=\"55.12\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"330.88\" y=\"51.12\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"209.27\" cy=\"55.12\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"205.27\" y=\"46.12\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"170.73\" cy=\"324.88\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"166.73\" y=\"342.88\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"93.66\" cy=\"55.12\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"86.66\" y=\"46.12\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">M</text><circle cx=\"93.66\" cy=\"93.66\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"74.66\" y=\"112.66\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">N</text><circle cx=\"93.66\" cy=\"324.88\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"88.66\" y=\"342.88\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">R</text></svg>",
          "caption": "延长 $MN$ 交 $BC$ 于点 $R$，构造一线三直角相似 $\\triangle FMN\\sim\\triangle NRE$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助线段 $NR$ 及三个直角 $\\angle FMN=\\angle FNE=\\angle NRE=90^\\circ$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\triangle FMN$，斜边 $NF$ 是中间小正方形的边长"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "$\\triangle NRE$，斜边 $NE=2NF$，与 $\\triangle FMN$ 相似"
            }
          ]
        }
      ],
      "check": "检验各段是否严丝合缝：$a=1$ 时，$AF=1+3=4$，$FD=3$，合起来 $AD=7$；$BE=1+2=3$，$EC=4$，合起来 $BC=7$；斜边 $NF=\\sqrt{10}$，$NE=2\\sqrt{10}$，与中间两正方形边长一致，正确。",
      "pitfalls": [
        "误以为四个小正方形全部一样大，强行令 $a=NF$ 会算不出来。图中只有对角的两个相同、中间斜放的两个相同。",
        "写相似时字母顺序写反，把 $\\triangle FMN\\sim\\triangle NRE$ 错写成 $\\triangle FMN\\sim\\triangle NER$，会导致比例式 $MN$ 和 $NR$ 错配。"
      ],
      "summary": "正方形中斜放正方形（或矩形）求面积：过斜角顶点作垂线构造“一线三直角”相似，用设未知数结合中心对称列方程。"
    },
    "17": {
      "answer": "（1）$x_1=2$，$x_2=-4$；（2）$x_1=1$，$x_2=2$",
      "knowledge": [
        {
          "name": "因式分解法解一元二次方程",
          "content": "把方程整理成右边为 $0$、左边写成两个一次因式乘积的形式 $(ax+b)(cx+d)=0$，则 $ax+b=0$ 或 $cx+d=0$。方程有公因式，或常数项容易拆成两数乘积且和等于一次项系数时，用因式分解法最简便。"
        }
      ],
      "keys": [
        {
          "q": "$x^2+2x-8=0$",
          "m": "常数项 $-8=4\\times(-2)$，且 $4+(-2)=2$ 正好是一次项系数，可以写成 $(x+4)(x-2)=0$。",
          "at": [
            [
              1,
              "$(x+4)(x-2)=0$"
            ]
          ]
        },
        {
          "q": "$x(x-2)=x-2$",
          "m": "方程两边都有公因式 $(x-2)$，绝对不能两边直接除以 $(x-2)$，要移项到左边再提公因式。",
          "at": [
            [
              2,
              "$x(x-2)-(x-2)=0$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "解方程",
          "m": "两道小题分别求出两个实数根。"
        }
      ],
      "idea": "第（1）问直接把左边因式分解；第（2）问把右边的 $(x-2)$ 整体移到左边，提取公因式 $(x-2)$ 求解。",
      "steps": [
        {
          "title": "（1）用因式分解法解 $x^2+2x-8=0$",
          "work": [
            "$x^2+2x-8=0$",
            "$(x+4)(x-2)=0$（因式分解：$4\\times(-2)=-8$，$4+(-2)=2$）",
            "$x+4=0$ 或 $x-2=0$（两个因式的积为 $0$，至少有一个因式为 $0$）",
            "$\\therefore x_1=2$，$x_2=-4$"
          ],
          "why": "二次项系数是 $1$，$-8$ 拆成 $4$ 和 $-2$ 就能凑出中间的 $+2$，比用求根公式快得多。"
        },
        {
          "title": "（2）移项并提取公因式解 $x(x-2)=x-2$",
          "work": [
            "$x(x-2)=x-2$",
            "$x(x-2)-(x-2)=0$（把右边的 $x-2$ 整体移到左边并变号）",
            "$(x-2)(x-1)=0$（提取公因式 $x-2$，第二项提走 $x-2$ 后剩 $-1$）",
            "$x-2=0$ 或 $x-1=0$",
            "$\\therefore x_1=1$，$x_2=2$"
          ],
          "why": "如果两边直接除以 $(x-2)$，当 $x-2=0$ 时除数为 $0$，就会把根 $x=2$ 丢掉；移项提公因式能保住全部的根。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$\\therefore x_1=1$，$x_2=2$"
      ],
      "check": "分别代入原方程检验：（1）$x=2$ 时 $4+4-8=0$，$x=-4$ 时 $16-8-8=0$；（2）$x=1$ 时左边 $1\\times(-1)=-1$、右边 $-1$，$x=2$ 时两边都为 $0$，全部正确。",
      "pitfalls": [
        "第（2）问直接两边同除以 $(x-2)$ 得到 $x=1$，漏掉了根 $x=2$。",
        "第（2）问提取公因式 $(x-2)$ 时，把 $-(x-2)$ 提走后当成 $0$ 而不是 $-1$，错写成 $x(x-2)=0$。"
      ],
      "summary": "解一元二次方程：有公因式时先移项再提公因式，切忌两边同除含未知数的式子。"
    },
    "18": {
      "answer": "$AD\\cdot AB=AF\\cdot CE$",
      "knowledge": [
        {
          "name": "把乘积式改写成比例式找相似三角形",
          "content": "要证 $AD\\cdot AB=AF\\cdot CE$，先改写成比例式 $\\dfrac{AD}{CE}=\\dfrac{AF}{AB}$；如果四条线段不在两个三角形里，就用相等的线段（如平行四边形的对边 $CD=AB$）替换其中一条，再证明对应的两个三角形相似。"
        },
        {
          "name": "平行四边形的性质",
          "content": "平行四边形的对边平行且相等，对角相等。"
        }
      ],
      "keys": [
        {
          "q": "平行四边形 $ABCD$",
          "m": "提供三样东西：$AD\\parallel BC$，$AB=CD$，$\\angle A=\\angle C$。",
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
          "q": "$E$ 是 $CB$ 延长线上一点",
          "m": "点 $C$，$B$，$E$ 在同一条直线上，所以 $AD\\parallel BC$ 也就是 $AD\\parallel CE$，由此得到内错角 $\\angle ADF=\\angle CED$。",
          "at": [
            [
              1,
              "$\\because$ 点 $E$ 在 $CB$ 的延长线上，$\\therefore AD\\parallel CE$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求证：$AD\\cdot AB=AF\\cdot CE$",
          "m": "先用 $CD$ 代替 $AB$，证 $\\triangle ADF\\sim\\triangle CED$ 得 $AD\\cdot CD=AF\\cdot CE$，再换回 $AB$。"
        }
      ],
      "idea": "用平行四边形的 $CD=AB$ 把目标改写为证 $\\dfrac{AD}{CE}=\\dfrac{AF}{CD}$，于是锁定 $\\triangle ADF$ 和 $\\triangle CED$，用对角相等和内错角相等证相似。",
      "steps": [
        {
          "title": "证明 $\\triangle ADF\\sim\\triangle CED$",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是平行四边形",
            "$\\therefore AB=CD$，$\\angle A=\\angle C$，$AD\\parallel BC$（平行四边形的对边平行且相等，对角相等）",
            "$\\because$ 点 $E$ 在 $CB$ 的延长线上，$\\therefore AD\\parallel CE$",
            "$\\therefore\\angle ADF=\\angle CED$（两直线平行，内错角相等）",
            "在 $\\triangle ADF$ 和 $\\triangle CED$ 中，$\\angle A=\\angle C$，$\\angle ADF=\\angle CED$",
            "$\\therefore\\triangle ADF\\sim\\triangle CED$（两角分别相等的两个三角形相似）"
          ],
          "why": "$AD$，$AF$ 在 $\\triangle ADF$ 里，$CE$，$CD$ 在 $\\triangle CED$ 里，证这两个三角形相似就能得到四条线段的比例。"
        },
        {
          "title": "由比例式推出乘积式并替换 $CD$",
          "work": [
            "$\\because\\triangle ADF\\sim\\triangle CED$",
            "$\\therefore\\dfrac{AD}{CE}=\\dfrac{AF}{CD}$（相似三角形的对应边成比例）",
            "$\\therefore AD\\cdot CD=AF\\cdot CE$（比例的基本性质，交叉相乘）",
            "$\\because CD=AB$（第 1 步已得）",
            "$\\therefore AD\\cdot AB=AF\\cdot CE$（等量代换）"
          ],
          "why": "原目标中的 $AB$ 不在 $\\triangle CED$ 里，用平行四边形相等的对边 $CD$ 过渡，乘积式立刻就证出来了。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore AD\\cdot AB=AF\\cdot CE$"
      ],
      "pitfalls": [
        "找不到包含 $AD$，$AB$，$AF$，$CE$ 的一对三角形就卡住。四条线段不成对时，先看题目里有没有等线段（如 $AB=CD$）能替换。",
        "相似对应顶点写错，写成 $\\triangle ADF\\sim\\triangle DCE$。由 $\\angle A=\\angle C$ 和 $\\angle ADF=\\angle CED$ 知点 $A$ 对点 $C$、点 $D$ 对点 $E$，应写 $\\triangle ADF\\sim\\triangle CED$。"
      ],
      "summary": "证四条线段的乘积式：先化比例式，若线段分散就用等线段替换，再证两个三角形相似。"
    },
    "19": {
      "answer": "（1）$40$，$108$，$45\\%$；（2）$\\dfrac{2}{3}$",
      "knowledge": [
        {
          "name": "条形统计图与扇形统计图的联合计算",
          "content": "总人数等于某一类的人数除以该类所占百分比；某类扇形的圆心角等于 $360^\\circ$ 乘该类人数占总人数的比例；某类所占百分比等于该类人数除以总人数再乘 $100\\%$。"
        },
        {
          "name": "用树状图求不放回抽取的概率",
          "content": "从 $n$ 个不同对象中随机抽取 $2$ 个，相当于不放回地依次抽 $2$ 次，第 1 次有 $n$ 种可能，第 2 次有 $n-1$ 种可能。画出树状图后，概率等于符合条件的结果数除以总结果数。"
        }
      ],
      "keys": [
        {
          "q": "条形统计图中 $A$ 类 $6$ 人、$B$ 类 $12$ 人、$D$ 类 $4$ 人；扇形统计图中 $A$ 类占 $15\\%$",
          "src": "题图",
          "m": "$A$ 类既知道人数 $6$，又知道百分比 $15\\%$，这是求总人数的突破口。",
          "at": [
            [
              1,
              "由条形统计图知 $A$ 类有 $6$ 人，由扇形统计图知 $A$ 类占 $15\\%$"
            ],
            [
              1,
              "由条形统计图知 $B$ 类有 $12$ 人"
            ],
            [
              1,
              "由条形统计图知 $D$ 类有 $4$ 人"
            ]
          ]
        },
        {
          "q": "有 $2$ 名男生和 $2$ 名女生",
          "m": "把 $4$ 名学生分别编号区分，避免男生之间、女生之间混在一起。",
          "at": [
            [
              2,
              "将 $2$ 名男生分别记作男1、男2，将 $2$ 名女生分别记作女1、女2"
            ]
          ]
        },
        {
          "q": "从这 $4$ 名学生中抽取 $2$ 名学生",
          "m": "一个人不能被抽两次，所以是不放回抽取，共有 $4\\times 3=12$ 种等可能结果。",
          "at": [
            [
              2,
              "共有 $12$ 种等可能的结果"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求所抽 $2$ 名学生恰好是 $1$ 名男生和 $1$ 名女生的概率",
          "m": "在树状图里数出“一男一女”的结果数，除以 $12$ 并约分。"
        }
      ],
      "idea": "第（1）问先用 $A$ 类的人数和百分比算出总人数，再求 $B$ 类圆心角和 $C$ 类百分比。第（2）问给 $4$ 名学生编号画树状图，数出总结果数和“一男一女”的结果数求概率。",
      "steps": [
        {
          "title": "（1）求总人数、$B$ 类圆心角和 $C$ 类百分比",
          "work": [
            "由条形统计图知 $A$ 类有 $6$ 人，由扇形统计图知 $A$ 类占 $15\\%$",
            "这次调查的总人数为 $6\\div 15\\%=40$（人）",
            "由条形统计图知 $B$ 类有 $12$ 人",
            "$B$ 类扇形的圆心角为 $360^\\circ\\times\\dfrac{12}{40}=108^\\circ$",
            "由条形统计图知 $D$ 类有 $4$ 人，所以 $C$ 类人数为 $40-6-12-4=18$（人）",
            "$C$ 类扇形所占的百分比为 $\\dfrac{18}{40}\\times 100\\%=45\\%$"
          ],
          "why": "在两张统计图里找同一类同时给出人数和百分比的 $A$ 类，总人数一出来，其余空白就都能算清。"
        },
        {
          "title": "（2）画树状图求概率",
          "work": [
            "将 $2$ 名男生分别记作男1、男2，将 $2$ 名女生分别记作女1、女2",
            "从 $4$ 人中随机抽取 $2$ 人（不放回），画出树状图见下方图解",
            "由树状图可知，共有 $12$ 种等可能的结果",
            "其中恰好是 $1$ 名男生和 $1$ 名女生的结果有（男1，女1）、（男1，女2）、（男2，女1）、（男2，女2）、（女1，男1）、（女1，男2）、（女2，男1）、（女2，男2），共 $8$ 种（图解中标有红色“✓”）",
            "$\\therefore P(\\text{恰好是 }1\\text{ 名男生和 }1\\text{ 名女生})=\\dfrac{8}{12}=\\dfrac{2}{3}$"
          ],
          "why": "把 $2$ 名男生、$2$ 名女生分别编号后，树状图每个分支的机会完全相等，不会算错分子和分母。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$\\therefore P(\\text{恰好是 }1\\text{ 名男生和 }1\\text{ 名女生})=\\dfrac{8}{12}=\\dfrac{2}{3}$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 456 225\"><text x=\"12\" y=\"85\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\">第1名</text><text x=\"12\" y=\"171\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\">第2名</text><text x=\"248\" y=\"22\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">开始</text><line x1=\"248\" y1=\"28\" x2=\"96\" y2=\"66\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><text x=\"96\" y=\"84\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">男1</text><line x1=\"96\" y1=\"90\" x2=\"66\" y2=\"152\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><text x=\"66\" y=\"170\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">男2</text><line x1=\"96\" y1=\"90\" x2=\"96\" y2=\"152\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><text x=\"96\" y=\"170\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#e11d48\">女1</text><text x=\"96\" y=\"190\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#e11d48\">✓</text><line x1=\"96\" y1=\"90\" x2=\"126\" y2=\"152\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><text x=\"126\" y=\"170\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#e11d48\">女2</text><text x=\"126\" y=\"190\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#e11d48\">✓</text><line x1=\"248\" y1=\"28\" x2=\"198\" y2=\"66\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><text x=\"198\" y=\"84\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">男2</text><line x1=\"198\" y1=\"90\" x2=\"168\" y2=\"152\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><text x=\"168\" y=\"170\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">男1</text><line x1=\"198\" y1=\"90\" x2=\"198\" y2=\"152\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><text x=\"198\" y=\"170\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#e11d48\">女1</text><text x=\"198\" y=\"190\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#e11d48\">✓</text><line x1=\"198\" y1=\"90\" x2=\"228\" y2=\"152\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><text x=\"228\" y=\"170\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#e11d48\">女2</text><text x=\"228\" y=\"190\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#e11d48\">✓</text><line x1=\"248\" y1=\"28\" x2=\"300\" y2=\"66\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><text x=\"300\" y=\"84\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">女1</text><line x1=\"300\" y1=\"90\" x2=\"270\" y2=\"152\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><text x=\"270\" y=\"170\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#e11d48\">男1</text><text x=\"270\" y=\"190\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#e11d48\">✓</text><line x1=\"300\" y1=\"90\" x2=\"300\" y2=\"152\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><text x=\"300\" y=\"170\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#e11d48\">男2</text><text x=\"300\" y=\"190\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#e11d48\">✓</text><line x1=\"300\" y1=\"90\" x2=\"330\" y2=\"152\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><text x=\"330\" y=\"170\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">女2</text><line x1=\"248\" y1=\"28\" x2=\"402\" y2=\"66\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><text x=\"402\" y=\"84\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">女2</text><line x1=\"402\" y1=\"90\" x2=\"372\" y2=\"152\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><text x=\"372\" y=\"170\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#e11d48\">男1</text><text x=\"372\" y=\"190\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#e11d48\">✓</text><line x1=\"402\" y1=\"90\" x2=\"402\" y2=\"152\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><text x=\"402\" y=\"170\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#e11d48\">男2</text><text x=\"402\" y=\"190\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#e11d48\">✓</text><line x1=\"402\" y1=\"90\" x2=\"432\" y2=\"152\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><text x=\"432\" y=\"170\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">女1</text></svg>",
          "caption": "第（2）问的树状图：共 $12$ 种等可能结果，其中 $1$ 名男生和 $1$ 名女生有 $8$ 种",
          "legend": [
            {
              "color": "#e11d48",
              "style": "solid",
              "label": "恰好抽到 $1$ 名男生和 $1$ 名女生的 $8$ 种结果（标有“✓”）"
            }
          ]
        }
      ],
      "check": "检验第（1）问百分比之和：$A$ 类 $15\\%$，$B$ 类 $\\dfrac{12}{40}=30\\%$，$C$ 类 $45\\%$，$D$ 类 $\\dfrac{4}{40}=10\\%$，$15\\%+30\\%+45\\%+10\\%=100\\%$，正确。",
      "pitfalls": [
        "第（1）问看错条形图纵轴刻度（每小格代表 $2$ 人），把 $A$ 类 $6$ 人或 $D$ 类 $4$ 人读错。",
        "第（2）问不区分两名男生，认为结果只有（男，男）、（男，女）、（女，女）三种，错写出概率 $\\dfrac{1}{3}$。这三种结果出现的机会不相等，必须把 $4$ 个人分别编号。"
      ],
      "summary": "统计图先找“人数与百分比都已知”的那一类求总数；概率题先把同性别的个体编号，再按不放回画树状图计数。"
    },
    "20": {
      "answer": "树高 $AB$ 为 $7.7\\text{m}$",
      "knowledge": [
        {
          "name": "两角分别相等的两个三角形相似",
          "content": "一个三角形的两个角分别等于另一个三角形的两个角，这两个三角形相似。用直角三角形模具测高时，模具的直角与树和水平线组成的直角是一对等角，再加公共锐角就能证相似。"
        },
        {
          "name": "相似三角形的对应边成比例",
          "content": "证出相似后，按对应顶点顺序写出比例式，注意两个直角的两条直角边分别对应，不能把斜边和直角边错配。"
        }
      ],
      "keys": [
        {
          "q": "斜边 $DF$ 保持水平",
          "m": "斜边是 $DF$，说明模具的直角在顶点 $E$ 处，即 $\\angle DEF=90^\\circ$；$DF$ 水平且延长线交树干于 $C$，说明 $DC\\perp AB$，即 $\\angle DCB=90^\\circ$。",
          "at": [
            [
              1,
              "$\\because$ 斜边 $DF$ 保持水平，$\\therefore\\angle DEF=90^\\circ$，且 $DC\\perp AB$"
            ]
          ]
        },
        {
          "q": "边 $DE$ 与点 $B$ 在同一直线上",
          "m": "点 $D$，$E$，$B$ 共线，点 $D$，$F$，$C$ 共线，所以 $\\angle EDF=\\angle CDB$ 是公共角。",
          "at": [
            [
              1,
              "$\\therefore\\angle EDF=\\angle CDB$（公共角）"
            ]
          ]
        },
        {
          "q": "$DE=0.4\\text{m}$，$EF=0.3\\text{m}$",
          "m": "这两条边是 $\\mathrm{Rt}\\triangle DEF$ 的两条直角边，分别对应 $\\mathrm{Rt}\\triangle DCB$ 的两条直角边 $DC$ 和 $CB$。",
          "at": [
            [
              2,
              "$\\dfrac{0.4}{8}=\\dfrac{0.3}{BC}$"
            ]
          ]
        },
        {
          "q": "$AC=1.7\\text{m}$，$CD=8\\text{m}$",
          "m": "$CD=8\\text{ m}$ 代入比例式求 $BC$，求出 $BC$ 后还要加上眼睛离地面的高度 $AC=1.7\\text{ m}$。",
          "at": [
            [
              2,
              "$\\dfrac{0.4}{8}=\\dfrac{0.3}{BC}$"
            ],
            [
              2,
              "$\\therefore AB=BC+AC=6+1.7=7.7$（m）"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求树高 $AB$",
          "m": "先求 $BC$，再加上 $AC$ 得到整棵树高 $AB$。"
        }
      ],
      "idea": "先由两个直角和公共角 $\\angle D$ 证 $\\triangle DEF\\sim\\triangle DCB$，用对应直角边的比求出 $BC$，再加上 $AC$ 得树高 $AB$。",
      "steps": [
        {
          "title": "证明 $\\triangle DEF\\sim\\triangle DCB$",
          "work": [
            "$\\because$ 斜边 $DF$ 保持水平，$\\therefore\\angle DEF=90^\\circ$，且 $DC\\perp AB$（大树 $AB$ 垂直于地面，$DC$ 水平）",
            "$\\therefore\\angle DCB=90^\\circ$（垂直的定义）",
            "$\\therefore\\angle DEF=\\angle DCB$",
            "又 $\\because$ 点 $D$，$E$，$B$ 在同一直线上，点 $D$，$F$，$C$ 在同一直线上",
            "$\\therefore\\angle EDF=\\angle CDB$（公共角）",
            "$\\therefore\\triangle DEF\\sim\\triangle DCB$（两角分别相等的两个三角形相似）"
          ],
          "why": "小直角三角形 $DEF$ 的直角在 $E$，大直角三角形 $DCB$ 的直角在 $C$，且共用 $\\angle D$，注意顶点对应是 $E$ 对 $C$、$F$ 对 $B$。"
        },
        {
          "title": "列比例式求 $BC$，再求树高 $AB$",
          "work": [
            "$\\because\\triangle DEF\\sim\\triangle DCB$",
            "$\\therefore\\dfrac{DE}{DC}=\\dfrac{EF}{BC}$（相似三角形的对应边成比例）",
            "$\\dfrac{0.4}{8}=\\dfrac{0.3}{BC}$（代入 $DE=0.4$，$DC=8$，$EF=0.3$）",
            "$0.4BC=2.4$（交叉相乘）",
            "$BC=6$（m）（两边都除以 $0.4$）",
            "$\\therefore AB=BC+AC=6+1.7=7.7$（m）（代入 $AC=1.7$）",
            "答：树高 $AB$ 为 $7.7\\text{ m}$"
          ],
          "why": "$BC$ 只是树顶到眼睛水平线的高度，最后一定要把下面 $AC=1.7\\text{ m}$ 加上。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore AB=BC+AC=6+1.7=7.7$（m）"
      ],
      "pitfalls": [
        "看到 $DF$ 和 $DC$ 在同一条水平线上，误把斜边 $DF$ 和直角边 $DC$ 当成对应边。由 $\\triangle DEF\\sim\\triangle DCB$ 可知，$DC$ 对应的是直角边 $DE$，不是斜边 $DF$。",
        "求出 $BC=6\\text{ m}$ 就当成树高，忘记加上 $AC=1.7\\text{ m}$。"
      ],
      "summary": "用直角三角形模具测高：先按直角顶点和公共角对齐写准相似顺序，再列比例式，最后别漏加测量点离地面的高度。"
    },
    "21": {
      "answer": "（1）证明见步骤；（2）$CD=5$",
      "knowledge": [
        {
          "name": "一线三等角相似模型",
          "content": "一条直线上有三个相等的角（本题为 $\\angle B=\\angle ADE=\\angle EFD=45^\\circ$），利用三角形的外角性质可推出另一对角相等，从而证得两个三角形相似。"
        },
        {
          "name": "等腰直角三角形的三边关系",
          "content": "等腰直角三角形的两个锐角都是 $45^\\circ$，斜边是直角边的 $\\sqrt{2}$ 倍。知道 $AD=AE$ 且 $\\angle DAE=90^\\circ$，就能立刻得到 $\\dfrac{AD}{DE}=\\dfrac{1}{\\sqrt{2}}$。"
        },
        {
          "name": "共角型相似（子母相似）",
          "content": "两个三角形共用一个角（如 $\\angle C$），若还有另一对角相等（如 $\\angle CFE=\\angle CED=135^\\circ$），则两三角形相似，常能得到公共边的平方等于另外两条线段的乘积。"
        }
      ],
      "keys": [
        {
          "q": "$AB=2\\sqrt{2}$",
          "m": "第（2）问代入第（1）问的相似比例式，可以求出 $DF$ 的长。",
          "at": [
            [
              2,
              "$\\dfrac{2\\sqrt{2}}{DF}=\\dfrac{1}{\\sqrt{2}}$"
            ]
          ]
        },
        {
          "q": "$\\angle B=45^\\circ$",
          "m": "与 $\\angle ADE=45^\\circ$、$\\angle EFD=45^\\circ$ 构成三个 $45^\\circ$ 角，用来证第（1）问相似。",
          "at": [
            [
              1,
              "$\\because\\angle B=45^\\circ$，$\\angle ADE=45^\\circ$"
            ],
            [
              1,
              "$\\angle B=\\angle DFE=45^\\circ$"
            ]
          ]
        },
        {
          "q": "以点 $A$ 为直角顶点作等腰 $\\mathrm{Rt}\\triangle ADE$",
          "m": "提供三个关键事实：$\\angle ADE=\\angle AED=45^\\circ$，$AD=AE$，且 $DE=\\sqrt{2}AD$。",
          "at": [
            [
              1,
              "$\\because\\triangle ADE$ 是以点 $A$ 为直角顶点的等腰直角三角形"
            ],
            [
              2,
              "$\\therefore DE=\\sqrt{AD^2+AE^2}=\\sqrt{2}AD$"
            ],
            [
              3,
              "$\\therefore\\angle CED=180^\\circ-\\angle AED=180^\\circ-45^\\circ=135^\\circ$"
            ]
          ]
        },
        {
          "q": "$\\angle EFD=45^\\circ$",
          "m": "第（1）问用来凑等角；第（2）问由补角得 $\\angle CFE=135^\\circ$，与 $\\angle CED=135^\\circ$ 相等。",
          "at": [
            [
              1,
              "$\\angle B=\\angle DFE=45^\\circ$"
            ],
            [
              3,
              "$\\therefore\\angle CFE=180^\\circ-\\angle EFD=180^\\circ-45^\\circ=135^\\circ$"
            ]
          ]
        },
        {
          "q": "$CE=\\sqrt{5}$",
          "m": "代入第（2）问的相似关系 $CE^2=CF\\cdot CD$，列出关于 $CF$ 的一元二次方程。",
          "at": [
            [
              4,
              "$(\\sqrt{5})^2=x(x+4)$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求证 $\\triangle ABD\\sim\\triangle DFE$",
          "m": "用外角倒角证 $\\angle BAD=\\angle FDE$，加上 $\\angle B=\\angle DFE=45^\\circ$。"
        },
        {
          "goal": true,
          "q": "求 $CD$ 的长",
          "m": "先求 $DF=4$，再证 $\\triangle CFE\\sim\\triangle CED$ 求出 $CF=1$，相加得 $CD$。"
        }
      ],
      "idea": "第（1）问利用 $\\triangle ABD$ 的外角 $\\angle ADC$ 倒角证 $\\angle BAD=\\angle FDE$，从而证相似。第（2）问先由第（1）问算出 $DF=4$，再发现 $\\angle CFE=\\angle CED=135^\\circ$，证 $\\triangle CFE\\sim\\triangle CED$ 列方程求 $CF$ 和 $CD$。",
      "steps": [
        {
          "title": "（1）证明 $\\triangle ABD\\sim\\triangle DFE$",
          "work": [
            "$\\because\\triangle ADE$ 是以点 $A$ 为直角顶点的等腰直角三角形",
            "$\\therefore\\angle ADE=45^\\circ$（等腰直角三角形的两个底角都是 $45^\\circ$）",
            "在 $\\triangle ABD$ 中，$\\angle ADC=\\angle B+\\angle BAD$（三角形的外角等于与它不相邻的两个内角的和）",
            "又 $\\because$ 点 $F$ 在线段 $DC$ 上，$\\therefore\\angle ADC=\\angle ADE+\\angle FDE$",
            "$\\because\\angle B=45^\\circ$，$\\angle ADE=45^\\circ$",
            "$\\therefore\\angle BAD=\\angle FDE$（等量代换，两边都减去 $45^\\circ$）",
            "在 $\\triangle ABD$ 和 $\\triangle DFE$ 中，$\\angle B=\\angle DFE=45^\\circ$，$\\angle BAD=\\angle FDE$",
            "$\\therefore\\triangle ABD\\sim\\triangle DFE$（两角分别相等的两个三角形相似）"
          ],
          "why": "两个三角形已经各有一个 $45^\\circ$ 角，再借助公共外角 $\\angle ADC$ 消掉中间的 $45^\\circ$，就得到第二对相等的角。"
        },
        {
          "title": "（2）先由第（1）问的相似求出 $DF$",
          "work": [
            "$\\because\\triangle ADE$ 是以点 $A$ 为直角顶点的等腰直角三角形",
            "$\\therefore AD=AE$，$\\angle DAE=90^\\circ$",
            "$\\therefore DE=\\sqrt{AD^2+AE^2}=\\sqrt{2}AD$（勾股定理），即 $\\dfrac{AD}{DE}=\\dfrac{1}{\\sqrt{2}}$",
            "$\\because\\triangle ABD\\sim\\triangle DFE$（第（1）问已证）",
            "$\\therefore\\dfrac{AB}{DF}=\\dfrac{AD}{DE}$（相似三角形的对应边成比例）",
            "$\\dfrac{2\\sqrt{2}}{DF}=\\dfrac{1}{\\sqrt{2}}$（代入 $AB=2\\sqrt{2}$，$\\dfrac{AD}{DE}=\\dfrac{1}{\\sqrt{2}}$）",
            "$DF=2\\sqrt{2}\\times\\sqrt{2}=4$（交叉相乘）"
          ],
          "why": "要求 $CD=DF+CF$，先用第（1）问的结论把 $DF$ 算出来，而且 $AD:DE$ 是固定的 $1:\\sqrt{2}$，正好能直接算出 $DF=4$。"
        },
        {
          "title": "（2）证明 $\\triangle CFE\\sim\\triangle CED$",
          "work": [
            "$\\because\\triangle ADE$ 是等腰直角三角形，$\\therefore\\angle AED=45^\\circ$",
            "$\\because$ 点 $E$ 在线段 $AC$ 上，$\\therefore\\angle CED=180^\\circ-\\angle AED=180^\\circ-45^\\circ=135^\\circ$（平角是 $180^\\circ$）",
            "$\\because$ 点 $D$，$F$，$C$ 在同一直线上，$\\angle EFD=45^\\circ$",
            "$\\therefore\\angle CFE=180^\\circ-\\angle EFD=180^\\circ-45^\\circ=135^\\circ$（平角是 $180^\\circ$）",
            "$\\therefore\\angle CFE=\\angle CED$",
            "在 $\\triangle CFE$ 和 $\\triangle CED$ 中，$\\angle CFE=\\angle CED$，$\\angle C=\\angle C$（公共角）",
            "$\\therefore\\triangle CFE\\sim\\triangle CED$（两角分别相等的两个三角形相似）"
          ],
          "why": "已知 $CE=\\sqrt{5}$ 和 $DF=4$，要求 $CD$，观察 $\\triangle CFE$ 和 $\\triangle CED$，既共用 $\\angle C$，又各有一个 $45^\\circ$ 的补角 $135^\\circ$，立刻就能证出第二对相似。"
        },
        {
          "title": "（2）列方程求 $CF$ 和 $CD$",
          "work": [
            "$\\because\\triangle CFE\\sim\\triangle CED$",
            "$\\therefore\\dfrac{CF}{CE}=\\dfrac{CE}{CD}$（相似三角形的对应边成比例）",
            "$\\therefore CE^2=CF\\cdot CD$（交叉相乘）",
            "设 $CF=x$（$x>0$），则 $CD=CF+DF=x+4$",
            "$(\\sqrt{5})^2=x(x+4)$（代入 $CE=\\sqrt{5}$，$CF=x$，$CD=x+4$）",
            "$x^2+4x-5=0$（去括号、移项）",
            "$(x+5)(x-1)=0$（因式分解）",
            "$x_1=1$，$x_2=-5$",
            "$\\because x>0$，$\\therefore x=-5$ 舍去，$CF=1$",
            "$\\therefore CD=CF+DF=1+4=5$"
          ],
          "why": "$CE$ 是两个相似三角形的公共边，写成 $CE^2=CF\\cdot CD$ 后把 $CD$ 换成 $CF+4$，就得到只含 $CF$ 的方程。"
        }
      ],
      "crux": 3,
      "end": [
        4,
        "$\\therefore CD=CF+DF=1+4=5$"
      ],
      "pitfalls": [
        "算出 $DF=4$ 后找不到 $CE$ 的用处，忽略了两个 $45^\\circ$ 角的邻补角都是 $135^\\circ$，漏掉了 $\\triangle CFE\\sim\\triangle CED$ 这对相似。",
        "解出 $CF=1$ 就直接当成答案，忘记还要加上 $DF=4$ 才是 $CD$。"
      ],
      "summary": "含多个 $45^\\circ$ 角的综合题：先用一线三等角证相似求出固定线段，再留意 $45^\\circ$ 的补角 $135^\\circ$ 找第二对共角相似。"
    },
    "22": {
      "answer": "（1）$\\dfrac{3200}{169}$；（2）$20$",
      "knowledge": [
        {
          "name": "相似三角形对应高的比等于相似比",
          "content": "矩形内接于三角形且一边落在底边上时，矩形上边平行于底边，上方小三角形与原三角形相似，因此“上边长比底边长等于小三角形的高比原三角形的高”。"
        },
        {
          "name": "用一元二次方程根的判别式求最值",
          "content": "把面积 $y$ 表示成关于 $x$ 的二次多项式后，移项整理成关于 $x$ 的一元二次方程 $ax^2+bx+c=0$（$c$ 含 $y$）。因为 $x$ 是实数，方程必有实数根，所以 $\\Delta=b^2-4ac\\ge 0$，解不等式就得到 $y$ 的最大值或最小值，最后还要检验取等号时的 $x$ 是否满足题意。"
        }
      ],
      "keys": [
        {
          "q": "利用根的判别式的方法",
          "m": "第（2）问按材料中的示范，把矩形面积记为 $y$，整理成关于 $x$ 的一元二次方程，用 $\\Delta\\ge 0$ 求最大值。",
          "at": [
            [
              4,
              "$\\because x$ 是实数，方程有实数根，$\\therefore\\Delta\\ge 0$"
            ]
          ]
        },
        {
          "q": "$BC=10$，高 $AD=8$",
          "m": "原三角形的底边是 $10$、高是 $8$，小三角形 $\\triangle AEF$ 的高是 $AH=8-EQ$。",
          "at": [
            [
              2,
              "$\\dfrac{2a}{10}=\\dfrac{8-a}{8}$"
            ],
            [
              3,
              "$\\dfrac{EF}{10}=\\dfrac{8-x}{8}$"
            ]
          ]
        },
        {
          "q": "矩形 $EFPQ$ 的一边 $QP$ 在 $BC$ 边上",
          "m": "得到 $EF\\parallel BC$ 和 $HD=EQ$，从而推出 $\\triangle AEF\\sim\\triangle ABC$。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $EFPQ$ 是矩形"
            ]
          ]
        },
        {
          "q": "$EF=2EQ$",
          "m": "第（1）问设 $EQ=a$，则 $EF=2a$，代入比例式先求 $a$ 再算面积。",
          "at": [
            [
              2,
              "设 $EQ=a$，则 $EF=2a$，$HD=a$，$AH=8-a$"
            ]
          ]
        },
        {
          "q": "$EQ=x$",
          "m": "第（2）问用含 $x$ 的式子表示 $EF$ 和面积 $y$，注意 $0<x<8$。",
          "at": [
            [
              3,
              "设 $EQ=x$（$0<x<8$），则 $HD=x$，$AH=8-x$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求矩形 $EFPQ$ 的面积最大值",
          "m": "解 $\\Delta\\ge 0$ 求出 $y$ 的最大值，并验证取最大值时 $x$ 满足 $0<x<8$。"
        }
      ],
      "idea": "先证 $\\triangle AEF\\sim\\triangle ABC$ 和 $HD=EQ$，得到比例式 $\\dfrac{EF}{BC}=\\dfrac{AH}{AD}$。第（1）问设 $EQ=a$ 解方程求面积；第（2）问用 $x$ 表示面积 $y$，按材料要求整理成关于 $x$ 的方程并用 $\\Delta\\ge 0$ 求最大值。",
      "steps": [
        {
          "title": "先证 $\\triangle AEF\\sim\\triangle ABC$ 与 $HD=EQ$",
          "work": [
            "$\\because$ 四边形 $EFPQ$ 是矩形，$\\therefore EF\\parallel QP$（即 $EF\\parallel BC$），$EQ\\perp BC$，即 $\\angle EQD=90^\\circ$",
            "$\\because EF\\parallel BC$，$\\therefore\\angle AEF=\\angle B$，$\\angle AFE=\\angle C$（两直线平行，同位角相等）",
            "$\\therefore\\triangle AEF\\sim\\triangle ABC$（两角分别相等的两个三角形相似）",
            "$\\because AD$ 是 $\\triangle ABC$ 的高，$\\therefore AD\\perp BC$，即 $\\angle QDH=90^\\circ$",
            "$\\because EF\\parallel BC$，$\\therefore\\angle AHE=\\angle QDH=90^\\circ$（两直线平行，同位角相等），即 $AH$ 是 $\\triangle AEF$ 的高，且 $\\angle DHE=180^\\circ-90^\\circ=90^\\circ$",
            "$\\because\\angle EQD=\\angle QDH=\\angle DHE=90^\\circ$，$\\therefore$ 四边形 $EQDH$ 是矩形（有三个角是直角的四边形是矩形）",
            "$\\therefore HD=EQ$（矩形的对边相等）",
            "$\\because\\triangle AEF\\sim\\triangle ABC$，$\\therefore\\dfrac{EF}{BC}=\\dfrac{AH}{AD}$（相似三角形对应高的比等于相似比）"
          ],
          "why": "两问都要用到 $\\dfrac{EF}{BC}=\\dfrac{AH}{AD}$ 和 $HD=EQ$，先一次证清楚，后面直接代入就能解两问。"
        },
        {
          "title": "（1）设 $EQ=a$，求矩形 $EFPQ$ 的面积",
          "work": [
            "设 $EQ=a$，则 $EF=2a$，$HD=a$，$AH=8-a$",
            "代入 $\\dfrac{EF}{BC}=\\dfrac{AH}{AD}$，得 $\\dfrac{2a}{10}=\\dfrac{8-a}{8}$（$BC=10$，$AD=8$）",
            "$\\dfrac{a}{5}=\\dfrac{8-a}{8}$（左边约分）",
            "$8a=5(8-a)$（交叉相乘）",
            "$8a=40-5a$（去括号）",
            "$13a=40$（移项、合并同类项）",
            "$a=\\dfrac{40}{13}$（两边都除以 $13$）",
            "$\\therefore EF=2a=\\dfrac{80}{13}$",
            "$\\therefore S_{\\text{矩形}EFPQ}=EF\\cdot EQ=\\dfrac{80}{13}\\times\\dfrac{40}{13}=\\dfrac{3200}{169}$"
          ],
          "why": "由 $EF=2EQ$ 把两条邻边都用同一个字母 $a$ 表示，比例式就变成一元一次方程。"
        },
        {
          "title": "（2）用 $x$ 表示 $EF$ 和矩形面积 $y$",
          "work": [
            "设 $EQ=x$（$0<x<8$），则 $HD=x$，$AH=8-x$",
            "代入 $\\dfrac{EF}{BC}=\\dfrac{AH}{AD}$，得 $\\dfrac{EF}{10}=\\dfrac{8-x}{8}$",
            "$EF=\\dfrac{10(8-x)}{8}=\\dfrac{5(8-x)}{4}=10-\\dfrac{5}{4}x$（两边都乘 $10$ 并化简）",
            "设矩形 $EFPQ$ 的面积为 $y$",
            "$y=EF\\cdot EQ=\\left(10-\\dfrac{5}{4}x\\right)x=-\\dfrac{5}{4}x^2+10x$"
          ],
          "why": "先写出面积 $y$ 关于 $x$ 的二次多项式，才能照着材料的做法转成一元二次方程。"
        },
        {
          "title": "（2）用根的判别式求面积最大值",
          "work": [
            "由 $y=-\\dfrac{5}{4}x^2+10x$ 移项得 $\\dfrac{5}{4}x^2-10x+y=0$",
            "两边都乘 $4$，得 $5x^2-40x+4y=0$",
            "$\\because x$ 是实数，方程有实数根，$\\therefore\\Delta\\ge 0$（一元二次方程有实数根的条件）",
            "$(-40)^2-4\\times 5\\times 4y\\ge 0$（代入 $a=5$，$b=-40$，$c=4y$）",
            "$1600-80y\\ge 0$",
            "$80y\\le 1600$（移项）",
            "$y\\le 20$（两边都除以 $80$）",
            "当 $y=20$ 时，原方程为 $5x^2-40x+80=0$，即 $5(x-4)^2=0$，解得 $x=4$",
            "$\\because 0<4<8$，符合题意",
            "$\\therefore$ 矩形 $EFPQ$ 的面积最大值为 $20$"
          ],
          "why": "两边先乘 $4$ 去掉分母，算判别式时都是整数更不易出错；最后必须检验 $x=4$ 在 $0<x<8$ 之间，才能确认最大值 $20$ 取得到。"
        }
      ],
      "crux": 4,
      "end": [
        4,
        "$\\therefore$ 矩形 $EFPQ$ 的面积最大值为 $20$"
      ],
      "check": "用配方法验算第（2）问：$y=-\\dfrac{5}{4}x^2+10x=-\\dfrac{5}{4}(x^2-8x+16)+20=-\\dfrac{5}{4}(x-4)^2+20$。因为 $(x-4)^2\\ge 0$，所以 $x=4$ 时 $y$ 最大，最大值是 $20$，正确。",
      "pitfalls": [
        "第（2）问算出 $y\\le 20$ 后不验证 $x=4$ 是否在 $0<x<8$ 范围内，解答题容易扣分。",
        "把高写错成 $\\dfrac{EF}{10}=\\dfrac{x}{8}$。$x$ 是下面的 $HD$，上方小三角形的高是 $AH=8-x$。"
      ],
      "summary": "三角形内接矩形问题：用相似三角形“对应高的比等于相似比”表达长和宽；按材料要求求最值时，把式子整理成一元二次方程，令 $\\Delta\\ge 0$ 并验证等号成立时的自变量范围。"
    },
    "23": {
      "answer": "（1）① $\\sqrt{2}$；② $45$；（2）仍然成立，理由见步骤；（3）$BD$ 的长为 $2\\sqrt{2}$ 或 $4\\sqrt{2}$",
      "knowledge": [
        {
          "name": "等腰直角三角形“手拉手”旋转相似",
          "content": "两个共顶点的等腰直角三角形绕公共顶点旋转时，夹角相等（都由 $45^\\circ$ 同时加或减同一个角得到）且夹边之比都是 $\\sqrt{2}$，必能证得对应顶点连线构成的三角形相似（SAS），从而得到线段比定值与夹角定值。"
        },
        {
          "name": "等腰直角三角形斜边上的高",
          "content": "等腰直角三角形斜边上的高既是斜边上的中线，又等于斜边的一半。已知腰长可先由勾股定理求斜边，再取一半得高和半斜边。"
        }
      ],
      "keys": [
        {
          "q": "$\\triangle ABC$ 和 $\\triangle ADE$ 均为等腰直角三角形",
          "m": "两个三角形都有 $45^\\circ$ 的角，且斜边与直角边的比都是 $\\sqrt{2}$，这是证 $\\triangle ABD\\sim\\triangle ACE$ 的核心。",
          "at": [
            [
              1,
              "$\\because\\triangle ABC$ 和 $\\triangle ADE$ 都是等腰直角三角形"
            ],
            [
              3,
              "$\\because\\triangle ABC$ 和 $\\triangle ADE$ 都是等腰直角三角形"
            ]
          ]
        },
        {
          "q": "$\\angle C=\\angle AED=90^\\circ$",
          "m": "说明 $AB$ 和 $AD$ 是斜边，$AC$ 和 $AE$ 是直角边，所以 $\\dfrac{AB}{AC}=\\dfrac{AD}{AE}=\\sqrt{2}$，且 $\\angle BAC=\\angle DAE=45^\\circ$。",
          "at": [
            [
              1,
              "$\\therefore\\angle BAC=\\angle DAE=45^\\circ$，$\\dfrac{AB}{AC}=\\dfrac{AD}{AE}=\\sqrt{2}$"
            ]
          ]
        },
        {
          "q": "点 $E$ 与点 $F$ 重合",
          "m": "第（1）问中 $B$，$D$，$E$ 三点共线，所以 $\\angle ADB=180^\\circ-\\angle ADE=135^\\circ$，所求 $\\angle BFC$ 就是 $\\angle BEC$。",
          "at": [
            [
              2,
              "$\\therefore$ 点 $B$，$D$，$E$ 在同一直线上"
            ]
          ]
        },
        {
          "q": "$AE=DE=\\sqrt{2}$，$AC=BC=\\sqrt{10}$",
          "m": "由勾股定理算得 $AD=2$，斜边上的高 $EH=AH=1$，再在 $\\mathrm{Rt}\\triangle AHC$ 中求得 $CH=3$。",
          "at": [
            [
              5,
              "$\\therefore AD=\\sqrt{AE^2+DE^2}=\\sqrt{(\\sqrt{2})^2+(\\sqrt{2})^2}=2$"
            ],
            [
              5,
              "$\\therefore CH=\\sqrt{AC^2-AH^2}=\\sqrt{(\\sqrt{10})^2-1^2}=\\sqrt{10-1}=3$"
            ]
          ]
        },
        {
          "q": "$CE$ 所在的直线垂直于 $AD$",
          "m": "“所在的直线”提醒我们点 $C$ 和点 $E$ 可能在直线 $AD$ 的同侧，也可能在异侧，必须分两种情况求 $CE$。",
          "at": [
            [
              5,
              "设直线 $CE$ 垂直于直线 $AD$，垂足为点 $H$"
            ],
            [
              6,
              "情况①（第一幅图解）：点 $C$ 与点 $E$ 在直线 $AD$ 的同侧"
            ],
            [
              6,
              "情况②（第二幅图解）：点 $C$ 与点 $E$ 在直线 $AD$ 的异侧"
            ]
          ]
        },
        {
          "goal": true,
          "q": "线段 $BD$ 的长",
          "m": "两种情况分别算出 $CE$ 后，都乘 $\\sqrt{2}$ 得到 $BD$。"
        }
      ],
      "idea": "第（1）和第（2）问都是先证手拉手相似 $\\triangle ABD\\sim\\triangle ACE$ 得 $\\dfrac{BD}{CE}=\\sqrt{2}$ 与等角，再用角的关系得 $\\angle BFC=45^\\circ$。第（3）问由 $CE\\perp AD$ 发现垂足 $H$ 正是 $AD$ 的中点，算出 $EH=1$，$CH=3$，再按点 $C$ 与点 $E$ 在直线 $AD$ 同侧、异侧分两种情况求 $CE$ 和 $BD$。",
      "steps": [
        {
          "title": "（1）先证 $\\triangle ABD\\sim\\triangle ACE$，求 $\\dfrac{BD}{CE}$",
          "work": [
            "$\\because\\triangle ABC$ 和 $\\triangle ADE$ 都是等腰直角三角形，$\\angle C=\\angle AED=90^\\circ$",
            "$\\therefore\\angle BAC=\\angle DAE=45^\\circ$，$\\dfrac{AB}{AC}=\\dfrac{AD}{AE}=\\sqrt{2}$（等腰直角三角形的底角是 $45^\\circ$，斜边是直角边的 $\\sqrt{2}$ 倍）",
            "在题图 $2$ 中，$\\angle BAD=\\angle BAC-\\angle DAC=45^\\circ-\\angle DAC$",
            "$\\angle CAE=\\angle DAE-\\angle DAC=45^\\circ-\\angle DAC$",
            "$\\therefore\\angle BAD=\\angle CAE$",
            "在 $\\triangle ABD$ 和 $\\triangle ACE$ 中，$\\dfrac{AB}{AC}=\\dfrac{AD}{AE}$，$\\angle BAD=\\angle CAE$",
            "$\\therefore\\triangle ABD\\sim\\triangle ACE$（两边成比例且夹角相等的两个三角形相似）",
            "$\\therefore\\dfrac{BD}{CE}=\\dfrac{AB}{AC}=\\sqrt{2}$（相似三角形的对应边成比例）"
          ],
          "why": "两个等腰直角三角形共用顶点 $A$，旋转后夹角同时减去公共角 $\\angle DAC$ 仍然相等，夹边比都是 $\\sqrt{2}$，直接构成手拉手相似。"
        },
        {
          "title": "（1）求 $\\angle BFC$ 的度数",
          "work": [
            "$\\because$ 点 $E$ 与点 $F$ 重合，$\\therefore$ 点 $B$，$D$，$E$ 在同一直线上，$\\angle BFC$ 就是 $\\angle BEC$",
            "$\\because\\angle ADE=45^\\circ$（等腰直角三角形的底角是 $45^\\circ$）",
            "$\\therefore\\angle ADB=180^\\circ-\\angle ADE=180^\\circ-45^\\circ=135^\\circ$（平角是 $180^\\circ$）",
            "$\\because\\triangle ABD\\sim\\triangle ACE$，$\\therefore\\angle AEC=\\angle ADB=135^\\circ$（相似三角形的对应角相等）",
            "$\\because\\angle AED=90^\\circ$，射线 $ED$ 与射线 $EB$ 重合",
            "$\\therefore\\angle BFC=\\angle BEC=\\angle AEC-\\angle AED=135^\\circ-90^\\circ=45^\\circ$"
          ],
          "why": "由相似把已知的 $135^\\circ$ 转移到 $\\angle AEC$，再减去直角 $\\angle AED$ 就得到 $\\angle BEC=45^\\circ$。"
        },
        {
          "title": "（2）继续旋转后，再证 $\\triangle ABD\\sim\\triangle ACE$ 与①成立",
          "work": [
            "上述结论仍然成立，理由如下：",
            "$\\because\\triangle ABC$ 和 $\\triangle ADE$ 都是等腰直角三角形，$\\angle C=\\angle AED=90^\\circ$",
            "$\\therefore\\angle BAC=\\angle DAE=45^\\circ$，$\\dfrac{AB}{AC}=\\dfrac{AD}{AE}=\\sqrt{2}$",
            "在题图 $3$ 中，$\\angle BAD=\\angle BAC-\\angle DAC=45^\\circ-\\angle DAC$，$\\angle CAE=\\angle DAE-\\angle DAC=45^\\circ-\\angle DAC$",
            "$\\therefore\\angle BAD=\\angle CAE$",
            "$\\therefore\\triangle ABD\\sim\\triangle ACE$（两边成比例且夹角相等的两个三角形相似）",
            "$\\therefore\\dfrac{BD}{CE}=\\dfrac{AB}{AC}=\\sqrt{2}$（相似三角形的对应边成比例），$\\angle ABD=\\angle ACE$（相似三角形的对应角相等）"
          ],
          "why": "只要两个等腰直角三角形绕点 $A$ 旋转，手拉手相似的条件完全不变。"
        },
        {
          "title": "（2）借助交点 $G$ 证明 $\\angle BFC=45^\\circ$",
          "work": [
            "在题图 $3$ 中，设线段 $BF$ 与线段 $AC$ 相交于点 $G$",
            "在 $\\triangle ABG$ 和 $\\triangle FCG$ 中，$\\angle ABG=\\angle FCG$（第 3 步已证 $\\angle ABD=\\angle ACE$）",
            "$\\angle AGB=\\angle FGC$（对顶角相等）",
            "$\\because$ 三角形内角和等于 $180^\\circ$",
            "$\\therefore\\angle CFG=180^\\circ-\\angle FCG-\\angle FGC=180^\\circ-\\angle ABG-\\angle AGB=\\angle BAG$",
            "$\\because\\angle BAG=\\angle BAC=45^\\circ$",
            "$\\therefore\\angle BFC=\\angle CFG=45^\\circ$"
          ],
          "why": "点 $F$ 和点 $E$ 不重合时不能再减 $90^\\circ$，但 $\\triangle ABG$ 和 $\\triangle FCG$ 是对顶的“8 字形”，两对角相等则第三对角也相等，直接把 $\\angle BFC$ 转化成 $\\angle BAC=45^\\circ$。"
        },
        {
          "title": "（3）求垂足 $H$ 对应的 $AH$，$EH$ 和 $CH$",
          "work": [
            "设直线 $CE$ 垂直于直线 $AD$，垂足为点 $H$（两幅图解中红色虚线与 $AD$ 的交点）",
            "在等腰 $\\mathrm{Rt}\\triangle ADE$ 中，$AE=DE=\\sqrt{2}$，$\\angle AED=90^\\circ$",
            "$\\therefore AD=\\sqrt{AE^2+DE^2}=\\sqrt{(\\sqrt{2})^2+(\\sqrt{2})^2}=2$（勾股定理）",
            "$\\because EH\\perp AD$，$AE=DE$",
            "$\\therefore$ 点 $H$ 是斜边 $AD$ 的中点（等腰三角形底边上的高也是底边上的中线）",
            "$\\therefore AH=EH=\\dfrac{1}{2}AD=1$（直角三角形斜边上的中线等于斜边的一半）",
            "在 $\\mathrm{Rt}\\triangle AHC$（两幅图解中橙色阴影）中，$\\angle AHC=90^\\circ$，$AC=\\sqrt{10}$，$AH=1$",
            "$\\therefore CH=\\sqrt{AC^2-AH^2}=\\sqrt{(\\sqrt{10})^2-1^2}=\\sqrt{10-1}=3$（勾股定理）"
          ],
          "why": "过点 $E$ 向直线 $AD$ 所作的垂线只有一条，所以直线 $CE$ 一定经过 $AD$ 的中点 $H$，把问题立刻变成在 $\\mathrm{Rt}\\triangle AHC$ 里用勾股定理求 $CH$。"
        },
        {
          "title": "（3）按同侧与异侧两种情况求 $CE$ 和 $BD$",
          "work": [
            "旋转过程中，射线 $AC$ 始终由射线 $AB$ 逆时针旋转 $45^\\circ$ 得到，射线 $AE$ 始终由射线 $AD$ 逆时针旋转 $45^\\circ$ 得到，因此两种位置下都有 $\\angle BAD=\\angle CAE$，结合 $\\dfrac{AB}{AC}=\\dfrac{AD}{AE}=\\sqrt{2}$ 仍有 $\\triangle ABD\\sim\\triangle ACE$，即 $BD=\\sqrt{2}CE$（$BD$ 为图中蓝色虚线）",
            "情况①（第一幅图解）：点 $C$ 与点 $E$ 在直线 $AD$ 的同侧，点 $E$ 在线段 $CH$ 上",
            "$CE=CH-EH=3-1=2$",
            "$\\therefore BD=\\sqrt{2}CE=2\\sqrt{2}$",
            "情况②（第二幅图解）：点 $C$ 与点 $E$ 在直线 $AD$ 的异侧，点 $H$ 在线段 $CE$ 上",
            "$CE=CH+EH=3+1=4$",
            "$\\therefore BD=\\sqrt{2}CE=4\\sqrt{2}$",
            "综上，线段 $BD$ 的长为 $2\\sqrt{2}$ 或 $4\\sqrt{2}$"
          ],
          "why": "点 $C$ 和点 $E$ 都在过点 $H$ 且垂直于 $AD$ 的同一条直线上，可能在点 $H$ 的同一侧，也可能在点 $H$ 的两侧，所以 $CE$ 有减法和加法两种结果。"
        }
      ],
      "crux": 5,
      "end": [
        6,
        "线段 $BD$ 的长为 $2\\sqrt{2}$ 或 $4\\sqrt{2}$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 327.35\"><polygon points=\"61.09,206.69 120.29,236.29 209.08,58.7\" fill=\"#f59e0b\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"61.09,206.69 357.06,206.69 209.08,58.7\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"61.09,206.69 179.48,265.89 149.88,177.09\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"209.08\" y1=\"58.7\" x2=\"120.29\" y2=\"236.29\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"357.06\" y1=\"206.69\" x2=\"179.48\" y2=\"265.89\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"202.71,65.07 209.08,71.43 215.44,65.07\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"142.29,179.62 144.82,187.21 152.41,184.68\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"124.31,228.24 132.36,232.26 128.34,240.31\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"61.09\" cy=\"206.69\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"45.09\" y=\"212.69\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"357.06\" cy=\"206.69\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"364.06\" y=\"212.69\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"209.08\" cy=\"58.7\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"204.08\" y=\"48.7\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"179.48\" cy=\"265.89\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"175.48\" y=\"283.89\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"149.88\" cy=\"177.09\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"159.88\" y=\"183.09\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"120.29\" cy=\"236.29\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"104.29\" y=\"251.29\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">H</text></svg>",
          "caption": "第（3）问情况①：点 $C$ 与点 $E$ 在直线 $AD$ 同侧，$CE=CH-EH=3-1=2$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "直线 $CE\\perp AD$ 于点 $H$（$EH=AH=1$，$CH=3$）"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\mathrm{Rt}\\triangle AHC$，用勾股定理求 $CH$"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "所求线段 $BD=\\sqrt{2}CE=2\\sqrt{2}$"
            }
          ]
        },
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 430 234.87\"><polygon points=\"130.99,174.35 106.75,125.87 252.19,53.15\" fill=\"#f59e0b\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"130.99,174.35 373.39,174.35 252.19,53.15\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"130.99,174.35 82.5,77.39 58.26,150.11\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"252.19\" y1=\"53.15\" x2=\"58.26\" y2=\"150.11\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"373.39\" y1=\"174.35\" x2=\"82.5\" y2=\"77.39\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"245.82,59.51 252.19,65.87 258.55,59.51\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"65.85,152.64 68.38,145.05 60.79,142.52\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"114.8,121.84 110.77,113.79 102.72,117.82\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"130.99\" cy=\"174.35\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"122.99\" y=\"192.35\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"373.39\" cy=\"174.35\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"380.39\" y=\"180.35\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"252.19\" cy=\"53.15\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"247.19\" y=\"43.15\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"82.5\" cy=\"77.39\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"68.5\" y=\"69.39\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"58.26\" cy=\"150.11\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"40.26\" y=\"158.11\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"106.75\" cy=\"125.87\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"119.75\" y=\"138.87\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">H</text></svg>",
          "caption": "第（3）问情况②：点 $C$ 与点 $E$ 在直线 $AD$ 异侧，$CE=CH+EH=3+1=4$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "直线 $CE\\perp AD$ 于点 $H$（$EH=AH=1$，$CH=3$）"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\mathrm{Rt}\\triangle AHC$，用勾股定理求 $CH$"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "所求线段 $BD=\\sqrt{2}CE=4\\sqrt{2}$"
            }
          ]
        }
      ],
      "pitfalls": [
        "第（3）问只画出点 $C$ 和点 $E$ 在直线 $AD$ 异侧（或只画同侧）的一种图，漏掉另一个答案。看到“所在的直线垂直”一定要想点在垂足同侧、异侧两种情况。",
        "求 $BD$ 时把 $\\dfrac{BD}{CE}=\\sqrt{2}$ 记反，错用 $CE$ 除以 $\\sqrt{2}$。$BD$ 是大斜边 $AB$ 所在三角形的边，比 $CE$ 长，应乘 $\\sqrt{2}$。"
      ],
      "summary": "等腰直角三角形手拉手旋转题：始终用 $\\triangle ABD\\sim\\triangle ACE$ 把求 $BD$ 转化成求 $CE$；遇到直线垂直条件，先找斜边中点作垂足，再按同侧、异侧分类讨论。"
    }
  }
};
