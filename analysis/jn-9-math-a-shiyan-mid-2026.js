/* 2026 年 10 月济南实验初级中学九年级（上）期中数学 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-9-math-a-shiyan-mid-2026"] = {
  "q": {
    "1": {
      "answer": "B",
      "knowledge": [
        {
          "name": "左视图",
          "content": "从物体的左面往右看，看到的平面图形叫左视图。看得见的轮廓线画成实线，被挡住、看不见的轮廓线画成虚线。题目要求选或画从左面看到的图形时用。"
        }
      ],
      "keys": [
        {
          "q": "以箭头方向为主视方向",
          "m": "箭头指向的是正面；面对箭头时，左面在物体的左侧，左视图就是从左侧往右侧看。",
          "at": [
            [
              1,
              "面对箭头方向看，几何体的左侧是一整个高圆柱壁"
            ]
          ]
        },
        {
          "q": "圆柱上半部分的右侧被切去一半，形成半高台阶",
          "src": "题图",
          "m": "左侧高、右侧矮，右侧中间有一条水平的台阶棱线，从左面看会被左侧挡住。",
          "at": [
            [
              2,
              "右侧半高台阶的水平棱线在左侧高圆柱壁的后面"
            ]
          ]
        },
        {
          "goal": true,
          "q": "左视图",
          "m": "找从左面往右看的外轮廓，再判断里面的线画实线还是虚线。"
        }
      ],
      "idea": "先从左面看几何体的外轮廓是什么形状，再看右侧半高台阶的水平棱线能不能看见。",
      "steps": [
        {
          "title": "确定外部轮廓",
          "work": [
            "面对箭头方向看，几何体的左侧是一整个高圆柱壁，没有切口。",
            "从左面往右看，圆柱的侧面投影是一个完整的竖直长方形。"
          ],
          "why": "外轮廓由最高的和最宽的部分决定，先定外轮廓可以排除不是长方形的选项。"
        },
        {
          "title": "判断中间横线画实线还是虚线",
          "work": [
            "右侧半高台阶的水平棱线在左侧高圆柱壁的后面。",
            "从左面往右看时，这条水平棱线被左侧高圆柱壁挡住，看不见。",
            "被挡住的轮廓线要画成虚线，所以左视图是长方形中间有一条水平虚线，选 B。"
          ],
          "why": "图 B 和图 D 的外轮廓都是长方形，唯一的区别是中间的横线画虚线还是实线。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "选 B"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "圆中间带一条竖直直径，这是从正上方往下看到的俯视图，不是左视图。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "外轮廓是长方形，右侧被挡住的半高台阶棱线画成了水平虚线。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "左边高、右边矮的 L 形是从箭头方向看过去的主视图，不是左视图。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "中间横线画成了实线。从右面往左看才能直接看见台阶棱线，所以图 D 是右视图，不是左视图。"
        }
      ],
      "pitfalls": [
        "把“左视图”当成“主视图”，按箭头方向直接看，会错选 C。",
        "忘了“看不见的轮廓线要画虚线”，把被挡住的台阶棱线画成实线，会错选 D。"
      ],
      "summary": "判断三视图：先按主视方向分清前后左右，再确定外轮廓，最后判断内部棱线有没有被挡住，挡住画虚线、没挡住画实线。"
    },
    "2": {
      "answer": "C",
      "knowledge": [
        {
          "name": "平行线分线段成比例定理",
          "content": "两条直线被一组平行线所截，所得的对应线段成比例。图形中出现三条或三条以上互相平行的直线，并且已知其中三段的长度、求另一段时用。"
        }
      ],
      "keys": [
        {
          "q": "AB ∥ CD ∥ EF",
          "m": "三条直线互相平行，截两条斜边得到的对应线段成比例，可以写出 $\\dfrac{AC}{CE}=\\dfrac{BD}{DF}$。",
          "at": [
            [
              1,
              "$\\because AB\\parallel CD\\parallel EF$"
            ]
          ]
        },
        {
          "q": "AC = 50 cm，CE = 30 cm，BD = 45 cm",
          "m": "比例式里的四条线段已知了三条，代入就能求出第四条 $DF$。",
          "at": [
            [
              1,
              "$\\dfrac{50}{30}=\\dfrac{45}{DF}$"
            ],
            [
              2,
              "$\\therefore BF=BD+DF=45+27=72$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "BF 的长",
          "m": "$BF$ 是整条右边斜腿的长度，等于 $BD$ 加 $DF$，算出 $DF$ 后还要加上 $BD$。"
        }
      ],
      "idea": "先用平行线分线段成比例求出 $DF$，再把 $BD$ 和 $DF$ 相加得到 $BF$。",
      "steps": [
        {
          "title": "列比例式求 $DF$",
          "work": [
            "$\\because AB\\parallel CD\\parallel EF$",
            "$\\therefore\\dfrac{AC}{CE}=\\dfrac{BD}{DF}$（两条直线被一组平行线所截，所得的对应线段成比例）",
            "$\\dfrac{50}{30}=\\dfrac{45}{DF}$（代入 $AC=50$，$CE=30$，$BD=45$）",
            "$\\dfrac{5}{3}=\\dfrac{45}{DF}$（把左边约分）",
            "$5DF=135$（交叉相乘）",
            "$DF=27$（cm）（两边都除以 $5$）"
          ],
          "why": "$AC$、$CE$ 是左斜腿上的上段和下段，$BD$、$DF$ 是右斜腿上的上段和下段，正好一一对应。"
        },
        {
          "title": "求整条线段 $BF$",
          "work": [
            "$\\because$ 点 $D$ 在线段 $BF$ 上",
            "$\\therefore BF=BD+DF=45+27=72$（cm）"
          ],
          "why": "题目问的是 $BF$，不是 $DF$，要把两段合起来。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore BF=BD+DF=45+27=72$"
      ],
      "check": "用整体比例验一遍：左斜腿总长 $AE=50+30=80$ cm，$\\dfrac{AC}{AE}=\\dfrac{50}{80}=\\dfrac{5}{8}$；右斜腿 $\\dfrac{BD}{BF}=\\dfrac{45}{72}=\\dfrac{5}{8}$，两个比相等。",
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "$27$ cm 只是下段 $DF$ 的长度，漏加了上段 $BD=45$ cm。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "$50$ cm 是左边上段 $AC$ 的长度，与右边整条斜腿 $BF$ 不相等。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "算出 $DF=27$ cm 后加上 $BD=45$ cm，得到 $BF=72$ cm。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "$80$ cm 是左斜腿总长 $AE=50+30$，误把左斜腿的长度当成了右斜腿 $BF$。"
        }
      ],
      "pitfalls": [
        "算出 $DF=27$ cm 就停笔，忘记题目问的是全长 $BF$，会错选 A。"
      ],
      "summary": "三条平行线截出比例线段时，先看清所求的是其中一段还是整条长，列比例式时左右两边按“上段比下段”或“上段比全长”对应写。"
    },
    "3": {
      "answer": "D",
      "knowledge": [
        {
          "name": "相似三角形的判定定理",
          "content": "判定两个三角形相似常用的方法有：① 两角分别相等的两个三角形相似；② 两边成比例且夹角相等的两个三角形相似；③ 三边成比例的两个三角形相似。注意“两边成比例且其中一边的对角相等”不能判定相似。"
        }
      ],
      "keys": [
        {
          "q": "点 D，E 分别在边 AB，AC 上",
          "m": "$\\triangle ADE$ 与 $\\triangle ACB$ 共用顶点 $A$，说明 $\\angle A=\\angle A$ 是已知的公共角。",
          "at": [
            [
              1,
              "$\\angle A=\\angle A$（公共角）"
            ]
          ]
        },
        {
          "q": "仍不能",
          "m": "本题要选的是添加以后“不能”判定相似的那一项，其余三项都可以。",
          "at": [
            [
              2,
              "不能判定 $\\triangle ADE$ 与 $\\triangle ACB$ 相似"
            ]
          ]
        },
        {
          "goal": true,
          "q": "判定 △ADE 与 △ACB 相似",
          "m": "把四个选项逐个和公共角 $\\angle A$ 搭配，看能否满足相似三角形的判定定理。"
        }
      ],
      "idea": "先找出题图里已有的公共角 $\\angle A$，再把四个选项的条件逐个放进去，看哪一项不符合相似的判定定理。",
      "steps": [
        {
          "title": "检查前三个选项能否判定相似",
          "work": [
            "在 $\\triangle ADE$ 和 $\\triangle ACB$ 中，$\\angle A=\\angle A$（公共角）",
            "加条件 $\\angle ADE=\\angle ACB$：有两对角分别相等，得 $\\triangle ADE\\sim\\triangle ACB$（两角分别相等的两个三角形相似）",
            "加条件 $DE\\parallel BC$：得 $\\angle ADE=\\angle B$，$\\angle AED=\\angle C$（两直线平行，同位角相等），得 $\\triangle ADE\\sim\\triangle ABC$（两角分别相等的两个三角形相似，$\\triangle ABC$ 与 $\\triangle ACB$ 是同一个三角形）",
            "加条件 $\\dfrac{AE}{AB}=\\dfrac{AD}{AC}$：$\\angle A$ 正好是 $AE$ 与 $AD$ 的夹角，也是 $AB$ 与 $AC$ 的夹角，得 $\\triangle ADE\\sim\\triangle ACB$（两边成比例且夹角相等的两个三角形相似）"
          ],
          "why": "题图已经送了一对相等的角 $\\angle A=\\angle A$，只要再有一对等角，或者夹住 $\\angle A$ 的两边成比例，就能判定相似。"
        },
        {
          "title": "检查选项 D 的条件",
          "work": [
            "加条件 $\\dfrac{AD}{AB}=\\dfrac{DE}{BC}$：$AD$ 与 $DE$ 的夹角是 $\\angle ADE$，$AB$ 与 $BC$ 的夹角是 $\\angle B$",
            "已知的公共角 $\\angle A$ 是 $DE$ 和 $BC$ 的对角，不是这两组比例边的夹角",
            "$\\therefore$ 仅有 $\\dfrac{AD}{AB}=\\dfrac{DE}{BC}$ 和 $\\angle A=\\angle A$，不能判定 $\\triangle ADE$ 与 $\\triangle ACB$ 相似（两边成比例且一边的对角相等不能判定两个三角形相似）"
          ],
          "why": "用“两边成比例且夹角相等”时，相等的角必须是成比例的那两组边的夹角。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "不能判定 $\\triangle ADE$ 与 $\\triangle ACB$ 相似"
      ],
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "加上公共角 $\\angle A=\\angle A$，满足“两角分别相等”，能判定 $\\triangle ADE\\sim\\triangle ACB$。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "由平行得同位角相等，满足“两角分别相等”，能判定 $\\triangle ADE\\sim\\triangle ABC$。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "$AE$、$AD$ 的夹角和 $AB$、$AC$ 的夹角都是公共角 $\\angle A$，满足“两边成比例且夹角相等”，能判定相似。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "成比例的边 $AD$、$DE$ 与 $AB$、$BC$ 的夹角分别是 $\\angle ADE$ 和 $\\angle B$，而已知的公共角 $\\angle A$ 不是夹角，不能判定相似。"
        }
      ],
      "pitfalls": [
        "没有看清“仍不能”，看到 A 能直接判定相似就急着选了 A。",
        "误以为只要有“两边成比例、一对角相等”就相似，忘记检查这个角是不是成比例两边的夹角。"
      ],
      "summary": "判断能否添条件证相似：先找图形自带的公共角或对顶角，再检查边和角的位置，记住“两边成比例”必须配“夹角相等”。"
    },
    "4": {
      "answer": "A",
      "knowledge": [
        {
          "name": "抛物线的平移规律",
          "content": "抛物线 $y=a(x-h)^2+k$ 上下平移时，改括号外面的常数项（向上加、向下减）；左右平移时，改括号里面的 $x$（向左平移 $m$ 个单位把 $x$ 换成 $x+m$，向右平移 $m$ 个单位把 $x$ 换成 $x-m$）。已知原表达式和平移方向距离、求新表达式时用。"
        }
      ],
      "keys": [
        {
          "q": "y = (x - 2)² + 3",
          "m": "这是顶点式，括号外面的 $+3$ 管上下位置，括号里面的 $x-2$ 管左右位置。",
          "at": [
            [
              1,
              "$y=(x-2)^2+3-2$"
            ]
          ]
        },
        {
          "q": "向下平移 2 个单位",
          "m": "向下平移在式子末尾减 $2$。",
          "at": [
            [
              1,
              "向下平移，在式子末尾减 $2$"
            ]
          ]
        },
        {
          "q": "再向右平移 2 个单位",
          "m": "向右平移把括号里面的 $x$ 换成 $x-2$。",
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
          "m": "分两步写出平移后的表达式。"
        }
      ],
      "idea": "按顺序分两步平移：先改括号外面做向下平移，再改括号里面做向右平移。",
      "steps": [
        {
          "title": "向下平移 $2$ 个单位",
          "work": [
            "$y=(x-2)^2+3-2$（向下平移，在式子末尾减 $2$）",
            "$y=(x-2)^2+1$"
          ],
          "why": "上下平移只改变每个点的纵坐标，括号里的 $x-2$ 保持不变。"
        },
        {
          "title": "向右平移 $2$ 个单位",
          "work": [
            "$y=(x-2-2)^2+1$（向右平移，把括号里的 $x$ 换成 $x-2$）",
            "$y=(x-4)^2+1$"
          ],
          "why": "左右平移只改变每个点的横坐标，向右平移要在括号里减平移距离。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$y=(x-4)^2+1$"
      ],
      "check": "用顶点验一遍：原来的顶点是 $(2,3)$，向下平移 $2$ 个单位到 $(2,1)$，再向右平移 $2$ 个单位到 $(4,1)$。抛物线 $y=(x-4)^2+1$ 的顶点正是 $(4,1)$。",
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "括号内从 $x-2$ 变为 $x-4$（向右移 $2$），括号外从 $+3$ 变为 $+1$（向下移 $2$）。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "顶点是 $(-3,-1)$，是向左平移 $5$ 个单位、向下平移 $4$ 个单位，方向和距离都错。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "顶点是 $(3,2)$，只向右平移了 $1$ 个单位、向下平移了 $1$ 个单位。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "顶点是 $(3,-1)$，向右平移了 $1$ 个单位、向下平移了 $4$ 个单位。"
        }
      ],
      "pitfalls": [
        "把“向右平移”误写成在括号里加 $2$，变成 $(x-2+2)^2+1=x^2+1$。用顶点坐标 $(2,1)\\to(4,1)$ 检验可以避免弄反方向。"
      ],
      "summary": "抛物线顶点式平移：上加下减在括号外，左加右减在括号内，写完用顶点坐标再验一遍。"
    },
    "5": {
      "answer": "B",
      "knowledge": [
        {
          "name": "用频率估计概率",
          "content": "在同样条件下做大量重复试验，某个事件出现的频率会稳定在一个常数附近，可以把这个常数当作该事件发生的概率。摸球问题中，摸到白球的概率等于白球个数除以袋中球的总个数。"
        }
      ],
      "keys": [
        {
          "q": "10 个黄球和若干个白球",
          "m": "设白球有 $x$ 个，口袋里球的总个数是 $10+x$，不要漏掉黄球。",
          "at": [
            [
              1,
              "设口袋中白球大约有 $x$ 个，则袋中共有 $(10+x)$ 个球"
            ]
          ]
        },
        {
          "q": "通过多次摸球试验",
          "m": "试验次数足够多，可以把稳定的频率当作概率来列方程。",
          "at": [
            [
              1,
              "摸到白球的概率约是 $0.6$"
            ]
          ]
        },
        {
          "q": "摸到白球的频率稳定在 0.6 附近",
          "m": "白球个数除以总个数等于 $0.6$。",
          "at": [
            [
              1,
              "$\\dfrac{x}{10+x}=0.6$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "估计口袋中白球大约有",
          "m": "解分式方程求出 $x$ 并检验分母不为 $0$。"
        }
      ],
      "idea": "设白球有 $x$ 个，总球数是 $10+x$，用“白球个数除以总个数等于 $0.6$”列方程求解。",
      "steps": [
        {
          "title": "列分式方程并求解",
          "work": [
            "由多次摸球试验的结果，估计摸到白球的概率约是 $0.6$",
            "设口袋中白球大约有 $x$ 个，则袋中共有 $(10+x)$ 个球",
            "$\\dfrac{x}{10+x}=0.6$（白球个数除以球的总个数等于摸到白球的概率）",
            "$x=0.6(10+x)$（两边都乘 $10+x$ 去分母）",
            "$x=6+0.6x$（去括号）",
            "$x-0.6x=6$（移项）",
            "$0.4x=6$（合并同类项）",
            "$x=15$（两边都除以 $0.4$）",
            "检验：当 $x=15$ 时，$10+x=25\\ne0$，且 $15$ 是正整数，符合实际"
          ],
          "why": "每个球除颜色外完全相同，被摸到的可能性相同，所以摸到白球的概率等于白球在总数里占的比例。"
        }
      ],
      "end": [
        1,
        "$x=15$"
      ],
      "check": "换一种角度验：白球占 $0.6$，则黄球占 $1-0.6=0.4$。黄球有 $10$ 个，球的总数是 $10\\div0.4=25$ 个，白球有 $25-10=15$ 个，结果一致。",
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "如果白球有 $12$ 个，总数是 $22$ 个，白球占比 $\\dfrac{12}{22}\\approx0.55$，不是 $0.6$。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "白球 $15$ 个、黄球 $10$ 个，总数 $25$ 个，$\\dfrac{15}{25}=0.6$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "如果白球有 $18$ 个，总数是 $28$ 个，白球占比 $\\dfrac{18}{28}\\approx0.64$，不是 $0.6$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "如果白球有 $20$ 个，总数是 $30$ 个，白球占比 $\\dfrac{20}{30}\\approx0.67$，不是 $0.6$。"
        }
      ],
      "pitfalls": [
        "把 $10$ 当成球的总个数，直接算 $10\\times0.6=6$。题目里 $10$ 个只是黄球的个数，球的总个数是 $10+x$。"
      ],
      "summary": "已知一种球的个数和另一种球的频率求个数：先算总个数（或设未知数写总个数作分母），再列方程求解。"
    },
    "6": {
      "answer": "B",
      "knowledge": [
        {
          "name": "二次函数的对称轴与增减性",
          "content": "抛物线 $y=ax^2+bx+c$（$a\\ne0$）的对称轴是直线 $x=-\\dfrac{b}{2a}$。当 $a<0$ 时，抛物线开口向下，抛物线上的点离对称轴越近，纵坐标 $y$ 越大；离对称轴越远，纵坐标 $y$ 越小。比较抛物线上几个点的纵坐标大小时用。"
        }
      ],
      "keys": [
        {
          "q": "y = ax² + 2ax + c",
          "m": "这里二次项系数是 $a$，一次项系数是 $2a$，代入对称轴公式能把 $a$ 约掉，算出具体的对称轴。",
          "at": [
            [
              1,
              "$x=-\\dfrac{2a}{2a}=-1$"
            ]
          ]
        },
        {
          "q": "a < 0",
          "m": "抛物线开口向下，顶点最高，点离对称轴越近，纵坐标越大。",
          "at": [
            [
              1,
              "$\\because a<0$，抛物线开口向下"
            ]
          ]
        },
        {
          "q": "A(-5, y₁)、B(-2, y₂) 和 C(1, y₃)",
          "m": "算出这三个点的横坐标 $-5$、$-2$、$1$ 到对称轴直线 $x=-1$ 的距离。",
          "at": [
            [
              2,
              "点 $A(-5,y_1)$ 到直线 $x=-1$ 的距离是 $|-5-(-1)|=4$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "y₁、y₂、y₃ 的大小关系",
          "m": "按离对称轴由远到近排，对应纵坐标由小到大。"
        }
      ],
      "idea": "先求出抛物线的对称轴，再根据 $a<0$ 开口向下，比较三个点到对称轴的水平距离即可。",
      "steps": [
        {
          "title": "求对称轴，确定开口方向",
          "work": [
            "在 $y=ax^2+2ax+c$ 中，二次项系数是 $a$，一次项系数是 $2a$",
            "$\\therefore$ 对称轴是直线 $x=-\\dfrac{2a}{2a}=-1$（对称轴公式 $x=-\\dfrac{b}{2a}$，图中蓝色虚线）",
            "$\\because a<0$，抛物线开口向下",
            "$\\therefore$ 抛物线上的点离直线 $x=-1$ 越远，纵坐标越小"
          ],
          "why": "只知道 $a<0$ 而不知道 $a$ 和 $c$ 的具体数值，用开口方向和到对称轴的距离可以不用求 $a$、$c$。"
        },
        {
          "title": "比较三点到对称轴的距离",
          "work": [
            "点 $A(-5,y_1)$ 到直线 $x=-1$ 的距离是 $|-5-(-1)|=4$（图中红色虚线）",
            "点 $B(-2,y_2)$ 到直线 $x=-1$ 的距离是 $|-2-(-1)|=1$（图中红色虚线）",
            "点 $C(1,y_3)$ 到直线 $x=-1$ 的距离是 $|1-(-1)|=2$（图中绿色虚线）",
            "$\\because 4>2>1$",
            "$\\therefore y_1<y_3<y_2$（$a<0$ 开口向下，点离对称轴越远，纵坐标越小）"
          ],
          "why": "三个点有的在对称轴左边、有的在右边，比较到对称轴的距离比分别看增减性更直接。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore y_1<y_3<y_2$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 246.98\"><line x1=\"24\" y1=\"201.35\" x2=\"396\" y2=\"201.35\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"292.19\" y1=\"222.98\" x2=\"292.19\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M396,201.35 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M292.19,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"49.95,227.68 52.04,224.25 54.12,220.86 56.2,217.5 58.28,214.18 60.36,210.9 62.44,207.65 64.53,204.44 66.61,201.26 68.69,198.12 70.77,195.01 72.85,191.94 74.93,188.91 77.02,185.92 79.1,182.96 81.18,180.03 83.26,177.14 85.34,174.29 87.42,171.47 89.51,168.69 91.59,165.95 93.67,163.24 95.75,160.57 97.83,157.93 99.91,155.34 102,152.77 104.08,150.24 106.16,147.75 108.24,145.3 110.32,142.88 112.4,140.49 114.49,138.15 116.57,135.84 118.65,133.56 120.73,131.32 122.81,129.12 124.89,126.95 126.98,124.82 129.06,122.73 131.14,120.67 133.22,118.64 135.3,116.66 137.38,114.71 139.47,112.79 141.55,110.91 143.63,109.07 145.71,107.27 147.79,105.5 149.87,103.76 151.96,102.06 154.04,100.4 156.12,98.77 158.2,97.18 160.28,95.63 162.36,94.11 164.45,92.63 166.53,91.19 168.61,89.78 170.69,88.4 172.77,87.07 174.85,85.76 176.94,84.5 179.02,83.27 181.1,82.08 183.18,80.92 185.26,79.8 187.34,78.71 189.43,77.66 191.51,76.65 193.59,75.67 195.67,74.73 197.75,73.83 199.83,72.96 201.92,72.13 204,71.33 206.08,70.57 208.16,69.85 210.24,69.16 212.32,68.51 214.41,67.89 216.49,67.31 218.57,66.77 220.65,66.26 222.73,65.79 224.82,65.35 226.9,64.95 228.98,64.59 231.06,64.26 233.14,63.97 235.22,63.71 237.31,63.49 239.39,63.31 241.47,63.16 243.55,63.05 245.63,62.98 247.71,62.94 249.8,62.93 251.88,62.97 253.96,63.04 256.04,63.14 258.12,63.28 260.2,63.46 262.29,63.67 264.37,63.92 266.45,64.21 268.53,64.53 270.61,64.89 272.69,65.28 274.78,65.71 276.86,66.18 278.94,66.68 281.02,67.22 283.1,67.79 285.18,68.4 287.27,69.05 289.35,69.73 291.43,70.45 293.51,71.2 295.59,71.99 297.67,72.82 299.76,73.68 301.84,74.58 303.92,75.51 306,76.48 308.08,77.49 310.16,78.53 312.25,79.61 314.33,80.73 316.41,81.88 318.49,83.07 320.57,84.29 322.65,85.55 324.74,86.84 326.82,88.17 328.9,89.54 330.98,90.95 333.06,92.39 335.14,93.86 337.23,95.37 339.31,96.92 341.39,98.5 343.47,100.12 345.55,101.78 347.63,103.47 349.72,105.2 351.8,106.96 353.88,108.76 355.96,110.6 358.04,112.47 360.12,114.38 362.21,116.33 364.29,118.31 366.37,120.32 368.45,122.38 370.53,124.46 372.61,126.59 374.7,128.75 376.78,130.95 378.86,133.18 380.94,135.45 383.02,137.75\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"248.93\" y1=\"214.33\" x2=\"248.93\" y2=\"36.98\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"75.91\" y1=\"187.51\" x2=\"248.93\" y2=\"187.51\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"335.44\" y1=\"94.07\" x2=\"248.93\" y2=\"94.07\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"205.67\" y1=\"70.72\" x2=\"248.93\" y2=\"70.72\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"75.91\" y1=\"198.35\" x2=\"75.91\" y2=\"204.35\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"205.67\" y1=\"198.35\" x2=\"205.67\" y2=\"204.35\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"248.93\" y1=\"198.35\" x2=\"248.93\" y2=\"204.35\" stroke=\"#2563eb\" stroke-width=\"1.2\"/><line x1=\"335.44\" y1=\"198.35\" x2=\"335.44\" y2=\"204.35\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><text x=\"392\" y=\"219.35\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"300.19\" y=\"30\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"278.19\" y=\"217.35\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><text x=\"204\" y=\"40.98\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#2563eb\">x = -1</text><text x=\"158.42\" y=\"181.51\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">4</text><text x=\"302.19\" y=\"108.07\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#16a34a\">2</text><text x=\"223.3\" y=\"84.72\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">1</text><circle cx=\"75.91\" cy=\"187.51\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"59.91\" y=\"183.51\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">A</text><circle cx=\"205.67\" cy=\"70.72\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"189.67\" y=\"64.72\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">B</text><circle cx=\"335.44\" cy=\"94.07\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"342.44\" y=\"90.07\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">C</text><text x=\"71.91\" y=\"217.35\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-5</text><text x=\"201.67\" y=\"217.35\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-2</text><text x=\"253.93\" y=\"217.35\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">-1</text><text x=\"331.44\" y=\"217.35\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">1</text></svg>",
          "caption": "开口向下的抛物线关于直线 $x=-1$ 对称，三点到对称轴的距离分别是 $4$、$1$、$2$",
          "legend": [
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "对称轴，直线 $x=-1$"
            },
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "对称轴左侧点 $A$、$B$ 到对称轴的距离（$4$ 和 $1$）"
            },
            {
              "color": "#16a34a",
              "style": "dash",
              "label": "对称轴右侧点 $C$ 到对称轴的距离（$2$）"
            }
          ]
        }
      ],
      "check": "代入特殊值验一遍：取满足 $a<0$ 的 $a=-1$、$c=0$，得 $y=-x^2-2x$。代入得 $y_1=-(-5)^2-2\\times(-5)=-15$，$y_2=-(-2)^2-2\\times(-2)=0$，$y_3=-1^2-2\\times1=-3$。因为 $-15<-3<0$，所以 $y_1<y_3<y_2$。",
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "直接按横坐标 $-5<-2<1$ 排大小，没有看抛物线对称轴是 $x=-1$ 且在对称轴右侧下降。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "点 $B$ 离对称轴最近、点 $C$ 次之、点 $A$ 最远，开口向下所以 $y_1<y_3<y_2$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "把开口向下当成了开口向上（离对称轴越远越大），把大小顺序整个排反了。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "只按横坐标从大到小反排，忽略了点 $A$ 和点 $B$ 都在对称轴左侧、随 $x$ 增大而增大。"
        }
      ],
      "pitfalls": [
        "求对称轴时漏掉公式前面的负号，错算成 $x=1$，三点距离会错算成 $6$、$3$、$0$，导致错选 A。",
        "没有注意 $a<0$ 开口向下，误按“离对称轴越远函数值越大”排列，会错选 C。"
      ],
      "summary": "比较抛物线上几个点的纵坐标大小：先求对称轴，再算各点横坐标到对称轴的距离；$a<0$ 时距离越近越大，$a>0$ 时距离越远越大。"
    },
    "7": {
      "answer": "C",
      "knowledge": [
        {
          "name": "两角分别相等的两个三角形相似",
          "content": "如果两个三角形有两对角分别相等，那么这两个三角形相似。两条线段互相平行且与两条相交射线围成三角形时，用平行得同位角相等来证相似。"
        },
        {
          "name": "相似三角形对应高的比等于相似比",
          "content": "两个三角形相似时，对应边上的高的比等于对应边的比。已知点到两条平行边的距离（也就是高）求边长时用。"
        }
      ],
      "keys": [
        {
          "q": "铅笔 MN 始终与地面垂直",
          "m": "铅笔 $MN$ 和旗杆 $AB$ 都垂直于地面 $DB$，所以 $MN\\parallel AB$，可以得到相似三角形。",
          "at": [
            [
              1,
              "$\\because MN\\perp DB$，$AB\\perp DB$"
            ]
          ]
        },
        {
          "q": "DB = 50 m",
          "m": "$DB$ 是水平地面距离，等于眼睛 $C$ 到旗杆 $AB$ 的水平距离（高 $CE$）。",
          "at": [
            [
              2,
              "$\\therefore CE=DB=50$ m"
            ]
          ]
        },
        {
          "q": "小明的眼睛 C 到铅笔的距离为 0.6 m",
          "m": "$0.6$ m 是 $\\triangle CMN$ 中边 $MN$ 上的高 $CF$。",
          "at": [
            [
              2,
              "且由题意 $CF=0.6$ m"
            ]
          ]
        },
        {
          "q": "铅笔 MN 的长为 0.16 m",
          "m": "$MN$ 与要求的旗杆 $AB$ 是对应边。",
          "at": [
            [
              2,
              "$\\dfrac{0.16}{AB}=\\dfrac{0.6}{50}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "旗杆 AB 的高度",
          "m": "用对应高的比等于对应边的比列方程求 $AB$。"
        }
      ],
      "idea": "先由铅笔和旗杆都垂直于地面证明 $\\triangle CMN\\sim\\triangle CAB$，再作眼睛 $C$ 到旗杆的垂线段，把两个已知水平距离转化成两个三角形的高，列比例式求 $AB$。",
      "steps": [
        {
          "title": "证明 $\\triangle CMN$ 和 $\\triangle CAB$ 相似",
          "work": [
            "$\\because MN\\perp DB$，$AB\\perp DB$（铅笔和旗杆都与地面垂直）",
            "$\\therefore MN\\parallel AB$（垂直于同一条直线的两条直线平行）",
            "$\\therefore\\angle CMN=\\angle CAB$，$\\angle CNM=\\angle CBA$（两直线平行，同位角相等）",
            "$\\therefore\\triangle CMN\\sim\\triangle CAB$（两角分别相等的两个三角形相似，图中蓝色阴影为 $\\triangle CMN$）"
          ],
          "why": "两条视线 $CA$、$CB$ 和两条竖直线段 $MN$、$AB$ 构成“A 字形”相似。"
        },
        {
          "title": "作高，用相似比求 $AB$",
          "work": [
            "过点 $C$ 作 $CE\\perp AB$ 于点 $E$，交 $MN$ 于点 $F$（图中红色虚线）",
            "$\\because MN\\parallel AB$，$CE\\perp AB$",
            "$\\therefore CF\\perp MN$（两条平行线中，一条垂直于第三条直线，另一条也垂直于这条直线），即 $CF$ 是 $\\triangle CMN$ 边 $MN$ 上的高，$CE$ 是 $\\triangle CAB$ 边 $AB$ 上的高",
            "$\\because CD\\perp DB$，$AB\\perp DB$（题图给出 $\\angle CDB=\\angle ABD=90^\\circ$），$CE\\perp AB$",
            "$\\therefore$ 四边形 $CDBE$ 是矩形（有三个角是直角的四边形是矩形）",
            "$\\therefore CE=DB=50$ m（矩形的对边相等），且由题意 $CF=0.6$ m",
            "$\\because\\triangle CMN\\sim\\triangle CAB$",
            "$\\therefore\\dfrac{MN}{AB}=\\dfrac{CF}{CE}$（相似三角形对应高的比等于相似比）",
            "$\\dfrac{0.16}{AB}=\\dfrac{0.6}{50}$（代入 $MN=0.16$，$CF=0.6$，$CE=50$）",
            "$0.6AB=0.16\\times50=8$（交叉相乘）",
            "$AB=\\dfrac{8}{0.6}=\\dfrac{40}{3}$（m）（分子、分母先同乘 $10$ 得 $\\dfrac{80}{6}$，再约分）"
          ],
          "why": "题目给的 $0.6$ m 和 $50$ m 都是水平距离，作水平垂线段 $CE$ 正好把水平距离变成两个相似三角形的对应高。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$AB=\\dfrac{8}{0.6}=\\dfrac{40}{3}$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 430 256.3\"><polygon points=\"47.73,169.97 124.93,139.09 124.93,179.23\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><line x1=\"31.65\" y1=\"208.57\" x2=\"395.13\" y2=\"208.57\" stroke=\"#1f2937\" stroke-width=\"1.4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"47.73\" y1=\"169.97\" x2=\"47.73\" y2=\"208.57\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"369.4\" y1=\"41.3\" x2=\"369.4\" y2=\"208.57\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"124.93\" y1=\"139.09\" x2=\"124.93\" y2=\"179.23\" stroke=\"#2563eb\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"47.73\" y1=\"169.97\" x2=\"369.4\" y2=\"41.3\" stroke=\"#1f2937\" stroke-width=\"1.3\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"47.73\" y1=\"169.97\" x2=\"369.4\" y2=\"208.57\" stroke=\"#1f2937\" stroke-width=\"1.3\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"47.73\" y1=\"169.97\" x2=\"369.4\" y2=\"169.97\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"47.73,200.57 55.73,200.57 55.73,208.57\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"369.4,200.57 361.4,200.57 361.4,208.57\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"116.93,169.97 116.93,161.97 124.93,161.97\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"361.4,169.97 361.4,161.97 369.4,161.97\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"369.4\" cy=\"41.3\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"375.4\" y=\"45.3\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"369.4\" cy=\"208.57\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"375.4\" y=\"223.57\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"47.73\" cy=\"169.97\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"31.73\" y=\"173.97\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"47.73\" cy=\"208.57\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"33.73\" y=\"223.57\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"124.93\" cy=\"139.09\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"114.93\" y=\"129.09\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">M</text><circle cx=\"124.93\" cy=\"179.23\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"116.93\" y=\"195.23\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">N</text><circle cx=\"124.93\" cy=\"169.97\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"132.93\" y=\"161.97\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">F</text><circle cx=\"369.4\" cy=\"169.97\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"375.4\" y=\"173.97\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">E</text></svg>",
          "caption": "过眼睛 $C$ 作水平垂线段 $CE\\perp AB$ 交 $MN$ 于点 $F$（示意图）",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "水平高 $CF=0.6$ m、$CE=DB=50$ m"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "$\\triangle CMN$，与 $\\triangle CAB$ 相似"
            }
          ]
        }
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "若 $AB=15$ m，则 $\\dfrac{0.16}{15}\\ne\\dfrac{0.6}{50}$；把 $0.16$ 错看成 $0.18$ 才会算得 $15$ m。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "把铅笔长 $0.16$ m 错算成 $0.2$ m，才会得到 $\\dfrac{0.2\\times50}{0.6}=\\dfrac{50}{3}$ m。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "由 $\\dfrac{0.16}{AB}=\\dfrac{0.6}{50}$ 解得 $AB=\\dfrac{40}{3}$ m。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "$14$ m 与 $\\dfrac{40}{3}\\approx13.33$ m 不相等，不满足对应高的比等于相似比。"
        }
      ],
      "pitfalls": [
        "小数计算 $0.16\\times50\\div0.6$ 时点错小数点，先化成分数 $\\dfrac{8}{0.6}=\\dfrac{80}{6}=\\dfrac{40}{3}$ 更不容易出错。"
      ],
      "summary": "眼睛、标尺、物体共线的测高题：先由平行证两个三角形相似，再用“标尺长比物体高等于两个水平距离之比”列式求解。"
    },
    "8": {
      "answer": "C",
      "knowledge": [
        {
          "name": "二次函数与一次函数图像特征",
          "content": "抛物线 $y=ax^2+bx$ 常数项为 $0$，必过原点 $(0,0)$；$a>0$ 开口向上，$a<0$ 开口向下；对称轴 $x=-\\dfrac{b}{2a}$。直线 $y=bx-a$ 中，$b>0$ 时从左往右上升，$b<0$ 时从左往右下降；与 $y$ 轴交于 $(0,-a)$。"
        },
        {
          "name": "两个函数图像的交点与方程的解",
          "content": "两个函数图像交点的横坐标，就是把两个函数表达式连成等式后所得方程的实数解。方程没有实数解时，两个图像没有交点。"
        }
      ],
      "keys": [
        {
          "q": "二次函数 y = ax² + bx",
          "m": "式子没有常数项（$x=0$ 时 $y=0$），所以抛物线一定经过原点 $(0,0)$。",
          "at": [
            [
              1,
              "当 $x=0$ 时，$y=0$，所以抛物线 $y=ax^2+bx$ 一定经过原点 $(0,0)$"
            ]
          ]
        },
        {
          "q": "一次函数 y = bx - a",
          "m": "一次项系数是 $b$，与 $y$ 轴交点的纵坐标是 $-a$，和抛物线共用 $a$、$b$，可以联立看有没有交点。",
          "at": [
            [
              1,
              "联立两个函数表达式：$ax^2+bx=bx-a$"
            ],
            [
              2,
              "直线 $y=bx-a$ 与 $y$ 轴交于点 $(0,-a)$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "图像可能是",
          "m": "同时满足“过原点”“无交点”“$a$、$b$ 符号一致”三个条件。"
        }
      ],
      "idea": "先用“抛物线过原点”和“联立方程看交点”快速排除两个选项，再核对剩下选项中 $a$、$b$ 的符号是否一致。",
      "steps": [
        {
          "title": "查过原点与交点个数，排除图 D 和图 B",
          "work": [
            "在 $y=ax^2+bx$ 中，当 $x=0$ 时，$y=0$，所以抛物线 $y=ax^2+bx$ 一定经过原点 $(0,0)$",
            "图 D 中抛物线与 $y$ 轴交在原点上方，不经过原点，所以图 D 不可能",
            "联立两个函数表达式：$ax^2+bx=bx-a$",
            "$ax^2=-a$（两边都减 $bx$）",
            "$\\because a\\ne0$（二次函数二次项系数不为 $0$）",
            "$\\therefore x^2=-1$（两边都除以 $a$）",
            "$\\because$ 任何实数的平方都不可能是负数，$x^2=-1$ 没有实数解",
            "$\\therefore$ 抛物线与直线没有交点",
            "图 B 中抛物线与直线有两个交点，所以图 B 不可能"
          ],
          "why": "图 B 里抛物线和直线的 $a$、$b$ 符号其实都对得上，光看符号容易误判，联立方程发现“无交点”就能立刻排除图 B。"
        },
        {
          "title": "核对图 A 与图 C 中 $a$、$b$ 的符号",
          "work": [
            "直线 $y=bx-a$ 与 $y$ 轴交于点 $(0,-a)$",
            "看图 A：抛物线开口向上得 $a>0$，对称轴在 $y$ 轴右侧得 $-\\dfrac{b}{2a}>0$，因为 $a>0$，所以 $b<0$；但图 A 中直线从左往右上升，要求 $b>0$，符号矛盾，图 A 不可能",
            "看图 C：抛物线经过原点、开口向上得 $a>0$，对称轴在 $y$ 轴右侧得 $b<0$；直线从左往右下降得 $b<0$，与 $y$ 轴交在负半轴得 $-a<0$ 即 $a>0$，且抛物线与直线没有交点，全部吻合",
            "$\\therefore$ 选 C"
          ],
          "why": "同一个字母 $a$ 或 $b$ 在两个函数里表示同一个数，从抛物线和直线读出的正负号必须一致。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore$ 选 C"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "抛物线开口向上且对称轴在右侧要求 $b<0$，但直线从左往右上升要求 $b>0$，符号矛盾。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "虽然 $a<0$、$b<0$ 在两个图像上都对得上，但方程 $ax^2+bx=bx-a$ 无实数解，两图像不能相交，图 B 中直线与抛物线相交了。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "抛物线过原点，两图像均满足 $a>0$、$b<0$，且两图像没有交点。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "图 D 中的抛物线交 $y$ 轴于正半轴，不经过原点 $(0,0)$，与 $y=ax^2+bx$ 矛盾。"
        }
      ],
      "pitfalls": [
        "只核对 $a$、$b$ 的正负号而不查两图像有没有交点，看到图 B 的 $a<0$、$b<0$ 一致就会误选 B。",
        "看图 D 时没有仔细看原点，误以为抛物线过原点。"
      ],
      "summary": "判断两个共用字母的函数图像：一查特殊点（是否过原点），二查系数正负号是否一致，三联立方程查交点个数。"
    },
    "9": {
      "answer": "A",
      "knowledge": [
        {
          "name": "平行四边形的性质",
          "content": "平行四边形的对边平行且相等。题目给出平行四边形求线段比时，常用对边平行构造相似三角形，用对边相等代换线段长。"
        },
        {
          "name": "两角分别相等的两个三角形相似",
          "content": "两条平行线和两条相交直线围成“8 字形”三角形时，两对内错角分别相等，这两个三角形相似，对应边成比例。"
        }
      ],
      "keys": [
        {
          "q": "在 ▱ABCD 中",
          "m": "$AD\\parallel BC$ 且 $AD=BC$，延长 $BG$ 与 $AD$ 的延长线相交于点 $H$ 就能得到两组相似三角形。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是平行四边形"
            ],
            [
              2,
              "$\\because AD=BC$"
            ]
          ]
        },
        {
          "q": "E 是 BC 的中点",
          "m": "$BC=2BE$，结合 $AD=BC$ 就能把 $AD$ 也表示成 $2BE$。",
          "at": [
            [
              2,
              "$\\because E$ 是 $BC$ 的中点"
            ]
          ]
        },
        {
          "q": "AF/EF = 3",
          "m": "在 $\\triangle AFH$ 和 $\\triangle EFB$ 中，$AF$ 与 $EF$ 这组对应边的比是 $3$，能推出 $AH=3BE$。",
          "at": [
            [
              1,
              "$\\therefore\\dfrac{AH}{BE}=\\dfrac{AF}{EF}=3$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "DG/CG 的值",
          "m": "$DG$ 和 $CG$ 在 $CD$ 上，把 $DG$ 与 $CG$ 的比转化成平行边 $DH$ 与 $BC$ 的比。"
        }
      ],
      "idea": "延长 $BG$ 交 $AD$ 的延长线于点 $H$，先用第一组“8 字形”相似算出 $AH=3BE$，减去 $AD=2BE$ 得 $DH=BE$，再用第二组“8 字形”相似求出 $DG:CG$。",
      "steps": [
        {
          "title": "作延长线，证第一组相似求 $AH$",
          "work": [
            "延长 $BG$ 交 $AD$ 的延长线于点 $H$（图中红色虚线）",
            "$\\because$ 四边形 $ABCD$ 是平行四边形",
            "$\\therefore AD\\parallel BC$，$AD=BC$（平行四边形的对边平行且相等）",
            "$\\therefore AH\\parallel BE$（点 $H$ 在 $AD$ 的延长线上，点 $E$ 在 $BC$ 上）",
            "$\\therefore\\angle HAF=\\angle BEF$，$\\angle AHF=\\angle EBF$（两直线平行，内错角相等）",
            "$\\therefore\\triangle AFH\\sim\\triangle EFB$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{AH}{BE}=\\dfrac{AF}{EF}=3$（相似三角形的对应边成比例）",
            "$\\therefore AH=3BE$（两边都乘 $BE$）"
          ],
          "why": "已知比值 $\\dfrac{AF}{EF}=3$ 缺少对应的平行底边，延长 $BG$ 和 $AD$ 相交于 $H$，就凑出了以 $AH$ 和 $BE$ 为底边的相似三角形。"
        },
        {
          "title": "用 $BE$ 表示 $BC$ 和 $DH$",
          "work": [
            "$\\because E$ 是 $BC$ 的中点",
            "$\\therefore BC=2BE$（线段中点的定义）",
            "$\\because AD=BC$",
            "$\\therefore AD=2BE$",
            "$\\because$ 点 $H$ 在 $AD$ 的延长线上",
            "$\\therefore DH=AH-AD=3BE-2BE=BE$"
          ],
          "why": "把 $AD$、$BC$、$AH$ 全换成 $BE$ 的倍数，就能算出 $DH$ 是 $BE$ 的几倍。"
        },
        {
          "title": "证第二组相似求 $\\dfrac{DG}{CG}$",
          "work": [
            "$\\because DH\\parallel BC$",
            "$\\therefore\\angle HDG=\\angle BCG$，$\\angle DHG=\\angle CBG$（两直线平行，内错角相等）",
            "$\\therefore\\triangle DGH\\sim\\triangle CGB$（图中红色与蓝色阴影三角形，两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{DG}{CG}=\\dfrac{DH}{BC}$（相似三角形的对应边成比例）",
            "$\\therefore\\dfrac{DG}{CG}=\\dfrac{BE}{2BE}=\\dfrac{1}{2}$"
          ],
          "why": "要求的 $DG$ 和 $CG$ 正好是 $\\triangle DGH$ 和 $\\triangle CGB$ 的一组对应边。"
        }
      ],
      "crux": 1,
      "end": [
        3,
        "$\\therefore\\dfrac{DG}{CG}=\\dfrac{BE}{2BE}=\\dfrac{1}{2}$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 430 263.32\"><polygon points=\"285.18,52.7 264.71,105.34 372.91,52.7\" fill=\"#e11d48\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"223.77,210.61 264.71,105.34 48.32,210.61\" fill=\"#2563eb\" fill-opacity=\"0.13\" stroke=\"none\"/><polygon points=\"109.73,52.7 48.32,210.61 223.77,210.61 285.18,52.7\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"109.73\" y1=\"52.7\" x2=\"136.05\" y2=\"210.61\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"48.32\" y1=\"210.61\" x2=\"264.71\" y2=\"105.34\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"285.18\" y1=\"52.7\" x2=\"372.91\" y2=\"52.7\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"264.71\" y1=\"105.34\" x2=\"372.91\" y2=\"52.7\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"109.73\" cy=\"52.7\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"99.73\" y=\"44.7\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"48.32\" cy=\"210.61\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"32.32\" y=\"224.61\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"223.77\" cy=\"210.61\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"228.77\" y=\"224.61\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"285.18\" cy=\"52.7\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"279.18\" y=\"43.7\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"136.05\" cy=\"210.61\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"131.05\" y=\"226.61\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"129.47\" cy=\"171.14\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"111.47\" y=\"168.14\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"264.71\" cy=\"105.34\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"271.71\" y=\"115.34\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><circle cx=\"372.91\" cy=\"52.7\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"378.91\" y=\"46.7\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">H</text></svg>",
          "caption": "延长 $BG$ 交 $AD$ 的延长线于点 $H$，构造两组相似三角形",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "延长线 $DH$ 与 $GH$"
            },
            {
              "color": "#e11d48",
              "style": "fill",
              "label": "$\\triangle DGH$"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "$\\triangle CGB$，与 $\\triangle DGH$ 相似"
            }
          ]
        }
      ],
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "算出 $DH=BE$、$BC=2BE$，由 $\\triangle DGH\\sim\\triangle CGB$ 得 $\\dfrac{DG}{CG}=\\dfrac{1}{2}$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "把要求的比 $\\dfrac{DG}{CG}$ 写反成了 $\\dfrac{CG}{DG}$，才会算出 $2$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "误把 $CG$ 与整条边 $CD$ 的比 $\\dfrac{2}{3}$ 当成了 $\\dfrac{DG}{CG}$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "误把 $DH$ 算成 $3BE$、$AH+AD$ 算成 $5BE$，才会凑出 $\\dfrac{3}{5}$。"
        }
      ],
      "pitfalls": [
        "没有延长 $BG$ 和 $AD$，直接在平行四边形内部找相似会发现 $DG$、$CG$ 找不到现成的相似三角形。",
        "最后把 $\\dfrac{DG}{CG}$ 写反成 $\\dfrac{CG}{DG}=2$，错选 B。"
      ],
      "summary": "平行四边形里求线段比值：延长交线与对边的延长线相交，借助对边平行连续构造两组“8 字形”相似，把所有线段换成同一段的倍数。"
    },
    "10": {
      "answer": "A",
      "knowledge": [
        {
          "name": "二次函数系数之间的关系",
          "content": "已知抛物线 $y=ax^2+bx+c$（$a\\ne0$）的对称轴和图像上一点的坐标，可以把 $b$ 和 $c$ 都用 $a$ 表示出来，再把多个字母的式子化简成只含 $a$ 的式子来判断正负或范围。"
        },
        {
          "name": "抛物线的对称性与判别式",
          "content": "关于对称轴对称的两个点纵坐标相等；抛物线与 $x$ 轴有两个不同的交点时，一元二次方程 $ax^2+bx+c=0$ 有两个不相等的实数根，判别式 $b^2-4ac>0$。"
        }
      ],
      "keys": [
        {
          "q": "开口向上",
          "src": "题图",
          "m": "开口向上说明二次项系数 $a>0$。",
          "at": [
            [
              1,
              "$\\because$ 抛物线开口向上，$\\therefore a>0$"
            ]
          ]
        },
        {
          "q": "与 x 轴交于点 A(-1, 0)",
          "m": "把 $x=-1$、$y=0$ 代入可得 $a-b+c=0$，还能对称出另一个交点 $(3,0)$。",
          "at": [
            [
              1,
              "$\\therefore a\\times(-1)^2+b\\times(-1)+c=0$"
            ],
            [
              3,
              "点 $A(-1,0)$ 关于直线 $x=1$ 的对称点是 $(3,0)$"
            ]
          ]
        },
        {
          "q": "与 y 轴的交点 B 在 (0, -2) 和 (0, -1) 之间（不包括这两点）",
          "m": "交点 $B$ 的纵坐标就是 $c$，所以 $-2<c<-1$。",
          "at": [
            [
              2,
              "$\\because-2<c<-1<0$"
            ],
            [
              4,
              "$\\because-2<c<-1$"
            ]
          ]
        },
        {
          "q": "对称轴为直线 x = 1",
          "m": "由 $-\\dfrac{b}{2a}=1$ 得 $b=-2a$，且 $x=0$ 与 $x=2$ 关于直线 $x=1$ 对称。",
          "at": [
            [
              1,
              "$\\therefore-\\dfrac{b}{2a}=1$"
            ],
            [
              2,
              "$\\because x=0$ 与 $x=2$ 关于直线 $x=1$ 对称"
            ]
          ]
        },
        {
          "goal": true,
          "q": "正确结论有",
          "m": "把①②③④逐个用 $a$ 或图像性质判断出来。"
        }
      ],
      "idea": "先由对称轴和点 $A(-1,0)$ 把 $b$ 和 $c$ 都用 $a$ 表示，再用对称性看①、用判别式看②、作差看③、由 $-2<c<-1$ 求出 $a$ 的准确范围看④。",
      "steps": [
        {
          "title": "把 $b$ 和 $c$ 都用 $a$ 表示",
          "work": [
            "$\\because$ 抛物线开口向上，$\\therefore a>0$",
            "$\\because$ 对称轴是直线 $x=1$（图中蓝色虚线）",
            "$\\therefore-\\dfrac{b}{2a}=1$（对称轴公式）",
            "$\\therefore b=-2a$（两边都乘 $-2a$）",
            "$\\because$ 抛物线经过点 $A(-1,0)$",
            "$\\therefore a\\times(-1)^2+b\\times(-1)+c=0$",
            "$a-b+c=0$",
            "$a-(-2a)+c=0$（把 $b=-2a$ 代入）",
            "$3a+c=0$，即 $c=-3a$"
          ],
          "why": "把 $b$、$c$ 统一换成 $a$ 的式子后，后面四个结论都能变成只含 $a$ 的式子。"
        },
        {
          "title": "判断结论①和③",
          "work": [
            "结论①：当 $x=2$ 时，$y=4a+2b+c$；当 $x=0$ 时，$y=c$",
            "$\\because x=0$ 与 $x=2$ 关于直线 $x=1$ 对称（图中绿色虚线）",
            "$\\therefore 4a+2b+c=c$（关于对称轴对称的两个点，纵坐标相等）",
            "$\\because-2<c<-1<0$",
            "$\\therefore 4a+2b+c<0$，结论①正确",
            "结论③：$b-c=-2a-(-3a)=-2a+3a=a$",
            "$\\because a>0$",
            "$\\therefore b-c>0$，即 $b>c$，结论③正确"
          ],
          "why": "判断 $4a+2b+c$ 就是看 $x=2$ 时的函数值；比较 $b$ 与 $c$ 的大小，作差 $b-c$ 最清楚。"
        },
        {
          "title": "判断结论②",
          "work": [
            "点 $A(-1,0)$ 关于直线 $x=1$ 的对称点是 $(3,0)$（图中蓝色点）",
            "$\\therefore$ 抛物线与 $x$ 轴有两个不同的交点 $(-1,0)$ 和 $(3,0)$",
            "$\\therefore$ 方程 $ax^2+bx+c=0$ 有两个不相等的实数根，得 $b^2-4ac>0$",
            "$\\because a>0$",
            "$\\therefore-4a<0$",
            "$\\therefore b^2-4ac>0>-4a$，结论②正确"
          ],
          "why": "$b^2-4ac$ 是根的判别式，只要抛物线与 $x$ 轴有两个交点，$b^2-4ac$ 就是正数，一定大于负数 $-4a$。"
        },
        {
          "title": "求 $a$ 的准确范围，判断结论④",
          "work": [
            "$\\because-2<c<-1$（图中点 $B$ 落在 $y$ 轴红色刻度 $-2$ 与 $-1$ 之间），且 $c=-3a$",
            "$\\therefore-2<-3a<-1$",
            "$\\therefore\\dfrac{1}{3}<a<\\dfrac{2}{3}$（不等式三边同除以负数 $-3$，不等号方向改变）",
            "$a$ 的准确取值范围是 $\\dfrac{1}{3}<a<\\dfrac{2}{3}$，上界应为 $\\dfrac{2}{3}$ 而不是 $1$",
            "按准确取值范围判断，结论④错误，正确结论是①②③，选 A"
          ],
          "why": "把 $c=-3a$ 代入 $-2<c<-1$ 就能立刻解出 $a$ 的范围（关于结论④的严谨逻辑辨析见上方“题目说明”）。"
        }
      ],
      "crux": 1,
      "end": [
        4,
        "选 A"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 287.39\"><line x1=\"24\" y1=\"105.74\" x2=\"386\" y2=\"105.74\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"140.77\" y1=\"263.39\" x2=\"140.77\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M386,105.74 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M140.77,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"38.6,1.74 40.6,7.22 42.61,12.64 44.62,17.99 46.63,23.27 48.63,28.47 50.64,33.61 52.65,38.69 54.65,43.69 56.66,48.62 58.67,53.48 60.67,58.28 62.68,63.01 64.69,67.66 66.7,72.25 68.7,76.77 70.71,81.22 72.72,85.6 74.72,89.91 76.73,94.16 78.74,98.33 80.74,102.43 82.75,106.47 84.76,110.44 86.77,114.34 88.77,118.16 90.78,121.92 92.79,125.62 94.79,129.24 96.8,132.79 98.81,136.28 100.82,139.69 102.82,143.04 104.83,146.31 106.84,149.52 108.84,152.66 110.85,155.73 112.86,158.73 114.86,161.66 116.87,164.53 118.88,167.32 120.89,170.05 122.89,172.7 124.9,175.29 126.91,177.81 128.91,180.26 130.92,182.64 132.93,184.95 134.94,187.19 136.94,189.37 138.95,191.47 140.96,193.5 142.96,195.47 144.97,197.37 146.98,199.2 148.98,200.96 150.99,202.65 153,204.27 155.01,205.82 157.01,207.3 159.02,208.72 161.03,210.06 163.03,211.34 165.04,212.55 167.05,213.69 169.06,214.75 171.06,215.75 173.07,216.69 175.08,217.55 177.08,218.34 179.09,219.07 181.1,219.72 183.1,220.31 185.11,220.83 187.12,221.27 189.13,221.65 191.13,221.96 193.14,222.21 195.15,222.38 197.15,222.48 199.16,222.52 201.17,222.48 203.18,222.38 205.18,222.21 207.19,221.96 209.2,221.65 211.2,221.27 213.21,220.83 215.22,220.31 217.22,219.72 219.23,219.07 221.24,218.34 223.25,217.55 225.25,216.69 227.26,215.75 229.27,214.75 231.27,213.69 233.28,212.55 235.29,211.34 237.3,210.06 239.3,208.72 241.31,207.3 243.32,205.82 245.32,204.27 247.33,202.65 249.34,200.96 251.34,199.2 253.35,197.37 255.36,195.47 257.37,193.5 259.37,191.47 261.38,189.37 263.39,187.19 265.39,184.95 267.4,182.64 269.41,180.26 271.42,177.81 273.42,175.29 275.43,172.7 277.44,170.05 279.44,167.32 281.45,164.53 283.46,161.66 285.46,158.73 287.47,155.73 289.48,152.66 291.49,149.52 293.49,146.31 295.5,143.04 297.51,139.69 299.51,136.28 301.52,132.79 303.53,129.24 305.54,125.62 307.54,121.92 309.55,118.16 311.56,114.34 313.56,110.44 315.57,106.47 317.58,102.43 319.58,98.33 321.59,94.16 323.6,89.91 325.61,85.6 327.61,81.22 329.62,76.77 331.63,72.25 333.63,67.66 335.64,63.01 337.65,58.28 339.66,53.48 341.66,48.62 343.67,43.69 345.68,38.69 347.68,33.61 349.69,28.47 351.7,23.27 353.7,17.99 355.71,12.64 357.72,7.22 359.73,1.74\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"199.16\" y1=\"251.71\" x2=\"199.16\" y2=\"41.52\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"140.77\" y1=\"193.32\" x2=\"257.55\" y2=\"193.32\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"82.39\" y1=\"102.74\" x2=\"82.39\" y2=\"108.74\" stroke=\"#2563eb\" stroke-width=\"1.2\"/><line x1=\"315.94\" y1=\"102.74\" x2=\"315.94\" y2=\"108.74\" stroke=\"#2563eb\" stroke-width=\"1.2\"/><line x1=\"199.16\" y1=\"102.74\" x2=\"199.16\" y2=\"108.74\" stroke=\"#2563eb\" stroke-width=\"1.2\"/><line x1=\"257.55\" y1=\"102.74\" x2=\"257.55\" y2=\"108.74\" stroke=\"#16a34a\" stroke-width=\"1.2\"/><line x1=\"137.77\" y1=\"164.13\" x2=\"143.77\" y2=\"164.13\" stroke=\"#e11d48\" stroke-width=\"1.2\"/><line x1=\"137.77\" y1=\"222.52\" x2=\"143.77\" y2=\"222.52\" stroke=\"#e11d48\" stroke-width=\"1.2\"/><text x=\"382\" y=\"123.74\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"148.77\" y=\"30\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"126.77\" y=\"121.74\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><text x=\"205.16\" y=\"48.44\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#2563eb\">x = 1</text><circle cx=\"82.39\" cy=\"105.74\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"62.39\" y=\"97.74\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">A</text><text x=\"64.39\" y=\"121.74\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">-1</text><circle cx=\"315.94\" cy=\"105.74\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"321.94\" y=\"121.74\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">3</text><text x=\"204.16\" y=\"121.74\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">1</text><text x=\"253.55\" y=\"121.74\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#16a34a\">2</text><text x=\"147\" y=\"168.13\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">-1</text><text x=\"118.77\" y=\"226.52\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">-2</text><circle cx=\"140.77\" cy=\"193.32\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"122.77\" y=\"197.32\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">B</text><circle cx=\"257.55\" cy=\"193.32\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"265.55\" y=\"199.32\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#16a34a\">(2, c)</text></svg>",
          "caption": "以 $a=0.5$ 为例画出的抛物线图像，点 $(2,c)$ 与点 $B(0,c)$ 关于直线 $x=1$ 对称",
          "legend": [
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "对称轴直线 $x=1$ 及与 $x$ 轴的两个交点 $(-1,0)$、$(3,0)$"
            },
            {
              "color": "#16a34a",
              "style": "dash",
              "label": "点 $B(0,c)$ 与对称点 $(2,c)$，纵坐标相等（结论①）"
            },
            {
              "color": "#e11d48",
              "style": "mark",
              "label": "$y$ 轴上的 $-1$ 与 $-2$，夹住交点 $B(0,c)$"
            }
          ]
        }
      ],
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "①②③正确，由 $-2<-3a<-1$ 得 $a$ 的准确范围是 $\\dfrac{1}{3}<a<\\dfrac{2}{3}$，本题将④判错。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "漏掉了正确的结论③（$b-c=a>0$），且把④算成了准确范围。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "漏掉了正确的结论①（$4a+2b+c=c<0$），且把④算成了准确范围。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "把结论④当成了 $a$ 的准确取值范围，没有算出上界应为 $\\dfrac{2}{3}$。"
        }
      ],
      "pitfalls": [
        "解 $-2<-3a<-1$ 时，两边同除以 $-3$ 忘记改变不等号方向，会写出无意义的式子或算错边界。",
        "判断③时看到 $b<0$、$c<0$ 就以为比不出大小，必须用 $b=-2a$、$c=-3a$ 作差才能比出来。"
      ],
      "summary": "抛物线结论判断题：先利用对称轴和已知点把 $b$、$c$ 都换成含 $a$ 的式子，再结合对称性、判别式和给定范围逐条验证。",
      "stemIssue": "由 $-2<c<-1$ 与 $c=-3a$ 推出 $a$ 的准确范围是 $\\dfrac{1}{3}<a<\\dfrac{2}{3}$。严格按不等式是否成立来看，因为 $\\dfrac{2}{3}<1$，凡是满足 $\\dfrac{1}{3}<a<\\dfrac{2}{3}$ 的 $a$ 一定也满足 $\\dfrac{1}{3}<a<1$，所以结论④作为不等式本身是成立的（四个结论都成立，对应 D）。本题将结论④理解为“$a$ 的准确取值范围是 $\\dfrac{1}{3}<a<1$”，因上界应为 $\\dfrac{2}{3}$ 而判为不成立，本题答案取 A。"
    },
    "11": {
      "answer": "$\\dfrac{2}{5}$",
      "knowledge": [
        {
          "name": "设 $k$ 法求比例式的值",
          "content": "遇到几个比相等时，设这几个比的比值都等于 $k$（$k\\ne0$），把每个字母都用 $k$ 表示，再代入所求分式约去 $k$。已知两个或几个字母的比、求分子和分母次数相同的分式的值时用。"
        }
      ],
      "keys": [
        {
          "q": "a/2 = b/3",
          "m": "设这两个比都等于 $k$（$k\\ne0$），得 $a=2k$，$b=3k$。",
          "at": [
            [
              1,
              "设 $\\dfrac{a}{2}=\\dfrac{b}{3}=k$（$k\\ne0$）"
            ]
          ]
        },
        {
          "goal": true,
          "q": "a/(a + b) 的值",
          "m": "把 $a=2k$、$b=3k$ 代入分子和分母，约去 $k$。"
        }
      ],
      "idea": "设比值为 $k$，把 $a$、$b$ 都用 $k$ 表示后代入分式约分。",
      "steps": [
        {
          "title": "设 $k$ 代入并约分",
          "work": [
            "设 $\\dfrac{a}{2}=\\dfrac{b}{3}=k$（$k\\ne0$）",
            "$\\therefore a=2k$，$b=3k$（$\\dfrac{a}{2}=k$ 两边同乘 $2$，$\\dfrac{b}{3}=k$ 两边同乘 $3$）",
            "$\\dfrac{a}{a+b}=\\dfrac{2k}{2k+3k}$（代入 $a=2k$，$b=3k$）",
            "$=\\dfrac{2k}{5k}$（合并分母中的同类项）",
            "$=\\dfrac{2}{5}$（分子、分母约去 $k$）"
          ],
          "why": "题目没给 $a$、$b$ 具体是多少，用同一个字母 $k$ 表示后，分子分母里的 $k$ 刚好可以约掉。"
        }
      ],
      "end": [
        1,
        "$=\\dfrac{2}{5}$"
      ],
      "check": "取具体数值 $a=2$、$b=3$，满足 $\\dfrac{2}{2}=\\dfrac{3}{3}=1$，代入得 $\\dfrac{2}{2+3}=\\dfrac{2}{5}$，正确。",
      "pitfalls": [
        "把 $a=2k$、$b=3k$ 弄反成 $a=3k$、$b=2k$，会错算出 $\\dfrac{3}{5}$。"
      ],
      "summary": "已知比值求分式的值：设相等的比等于 $k$，把各字母写成 $k$ 的倍数代入约分。"
    },
    "12": {
      "answer": "$-1$",
      "knowledge": [
        {
          "name": "二次函数的定义",
          "content": "形如 $y=ax^2+bx+c$（$a$、$b$、$c$ 是常数，且 $a\\ne0$）的函数叫二次函数。判定一个含参数的函数是二次函数时，必须同时满足两个条件：① 未知数 $x$ 的最高次数等于 $2$；② 二次项系数不等于 $0$。"
        }
      ],
      "keys": [
        {
          "q": "m - 1",
          "m": "$m-1$ 是 $x^{m^2+1}$ 的系数，二次函数要求二次项系数不能等于 $0$，即 $m-1\\ne0$。",
          "at": [
            [
              1,
              "$m-1\\ne0$"
            ]
          ]
        },
        {
          "q": "m²+1",
          "m": "$m^2+1$ 是 $x$ 的指数，二次函数要求最高次数是 $2$，即 $m^2+1=2$。",
          "at": [
            [
              1,
              "$m^2+1=2$"
            ]
          ]
        },
        {
          "q": "是二次函数",
          "m": "次数等于 $2$ 且系数不为 $0$，两个条件缺一不可。",
          "at": [
            [
              1,
              "由二次函数的定义，必须同时满足两个条件"
            ]
          ]
        },
        {
          "goal": true,
          "q": "m =",
          "m": "解方程并舍去使二次项系数为 $0$ 的值。"
        }
      ],
      "idea": "同时列“指数等于 $2$”和“二次项系数不为 $0$”两个条件，解出 $m$ 后舍去不合条件的值。",
      "steps": [
        {
          "title": "列条件并求 $m$",
          "work": [
            "由二次函数的定义，必须同时满足两个条件：",
            "$m^2+1=2$（最高次数是 $2$）且 $m-1\\ne0$（二次项系数不能为 $0$）",
            "由 $m^2+1=2$ 得 $m^2=1$（移项）",
            "$m=1$ 或 $m=-1$（$1$ 的平方根是 $1$ 和 $-1$）",
            "由 $m-1\\ne0$ 得 $m\\ne1$",
            "$\\therefore m=-1$（$m=1$ 使二次项系数为 $0$，舍去）"
          ],
          "why": "如果 $m=1$，二次项系数 $m-1$ 变成 $0$，函数就退化成一次函数 $y=3x-2$，不再是二次函数。"
        }
      ],
      "end": [
        1,
        "$\\therefore m=-1$"
      ],
      "check": "把 $m=-1$ 代回原式：$y=(-1-1)x^{(-1)^2+1}+3x-2=-2x^2+3x-2$，二次项系数 $-2\\ne0$，次数是 $2$，确实是二次函数。",
      "pitfalls": [
        "只解 $m^2+1=2$ 就填 $\\pm1$，忘记检验二次项系数 $m-1\\ne0$ 舍去 $m=1$。"
      ],
      "summary": "由二次函数定义求字母的值：先让最高次数等于 $2$，再检查二次项系数不等于 $0$，缺一不可。"
    },
    "13": {
      "answer": "$8\\sqrt{5}-8$",
      "knowledge": [
        {
          "name": "黄金分割与黄金比",
          "content": "把一条线段分成两部分，使较长部分与全长的比等于较短部分与较长部分的比，这个比值叫黄金比，等于 $\\dfrac{\\sqrt{5}-1}{2}$。已知其中一段求另一段或全长时，按这个比值列方程即可。"
        }
      ],
      "keys": [
        {
          "q": "扇面高度（AB）与扇柄长度（AC）之比就符合黄金比",
          "m": "即 $\\dfrac{AB}{AC}=\\dfrac{\\sqrt{5}-1}{2}$，已知 $AB$ 就能先算出全长 $AC$。",
          "at": [
            [
              1,
              "$\\dfrac{AB}{AC}=\\dfrac{\\sqrt{5}-1}{2}$"
            ]
          ]
        },
        {
          "q": "点 $B$ 在线段 $AC$ 上",
          "src": "题图",
          "m": "$AC=AB+BC$，算出 $AC$ 后减去 $AB$ 就是 $BC$。",
          "at": [
            [
              2,
              "$\\because$ 题图中点 $B$ 在线段 $AC$ 上"
            ]
          ]
        },
        {
          "q": "AB = 16 cm",
          "m": "把 $AB=16$ 代入比例式求出 $AC$。",
          "at": [
            [
              1,
              "$\\dfrac{16}{AC}=\\dfrac{\\sqrt{5}-1}{2}$"
            ]
          ]
        },
        {
          "q": "结果保留根号",
          "m": "分母有理化后保留 $\\sqrt{5}$，不要写成小数。",
          "at": [
            [
              2,
              "$\\therefore BC=AC-AB=(8\\sqrt{5}+8)-16=8\\sqrt{5}-8$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "BC =",
          "m": "先求 $AC$ 再减 $AB$ 得到 $BC$。"
        }
      ],
      "idea": "先由黄金比 $\\dfrac{AB}{AC}=\\dfrac{\\sqrt{5}-1}{2}$ 求出 $AC$ 并分母有理化，再用 $BC=AC-AB$ 算出 $BC$。",
      "steps": [
        {
          "title": "由黄金比求出 $AC$",
          "work": [
            "由题意，$\\dfrac{AB}{AC}=\\dfrac{\\sqrt{5}-1}{2}$",
            "$\\dfrac{16}{AC}=\\dfrac{\\sqrt{5}-1}{2}$（代入 $AB=16$）",
            "$(\\sqrt{5}-1)AC=32$（交叉相乘）",
            "$AC=\\dfrac{32}{\\sqrt{5}-1}$（两边都除以 $\\sqrt{5}-1$）",
            "$AC=\\dfrac{32(\\sqrt{5}+1)}{(\\sqrt{5}-1)(\\sqrt{5}+1)}$（分子、分母同乘 $\\sqrt{5}+1$ 有理化分母）",
            "$AC=\\dfrac{32(\\sqrt{5}+1)}{5-1}=\\dfrac{32(\\sqrt{5}+1)}{4}=8\\sqrt{5}+8$（cm）（平方差公式 $(a-b)(a+b)=a^2-b^2$）"
          ],
          "why": "题目直接给了 $AB$ 与 $AC$ 的比是黄金比，先顺着这个比算出 $AC$ 最稳妥。"
        },
        {
          "title": "求 $BC$ 的长",
          "work": [
            "$\\because$ 题图中点 $B$ 在线段 $AC$ 上",
            "$\\therefore BC=AC-AB=(8\\sqrt{5}+8)-16=8\\sqrt{5}-8$（cm）"
          ],
          "why": "从纸扇下方的线段图可以看到，全长是 $AC$，减去 $AB$ 剩下的就是 $BC$。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore BC=AC-AB=(8\\sqrt{5}+8)-16=8\\sqrt{5}-8$"
      ],
      "check": "用黄金分割的性质再验一遍：较短段 $BC$ 与较长段 $AB$ 的比也等于黄金比 $\\dfrac{\\sqrt{5}-1}{2}$，所以 $BC=16\\times\\dfrac{\\sqrt{5}-1}{2}=8(\\sqrt{5}-1)=8\\sqrt{5}-8$ cm，结果完全一致。",
      "pitfalls": [
        "把 $16$ 当成全长 $AC$，直接算 $16\\times\\dfrac{\\sqrt{5}-1}{2}$ 碰巧得数一样但把 $BC$ 和 $AB$ 的角色搞混了；看清题干哪条是较长段、哪条是全长才不会在变式题里做错。",
        "分母有理化时把 $(\\sqrt{5}-1)(\\sqrt{5}+1)=5-1=4$ 错算成 $2$，结果会算大一倍。"
      ],
      "summary": "黄金分割问题：先分清全长、较长段、较短段分别是哪三条线段，再用“较长段比全长等于较短段比较长段等于 $\\dfrac{\\sqrt{5}-1}{2}$”列式计算。"
    },
    "14": {
      "answer": "$-3<x<0$",
      "knowledge": [
        {
          "name": "用函数图像解不等式",
          "content": "比较两个函数值 $y_1$ 和 $y_2$ 的大小，在图像上就是看谁在上方、谁在下方：$y_1>y_2$ 对应 $y_1$ 的图像在 $y_2$ 图像严格上方的部分，写出这部分图像对应的 $x$ 的取值范围即可。"
        }
      ],
      "keys": [
        {
          "q": "二次函数 y₁ = ax² + bx + c 与一次函数 y₂ = mx + n",
          "m": "不等式左边是 $y_1$，右边是 $y_2$，比较 $y_1$ 和 $y_2$ 的大小就是看抛物线和直线谁在上面。",
          "at": [
            [
              1,
              "不等式 $ax^2+bx+c>mx+n$ 就是 $y_1>y_2$"
            ]
          ]
        },
        {
          "q": "两图像交于 $(-3,0)$ 和 $(0,3)$",
          "src": "题图",
          "m": "交点把 $x$ 轴分成三段，交点的横坐标 $-3$ 和 $0$ 是范围的分界点。",
          "at": [
            [
              1,
              "抛物线与直线的两个交点分别是 $(-3,0)$ 和 $(0,3)$"
            ]
          ]
        },
        {
          "q": "ax² + bx + c > mx + n",
          "m": "不等式中的大于号 $>$（不含等号）说明范围不含端点 $-3$ 和 $0$，且要找抛物线在直线上方的那一段。",
          "at": [
            [
              1,
              "不含端点 $-3$ 和 $0$"
            ],
            [
              2,
              "满足 $y_1>y_2$ 的 $x$ 的取值范围是 $-3<x<0$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "x 的取值范围",
          "m": "写出抛物线位于直线上方时 $x$ 的范围。"
        }
      ],
      "idea": "先从题图读出抛物线与直线两个交点的横坐标，再看哪一段上抛物线在直线的上方。",
      "steps": [
        {
          "title": "找两个交点的横坐标",
          "work": [
            "不等式 $ax^2+bx+c>mx+n$ 就是 $y_1>y_2$，也就是抛物线在直线的上方（不含交点）",
            "观察题图，抛物线与直线的两个交点分别是 $(-3,0)$ 和 $(0,3)$",
            "两个交点的横坐标分别是 $x=-3$ 和 $x=0$，因不等号是 $>$，不含端点 $-3$ 和 $0$"
          ],
          "why": "图像上下位置的变化只发生在两个交点处，交点的横坐标就是分界点。"
        },
        {
          "title": "读出抛物线在直线上方的范围",
          "work": [
            "当 $x<-3$ 时，抛物线在直线的下方",
            "当 $-3<x<0$ 时，抛物线在直线的上方（图中红色弧线与阴影部分，对应 $x$ 轴上的蓝色线段）",
            "当 $x>0$ 时，抛物线在直线的下方",
            "$\\therefore$ 满足 $y_1>y_2$ 的 $x$ 的取值范围是 $-3<x<0$"
          ],
          "why": "交点把横轴分成左、中、右三段，一段段看哪一段抛物线更高。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "满足 $y_1>y_2$ 的 $x$ 的取值范围是 $-3<x<0$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 453.88\"><polygon points=\"100.79,309.21 104.9,293.07 109.02,277.54 113.13,262.63 117.24,248.33 121.36,234.65 125.47,221.59 129.58,209.15 133.7,197.32 137.81,186.11 141.92,175.52 146.04,165.54 150.15,156.18 154.27,147.44 158.38,139.32 162.49,131.81 166.61,124.92 170.72,118.65 174.83,112.99 178.95,107.95 183.06,103.53 187.17,99.73 191.29,96.54 195.4,93.97 199.52,92.01 203.63,90.68 207.74,89.96 211.86,89.85 215.97,90.37 220.08,91.5 224.2,93.25 228.31,95.61 232.42,98.59 236.54,102.19 240.65,106.41 244.77,111.24 248.88,116.69 252.99,122.76 257.11,129.45 261.22,136.75 265.33,144.67 265.33,144.67 261.22,148.78 257.11,152.89 252.99,157.01 248.88,161.12 244.77,165.23 240.65,169.35 236.54,173.46 232.42,177.58 228.31,181.69 224.2,185.8 220.08,189.92 215.97,194.03 211.86,198.14 207.74,202.26 203.63,206.37 199.52,210.48 195.4,214.6 191.29,218.71 187.17,222.83 183.06,226.94 178.95,231.05 174.83,235.17 170.72,239.28 166.61,243.39 162.49,247.51 158.38,251.62 154.27,255.73 150.15,259.85 146.04,263.96 141.92,268.08 137.81,272.19 133.7,276.3 129.58,280.42 125.47,284.53 121.36,288.64 117.24,292.76 113.13,296.87 109.02,300.98 104.9,305.1 100.79,309.21\" fill=\"#e11d48\" fill-opacity=\"0.16\" stroke=\"none\"/><line x1=\"24\" y1=\"309.21\" x2=\"386\" y2=\"309.21\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"265.33\" y1=\"429.88\" x2=\"265.33\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M386,309.21 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M265.33,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"64.25,479.73 66.1,469.92 67.95,460.24 69.8,450.68 71.65,441.24 73.5,431.94 75.35,422.75 77.2,413.69 79.05,404.76 80.91,395.95 82.76,387.27 84.61,378.71 86.46,370.27 88.31,361.96 90.16,353.78 92.01,345.72 93.86,337.78 95.71,329.98 97.57,322.29 99.42,314.73 101.27,307.3 103.12,299.99 104.97,292.8 106.82,285.74 108.67,278.81 110.52,272 112.37,265.31 114.23,258.75 116.08,252.32 117.93,246.01 119.78,239.82 121.63,233.76 123.48,227.83 125.33,222.02 127.18,216.33 129.03,210.77 130.89,205.34 132.74,200.03 134.59,194.84 136.44,189.78 138.29,184.84 140.14,180.03 141.99,175.35 143.84,170.79 145.7,166.35 147.55,162.04 149.4,157.85 151.25,153.79 153.1,149.86 154.95,146.05 156.8,142.36 158.65,138.8 160.5,135.36 162.36,132.05 164.21,128.87 166.06,125.8 167.91,122.87 169.76,120.06 171.61,117.37 173.46,114.81 175.31,112.37 177.16,110.06 179.02,107.87 180.87,105.81 182.72,103.88 184.57,102.06 186.42,100.38 188.27,98.81 190.12,97.38 191.97,96.07 193.82,94.88 195.68,93.82 197.53,92.88 199.38,92.07 201.23,91.38 203.08,90.82 204.93,90.38 206.78,90.07 208.63,89.88 210.48,89.82 212.34,89.88 214.19,90.07 216.04,90.38 217.89,90.82 219.74,91.38 221.59,92.07 223.44,92.88 225.29,93.82 227.15,94.88 229,96.07 230.85,97.38 232.7,98.81 234.55,100.38 236.4,102.06 238.25,103.88 240.1,105.81 241.95,107.87 243.81,110.06 245.66,112.37 247.51,114.81 249.36,117.37 251.21,120.06 253.06,122.87 254.91,125.8 256.76,128.87 258.61,132.05 260.47,135.36 262.32,138.8 264.17,142.36 266.02,146.05 267.87,149.86 269.72,153.79 271.57,157.85 273.42,162.04 275.27,166.35 277.13,170.79 278.98,175.35 280.83,180.03 282.68,184.84 284.53,189.78 286.38,194.84 288.23,200.03 290.08,205.34 291.93,210.77 293.79,216.33 295.64,222.02 297.49,227.83 299.34,233.76 301.19,239.82 303.04,246.01 304.89,252.32 306.74,258.75 308.6,265.31 310.45,272 312.3,278.81 314.15,285.74 316,292.8 317.85,299.99 319.7,307.3 321.55,314.73 323.4,322.29 325.26,329.98 327.11,337.78 328.96,345.72 330.81,353.78 332.66,361.96 334.51,370.27 336.36,378.71 338.21,387.27 340.06,395.95 341.92,404.76 343.77,413.69 345.62,422.75 347.47,431.94 349.32,441.24 351.17,450.68 353.02,460.24 354.87,469.92 356.72,479.73\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"40.45\" y1=\"369.55\" x2=\"353.09\" y2=\"56.91\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"100.79,309.21 101.82,305.12 102.84,301.06 103.87,297.04 104.9,293.07 105.93,289.13 106.96,285.22 107.99,281.36 109.02,277.54 110.04,273.75 111.07,270 112.1,266.3 113.13,262.63 114.16,258.99 115.19,255.4 116.21,251.85 117.24,248.33 118.27,244.85 119.3,241.41 120.33,238.01 121.36,234.65 122.38,231.33 123.41,228.04 124.44,224.8 125.47,221.59 126.5,218.42 127.53,215.29 128.55,212.2 129.58,209.15 130.61,206.13 131.64,203.16 132.67,200.22 133.7,197.32 134.73,194.46 135.75,191.64 136.78,188.86 137.81,186.11 138.84,183.41 139.87,180.74 140.9,178.11 141.92,175.52 142.95,172.97 143.98,170.45 145.01,167.98 146.04,165.54 147.07,163.15 148.09,160.79 149.12,158.47 150.15,156.18 151.18,153.94 152.21,151.74 153.24,149.57 154.27,147.44 155.29,145.35 156.32,143.3 157.35,141.29 158.38,139.32 159.41,137.38 160.44,135.49 161.46,133.63 162.49,131.81 163.52,130.03 164.55,128.29 165.58,126.59 166.61,124.92 167.63,123.3 168.66,121.71 169.69,120.16 170.72,118.65 171.75,117.18 172.78,115.74 173.8,114.35 174.83,112.99 175.86,111.67 176.89,110.39 177.92,109.15 178.95,107.95 179.98,106.79 181,105.66 182.03,104.58 183.06,103.53 184.09,102.52 185.12,101.55 186.15,100.62 187.17,99.73 188.2,98.87 189.23,98.05 190.26,97.28 191.29,96.54 192.32,95.84 193.34,95.17 194.37,94.55 195.4,93.97 196.43,93.42 197.46,92.91 198.49,92.44 199.52,92.01 200.54,91.62 201.57,91.27 202.6,90.95 203.63,90.68 204.66,90.44 205.69,90.24 206.71,90.08 207.74,89.96 208.77,89.87 209.8,89.83 210.83,89.82 211.86,89.85 212.88,89.92 213.91,90.03 214.94,90.18 215.97,90.37 217,90.59 218.03,90.86 219.05,91.16 220.08,91.5 221.11,91.88 222.14,92.29 223.17,92.75 224.2,93.25 225.23,93.78 226.25,94.35 227.28,94.96 228.31,95.61 229.34,96.3 230.37,97.03 231.4,97.79 232.42,98.59 233.45,99.44 234.48,100.32 235.51,101.24 236.54,102.19 237.57,103.19 238.59,104.22 239.62,105.3 240.65,106.41 241.68,107.56 242.71,108.75 243.74,109.98 244.77,111.24 245.79,112.55 246.82,113.89 247.85,115.27 248.88,116.69 249.91,118.15 250.94,119.65 251.96,121.19 252.99,122.76 254.02,124.37 255.05,126.03 256.08,127.72 257.11,129.45 258.13,131.21 259.16,133.02 260.19,134.86 261.22,136.75 262.25,138.67 263.28,140.63 264.3,142.63 265.33,144.67\" stroke=\"#e11d48\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"100.79\" y1=\"309.21\" x2=\"265.33\" y2=\"309.21\" stroke=\"#2563eb\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"320.18\" y1=\"306.21\" x2=\"320.18\" y2=\"312.21\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><text x=\"382\" y=\"327.21\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"273.33\" y=\"30\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"251.33\" y=\"325.21\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"100.79\" cy=\"309.21\" r=\"3.5\" fill=\"#fff\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><circle cx=\"265.33\" cy=\"309.21\" r=\"3.5\" fill=\"#fff\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><circle cx=\"265.33\" cy=\"144.67\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"273.33\" y=\"148.67\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#e11d48\">3</text><text x=\"78.79\" y=\"302.21\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#2563eb\">-3</text><text x=\"307.18\" y=\"326.21\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">1</text></svg>",
          "caption": "在 $-3<x<0$ 内，抛物线在直线的上方",
          "legend": [
            {
              "color": "#e11d48",
              "style": "solid",
              "label": "抛物线位于直线上方的部分（$y_1>y_2$）"
            },
            {
              "color": "#2563eb",
              "style": "solid",
              "label": "对应的范围 $-3<x<0$（空心点表示不含端点）"
            }
          ]
        }
      ],
      "check": "用具体表达式验一遍：抛物线过 $(-3,0)$、$(1,0)$、$(0,3)$，得 $y_1=-(x+3)(x-1)=-x^2-2x+3$；直线过 $(-3,0)$、$(0,3)$，得 $y_2=x+3$。令 $y_1-y_2=-x^2-3x=-x(x+3)>0$，即 $x(x+3)<0$（$x$ 与 $x+3$ 异号且 $x<x+3$，故 $x<0$ 且 $x+3>0$），解得 $-3<x<0$，完全一致。",
      "pitfalls": [
        "把 $y$ 轴上的纵坐标 $3$ 当成了交点的横坐标，错写成 $-3<x<3$。交点 $(0,3)$ 的横坐标是 $0$，不是 $3$。",
        "误把抛物线与 $x$ 轴的另一个交点 $(1,0)$ 当成抛物线与直线的交点，错写成 $-3<x<1$。"
      ],
      "summary": "看图解 $y_1>y_2$：先找两图像交点的横坐标（切忌看成纵坐标或与坐标轴的无关交点），再看哪一段上 $y_1$ 的图像更高。"
    },
    "15": {
      "answer": "①②③⑤",
      "knowledge": [
        {
          "name": "折叠的性质与 HL 全等判定",
          "content": "折叠前后的图形全等，对应边相等、对应角相等。在两个直角三角形中，斜边和一条直角边分别相等，这两个直角三角形全等（HL）。"
        },
        {
          "name": "直角三角形斜边上的高分出的相似三角形",
          "content": "在直角三角形中，斜边上的高把原三角形分成两个直角三角形，这两个小直角三角形互相相似，可得“高的平方等于斜边被分成的两段的乘积”。"
        }
      ],
      "keys": [
        {
          "q": "正方形 ABCD",
          "m": "四条边都等于 $AB$，四个角都是 $90^\\circ$。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是正方形"
            ]
          ]
        },
        {
          "q": "E 为 AB 的中点",
          "m": "$AE=BE=\\dfrac{1}{2}AB$，折叠后 $HE=AE$，所以 $HE=BE$。",
          "at": [
            [
              1,
              "$\\because E$ 为 $AB$ 的中点"
            ],
            [
              3,
              "$\\because HE=AE=\\dfrac{1}{2}AB$"
            ]
          ]
        },
        {
          "q": "将 △AEF 沿 EF 折叠得 △HEF",
          "m": "得到 $HE=AE$、$HF=AF$、$\\angle FHE=\\angle A=90^\\circ$、$\\angle AEF=\\angle HEF$。",
          "at": [
            [
              1,
              "$\\because\\triangle AEF$ 沿 $EF$ 折叠得到 $\\triangle HEF$"
            ]
          ]
        },
        {
          "q": "延长 FH 交 BC 于 M",
          "m": "$F$、$H$、$M$ 三点共线，所以 $\\angle MHE=180^\\circ-90^\\circ=90^\\circ$。",
          "at": [
            [
              1,
              "$\\because$ 点 $F$、$H$、$M$ 在同一条直线上"
            ]
          ]
        },
        {
          "goal": true,
          "q": "正确的有",
          "m": "按②→①→⑤→③→④的顺序逐个证明或举反例，前面的结论后面可以直接用。"
        }
      ],
      "idea": "先由中点和折叠用 HL 证明②，再用平角推导出 $\\angle FEM=90^\\circ$ 证明①，接着在直角三角形 $EFM$ 中证相似得出⑤，把 $M$ 与 $C$ 重合代入⑤即可验证③并顺手举出④的反例。",
      "steps": [
        {
          "title": "先证结论②：$\\triangle BEM\\cong\\triangle HEM$",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是正方形",
            "$\\therefore\\angle A=\\angle B=90^\\circ$，$AB=BC=CD=AD$（正方形的四个角都是直角，四条边相等）",
            "$\\because\\triangle AEF$ 沿 $EF$ 折叠得到 $\\triangle HEF$",
            "$\\therefore HE=AE$，$HF=AF$，$\\angle FHE=\\angle A=90^\\circ$，$\\angle AEF=\\angle HEF$（折叠前后的对应边相等，对应角相等）",
            "$\\because E$ 为 $AB$ 的中点",
            "$\\therefore AE=BE=\\dfrac{1}{2}AB$",
            "$\\therefore HE=BE$（等量代换，图中三条红色等长短刻度）",
            "$\\because$ 点 $F$、$H$、$M$ 在同一条直线上",
            "$\\therefore\\angle MHE=180^\\circ-\\angle FHE=180^\\circ-90^\\circ=90^\\circ$（平角是 $180^\\circ$）",
            "在 $\\text{Rt}\\triangle BEM$（图中红色阴影）和 $\\text{Rt}\\triangle HEM$（图中蓝色阴影）中，$EM=EM$（公共斜边），$BE=HE$",
            "$\\therefore\\text{Rt}\\triangle BEM\\cong\\text{Rt}\\triangle HEM$（HL），结论②正确"
          ],
          "why": "折叠把 $AE$ 翻到了 $HE$，中点又让 $AE=BE$，一下子凑出了两个直角三角形的直角边相等，加上公共斜边 $EM$ 正好用 HL。"
        },
        {
          "title": "证结论①：$\\triangle EFM$ 一定是直角三角形",
          "work": [
            "$\\because\\triangle BEM\\cong\\triangle HEM$（第 1 步已证）",
            "$\\therefore\\angle BEM=\\angle HEM$，$BM=HM$（全等三角形的对应角相等，对应边相等）",
            "$\\because$ 点 $A$、$E$、$B$ 在同一条直线上",
            "$\\therefore\\angle AEF+\\angle HEF+\\angle HEM+\\angle BEM=180^\\circ$（平角是 $180^\\circ$）",
            "$\\because\\angle AEF=\\angle HEF$，$\\angle BEM=\\angle HEM$",
            "$\\therefore 2\\angle HEF+2\\angle HEM=180^\\circ$",
            "$\\therefore\\angle HEF+\\angle HEM=90^\\circ$（两边都除以 $2$）",
            "即 $\\angle FEM=90^\\circ$（图中绿色直角符号）",
            "$\\therefore\\triangle EFM$ 一定是直角三角形，结论①正确"
          ],
          "why": "平角被分成两对相等的角，每对各取一个加起来正好是平角的一半 $90^\\circ$。"
        },
        {
          "title": "证结论⑤：$4FH\\cdot MH=AB^2$",
          "work": [
            "在 $\\text{Rt}\\triangle FHE$ 中，$\\angle EFH+\\angle FEH=90^\\circ$（直角三角形的两个锐角互余）",
            "$\\because\\angle FEM=90^\\circ$，即 $\\angle MEH+\\angle FEH=90^\\circ$",
            "$\\therefore\\angle EFH=\\angle MEH$（同角的余角相等）",
            "$\\because\\angle FHE=\\angle EHM=90^\\circ$",
            "$\\therefore\\triangle FHE\\sim\\triangle EHM$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{FH}{EH}=\\dfrac{EH}{MH}$（相似三角形的对应边成比例）",
            "$\\therefore EH^2=FH\\cdot MH$（交叉相乘）",
            "$\\because HE=AE=\\dfrac{1}{2}AB$",
            "$\\therefore\\left(\\dfrac{1}{2}AB\\right)^2=FH\\cdot MH$",
            "$\\dfrac{1}{4}AB^2=FH\\cdot MH$",
            "$\\therefore 4FH\\cdot MH=AB^2$（两边都乘 $4$），结论⑤正确"
          ],
          "why": "$EH$ 是直角三角形 $EFM$ 斜边 $FM$ 上的高，证出左右两个小直角三角形相似就能把 $FH$、$MH$ 和 $EH$ 联系起来。"
        },
        {
          "title": "判断结论③和④",
          "work": [
            "结论③：当点 $M$ 与点 $C$ 重合时，$BM=BC=AB$",
            "$\\because MH=BM$，$FH=AF$（第 1、2 步已证）",
            "$\\therefore MH=AB$，$FH=AF$",
            "代入第 3 步的结论 $4FH\\cdot MH=AB^2$，得 $4AF\\cdot AB=AB^2$",
            "$\\therefore 4AF=AB$（两边都除以正数 $AB$），即 $AF=\\dfrac{1}{4}AB=\\dfrac{1}{4}AD$",
            "$\\therefore DF=AD-AF=AD-\\dfrac{1}{4}AD=\\dfrac{3}{4}AD$",
            "$\\therefore\\dfrac{1}{3}DF=\\dfrac{1}{3}\\times\\dfrac{3}{4}AD=\\dfrac{1}{4}AD=AF$，结论③正确",
            "结论④：仍取点 $M$ 与点 $C$ 重合的位置，此时线段 $MF$ 就是线段 $CF$，把正方形分成直角梯形 $ABCF$ 和 $\\triangle CDF$",
            "$S_{\\text{梯形}ABCF}=\\dfrac{1}{2}(AF+BC)\\cdot AB=\\dfrac{1}{2}\\left(\\dfrac{1}{4}AB+AB\\right)\\cdot AB=\\dfrac{5}{8}AB^2$",
            "$\\because\\dfrac{5}{8}AB^2\\ne\\dfrac{1}{2}AB^2$",
            "$\\therefore$ 此时 $MF$ 没有平分正方形 $ABCD$ 的面积，结论④错误",
            "综上，正确的结论是 ①②③⑤"
          ],
          "why": "借助第 3 步已经证出的 $4FH\\cdot MH=AB^2$，可以直接算出 $M$ 与 $C$ 重合时的 $AF$，同时也正好拿这个位置当结论④的反例。"
        }
      ],
      "crux": 1,
      "end": [
        4,
        "综上，正确的结论是 ①②③⑤"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 390 377.79\"><polygon points=\"311.04,311.04 188.89,311.04 311.04,229.61\" fill=\"#e11d48\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"235.87,198.29 188.89,311.04 311.04,229.61\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"66.75,311.04 311.04,311.04 311.04,66.75 66.75,66.75\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"188.89\" y1=\"311.04\" x2=\"66.75\" y2=\"127.82\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"66.75\" y1=\"127.82\" x2=\"311.04\" y2=\"229.61\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"188.89\" y1=\"311.04\" x2=\"235.87\" y2=\"198.29\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"188.89\" y1=\"311.04\" x2=\"311.04\" y2=\"229.61\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"74.75,311.04 74.75,303.04 66.75,303.04\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"303.04,311.04 303.04,303.04 311.04,303.04\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"232.79,205.67 225.41,202.6 228.49,195.21\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"232.79,205.67 240.18,208.75 243.26,201.37\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"183.9,303.55 191.39,298.55 196.38,306.04\" stroke=\"#16a34a\" stroke-width=\"1.3\" fill=\"none\"/><line x1=\"127.82\" y1=\"306.04\" x2=\"127.82\" y2=\"316.04\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"249.96\" y1=\"306.04\" x2=\"249.96\" y2=\"316.04\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"207.77\" y1=\"252.74\" x2=\"217\" y2=\"256.59\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><circle cx=\"66.75\" cy=\"311.04\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"50.75\" y=\"325.04\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"311.04\" cy=\"311.04\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"317.04\" y=\"325.04\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"311.04\" cy=\"66.75\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"317.04\" y=\"60.75\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"66.75\" cy=\"66.75\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"50.75\" y=\"60.75\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"188.89\" cy=\"311.04\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"183.89\" y=\"328.04\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"66.75\" cy=\"127.82\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"50.75\" y=\"131.82\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"235.87\" cy=\"198.29\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"239.87\" y=\"189.29\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">H</text><circle cx=\"311.04\" cy=\"229.61\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"318.04\" y=\"233.61\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">M</text></svg>",
          "caption": "折叠后 $AE=HE=BE$，用 HL 证得 $\\triangle BEM\\cong\\triangle HEM$ 及 $\\angle FEM=90^\\circ$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "fill",
              "label": "$\\text{Rt}\\triangle BEM$；红色短刻度表示 $AE=BE=HE$"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "$\\text{Rt}\\triangle HEM$，与 $\\text{Rt}\\triangle BEM$ 全等"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "直角 $\\angle FEM=90^\\circ$"
            }
          ]
        }
      ],
      "pitfalls": [
        "证⑤时写反相似三角形的对应边，没按 $\\triangle FHE\\sim\\triangle EHM$ 的顶点顺序写比例式。",
        "看题图觉得 $MF$ 好像把正方形分成差不多两半，没有代具体位置计算梯形面积，会误把④当成正确的。"
      ],
      "summary": "正方形中点折叠模型：先由中点与折叠用 HL 证全等，再推平角一半得 $90^\\circ$，最后用直角三角形斜边高分出的相似三角形建立乘积关系。"
    },
    "16": {
      "answer": "（1）$y=-x^2+2x+3$；（2）$8$",
      "knowledge": [
        {
          "name": "待定系数法求抛物线解析式",
          "content": "抛物线 $y=ax^2+bx+c$ 中有两个系数未知时，把抛物线上两个已知点的坐标分别代入，列二元一次方程组求出这两个系数。"
        },
        {
          "name": "配方法求抛物线顶点坐标",
          "content": "把 $y=ax^2+bx+c$ 配方成 $y=a(x-h)^2+k$，顶点坐标就是 $(h,k)$。"
        }
      ],
      "keys": [
        {
          "q": "y = -x² + bx + c",
          "m": "二次项系数 $-1$ 已经知道，只有 $b$ 和 $c$ 两个未知数。",
          "at": [
            [
              1,
              "代入 $y=-x^2+bx+c$"
            ]
          ]
        },
        {
          "q": "经过点 A(-1, 0)，B(3, 0)",
          "m": "代入两个点列出方程组求出 $b$、$c$；同时 $A$、$B$ 都在 $x$ 轴上，直接用 $AB$ 作 $\\triangle ABP$ 的底边。",
          "at": [
            [
              1,
              "把点 $A(-1,0)$、$B(3,0)$ 的坐标"
            ],
            [
              3,
              "$\\therefore AB=3-(-1)=4$"
            ]
          ]
        },
        {
          "q": "顶点为 P",
          "m": "把解析式配方求出顶点 $P$ 的坐标，点 $P$ 的纵坐标就是 $AB$ 边上的高。",
          "at": [
            [
              2,
              "$\\therefore$ 顶点 $P$ 的坐标为 $(1,4)$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求抛物线的解析式",
          "m": "算出 $b$、$c$ 并写回解析式。"
        },
        {
          "goal": true,
          "q": "求 △ABP 的面积",
          "m": "底是 $AB$，高是点 $P$ 到 $x$ 轴的距离。"
        }
      ],
      "idea": "第（1）问把点 $A$、$B$ 代入解方程组求 $b$、$c$；第（2）问配方求顶点 $P$ 的坐标，用 $AB$ 作底、点 $P$ 到 $x$ 轴的垂线段作高求面积。",
      "steps": [
        {
          "title": "（1）代入点 $A$、$B$ 求解析式",
          "work": [
            "把点 $A(-1,0)$、$B(3,0)$ 的坐标分别代入 $y=-x^2+bx+c$",
            "$-(-1)^2+b\\times(-1)+c=0$，即 $-1-b+c=0$　①",
            "$-3^2+3b+c=0$，即 $-9+3b+c=0$　②",
            "②$-$①，得 $(-9+3b+c)-(-1-b+c)=0$（消去 $c$）",
            "$-8+4b=0$（去括号、合并同类项）",
            "$4b=8$（移项）",
            "$b=2$（两边都除以 $4$）",
            "把 $b=2$ 代入①，得 $-1-2+c=0$",
            "$c=3$",
            "$\\therefore$ 抛物线的解析式为 $y=-x^2+2x+3$"
          ],
          "why": "两个方程里 $c$ 的系数都是 $1$，两式相减可以一步消去 $c$。"
        },
        {
          "title": "（2）配方求顶点 $P$ 的坐标",
          "work": [
            "$y=-x^2+2x+3$",
            "$=-(x^2-2x)+3$（前两项提出负号）",
            "$=-(x^2-2x+1)+1+3$（括号里加 $1$ 相当于减了 $1$，括号外再加 $1$ 保持值不变）",
            "$=-(x-1)^2+4$",
            "$\\therefore$ 顶点 $P$ 的坐标为 $(1,4)$"
          ],
          "why": "要求三角形的高，必须先知道顶点 $P$ 的纵坐标。"
        },
        {
          "title": "（2）计算 $\\triangle ABP$ 的面积",
          "work": [
            "过点 $P$ 作 $PH\\perp x$ 轴于点 $H$（图中蓝色虚线）",
            "$\\because A(-1,0)$，$B(3,0)$ 都在 $x$ 轴上",
            "$\\therefore AB=3-(-1)=4$（图中红色线段）",
            "$\\because P(1,4)$ 在 $x$ 轴上方",
            "$\\therefore PH=4$（点 $P$ 的纵坐标是 $4$）",
            "$\\therefore S_{\\triangle ABP}=\\dfrac{1}{2}\\times AB\\times PH=\\dfrac{1}{2}\\times4\\times4=8$（图中绿色阴影三角形的面积）"
          ],
          "why": "边 $AB$ 就在 $x$ 轴上，选 $AB$ 作底边，高 $PH$ 直接等于顶点 $P$ 的纵坐标。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "$\\therefore S_{\\triangle ABP}=\\dfrac{1}{2}\\times AB\\times PH=\\dfrac{1}{2}\\times4\\times4=8$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 390 384.48\"><polygon points=\"84.68,294.29 305.32,294.29 195,73.65\" fill=\"#16a34a\" fill-opacity=\"0.15\" stroke=\"none\"/><line x1=\"24\" y1=\"294.29\" x2=\"366\" y2=\"294.29\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"139.84\" y1=\"360.48\" x2=\"139.84\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M366,294.29 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M139.84,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"65.37,378.27 66.99,370.71 68.61,363.23 70.23,355.85 71.85,348.57 73.47,341.38 75.09,334.29 76.71,327.3 78.33,320.39 79.95,313.59 81.57,306.88 83.19,300.26 84.82,293.74 86.44,287.31 88.06,280.98 89.68,274.75 91.3,268.61 92.92,262.56 94.54,256.61 96.16,250.76 97.78,245 99.4,239.33 101.02,233.77 102.64,228.29 104.26,222.91 105.88,217.63 107.5,212.44 109.12,207.35 110.74,202.35 112.36,197.45 113.98,192.64 115.6,187.93 117.22,183.31 118.84,178.79 120.46,174.36 122.08,170.03 123.7,165.8 125.32,161.65 126.94,157.61 128.57,153.66 130.19,149.8 131.81,146.04 133.43,142.38 135.05,138.81 136.67,135.33 138.29,131.95 139.91,128.67 141.53,125.48 143.15,122.39 144.77,119.39 146.39,116.48 148.01,113.68 149.63,110.96 151.25,108.34 152.87,105.82 154.49,103.39 156.11,101.06 157.73,98.82 159.35,96.68 160.97,94.64 162.59,92.68 164.21,90.83 165.83,89.07 167.45,87.4 169.07,85.83 170.69,84.35 172.31,82.97 173.94,81.69 175.56,80.5 177.18,79.4 178.8,78.4 180.42,77.5 182.04,76.69 183.66,75.98 185.28,75.36 186.9,74.84 188.52,74.41 190.14,74.07 191.76,73.84 193.38,73.69 195,73.65 196.62,73.69 198.24,73.84 199.86,74.07 201.48,74.41 203.1,74.84 204.72,75.36 206.34,75.98 207.96,76.69 209.58,77.5 211.2,78.4 212.82,79.4 214.44,80.5 216.06,81.69 217.69,82.97 219.31,84.35 220.93,85.83 222.55,87.4 224.17,89.07 225.79,90.83 227.41,92.68 229.03,94.64 230.65,96.68 232.27,98.82 233.89,101.06 235.51,103.39 237.13,105.82 238.75,108.34 240.37,110.96 241.99,113.68 243.61,116.48 245.23,119.39 246.85,122.39 248.47,125.48 250.09,128.67 251.71,131.95 253.33,135.33 254.95,138.81 256.57,142.38 258.19,146.04 259.81,149.8 261.43,153.66 263.06,157.61 264.68,161.65 266.3,165.8 267.92,170.03 269.54,174.36 271.16,178.79 272.78,183.31 274.4,187.93 276.02,192.64 277.64,197.45 279.26,202.35 280.88,207.35 282.5,212.44 284.12,217.63 285.74,222.91 287.36,228.29 288.98,233.77 290.6,239.33 292.22,245 293.84,250.76 295.46,256.61 297.08,262.56 298.7,268.61 300.32,274.75 301.94,280.98 303.56,287.31 305.18,293.74 306.81,300.26 308.43,306.88 310.05,313.59 311.67,320.39 313.29,327.3 314.91,334.29 316.53,341.38 318.15,348.57 319.77,355.85 321.39,363.23 323.01,370.71 324.63,378.27\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"84.68\" y1=\"294.29\" x2=\"195\" y2=\"73.65\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"305.32\" y1=\"294.29\" x2=\"195\" y2=\"73.65\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"84.68\" y1=\"294.29\" x2=\"305.32\" y2=\"294.29\" stroke=\"#e11d48\" stroke-width=\"2.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"195\" y1=\"73.65\" x2=\"195\" y2=\"294.29\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"362\" y=\"312.29\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"147.84\" y=\"30\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"125.84\" y=\"310.29\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"195,286.29 203,286.29 203,294.29\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"84.68\" cy=\"294.29\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"68.68\" y=\"288.29\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"305.32\" cy=\"294.29\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"311.32\" y=\"288.29\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"195\" cy=\"73.65\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"201\" y=\"69.65\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">P</text><circle cx=\"195\" cy=\"294.29\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"191\" y=\"311.29\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">H</text><text x=\"89.68\" y=\"311.29\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">-1</text><text x=\"291.32\" y=\"311.29\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">3</text><text x=\"202\" y=\"187.97\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">4</text></svg>",
          "caption": "$\\triangle ABP$ 的底 $AB=4$ 在 $x$ 轴上，高 $PH=4$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "solid",
              "label": "底 $AB$，长 $4$"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "高 $PH$，长 $4$"
            },
            {
              "color": "#16a34a",
              "style": "fill",
              "label": "要求面积的 $\\triangle ABP$"
            }
          ]
        }
      ],
      "check": "用交点式验一遍：$y=-(x+1)(x-3)=-(x^2-2x-3)=-x^2+2x+3$；对称轴 $x=\\dfrac{-1+3}{2}=1$，代入得 $y=-1+2+3=4$，面积 $\\dfrac{1}{2}\\times4\\times4=8$，正确。",
      "pitfalls": [
        "代入 $x=-1$ 计算 $-x^2$ 时写成 $(-1)^2=1$，漏掉前面的负号。$-x^2$ 是先平方再取相反数，即 $-(-1)^2=-1$。",
        "求 $AB$ 时算成 $3-1=2$，漏掉了 $-1$ 的负号。"
      ],
      "summary": "已知抛物线与 $x$ 轴交点求解析式和面积：先代点求系数，再配方求顶点，用 $x$ 轴上的线段作底、顶点纵坐标的绝对值作高。"
    },
    "17": {
      "answer": "（1）$\\triangle ADE\\sim\\triangle ABC$；（2）$\\dfrac{3}{5}$",
      "knowledge": [
        {
          "name": "两角分别相等的两个三角形相似",
          "content": "如果两个三角形有两对角分别相等，那么这两个三角形相似。图中出现“反 A 字形”且共用一个顶角时，只需再证一对角相等。"
        },
        {
          "name": "相似三角形的对应边成比例",
          "content": "两个三角形相似时，对应边的比相等。列比例式必须严格按相似记号里对应顶点的位置来写。"
        }
      ],
      "keys": [
        {
          "q": "点 D，E 分别是 △ABC 的边 AC，AB 上的点",
          "m": "点 $D$ 在线段 $AC$ 上，所以 $\\angle ADE$ 和 $\\angle CDE$ 拼成平角 $180^\\circ$；点 $E$ 在线段 $AB$ 上，所以 $AB=AE+BE$。",
          "at": [
            [
              1,
              "$\\because$ 点 $D$ 在边 $AC$ 上"
            ],
            [
              2,
              "$\\because$ 点 $E$ 在边 $AB$ 上"
            ]
          ]
        },
        {
          "q": "∠B + ∠CDE = 180°",
          "m": "结合邻补角 $\\angle ADE+\\angle CDE=180^\\circ$，可以推出 $\\angle ADE=\\angle B$。",
          "at": [
            [
              1,
              "$\\because\\angle B+\\angle CDE=180^\\circ$（已知）"
            ]
          ]
        },
        {
          "q": "$\\angle A$ 是 $\\triangle ADE$ 与 $\\triangle ABC$ 的公共角",
          "src": "题图",
          "m": "$\\angle A=\\angle A$ 是证明相似需要的第二对相等的角。",
          "at": [
            [
              1,
              "$\\angle A=\\angle A$（公共角）"
            ]
          ]
        },
        {
          "q": "AE = 4，BE = 3，AD = 5",
          "m": "先相加得 $AB=7$，再代入相似比例式求 $AC$，最后减 $AD$ 得 $DC$。",
          "at": [
            [
              2,
              "$\\therefore AB=AE+BE=4+3=7$"
            ],
            [
              2,
              "$\\dfrac{5}{7}=\\dfrac{4}{AC}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求证：△ADE ∽ △ABC",
          "m": "找两对相等的角。"
        },
        {
          "goal": true,
          "q": "求 DC 的长",
          "m": "先求出 $AC$，再算 $DC=AC-AD$。"
        }
      ],
      "idea": "第（1）问用“同角的补角相等”证出 $\\angle ADE=\\angle B$，加上公共角 $\\angle A$ 证相似；第（2）问按相似顶点顺序写比例式先求 $AC$，再减 $AD$ 得 $DC$。",
      "steps": [
        {
          "title": "（1）证 $\\angle ADE=\\angle B$，得出相似",
          "work": [
            "$\\because$ 点 $D$ 在边 $AC$ 上",
            "$\\therefore\\angle ADE+\\angle CDE=180^\\circ$（邻补角互补）",
            "$\\because\\angle B+\\angle CDE=180^\\circ$（已知）",
            "$\\therefore\\angle ADE=\\angle B$（同角的补角相等）",
            "在 $\\triangle ADE$ 和 $\\triangle ABC$ 中，$\\angle ADE=\\angle B$，$\\angle A=\\angle A$（公共角）",
            "$\\therefore\\triangle ADE\\sim\\triangle ABC$（两角分别相等的两个三角形相似）"
          ],
          "why": "题干给的是两个角加起来等于 $180^\\circ$，而 $\\angle CDE$ 旁边正好有一个邻补角 $\\angle ADE$，$\\angle ADE$ 与 $\\angle CDE$ 互补，马上能换出相等的角。"
        },
        {
          "title": "（2）列比例式求 $AC$，再求 $DC$",
          "work": [
            "$\\because$ 点 $E$ 在边 $AB$ 上，$AE=4$，$BE=3$",
            "$\\therefore AB=AE+BE=4+3=7$",
            "$\\because\\triangle ADE\\sim\\triangle ABC$（第（1）问已证）",
            "$\\therefore\\dfrac{AD}{AB}=\\dfrac{AE}{AC}$（相似三角形的对应边成比例）",
            "$\\dfrac{5}{7}=\\dfrac{4}{AC}$（代入 $AD=5$，$AB=7$，$AE=4$）",
            "$5AC=28$（交叉相乘）",
            "$AC=\\dfrac{28}{5}$（两边都除以 $5$）",
            "$\\therefore DC=AC-AD=\\dfrac{28}{5}-5=\\dfrac{28}{5}-\\dfrac{25}{5}=\\dfrac{3}{5}$"
          ],
          "why": "按 $\\triangle ADE\\sim\\triangle ABC$ 的顺序，$D$ 对应 $B$、$E$ 对应 $C$，所以 $AD$ 对应 $AB$、$AE$ 对应 $AC$。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore DC=AC-AD=\\dfrac{28}{5}-5=\\dfrac{28}{5}-\\dfrac{25}{5}=\\dfrac{3}{5}$"
      ],
      "pitfalls": [
        "没有按相似对应顺序写比例式，把左边的 $AD$ 对应到同一侧的 $AC$，列成 $\\dfrac{AD}{AC}=\\dfrac{AE}{AB}$，会错算成 $AC=\\dfrac{35}{4}$。",
        "求出 $AC=\\dfrac{28}{5}$ 就当成最终答案，忘记减去 $AD=5$ 求 $DC$。"
      ],
      "summary": "出现“一角加另一角等于 $180^\\circ$”时，先找邻补角用“同角的补角相等”证角相等；反 A 字形相似列比例式要交叉找对应边。"
    },
    "18": {
      "answer": "（1）$\\dfrac{1}{4}$；（2）$\\dfrac{1}{4}$",
      "knowledge": [
        {
          "name": "用列表法求等可能事件的概率",
          "content": "如果一次试验有 $n$ 种等可能的结果，其中事件 $A$ 包含 $m$ 种结果，那么事件 $A$ 发生的概率 $P(A)=\\dfrac{m}{n}$。两步试验结果较多时，用表格不重复、不遗漏地列出全部结果再计数。"
        }
      ],
      "keys": [
        {
          "q": "在 A，B，C，D 四个入口中",
          "m": "共有 $4$ 个入口可供选择。",
          "at": [
            [
              1,
              "甲从 $A$、$B$、$C$、$D$ 四个入口中随机选一个，共有 $4$ 种等可能的结果"
            ]
          ]
        },
        {
          "q": "甲、乙两人随机选择一个",
          "m": "每个人都有 $4$ 种选择，甲选了哪个入口不影响乙的选择，两人可以选同一个入口。",
          "at": [
            [
              2,
              "甲有 $4$ 种选择，乙也有 $4$ 种选择"
            ]
          ]
        },
        {
          "goal": true,
          "q": "甲选 B 入口开展志愿服务活动的概率",
          "m": "用 $1$ 除以总选择数 $4$。"
        },
        {
          "goal": true,
          "q": "甲、乙两人选同一个入口开展志愿服务活动的概率",
          "m": "列表写出全部 $16$ 种结果，数出两个字母相同的有几种。"
        }
      ],
      "idea": "第（1）问直接用 $1\\div4$；第（2）问列出甲、乙所有 $4\\times4=16$ 种等可能结果，数出两人字母相同的结果数再求比值。",
      "steps": [
        {
          "title": "（1）求甲选 B 入口的概率",
          "work": [
            "甲从 $A$、$B$、$C$、$D$ 四个入口中随机选一个，共有 $4$ 种等可能的结果",
            "其中选中 $B$ 入口的结果只有 $1$ 种",
            "$\\therefore P(\\text{甲选 }B\\text{ 入口})=\\dfrac{1}{4}$"
          ],
          "why": "四个入口被选中的机会完全相同，直接用符合条件的结果数除以总结果数。"
        },
        {
          "title": "（2）列表求甲、乙选同一个入口的概率",
          "work": [
            "甲有 $4$ 种选择，乙也有 $4$ 种选择，且两人的选择互不影响，列出表格（见图解表格）",
            "由表格可知，共有 $16$ 种等可能的结果",
            "其中甲、乙两人选同一个入口的结果有 $(A,A)$、$(B,B)$、$(C,C)$、$(D,D)$，共 $4$ 种（表格中红色底纹格子）",
            "$\\therefore P(\\text{甲、乙选同一个入口})=\\dfrac{4}{16}=\\dfrac{1}{4}$"
          ],
          "why": "用表格把甲的 $4$ 种选择排成行、乙的 $4$ 种选择排成列，可以保证全部 $16$ 种组合不重不漏。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$\\therefore P(\\text{甲、乙选同一个入口})=\\dfrac{4}{16}=\\dfrac{1}{4}$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 422 218\"><rect x=\"98\" y=\"54\" width=\"78\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.18\"/><rect x=\"176\" y=\"92\" width=\"78\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.18\"/><rect x=\"254\" y=\"130\" width=\"78\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.18\"/><rect x=\"332\" y=\"168\" width=\"78\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.18\"/><line x1=\"12\" y1=\"12\" x2=\"12\" y2=\"206\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"98\" y1=\"12\" x2=\"98\" y2=\"206\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"176\" y1=\"12\" x2=\"176\" y2=\"206\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"254\" y1=\"12\" x2=\"254\" y2=\"206\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"332\" y1=\"12\" x2=\"332\" y2=\"206\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"410\" y1=\"12\" x2=\"410\" y2=\"206\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"12\" x2=\"410\" y2=\"12\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"54\" x2=\"410\" y2=\"54\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"92\" x2=\"410\" y2=\"92\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"130\" x2=\"410\" y2=\"130\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"168\" x2=\"410\" y2=\"168\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"206\" x2=\"410\" y2=\"206\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"12\" x2=\"98\" y2=\"54\" stroke=\"#1f2937\" stroke-width=\"1\"/><text x=\"90\" y=\"30\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"end\" fill=\"#1f2937\">乙</text><text x=\"22\" y=\"46\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\">甲</text><text x=\"137\" y=\"39\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">A</text><text x=\"55\" y=\"79\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">A</text><text x=\"137\" y=\"79\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#e11d48\">(A, A)</text><text x=\"215\" y=\"79\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(A, B)</text><text x=\"293\" y=\"79\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(A, C)</text><text x=\"371\" y=\"79\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(A, D)</text><text x=\"215\" y=\"39\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">B</text><text x=\"55\" y=\"117\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">B</text><text x=\"137\" y=\"117\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(B, A)</text><text x=\"215\" y=\"117\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#e11d48\">(B, B)</text><text x=\"293\" y=\"117\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(B, C)</text><text x=\"371\" y=\"117\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(B, D)</text><text x=\"293\" y=\"39\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">C</text><text x=\"55\" y=\"155\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">C</text><text x=\"137\" y=\"155\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(C, A)</text><text x=\"215\" y=\"155\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(C, B)</text><text x=\"293\" y=\"155\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#e11d48\">(C, C)</text><text x=\"371\" y=\"155\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(C, D)</text><text x=\"371\" y=\"39\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">D</text><text x=\"55\" y=\"193\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">D</text><text x=\"137\" y=\"193\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(D, A)</text><text x=\"215\" y=\"193\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(D, B)</text><text x=\"293\" y=\"193\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(D, C)</text><text x=\"371\" y=\"193\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#e11d48\">(D, D)</text></svg>",
          "caption": "第（2）问甲、乙选择入口的全部 $16$ 种等可能结果",
          "legend": [
            {
              "color": "#e11d48",
              "style": "fill",
              "label": "甲、乙选同一个入口的 $4$ 种结果：$(A,A)$、$(B,B)$、$(C,C)$、$(D,D)$"
            }
          ]
        }
      ],
      "pitfalls": [
        "误以为甲选完一个入口后乙不能再选同一个入口，把对角线上的 $4$ 种结果去掉，会把总结果错算成 $12$ 种。"
      ],
      "summary": "两人各自独立做选择求概率：先确认能否重复选，再列表列出全部等可能结果，用满足条件的结果数除以总结果数并约分。"
    },
    "19": {
      "answer": "（1）位似中心 $P(-5,-1)$，见第一幅图解；（2）$A_2(-4,-2)$，$B_2(-2,-6)$，$\\triangle OA_2B_2$ 见第二幅图解；（3）$10$",
      "knowledge": [
        {
          "name": "位似中心的找法",
          "content": "位似图形的每组对应点所在的直线都经过位似中心。在网格中找位似中心时，连接两组（或三组）对应点并延长，它们的交点就是位似中心。"
        },
        {
          "name": "以原点为位似中心的坐标变换与面积比",
          "content": "以原点为位似中心、相似比为 $k$ 时，同侧位似对应点的横、纵坐标都乘 $k$，异侧都乘 $-k$。位似图形也是相似图形，面积的比等于相似比的平方。"
        }
      ],
      "keys": [
        {
          "q": "△O₁A₁B₁ 与 △OAB 是关于点 P 为位似中心的位似图形",
          "m": "点 $O_1$ 对点 $O$、点 $A_1$ 对点 $A$、点 $B_1$ 对点 $B$，连接对应点并延长，交点就是位似中心 $P$。",
          "at": [
            [
              1,
              "连接 $O_1O$、$A_1A$、$B_1B$ 并向左延长"
            ]
          ]
        },
        {
          "q": "以原点 O 为位似中心",
          "m": "可以直接把原三角形顶点的横、纵坐标乘同一个数。",
          "at": [
            [
              2,
              "$\\because$ 以原点 $O(0,0)$ 为位似中心"
            ]
          ]
        },
        {
          "q": "在第三象限",
          "m": "原三角形 $\\triangle OAB$ 就在第三象限，新图形也在第三象限，属于同侧位似，坐标乘正数 $2$。",
          "at": [
            [
              2,
              "$\\triangle OAB$ 也在第三象限，两个三角形在原点同侧"
            ]
          ]
        },
        {
          "q": "位似比为 2 : 1",
          "m": "新图形放大为原来的 $2$ 倍，横、纵坐标都乘 $2$，面积扩大为原来的 $2^2=4$ 倍。",
          "at": [
            [
              2,
              "横、纵坐标都乘 $2$"
            ],
            [
              3,
              "$\\because\\triangle OA_2B_2$ 与 $\\triangle OAB$ 的位似比是 $2:1$"
            ]
          ]
        },
        {
          "q": "S△OAB 的面积为 2.5",
          "m": "乘面积比 $4$ 就得到 $\\triangle OA_2B_2$ 的面积。",
          "at": [
            [
              3,
              "$\\therefore S_{\\triangle OA_2B_2}=4\\times2.5=10$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "在图中标出位似中心 P 的位置",
          "m": "作对应点连线的交点并写出坐标。"
        },
        {
          "goal": true,
          "q": "△OA₂B₂ 的面积",
          "m": "用“面积比等于位似比的平方”计算。"
        }
      ],
      "idea": "第（1）问读出对应点坐标，连线找交点 $P$；第（2）问判断在原点同侧，将 $A$、$B$ 坐标都乘 $2$ 描点连线；第（3）问用面积比等于相似比的平方求面积。",
      "steps": [
        {
          "title": "（1）作对应点连线，确定位似中心 $P$",
          "work": [
            "从题图网格读出各顶点坐标：$O(0,0)$、$A(-2,-1)$、$B(-1,-3)$；对应顶点 $O_1(5,1)$、$A_1(1,-1)$、$B_1(3,-5)$",
            "连接 $O_1O$、$A_1A$、$B_1B$ 并向左延长（第一幅图中红色虚线）",
            "看水平与竖直格数：从 $O_1(5,1)$ 到 $O(0,0)$ 是向左 $5$ 格、向下 $1$ 格，再向左 $5$ 格、向下 $1$ 格到达点 $(-5,-1)$",
            "检验点 $A_1(1,-1)$、$A(-2,-1)$ 都在水平线 $y=-1$ 上，也经过点 $(-5,-1)$；从 $B_1(3,-5)$ 到 $B(-1,-3)$ 是向左 $4$ 格、向上 $2$ 格，再向左 $4$ 格、向上 $2$ 格也恰好到达点 $(-5,-1)$",
            "$\\therefore$ 三条直线交于点 $P(-5,-1)$，点 $P$ 即为位似中心"
          ],
          "why": "在方格纸里按“向左几格、上下几格”延画，能准确落在格点上，不会画偏。"
        },
        {
          "title": "（2）算对应点坐标，在第三象限画出 $\\triangle OA_2B_2$",
          "work": [
            "$\\because$ 以原点 $O(0,0)$ 为位似中心，$\\triangle OA_2B_2$ 在第三象限，$\\triangle OAB$ 也在第三象限，两个三角形在原点同侧，位似比为 $2:1$",
            "$\\therefore$ 各对应点的横、纵坐标都乘 $2$",
            "原点 $O(0,0)$ 对应点仍是 $O(0,0)$",
            "点 $A(-2,-1)$ 对应点 $A_2(-2\\times2,\\ -1\\times2)$，即 $A_2(-4,-2)$",
            "点 $B(-1,-3)$ 对应点 $B_2(-1\\times2,\\ -3\\times2)$，即 $B_2(-2,-6)$",
            "在网格中描出点 $A_2(-4,-2)$、$B_2(-2,-6)$，沿第二幅图中蓝色虚线位似射线放大，顺次连接 $O$、$A_2$、$B_2$，所得红色三角形 $\\triangle OA_2B_2$ 即为所求"
          ],
          "why": "先算准坐标再描点，比直接用直尺延长射线量长度更不容易出错。"
        },
        {
          "title": "（3）求 $\\triangle OA_2B_2$ 的面积",
          "work": [
            "$\\because\\triangle OA_2B_2$ 与 $\\triangle OAB$ 的位似比是 $2:1$",
            "$\\therefore\\dfrac{S_{\\triangle OA_2B_2}}{S_{\\triangle OAB}}=\\left(\\dfrac{2}{1}\\right)^2=4$（相似三角形面积的比等于相似比的平方）",
            "$\\because S_{\\triangle OAB}=2.5$",
            "$\\therefore S_{\\triangle OA_2B_2}=4\\times2.5=10$"
          ],
          "why": "已经知道 $\\triangle OAB$ 的面积和相似比，用面积比直接乘 $4$ 最快。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "$\\therefore S_{\\triangle OA_2B_2}=4\\times2.5=10$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 314.29\"><line x1=\"31.4\" y1=\"286.0\" x2=\"31.4\" y2=\"34.6\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"62.9\" y1=\"286.0\" x2=\"62.9\" y2=\"34.6\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"94.3\" y1=\"286.0\" x2=\"94.3\" y2=\"34.6\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"125.7\" y1=\"286.0\" x2=\"125.7\" y2=\"34.6\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"157.1\" y1=\"286.0\" x2=\"157.1\" y2=\"34.6\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"188.6\" y1=\"286.0\" x2=\"188.6\" y2=\"34.6\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"220.0\" y1=\"286.0\" x2=\"220.0\" y2=\"34.6\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"251.4\" y1=\"286.0\" x2=\"251.4\" y2=\"34.6\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"282.9\" y1=\"286.0\" x2=\"282.9\" y2=\"34.6\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"314.3\" y1=\"286.0\" x2=\"314.3\" y2=\"34.6\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"345.7\" y1=\"286.0\" x2=\"345.7\" y2=\"34.6\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"377.1\" y1=\"286.0\" x2=\"377.1\" y2=\"34.6\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"408.6\" y1=\"286.0\" x2=\"408.6\" y2=\"34.6\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"31.4\" y1=\"286.0\" x2=\"408.6\" y2=\"286.0\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"31.4\" y1=\"254.6\" x2=\"408.6\" y2=\"254.6\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"31.4\" y1=\"223.1\" x2=\"408.6\" y2=\"223.1\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"31.4\" y1=\"191.7\" x2=\"408.6\" y2=\"191.7\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"31.4\" y1=\"160.3\" x2=\"408.6\" y2=\"160.3\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"31.4\" y1=\"128.9\" x2=\"408.6\" y2=\"128.9\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"31.4\" y1=\"97.4\" x2=\"408.6\" y2=\"97.4\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"31.4\" y1=\"66.0\" x2=\"408.6\" y2=\"66.0\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"31.4\" y1=\"34.6\" x2=\"408.6\" y2=\"34.6\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"22\" y1=\"97.43\" x2=\"418\" y2=\"97.43\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"220\" y1=\"292.29\" x2=\"220\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M418,97.43 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M220,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polygon points=\"220,97.43 157.14,128.86 188.57,191.71\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"377.14,66 251.43,128.86 314.29,254.57\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"62.86\" y1=\"128.86\" x2=\"377.14\" y2=\"66\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"62.86\" y1=\"128.86\" x2=\"251.43\" y2=\"128.86\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"62.86\" y1=\"128.86\" x2=\"314.29\" y2=\"254.57\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"414\" y=\"115.43\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"228\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><circle cx=\"220\" cy=\"97.43\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"206\" y=\"91.43\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"157.14\" cy=\"128.86\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"142.14\" y=\"145.86\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"188.57\" cy=\"191.71\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"174.57\" y=\"205.71\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"377.14\" cy=\"66\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"381.14\" y=\"60\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"251.43\" cy=\"128.86\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"233\" y=\"146\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"314.29\" cy=\"254.57\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"319.29\" y=\"264.57\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"62.86\" cy=\"128.86\" r=\"3.2\" fill=\"#e11d48\"/><text x=\"46.86\" y=\"122.86\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">P</text></svg>",
          "caption": "第（1）问：连接对应点并延长，三条红色虚线交于位似中心 $P(-5,-1)$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "对应点连线 $O_1O$、$A_1A$、$B_1B$ 的延长线，交于 $P(-5,-1)$"
            }
          ]
        },
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 415.37\"><line x1=\"39.7\" y1=\"358.0\" x2=\"39.7\" y2=\"48.5\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"83.9\" y1=\"358.0\" x2=\"83.9\" y2=\"48.5\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"128.1\" y1=\"358.0\" x2=\"128.1\" y2=\"48.5\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"172.3\" y1=\"358.0\" x2=\"172.3\" y2=\"48.5\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"216.5\" y1=\"358.0\" x2=\"216.5\" y2=\"48.5\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"260.7\" y1=\"358.0\" x2=\"260.7\" y2=\"48.5\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"304.9\" y1=\"358.0\" x2=\"304.9\" y2=\"48.5\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"349.2\" y1=\"358.0\" x2=\"349.2\" y2=\"48.5\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"39.7\" y1=\"358.0\" x2=\"349.2\" y2=\"358.0\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"39.7\" y1=\"313.8\" x2=\"349.2\" y2=\"313.8\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"39.7\" y1=\"269.6\" x2=\"349.2\" y2=\"269.6\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"39.7\" y1=\"225.4\" x2=\"349.2\" y2=\"225.4\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"39.7\" y1=\"181.2\" x2=\"349.2\" y2=\"181.2\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"39.7\" y1=\"136.9\" x2=\"349.2\" y2=\"136.9\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"39.7\" y1=\"92.7\" x2=\"349.2\" y2=\"92.7\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"39.7\" y1=\"48.5\" x2=\"349.2\" y2=\"48.5\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><polygon points=\"260.74,92.74 83.89,181.16 172.32,358\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"22\" y1=\"92.74\" x2=\"358\" y2=\"92.74\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"260.74\" y1=\"393.37\" x2=\"260.74\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M358,92.74 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M260.74,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polygon points=\"260.74,92.74 172.32,136.95 216.53,225.37\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"260.74,92.74 83.89,181.16 172.32,358\" stroke=\"#e11d48\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"260.74\" y1=\"92.74\" x2=\"83.89\" y2=\"181.16\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"260.74\" y1=\"92.74\" x2=\"172.32\" y2=\"358\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"354\" y=\"110.74\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"268.74\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><circle cx=\"260.74\" cy=\"92.74\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"266.74\" y=\"86.74\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"172.32\" cy=\"136.95\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"156.32\" y=\"132.95\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"216.53\" cy=\"225.37\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"222.53\" y=\"229.37\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"83.89\" cy=\"181.16\" r=\"3\" fill=\"#e11d48\"/><text x=\"61.89\" y=\"187.16\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">A<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"172.32\" cy=\"358\" r=\"3\" fill=\"#e11d48\"/><text x=\"179.32\" y=\"366\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">B<tspan font-size=\"11\" dy=\"4\">2</tspan></text></svg>",
          "caption": "第（2）问：以原点 $O$ 为位似中心在第三象限按 $2:1$ 放大得到 $\\triangle OA_2B_2$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "solid",
              "label": "所求 $\\triangle OA_2B_2$，顶点 $A_2(-4,-2)$、$B_2(-2,-6)$"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "位似射线 $OA_2$、$OB_2$"
            }
          ]
        }
      ],
      "check": "第（3）问用割补法验一遍：用长为 $4$、宽为 $6$ 的长方形围住 $\\triangle OA_2B_2$，面积为 $24$；减去周围三个直角三角形的面积 $\\dfrac{1}{2}\\times4\\times2=4$、$\\dfrac{1}{2}\\times2\\times4=4$、$\\dfrac{1}{2}\\times2\\times6=6$，得 $24-4-4-6=10$，正确。",
      "pitfalls": [
        "第（2）问没注意“在第三象限”，把坐标乘了 $-2$ 画到了第一象限。",
        "第（3）问忘记把相似比平方，错算成 $2.5\\times2=5$。"
      ],
      "summary": "网格位似题：找位似中心连对应点求交点；以原点为中心画位似图形先判同侧（乘 $k$）还是异侧（乘 $-k$）；求面积记住乘相似比的平方。"
    },
    "20": {
      "answer": "（1）$y=-5x^2+50x+3000$（$0\\le x\\le30$）；（2）$74$ 元；（3）每盒月饼售价定为 $75$ 元时利润最大，最大利润是 $3125$ 元",
      "knowledge": [
        {
          "name": "销售利润问题的数量关系",
          "content": "每盒利润 $=$ 每盒售价 $-$ 每盒进价；每天总利润 $=$ 每盒利润 $\\times$ 每天销量。售价变动引起销量变动时，先分别用未知数表示每盒利润和每天销量，再相乘。"
        },
        {
          "name": "用配方法求二次函数的最大值",
          "content": "把 $y=ax^2+bx+c$（$a<0$）配方成 $y=a(x-h)^2+k$，如果 $h$ 在自变量的取值范围内，那么当 $x=h$ 时，$y$ 取得最大值 $k$。"
        }
      ],
      "keys": [
        {
          "q": "以 50 元/盒的价格购进",
          "m": "每盒进价是 $50$ 元。",
          "at": [
            [
              1,
              "每盒利润为 $(80-x-50)=(30-x)$ 元"
            ]
          ]
        },
        {
          "q": "售价定为 80 元/盒时，每天可售出 100 盒；售价每降低 1 元/盒时，每天可多售出 5 盒",
          "m": "降低 $x$ 元后，售价变成 $(80-x)$ 元，销量多出 $5x$ 盒，变成 $(100+5x)$ 盒。",
          "at": [
            [
              1,
              "每盒售价为 $(80-x)$ 元"
            ],
            [
              1,
              "每天销量为 $(100+5x)$ 盒"
            ]
          ]
        },
        {
          "q": "利润为 3120 元",
          "m": "令 $y=3120$，得到关于 $x$ 的一元二次方程。",
          "at": [
            [
              2,
              "令 $y=3120$，得 $-5x^2+50x+3000=3120$"
            ]
          ]
        },
        {
          "q": "为了尽快减少库存",
          "m": "卖得越多库存减得越快，降价越多卖得越多，两个根里要选较大的 $x$。",
          "at": [
            [
              2,
              "$\\because$ 为了尽快减少库存，要尽量多卖出月饼，即降价幅度 $x$ 要更大"
            ]
          ]
        },
        {
          "goal": true,
          "q": "每盒月饼的售价应定为多少元",
          "m": "求出的是降价金额 $x$，最后必须算售价 $80-x$。"
        },
        {
          "goal": true,
          "q": "最大利润是多少",
          "m": "配方求最大值，同时算出此时售价 $80-x$。"
        }
      ],
      "idea": "第（1）问先写出降价 $x$ 元后的单盒利润和销量，相乘化简并写清 $x$ 的范围；第（2）问令 $y=3120$ 解方程，按“减少库存”选较大的 $x$ 再算售价；第（3）问配方求最大值和对应售价。",
      "steps": [
        {
          "title": "（1）列总利润 $y$ 关于降价 $x$ 的函数解析式",
          "work": [
            "售价降低 $x$ 元/盒后，每盒售价为 $(80-x)$ 元",
            "每盒利润为 $(80-x-50)=(30-x)$ 元（每盒利润等于售价减进价）",
            "每天销量为 $(100+5x)$ 盒（每降 $1$ 元多卖 $5$ 盒，降 $x$ 元多卖 $5x$ 盒）",
            "$y=(30-x)(100+5x)$（总利润等于每盒利润乘每天销量）",
            "$y=3000+150x-100x-5x^2$（多项式乘多项式展开）",
            "$y=-5x^2+50x+3000$（合并同类项并按降幂排列）",
            "因为降价非负且不亏本，需 $x\\ge0$ 且 $30-x\\ge0$，所以 $0\\le x\\le30$"
          ],
          "why": "先把售价、单盒利润、销量三项分别写成含 $x$ 的式子，相乘就不容易算错。"
        },
        {
          "title": "（2）令 $y=3120$ 解方程，按要求取舍并求售价",
          "work": [
            "令 $y=3120$，得 $-5x^2+50x+3000=3120$",
            "$-5x^2+50x-120=0$（移项、合并）",
            "$x^2-10x+24=0$（两边都除以 $-5$）",
            "$(x-4)(x-6)=0$（因式分解，$-4$ 加 $-6$ 是 $-10$，$(-4)\\times(-6)=24$）",
            "$x_1=4$，$x_2=6$（两个值都在 $0\\le x\\le30$ 内）",
            "$\\because$ 为了尽快减少库存，要尽量多卖出月饼，即降价幅度 $x$ 要更大",
            "$\\therefore$ 舍去 $x=4$，取 $x=6$",
            "此时每盒月饼的售价为 $80-6=74$（元）",
            "答：每盒月饼的售价应定为 $74$ 元。"
          ],
          "why": "利润达到 $3120$ 元有两个方案，一个是降 $4$ 元（卖 $120$ 盒），一个是降 $6$ 元（卖 $130$ 盒），要尽快减少库存就选卖得多、降价多的方案（$x=6$）。"
        },
        {
          "title": "（3）配方求最大利润及对应售价",
          "work": [
            "$y=-5x^2+50x+3000$",
            "$=-5(x^2-10x)+3000$（前两项提出 $-5$）",
            "$=-5(x^2-10x+25)+125+3000$（括号内加 $25$ 实际减了 $5\\times25=125$，括号外加 $125$）",
            "$=-5(x-5)^2+3125$",
            "$\\because-5<0$，抛物线开口向下，且 $x=5$ 在 $0\\le x\\le30$ 范围内",
            "$\\therefore$ 当 $x=5$ 时，$y$ 取得最大值 $3125$",
            "此时每盒月饼的售价为 $80-5=75$（元）",
            "答：每盒月饼的售价定为 $75$ 元时，每天获得利润最大，最大利润是 $3125$ 元。"
          ],
          "why": "配方成顶点式可以直接看出最大利润和对应的降价数 $x$，再别忘了用 $80-x$ 换回售价。"
        }
      ],
      "crux": 1,
      "end": [
        3,
        "最大利润是 $3125$ 元"
      ],
      "check": "直接按题目意思验：售价 $74$ 元时每盒赚 $24$ 元，降了 $6$ 元卖 $100+30=130$ 盒，$24\\times130=3120$ 元；售价 $75$ 元时每盒赚 $25$ 元，降了 $5$ 元卖 $125$ 盒，$25\\times125=3125$ 元。完全正确。",
      "pitfalls": [
        "第（2）（3）问算出 $x=6$、$x=5$ 就直接作答，忘记题目问的是“每盒售价”而不是“降价金额”，必须用 $80-x$ 算出 $74$ 元和 $75$ 元。",
        "第（3）问配方提取 $-5$ 后，括号外只加 $25$ 而忘了乘 $5$ 加 $125$，会算错最大利润。"
      ],
      "summary": "销售降价利润题：设降价 $x$ 元，总利润等于（原单件利润减 $x$）乘（原销量加多卖的件数），解完方程和配方后一定核对问的是降价还是售价。"
    },
    "21": {
      "answer": "任务一：$x+9$；任务二：旗杆 $AM$ 的高为 $12.8$ m",
      "knowledge": [
        {
          "name": "两角分别相等的两个三角形相似",
          "content": "旗杆和标杆都垂直于地面时，它们互相平行，与视线和地面构成“A 字形”相似三角形。"
        },
        {
          "name": "相似三角形的对应边成比例",
          "content": "利用两根等高标杆得到两组关于同一个未知高度的比例式，把两个式子连成方程就能先解出未知水平距离，再求高度。"
        }
      ],
      "keys": [
        {
          "q": "升旗台的高度 BM = 1.2 m",
          "m": "用相似求出的是旗杆顶到地面的总高度 $AB$，最后必须减去 $BM=1.2$ m 才是旗杆 $AM$ 的高。",
          "at": [
            [
              4,
              "$\\therefore AM=AB-BM=14-1.2=12.8$"
            ]
          ]
        },
        {
          "q": "两根高度均为 2 m 的标杆 CD 和 FG，两根标杆的距离 DG = 6 m",
          "m": "$CD=FG=2$ m 让两个比例式左边都是 $\\dfrac{2}{AB}$，可以直接让右边相等。",
          "at": [
            [
              1,
              "$DG=6$ m"
            ],
            [
              3,
              "$\\because CD=FG=2$ m"
            ]
          ]
        },
        {
          "q": "从 D 点后退 2 m 到 E 点",
          "m": "$DE=2$ m，所以 $BE=BD+DE=x+2$。",
          "at": [
            [
              2,
              "$BE=BD+DE=x+2$"
            ]
          ]
        },
        {
          "q": "从 G 点后退 3 m 到 H 点",
          "m": "$GH=3$ m，用来算 $BH$ 和第二组相似比例。",
          "at": [
            [
              1,
              "$GH=3$ m"
            ],
            [
              2,
              "$\\therefore\\dfrac{FG}{AB}=\\dfrac{GH}{BH}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "表示 BH =",
          "m": "把 $BD$、$DG$、$GH$ 三段加起来。"
        },
        {
          "goal": true,
          "q": "求旗杆 AM 的高",
          "m": "先求 $x$，再求总高 $AB$，最后减升旗台高 $BM$。"
        }
      ],
      "idea": "任务一把地面三段相加表示 $BH$；任务二分别证两对“A 字形”相似，借助两根标杆一样高（$CD=FG=2$）列方程先求 $x$，再求总高 $AB$，最后减去升旗台高度 $BM$。",
      "steps": [
        {
          "title": "任务一：用含 $x$ 的式子表示 $BH$",
          "work": [
            "$\\because$ 点 $B$、$D$、$G$、$H$ 依次在同一条直线上，$BD=x$ m，$DG=6$ m，$GH=3$ m",
            "$\\therefore BH=BD+DG+GH=x+6+3=(x+9)$（m）"
          ],
          "why": "题图中从左到右依次是 $B$、$D$、$E$、$G$、$H$，不要把 $DE=2$ m 重复加进去，因为 $DG=6$ m 已经包含 $DE$。"
        },
        {
          "title": "任务二：证明两组三角形相似",
          "work": [
            "$\\because$ 旗杆和两根标杆都垂直于地面 $BH$",
            "$\\therefore CD\\parallel AB$，$FG\\parallel AB$（垂直于同一条直线的两条直线平行）",
            "在 $\\triangle ECD$ 和 $\\triangle EAB$ 中，$\\because CD\\parallel AB$",
            "$\\therefore\\angle ECD=\\angle EAB$（两直线平行，同位角相等），$\\angle E=\\angle E$（公共角）",
            "$\\therefore\\triangle ECD\\sim\\triangle EAB$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{CD}{AB}=\\dfrac{DE}{BE}$（相似三角形的对应边成比例）",
            "其中 $BE=BD+DE=x+2$，代入 $CD=2$、$DE=2$，得 $\\dfrac{2}{AB}=\\dfrac{2}{x+2}$　①",
            "在 $\\triangle HFG$ 和 $\\triangle HAB$ 中，$\\because FG\\parallel AB$",
            "$\\therefore\\angle HFG=\\angle HAB$（两直线平行，同位角相等），$\\angle H=\\angle H$（公共角）",
            "$\\therefore\\triangle HFG\\sim\\triangle HAB$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{FG}{AB}=\\dfrac{GH}{BH}$（相似三角形的对应边成比例）",
            "代入 $FG=2$、$GH=3$、$BH=x+9$，得 $\\dfrac{2}{AB}=\\dfrac{3}{x+9}$　②"
          ],
          "why": "单看一根标杆时 $AB$ 和 $x$ 都未知，两根标杆各自给出一个比例式，正好凑成两个方程。"
        },
        {
          "title": "任务二：联立求 $x$ 和 $AB$",
          "work": [
            "$\\because CD=FG=2$ m，式子①和②的左边都是 $\\dfrac{2}{AB}$",
            "$\\therefore\\dfrac{2}{x+2}=\\dfrac{3}{x+9}$",
            "$2(x+9)=3(x+2)$（交叉相乘）",
            "$2x+18=3x+6$（去括号）",
            "$18-6=3x-2x$（移项）",
            "$x=12$（合并同类项）",
            "检验：当 $x=12$ 时，$x+2=14\\ne0$，$x+9=21\\ne0$，是原方程的解",
            "把 $x=12$ 代入①，得 $\\dfrac{2}{AB}=\\dfrac{2}{12+2}=\\dfrac{2}{14}$",
            "$\\therefore AB=14$（m）"
          ],
          "why": "两式左边相等，让右边直接相等就消去了 $AB$，先解出 $x$ 再回头算 $AB$。"
        },
        {
          "title": "任务二：减去升旗台高度求旗杆 $AM$",
          "work": [
            "$\\because BM=1.2$ m，点 $M$ 在线段 $AB$ 上",
            "$\\therefore AM=AB-BM=14-1.2=12.8$（m）",
            "答：旗杆 $AM$ 的高为 $12.8$ m。"
          ],
          "why": "$AB$ 是从地面到旗杆顶的总高度，旗杆站在 $1.2$ m 高的升旗台上，必须把升旗台高度减掉。"
        }
      ],
      "crux": 3,
      "end": [
        4,
        "$\\therefore AM=AB-BM=14-1.2=12.8$"
      ],
      "check": "把 $x=12$、$AB=14$ 代入②验一遍：左边 $\\dfrac{2}{14}=\\dfrac{1}{7}$，右边 $\\dfrac{3}{12+9}=\\dfrac{3}{21}=\\dfrac{1}{7}$，两边相等，正确。",
      "pitfalls": [
        "任务一把 $DE=2$ m 也加进 $BH$ 里，错写成 $x+11$。$DG=6$ m 是两根标杆的距离，点 $E$ 在 $D$、$G$ 之间，不在 $DG$ 外面。",
        "任务二算出 $AB=14$ m 就直接写答，漏减升旗台高度 $BM=1.2$ m。"
      ],
      "summary": "双标杆测高问题：用同一个未知数 $x$ 表示物体到近标杆的距离，借助两次“A 字形”相似消去物体总高先解 $x$，最后看是否需要加减底座高度。"
    },
    "22": {
      "answer": "（1）$y=-2(x-3)^2+18$；（2）① 向上平移 $1.5$ m；② 向右平移 $\\dfrac{1}{2}$ m 或 $\\dfrac{3}{2}$ m",
      "knowledge": [
        {
          "name": "用顶点式求二次函数表达式",
          "content": "已知抛物线的顶点 $(h,k)$ 时，直接设表达式为 $y=a(x-h)^2+k$，再代入抛物线上另一个已知点求出 $a$。"
        },
        {
          "name": "抛物线的平移",
          "content": "抛物线形状不变只平移时，$a$ 不变：向上平移 $h$ 个单位，常数项加 $h$；向右平移 $k$ 个单位，括号里把 $x$ 换成 $x-k$（若算出的 $k<0$ 则表示向左平移）。"
        }
      ],
      "keys": [
        {
          "q": "从水枪喷水口 O 处喷出",
          "m": "喷水口在原点 $O(0,0)$，说明抛物线经过点 $(0,0)$。",
          "at": [
            [
              1,
              "把原点 $O(0,0)$ 代入 $y=a(x-3)^2+18$"
            ]
          ]
        },
        {
          "q": "水平距离为 3 m 时，达到最高点，此时喷出水流的高度为 18 m",
          "m": "抛物线的顶点坐标是 $(3,18)$，直接设顶点式最省事。",
          "at": [
            [
              1,
              "设抛物线的表达式为 $y=a(x-3)^2+18$"
            ]
          ]
        },
        {
          "q": "水平距离为 4 m，高楼外墙上的点 B 处距离地面的高度是 17.5 m",
          "m": "点 $B$ 的坐标是 $(4,17.5)$，平移后的抛物线必须经过点 $B(4,17.5)$。",
          "at": [
            [
              2,
              "点 $B$ 的坐标为 $(4,17.5)$"
            ],
            [
              3,
              "把点 $B(4,17.5)$ 代入 $y=-2(x-3-k)^2+18$"
            ]
          ]
        },
        {
          "q": "喷出的水流所在抛物线的形状保持不变",
          "m": "平移不改变开口大小和方向，二次项系数仍是 $a=-2$。",
          "at": [
            [
              2,
              "设向上平移 $h$ m，平移后的表达式为 $y=-2(x-3)^2+18+h$"
            ],
            [
              3,
              "设向右平移 $k$ m，平移后的表达式为 $y=-2(x-3-k)^2+18$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求 y 关于 x 的函数表达式",
          "m": "求出 $a$ 并写出完整表达式。"
        },
        {
          "goal": true,
          "q": "平移的方向和距离",
          "m": "水平平移有两个解，都要写全，并且写清是向左还是向右。"
        }
      ],
      "idea": "第（1）问用顶点 $(3,18)$ 设顶点式，代入原点求 $a$；第（2）问分别写出竖直平移和水平平移后的表达式，代入点 $B(4,17.5)$ 解方程即可。",
      "steps": [
        {
          "title": "（1）设顶点式，代入原点求表达式",
          "work": [
            "$\\because$ 抛物线的最高点（顶点）是 $(3,18)$",
            "$\\therefore$ 设抛物线的表达式为 $y=a(x-3)^2+18$",
            "把原点 $O(0,0)$ 代入 $y=a(x-3)^2+18$，得 $a(0-3)^2+18=0$",
            "$9a+18=0$（$(-3)^2=9$）",
            "$9a=-18$（移项）",
            "$a=-2$（两边都除以 $9$）",
            "$\\therefore y$ 关于 $x$ 的函数表达式为 $y=-2(x-3)^2+18$（也可以展开写成 $y=-2x^2+12x$）"
          ],
          "why": "题目直接给了最高点的位置，设顶点式只有一个未知数 $a$，代入原点一步就求出。"
        },
        {
          "title": "（2）① 求竖直向上平移的距离",
          "work": [
            "由题意，点 $B$ 的坐标为 $(4,17.5)$",
            "设向上平移 $h$ m，平移后的表达式为 $y=-2(x-3)^2+18+h$（图中红色虚线）",
            "把点 $B(4,17.5)$ 代入，得 $-2(4-3)^2+18+h=17.5$",
            "$-2\\times1+18+h=17.5$",
            "$16+h=17.5$",
            "$h=1.5$（m）",
            "答：水枪喷水口沿竖直方向向上平移的距离为 $1.5$ m。"
          ],
          "why": "不平移时 $x=4$ 处水流高度是 $16$ m（点 $A$），要升高到点 $B$ 的 $17.5$ m，正好要向上平移 $1.5$ m。"
        },
        {
          "title": "（2）② 求水平平移的方向和距离",
          "work": [
            "设向右平移 $k$ m，平移后的表达式为 $y=-2(x-3-k)^2+18$",
            "把点 $B(4,17.5)$ 代入 $y=-2(x-3-k)^2+18$，得 $-2(4-3-k)^2+18=17.5$",
            "$-2(1-k)^2=-0.5$（移项）",
            "$(1-k)^2=0.25=\\dfrac{1}{4}$（两边都除以 $-2$）",
            "$1-k=\\dfrac{1}{2}$ 或 $1-k=-\\dfrac{1}{2}$（$\\dfrac{1}{4}$ 的平方根是 $\\dfrac{1}{2}$ 和 $-\\dfrac{1}{2}$）",
            "解得 $k_1=\\dfrac{1}{2}$，$k_2=\\dfrac{3}{2}$",
            "因为 $k_1=\\dfrac{1}{2}>0$、$k_2=\\dfrac{3}{2}>0$，且平移后喷水口横坐标 $\\dfrac{1}{2}$、$\\dfrac{3}{2}$ 都小于高楼所在位置 $4$，都符合实际",
            "$\\therefore$ 沿水平方向向右平移 $\\dfrac{1}{2}$ m（图中蓝色虚线）或向右平移 $\\dfrac{3}{2}$ m（图中绿色虚线）"
          ],
          "why": "水流落到 $17.5$ m 高度时，点 $B$ 可能在抛物线顶点的右侧（上升过最高点后再落到 $B$，蓝色虚线），也可能在顶点的左侧（还在上升时就打到 $B$，绿色虚线），所以有两个解。"
        }
      ],
      "crux": 3,
      "end": [
        3,
        "向右平移 $\\dfrac{1}{2}$ m（图中蓝色虚线）或向右平移 $\\dfrac{3}{2}$ m（图中绿色虚线）"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 475.52\"><line x1=\"24\" y1=\"423.76\" x2=\"396\" y2=\"423.76\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"51.76\" y1=\"451.52\" x2=\"51.76\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M396,423.76 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M51.76,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"273.85\" y1=\"423.76\" x2=\"273.85\" y2=\"35.1\" stroke=\"#9ca3af\" stroke-width=\"2.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"51.76,423.76 53.15,418.23 54.54,412.75 55.93,407.31 57.31,401.92 58.7,396.58 60.09,391.28 61.48,386.03 62.87,380.82 64.25,375.66 65.64,370.55 67.03,365.49 68.42,360.47 69.81,355.49 71.19,350.56 72.58,345.68 73.97,340.85 75.36,336.06 76.75,331.32 78.13,326.62 79.52,321.97 80.91,317.37 82.3,312.81 83.69,308.3 85.07,303.83 86.46,299.41 87.85,295.04 89.24,290.72 90.63,286.44 92.01,282.2 93.4,278.01 94.79,273.87 96.18,269.78 97.57,265.73 98.96,261.73 100.34,257.77 101.73,253.86 103.12,250 104.51,246.18 105.9,242.41 107.28,238.69 108.67,235.01 110.06,231.38 111.45,227.79 112.84,224.25 114.22,220.76 115.61,217.31 117,213.91 118.39,210.56 119.78,207.25 121.16,203.99 122.55,200.77 123.94,197.6 125.33,194.48 126.72,191.4 128.1,188.37 129.49,185.39 130.88,182.45 132.27,179.56 133.66,176.71 135.04,173.91 136.43,171.16 137.82,168.45 139.21,165.79 140.6,163.18 141.99,160.61 143.37,158.09 144.76,155.61 146.15,153.18 147.54,150.8 148.93,148.46 150.31,146.17 151.7,143.93 153.09,141.73 154.48,139.58 155.87,137.47 157.25,135.41 158.64,133.4 160.03,131.44 161.42,129.52 162.81,127.64 164.19,125.81 165.58,124.03 166.97,122.3 168.36,120.61 169.75,118.97 171.13,117.37 172.52,115.82 173.91,114.32 175.3,112.86 176.69,111.45 178.07,110.08 179.46,108.76 180.85,107.49 182.24,106.27 183.63,105.09 185.01,103.95 186.4,102.86 187.79,101.82 189.18,100.83 190.57,99.88 191.96,98.98 193.34,98.12 194.73,97.31 196.12,96.55 197.51,95.83 198.9,95.16 200.28,94.54 201.67,93.96 203.06,93.43 204.45,92.94 205.84,92.5 207.22,92.11 208.61,91.76 210,91.46 211.39,91.21 212.78,91 214.16,90.84 215.55,90.72 216.94,90.65 218.33,90.63 219.72,90.65 221.1,90.72 222.49,90.84 223.88,91 225.27,91.21 226.66,91.46 228.04,91.76 229.43,92.11 230.82,92.5 232.21,92.94 233.6,93.43 234.99,93.96 236.37,94.54 237.76,95.16 239.15,95.83 240.54,96.55 241.93,97.31 243.31,98.12 244.7,98.98 246.09,99.88 247.48,100.83 248.87,101.82 250.25,102.86 251.64,103.95 253.03,105.09 254.42,106.27 255.81,107.49 257.19,108.76 258.58,110.08 259.97,111.45 261.36,112.86 262.75,114.32 264.13,115.82 265.52,117.37 266.91,118.97 268.3,120.61 269.69,122.3 271.07,124.03 272.46,125.81 273.85,127.64\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"51.76,396 53.15,390.47 54.54,384.99 55.93,379.55 57.31,374.16 58.7,368.82 60.09,363.52 61.48,358.27 62.87,353.06 64.25,347.9 65.64,342.79 67.03,337.72 68.42,332.7 69.81,327.73 71.19,322.8 72.58,317.92 73.97,313.09 75.36,308.3 76.75,303.56 78.13,298.86 79.52,294.21 80.91,289.61 82.3,285.05 83.69,280.54 85.07,276.07 86.46,271.65 87.85,267.28 89.24,262.95 90.63,258.67 92.01,254.44 93.4,250.25 94.79,246.11 96.18,242.02 97.57,237.97 98.96,233.97 100.34,230.01 101.73,226.1 103.12,222.24 104.51,218.42 105.9,214.65 107.28,210.93 108.67,207.25 110.06,203.61 111.45,200.03 112.84,196.49 114.22,193 115.61,189.55 117,186.15 118.39,182.79 119.78,179.49 121.16,176.22 122.55,173.01 123.94,169.84 125.33,166.72 126.72,163.64 128.1,160.61 129.49,157.62 130.88,154.69 132.27,151.79 133.66,148.95 135.04,146.15 136.43,143.4 137.82,140.69 139.21,138.03 140.6,135.41 141.99,132.85 143.37,130.33 144.76,127.85 146.15,125.42 147.54,123.04 148.93,120.7 150.31,118.41 151.7,116.17 153.09,113.97 154.48,111.82 155.87,109.71 157.25,107.65 158.64,105.64 160.03,103.67 161.42,101.75 162.81,99.88 164.19,98.05 165.58,96.27 166.97,94.54 168.36,92.85 169.75,91.21 171.13,89.61 172.52,88.06 173.91,86.56 175.3,85.1 176.69,83.69 178.07,82.32 179.46,81 180.85,79.73 182.24,78.5 183.63,77.32 185.01,76.19 186.4,75.1 187.79,74.06 189.18,73.07 190.57,72.12 191.96,71.22 193.34,70.36 194.73,69.55 196.12,68.79 197.51,68.07 198.9,67.4 200.28,66.78 201.67,66.2 203.06,65.66 204.45,65.18 205.84,64.74 207.22,64.35 208.61,64 210,63.7 211.39,63.44 212.78,63.24 214.16,63.07 215.55,62.96 216.94,62.89 218.33,62.87 219.72,62.89 221.1,62.96 222.49,63.07 223.88,63.24 225.27,63.44 226.66,63.7 228.04,64 229.43,64.35 230.82,64.74 232.21,65.18 233.6,65.66 234.99,66.2 236.37,66.78 237.76,67.4 239.15,68.07 240.54,68.79 241.93,69.55 243.31,70.36 244.7,71.22 246.09,72.12 247.48,73.07 248.87,74.06 250.25,75.1 251.64,76.19 253.03,77.32 254.42,78.5 255.81,79.73 257.19,81 258.58,82.32 259.97,83.69 261.36,85.1 262.75,86.56 264.13,88.06 265.52,89.61 266.91,91.21 268.3,92.85 269.69,94.54 271.07,96.27 272.46,98.05 273.85,99.88\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"79.52,423.76 80.74,418.92 81.95,414.12 83.17,409.35 84.38,404.61 85.6,399.91 86.81,395.25 88.02,390.62 89.24,386.03 90.45,381.47 91.67,376.95 92.88,372.46 94.1,368.01 95.31,363.6 96.53,359.22 97.74,354.87 98.96,350.56 100.17,346.29 101.38,342.05 102.6,337.85 103.81,333.68 105.03,329.55 106.24,325.45 107.46,321.39 108.67,317.37 109.89,313.38 111.1,309.42 112.32,305.5 113.53,301.62 114.74,297.77 115.96,293.96 117.17,290.18 118.39,286.44 119.6,282.73 120.82,279.06 122.03,275.42 123.25,271.82 124.46,268.26 125.68,264.73 126.89,261.23 128.1,257.77 129.32,254.35 130.53,250.96 131.75,247.61 132.96,244.29 134.18,241.01 135.39,237.76 136.61,234.55 137.82,231.38 139.04,228.24 140.25,225.13 141.46,222.06 142.68,219.03 143.89,216.03 145.11,213.07 146.32,210.14 147.54,207.25 148.75,204.39 149.97,201.57 151.18,198.78 152.4,196.03 153.61,193.32 154.82,190.64 156.04,187.99 157.25,185.39 158.47,182.81 159.68,180.27 160.9,177.77 162.11,175.3 163.33,172.87 164.54,170.48 165.76,168.12 166.97,165.79 168.18,163.5 169.4,161.25 170.61,159.03 171.83,156.84 173.04,154.69 174.26,152.58 175.47,150.5 176.69,148.46 177.9,146.46 179.12,144.49 180.33,142.55 181.54,140.65 182.76,138.78 183.97,136.95 185.19,135.16 186.4,133.4 187.62,131.68 188.83,129.99 190.05,128.34 191.26,126.72 192.48,125.14 193.69,123.59 194.9,122.08 196.12,120.61 197.33,119.17 198.55,117.76 199.76,116.4 200.98,115.06 202.19,113.76 203.41,112.5 204.62,111.27 205.84,110.08 207.05,108.93 208.26,107.81 209.48,106.72 210.69,105.67 211.91,104.66 213.12,103.68 214.34,102.73 215.55,101.82 216.77,100.95 217.98,100.11 219.2,99.31 220.41,98.54 221.63,97.81 222.84,97.12 224.05,96.46 225.27,95.83 226.48,95.24 227.7,94.69 228.91,94.17 230.13,93.69 231.34,93.24 232.56,92.83 233.77,92.45 234.99,92.11 236.2,91.8 237.41,91.53 238.63,91.3 239.84,91.1 241.06,90.93 242.27,90.8 243.49,90.71 244.7,90.65 245.92,90.63 247.13,90.64 248.35,90.69 249.56,90.77 250.77,90.89 251.99,91.04 253.2,91.23 254.42,91.46 255.63,91.72 256.85,92.02 258.06,92.35 259.28,92.71 260.49,93.12 261.71,93.55 262.92,94.03 264.13,94.54 265.35,95.08 266.56,95.66 267.78,96.27 268.99,96.93 270.21,97.61 271.42,98.33 272.64,99.09 273.85,99.88\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"135.04,423.76 135.91,420.3 136.78,416.86 137.65,413.43 138.51,410.03 139.38,406.64 140.25,403.27 141.12,399.91 141.99,396.58 142.85,393.26 143.72,389.96 144.59,386.68 145.46,383.42 146.32,380.18 147.19,376.95 148.06,373.74 148.93,370.55 149.79,367.38 150.66,364.23 151.53,361.09 152.4,357.97 153.26,354.87 154.13,351.79 155,348.73 155.87,345.68 156.73,342.66 157.6,339.65 158.47,336.66 159.34,333.68 160.2,330.73 161.07,327.79 161.94,324.87 162.81,321.97 163.67,319.09 164.54,316.22 165.41,313.38 166.28,310.55 167.14,307.74 168.01,304.94 168.88,302.17 169.75,299.41 170.61,296.68 171.48,293.96 172.35,291.25 173.22,288.57 174.08,285.9 174.95,283.26 175.82,280.63 176.69,278.01 177.55,275.42 178.42,272.85 179.29,270.29 180.16,267.75 181.02,265.23 181.89,262.72 182.76,260.24 183.63,257.77 184.49,255.32 185.36,252.89 186.23,250.48 187.1,248.08 187.96,245.71 188.83,243.35 189.7,241.01 190.57,238.69 191.43,236.38 192.3,234.1 193.17,231.83 194.04,229.58 194.9,227.35 195.77,225.13 196.64,222.94 197.51,220.76 198.38,218.6 199.24,216.46 200.11,214.33 200.98,212.23 201.85,210.14 202.71,208.07 203.58,206.02 204.45,203.99 205.32,201.97 206.18,199.97 207.05,197.99 207.92,196.03 208.79,194.09 209.65,192.16 210.52,190.26 211.39,188.37 212.26,186.5 213.12,184.65 213.99,182.81 214.86,181 215.73,179.2 216.59,177.42 217.46,175.65 218.33,173.91 219.2,172.18 220.06,170.48 220.93,168.79 221.8,167.11 222.67,165.46 223.53,163.83 224.4,162.21 225.27,160.61 226.14,159.03 227,157.46 227.87,155.92 228.74,154.39 229.61,152.88 230.47,151.39 231.34,149.92 232.21,148.46 233.08,147.03 233.94,145.61 234.81,144.21 235.68,142.82 236.55,141.46 237.41,140.11 238.28,138.78 239.15,137.47 240.02,136.18 240.88,134.91 241.75,133.65 242.62,132.41 243.49,131.19 244.35,129.99 245.22,128.81 246.09,127.64 246.96,126.49 247.82,125.36 248.69,124.25 249.56,123.16 250.43,122.08 251.29,121.03 252.16,119.99 253.03,118.97 253.9,117.96 254.76,116.98 255.63,116.01 256.5,115.06 257.37,114.13 258.24,113.22 259.1,112.32 259.97,111.45 260.84,110.59 261.71,109.75 262.57,108.93 263.44,108.12 264.31,107.34 265.18,106.57 266.04,105.82 266.91,105.09 267.78,104.37 268.65,103.68 269.51,103 270.38,102.34 271.25,101.7 272.12,101.07 272.98,100.47 273.85,99.88\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"218.33\" y1=\"420.76\" x2=\"218.33\" y2=\"426.76\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"273.85\" y1=\"420.76\" x2=\"273.85\" y2=\"426.76\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><text x=\"392\" y=\"441.76\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"59.76\" y=\"30\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"37.76\" y=\"439.76\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"273.85\" cy=\"127.64\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"281.85\" y=\"135.64\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"273.85\" cy=\"99.88\" r=\"3.2\" fill=\"#e11d48\"/><text x=\"281.85\" y=\"95.88\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">B</text><circle cx=\"218.33\" cy=\"90.63\" r=\"2.2\" fill=\"#1f2937\"/><text x=\"214.33\" y=\"439.76\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">3</text><text x=\"269.85\" y=\"439.76\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">4</text><text x=\"71.52\" y=\"439.76\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#2563eb\">0.5</text><text x=\"129.04\" y=\"439.76\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#16a34a\">1.5</text><text x=\"279.85\" y=\"50.21\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">高楼</text></svg>",
          "caption": "竖直向上平移（红）与水平向右平移的两种情况（蓝、绿）都恰好经过点 $B(4,17.5)$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "向上平移 $1.5$ m 后的水流"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "向右平移 $\\dfrac{1}{2}$ m 后的水流（顶点在 $B$ 左侧）"
            },
            {
              "color": "#16a34a",
              "style": "dash",
              "label": "向右平移 $\\dfrac{3}{2}$ m 后的水流（顶点在 $B$ 右侧）"
            }
          ]
        }
      ],
      "check": "验算水平平移的两个解：向右移 $0.5$ m 时表达式是 $y=-2(x-3.5)^2+18$，$x=4$ 时 $y=-2\\times0.5^2+18=17.5$；向右移 $1.5$ m 时表达式是 $y=-2(x-4.5)^2+18$，$x=4$ 时 $y=-2\\times(-0.5)^2+18=17.5$，均经过点 $B$。",
      "pitfalls": [
        "第（2）②问开平方时只取 $1-k=\\dfrac{1}{2}$，漏掉负平方根 $1-k=-\\dfrac{1}{2}$，少写了向右平移 $\\dfrac{3}{2}$ m。",
        "水平平移漏写方向词“向右”。"
      ],
      "summary": "抛物线实际平移题：平移时 $a$ 不变，设平移距离写出新表达式，代入目标点解方程；二次方程开平方一定写出正负两个根并检验是否合实际。"
    },
    "23": {
      "answer": "（1）$16-t$；（2）$t=\\dfrac{16}{3}$；（3）$t=11$ 或 $t=12$",
      "knowledge": [
        {
          "name": "直角三角形的斜边大于直角边",
          "content": "在直角三角形中，斜边一定比两条直角边都长，所以直角三角形是等腰三角形时，只能两条直角边相等。"
        },
        {
          "name": "直角三角形中斜边上一点到两顶点等距的性质",
          "content": "在直角三角形 $ABC$ 中（$\\angle B=90^\\circ$），若斜边 $AC$ 上一点 $Q$ 满足 $QB=QC$，由等边对等角和互余角可推出 $QB=QA$，因此点 $Q$ 一定是斜边 $AC$ 的中点。"
        }
      ],
      "keys": [
        {
          "q": "∠B = 90°，AB = 16 cm，BC = 12 cm，AC = 20 cm",
          "m": "$\\angle B=90^\\circ$ 说明第（2）问只能 $BP=BQ$，第（3）问 $QB=QC$ 时 $Q$ 是斜边中点。",
          "at": [
            [
              2,
              "$\\because\\angle B=90^\\circ$，$PQ$ 是 $\\text{Rt}\\triangle PQB$ 的斜边"
            ],
            [
              3,
              "$\\because\\angle B=90^\\circ$，$\\therefore\\angle A+\\angle C=90^\\circ$"
            ]
          ]
        },
        {
          "q": "点 P 从点 A 开始沿 A → B 的方向运动，且速度为 1 cm/s",
          "m": "$t$ s 后 $AP=t$ cm，剩下的 $BP=(16-t)$ cm；点 $P$ 到点 $B$ 用时 $16\\div1=16$ s，所以 $0\\le t\\le16$。",
          "at": [
            [
              1,
              "$AP=1\\times t=t$（cm）"
            ]
          ]
        },
        {
          "q": "点 Q 从点 B 开始沿 B → C → A 的方向运动，且速度为 2 cm/s",
          "m": "在 $BC$ 上运动时 $0<t\\le6$、$BQ=2t$；到达 $C$ 后在 $CA$ 上运动时 $6<t\\le16$、$CQ=2t-12$。",
          "at": [
            [
              2,
              "点 $Q$ 在边 $BC$ 上运动，用时范围为 $0<t\\le6$，此时 $BQ=2t$ cm"
            ],
            [
              3,
              "点 $Q$ 走完 $BC=12$ cm 需要 $12\\div2=6$ s，故在边 $CA$ 上运动时 $6<t\\le16$，$CQ=(2t-12)$ cm"
            ]
          ]
        },
        {
          "q": "以 BC 或 BQ 为底边的等腰三角形",
          "m": "必须分两种情况讨论：① 底边是 $BC$（$QB=QC$）；② 底边是 $BQ$（$CB=CQ$）。",
          "at": [
            [
              3,
              "① 当 $\\triangle BCQ$ 以 $BC$ 为底边时，有 $Q_1B=Q_1C$"
            ],
            [
              4,
              "② 当 $\\triangle BCQ$ 以 $BQ$ 为底边时，有 $CB=CQ_2$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "BP =",
          "m": "用 $AB$ 减去已走的路程 $AP$。"
        },
        {
          "goal": true,
          "q": "求出此时 t 的值",
          "m": "每种情况列方程求出 $t$，并检查 $t$ 是否在对应时间范围内。"
        }
      ],
      "idea": "先用“路程等于速度乘时间”表示各段长度并划清点 $Q$ 在 $BC$ 和 $CA$ 上的时间范围。第（2）问由直角知只能 $BP=BQ$；第（3）问按题干指定的两种底边分别列方程求解。",
      "steps": [
        {
          "title": "（1）用含 $t$ 的代数式表示 $BP$",
          "work": [
            "运动 $t$ s 后，点 $P$ 走过的路程 $AP=1\\times t=t$（cm）",
            "$\\because AB=16$ cm，点 $P$ 在线段 $AB$ 上",
            "$\\therefore BP=AB-AP=(16-t)$（cm）"
          ],
          "why": "点 $P$ 从 $A$ 走向 $B$，$AP$ 是走过的路程，$BP$ 是还没走完的路程。"
        },
        {
          "title": "（2）点 $Q$ 在边 $BC$ 上时，求 $\\triangle PQB$ 为等腰三角形的 $t$",
          "work": [
            "点 $Q$ 走完 $BC=12$ cm 需要 $12\\div2=6$ s",
            "点 $Q$ 在边 $BC$ 上运动，用时范围为 $0<t\\le6$，此时 $BQ=2t$ cm",
            "$\\because\\angle B=90^\\circ$，$PQ$ 是 $\\text{Rt}\\triangle PQB$ 的斜边",
            "$\\therefore PQ>BP$，$PQ>BQ$（直角三角形的斜边大于直角边）",
            "$\\therefore$ 要使 $\\triangle PQB$ 是等腰三角形，只能 $BP=BQ$",
            "$16-t=2t$",
            "$3t=16$（移项、合并）",
            "$t=\\dfrac{16}{3}$（两边都除以 $3$）",
            "$\\because 0<\\dfrac{16}{3}\\le6$，符合点 $Q$ 在边 $BC$ 上的条件",
            "$\\therefore t=\\dfrac{16}{3}$"
          ],
          "why": "直角三角形的斜边永远最长，不需要把三条边两两相等分三种情况，只有两直角边相等这一种可能。"
        },
        {
          "title": "（3）情况一：以 $BC$ 为底边（$Q_1B=Q_1C$）",
          "work": [
            "点 $Q$ 走完 $BC=12$ cm 需要 $12\\div2=6$ s，故在边 $CA$ 上运动时 $6<t\\le16$，$CQ=(2t-12)$ cm",
            "① 当 $\\triangle BCQ$ 以 $BC$ 为底边时，有 $Q_1B=Q_1C$（图中点 $Q_1$ 与红色虚线）",
            "$\\therefore\\angle Q_1BC=\\angle C$（等边对等角）",
            "$\\because\\angle B=90^\\circ$，$\\therefore\\angle A+\\angle C=90^\\circ$（直角三角形的两个锐角互余）",
            "又 $\\angle Q_1BA+\\angle Q_1BC=\\angle ABC=90^\\circ$",
            "$\\therefore\\angle Q_1BA=\\angle A$（等角的余角相等）",
            "$\\therefore Q_1B=Q_1A$（等角对等边）",
            "$\\therefore Q_1C=Q_1A$（等量代换），即点 $Q_1$ 是斜边 $AC$ 的中点",
            "$\\therefore CQ_1=\\dfrac{1}{2}AC=\\dfrac{1}{2}\\times20=10$（cm）",
            "$2t-12=10$",
            "$2t=22$（移项）",
            "$t=11$（符合 $6<t\\le16$）"
          ],
          "why": "在直角三角形里，斜边上到 $B$、$C$ 距离相等的点一定也到 $A$ 距离相等，也就是斜边中点，这样不用勾股定理就能直接得出 $CQ_1=10$。"
        },
        {
          "title": "（3）情况二：以 $BQ$ 为底边（$CB=CQ_2$）",
          "work": [
            "② 当 $\\triangle BCQ$ 以 $BQ$ 为底边时，有 $CB=CQ_2$（图中点 $Q_2$ 与蓝色虚线）",
            "$\\because BC=12$ cm",
            "$\\therefore CQ_2=12$（cm）",
            "$2t-12=12$",
            "$2t=24$（移项）",
            "$t=12$（符合 $6<t\\le16$）",
            "综上，当 $t=11$ 或 $t=12$ 时，$\\triangle BCQ$ 是以 $BC$ 或 $BQ$ 为底边的等腰三角形"
          ],
          "why": "底边是 $BQ$ 时，两条腰是 $CB$ 和 $CQ$，直接让 $CQ$ 等于已知的 $BC=12$。"
        }
      ],
      "crux": 3,
      "end": [
        4,
        "当 $t=11$ 或 $t=12$ 时"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 342.07\"><polygon points=\"368.78,285.01 57.07,285.01 57.07,51.22\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"57.07\" y1=\"285.01\" x2=\"212.92\" y2=\"168.11\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"57.07\" y1=\"285.01\" x2=\"244.09\" y2=\"191.49\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"67.07,285.01 67.07,275.01 57.07,275.01\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><line x1=\"137.99\" y1=\"105.67\" x2=\"131.99\" y2=\"113.67\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"131.99\" y1=\"222.56\" x2=\"137.99\" y2=\"230.56\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><circle cx=\"368.78\" cy=\"285.01\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"374.78\" y=\"297.01\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"57.07\" cy=\"285.01\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"41.07\" y=\"297.01\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"57.07\" cy=\"51.22\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"41.07\" y=\"47.22\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"212.92\" cy=\"168.11\" r=\"3\" fill=\"#e11d48\"/><text x=\"218.92\" y=\"160.11\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">Q<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"244.09\" cy=\"191.49\" r=\"3\" fill=\"#2563eb\"/><text x=\"251.09\" y=\"185.49\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">Q<tspan font-size=\"11\" dy=\"4\">2</tspan></text><text x=\"204.92\" y=\"303.01\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">16</text><text x=\"35.07\" y=\"172.11\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">12</text></svg>",
          "caption": "第（3）问点 $Q$ 在斜边 $CA$ 上的两个等腰三角形位置 $Q_1$ 和 $Q_2$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "情况一：$Q_1$ 为 $AC$ 中点，$Q_1B=Q_1C=10$（$t=11$）"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "情况二：$CQ_2=CB=12$（$t=12$）"
            }
          ]
        }
      ],
      "pitfalls": [
        "第（3）问把 $CQ$ 错写成 $2t$，忘记减去点 $Q$ 在 $BC$ 上已经走过的 $12$ cm。",
        "第（3）问没有注意题目限定了“以 $BC$ 或 $BQ$ 为底边”，多算了以 $CQ$ 为底边的情况。"
      ],
      "summary": "动点转折问题：先分段算出每条边上的时间范围和线段表达式（过折点要减掉前一段全长），等腰三角形按指定的底边逐类列方程并检验时间范围。"
    },
    "24": {
      "answer": "（1）$\\triangle BCE\\sim\\triangle CDP$；（2）$\\dfrac{12}{5}$；（3）$\\dfrac{8}{3}$",
      "knowledge": [
        {
          "name": "折叠与对称轴的性质",
          "content": "把图形沿折痕翻折，折痕两侧的图形全等，对应边相等（$EP=EC$），并且折痕垂直平分对应点的连线（$BE\\perp CP$）。"
        },
        {
          "name": "同角的余角相等证相似与勾股定理结合",
          "content": "两条互相垂直的线段放在直角图形中，常产生一对相等的锐角，从而证出两个直角三角形相似；由相似比设未知数表示直角边，再结合已知斜边用勾股定理列方程。"
        }
      ],
      "keys": [
        {
          "q": "矩形 ABCD 中，AB = 8，AD = 12",
          "m": "$\\angle BCD=\\angle D=90^\\circ$，$CD=AB=8$，$BC=AD=12$。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是矩形"
            ],
            [
              2,
              "$\\therefore BC=12$，$CD=8$"
            ]
          ]
        },
        {
          "q": "将 △BCE 翻折，使点 C 落在点 P 处，折痕为 BE，BE ⊥ CP 交于点 Q",
          "m": "由翻折得 $EP=EC$；由 $BE\\perp CP$ 得 $\\angle CBE$ 与 $\\angle DCP$ 互余于同一个角 $\\angle BCQ$，从而相等。",
          "at": [
            [
              1,
              "$\\because BE\\perp CP$ 交于点 $Q$"
            ],
            [
              3,
              "$EP=EC=4$"
            ],
            [
              4,
              "$EP=EC=6$"
            ]
          ]
        },
        {
          "q": "点 E 是 CD 的中点",
          "m": "$CE=\\dfrac{1}{2}CD=4$，由相似比得 $PH:CH=CE:BC=1:3$。",
          "at": [
            [
              2,
              "$\\because$ 点 $E$ 是 $CD$ 的中点，$CD=8$"
            ]
          ]
        },
        {
          "q": "CE = 3DE",
          "m": "$CD=8$ 分成 $4$ 份，$DE=2$，$CE=6$，由相似比得 $PH:CH=6:12=1:2$。",
          "at": [
            [
              4,
              "$\\because CE=3DE$，$CE+DE=CD=8$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求证：△BCE ∽ △CDP",
          "m": "证明 $\\angle CBE=\\angle DCP$，再加一对直角。"
        },
        {
          "goal": true,
          "q": "求点 P 到 CD 的距离",
          "m": "过点 $P$ 作 $PH\\perp CD$，把第（1）问的相似模型搬过来求 $PH$。"
        },
        {
          "goal": true,
          "q": "求 DF 的长",
          "m": "同样过点 $P$ 作 $PH\\perp CD$ 的延长线，先求出 $PH$、$EH$，再由 $DF\\parallel PH$ 证相似求 $DF$。"
        }
      ],
      "idea": "三问一脉相承：第（1）问利用 $BE\\perp CP$ 证同角的余角相等得 $\\triangle BCE\\sim\\triangle CDP$；第（2）（3）问都过点 $P$ 向直线 $CD$ 作垂线段 $PH$，照搬同样的相似得到 $PH:CH=CE:BC$，再在 $\\text{Rt}\\triangle EHP$ 中用勾股定理求出 $PH$ 和 $EH$，第（3）问最后用 $DF\\parallel PH$ 的“A 字形”相似求出 $DF$。",
      "steps": [
        {
          "title": "（1）证 $\\angle CBE=\\angle DCP$，得出 $\\triangle BCE\\sim\\triangle CDP$",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是矩形",
            "$\\therefore\\angle BCD=\\angle D=90^\\circ$（矩形的四个角都是直角）",
            "$\\therefore\\angle DCP+\\angle BCQ=90^\\circ$（点 $Q$ 在线段 $CP$ 上，$\\angle BCQ$ 即 $\\angle BCP$）",
            "$\\because BE\\perp CP$ 交于点 $Q$",
            "$\\therefore\\angle BQC=90^\\circ$",
            "$\\therefore\\angle CBE+\\angle BCQ=90^\\circ$（直角三角形的两个锐角互余）",
            "$\\therefore\\angle CBE=\\angle DCP$（同角的余角相等）",
            "在 $\\triangle BCE$ 和 $\\triangle CDP$ 中，$\\angle CBE=\\angle DCP$，$\\angle BCE=\\angle D=90^\\circ$",
            "$\\therefore\\triangle BCE\\sim\\triangle CDP$（两角分别相等的两个三角形相似）"
          ],
          "why": "两条线段 $BE$ 和 $CP$ 互相垂直，正好和直角 $\\angle BCD$ 构成“互余模型”，得到一对相等的锐角。"
        },
        {
          "title": "（2）作垂线 $PH\\perp CD$，证 $\\triangle BCE\\sim\\triangle CHP$",
          "work": [
            "过点 $P$ 作 $PH\\perp CD$ 于点 $H$（第一幅图中红色虚线），则 $PH$ 的长就是点 $P$ 到 $CD$ 的距离",
            "$\\because$ 四边形 $ABCD$ 是矩形，$AB=8$，$AD=12$",
            "$\\therefore BC=12$，$CD=8$，$\\angle BCE=90^\\circ$",
            "$\\because$ 点 $E$ 是 $CD$ 的中点，$CD=8$",
            "$\\therefore CE=\\dfrac{1}{2}CD=4$",
            "$\\because PH\\perp CD$，$\\therefore\\angle CHP=90^\\circ=\\angle BCE$",
            "由第（1）问同样的互余关系，在 $\\text{Rt}\\triangle BQC$ 中 $\\angle CBE+\\angle BCQ=90^\\circ$，又 $\\angle HCP+\\angle BCQ=90^\\circ$，得 $\\angle CBE=\\angle HCP$（第一幅图中绿色弧角）",
            "$\\therefore\\triangle BCE\\sim\\triangle CHP$（第一幅图中蓝色与红色阴影三角形，两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{PH}{CH}=\\dfrac{CE}{BC}=\\dfrac{4}{12}=\\dfrac{1}{3}$（相似三角形的对应边成比例）"
          ],
          "why": "第（1）问点 $P$ 在 $AD$ 上时 $DP$ 本身就垂直于 $CD$；第（2）问点 $P$ 进了矩形内部，主动过点 $P$ 作 $PH\\perp CD$ 就把图形还原成了第（1）问的相似模型。"
        },
        {
          "title": "（2）在 $\\text{Rt}\\triangle EHP$ 中用勾股定理求 $PH$",
          "work": [
            "由 $\\dfrac{PH}{CH}=\\dfrac{1}{3}$，设 $PH=x$（$x>0$），则 $CH=3x$",
            "点 $H$ 在线段 $CD$ 上，故 $EH=|CH-CE|=|3x-4|$",
            "由翻折的性质得 $EP=EC=4$",
            "在 $\\text{Rt}\\triangle EHP$ 中，$PH^2+EH^2=EP^2$（勾股定理）",
            "$x^2+(3x-4)^2=4^2$（代入 $PH=x$，$EH=|3x-4|$，$EP=4$）",
            "$x^2+9x^2-24x+16=16$（展开完全平方）",
            "$10x^2-24x=0$（合并同类项，两边减 $16$）",
            "$2x(5x-12)=0$（因式分解）",
            "解得 $x=0$（不合题意，舍去）或 $x=\\dfrac{12}{5}$",
            "$\\therefore$ 点 $P$ 到 $CD$ 的距离 $PH=\\dfrac{12}{5}$"
          ],
          "why": "只知道 $PH:CH=1:3$ 还不能算出具体数值，把 $EP=EC=4$ 放进直角三角形 $EHP$ 里，用勾股定理刚好解出 $x$，而且常数项 $16$ 互相抵消，计算特别简便。"
        },
        {
          "title": "（3）作垂线 $PH$ 交 $CD$ 的延长线于点 $H$，求 $PH$ 和 $EH$",
          "work": [
            "$\\because CE=3DE$，$CE+DE=CD=8$",
            "$\\therefore 4DE=8$，解得 $DE=2$，$CE=6$",
            "连接 $CP$ 交 $BE$ 于点 $Q$（第二幅图中绿色虚线），过点 $P$ 作 $PH\\perp CD$，交 $CD$ 的延长线于点 $H$（第二幅图中红色虚线）",
            "与第（2）问相同，由 $\\angle CBE+\\angle BCQ=90^\\circ$ 和 $\\angle HCP+\\angle BCQ=90^\\circ$ 得 $\\angle CBE=\\angle HCP$，又 $\\angle BCE=\\angle CHP=90^\\circ$",
            "$\\therefore\\triangle BCE\\sim\\triangle CHP$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{PH}{CH}=\\dfrac{CE}{BC}=\\dfrac{6}{12}=\\dfrac{1}{2}$（相似三角形的对应边成比例）",
            "设 $PH=x$（$x>0$），则 $CH=2x$，$EH=|CH-CE|=|2x-6|$",
            "由翻折得 $EP=EC=6$",
            "在 $\\text{Rt}\\triangle EHP$ 中，$x^2+(2x-6)^2=6^2$（勾股定理）",
            "$x^2+4x^2-24x+36=36$（展开完全平方）",
            "$5x^2-24x=0$（合并同类项）",
            "$x(5x-24)=0$（因式分解）",
            "解得 $x=0$（舍去）或 $x=\\dfrac{24}{5}$",
            "$\\therefore PH=\\dfrac{24}{5}$，$CH=2\\times\\dfrac{24}{5}=\\dfrac{48}{5}$（因 $\\dfrac{48}{5}=9.6>8=CD$，点 $H$ 确实在 $CD$ 延长线上）",
            "$\\therefore EH=CH-CE=\\dfrac{48}{5}-6=\\dfrac{18}{5}$"
          ],
          "why": "点 $P$ 跑到矩形外部时，依然过点 $P$ 向直线 $CD$ 作垂线，完全照搬第（2）问的办法求出 $PH$ 和 $EH$。"
        },
        {
          "title": "（3）证 $\\triangle EDF\\sim\\triangle EHP$，求 $DF$",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是矩形，$\\therefore\\angle EDF=90^\\circ$",
            "$\\because PH\\perp CH$，$\\therefore\\angle EHP=90^\\circ$",
            "$\\therefore\\angle EDF=\\angle EHP$",
            "在 $\\triangle EDF$（第二幅图中蓝色阴影）和 $\\triangle EHP$（第二幅图中红色阴影）中，$\\angle EDF=\\angle EHP$，$\\angle DEF=\\angle HEP$（公共角）",
            "$\\therefore\\triangle EDF\\sim\\triangle EHP$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{DF}{PH}=\\dfrac{DE}{EH}$（相似三角形的对应边成比例）",
            "$\\dfrac{DF}{\\frac{24}{5}}=\\dfrac{2}{\\frac{18}{5}}$（代入 $PH=\\dfrac{24}{5}$，$DE=2$，$EH=\\dfrac{18}{5}$）",
            "$\\dfrac{DF}{\\frac{24}{5}}=\\dfrac{10}{18}=\\dfrac{5}{9}$",
            "$\\therefore DF=\\dfrac{24}{5}\\times\\dfrac{5}{9}=\\dfrac{24}{9}=\\dfrac{8}{3}$"
          ],
          "why": "$DF$ 和 $PH$ 都垂直于直线 $CD$，正好构成“A 字形”相似，把 $DF$ 一步算出来。"
        }
      ],
      "crux": 2,
      "end": [
        5,
        "$\\therefore DF=\\dfrac{24}{5}\\times\\dfrac{5}{9}=\\dfrac{24}{9}=\\dfrac{8}{3}$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 299.7\"><polygon points=\"47.07,252.63 347.89,252.63 347.89,152.36\" fill=\"#2563eb\" fill-opacity=\"0.13\" stroke=\"none\"/><polygon points=\"347.89,252.63 347.89,72.14 287.73,72.14\" fill=\"#e11d48\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"47.07,52.08 47.07,252.63 347.89,252.63 347.89,52.08\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"47.07\" y1=\"252.63\" x2=\"347.89\" y2=\"152.36\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"47.07\" y1=\"252.63\" x2=\"287.73\" y2=\"72.14\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"347.89\" y1=\"152.36\" x2=\"287.73\" y2=\"72.14\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"347.89\" y1=\"252.63\" x2=\"287.73\" y2=\"72.14\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"287.73\" y1=\"72.14\" x2=\"347.89\" y2=\"72.14\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"325.4,159.85 327.93,167.44 320.34,169.97\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"339.89,72.14 339.89,80.14 347.89,80.14\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M71.73,244.41 A26,26 0 0,1 73.07,252.63\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M340.3,229.86 A24,24 0 0,1 347.89,228.63\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"47.07\" cy=\"52.08\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"33.07\" y=\"46.08\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"47.07\" cy=\"252.63\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"33.07\" y=\"266.63\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"347.89\" cy=\"252.63\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"353.89\" y=\"266.63\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"347.89\" cy=\"52.08\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"353.89\" y=\"46.08\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"347.89\" cy=\"152.36\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"354.89\" y=\"157.36\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"287.73\" cy=\"72.14\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"268\" y=\"69\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text><circle cx=\"317.81\" cy=\"162.38\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"300\" y=\"184\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">Q</text><circle cx=\"347.89\" cy=\"72.14\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"354.89\" y=\"76.14\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">H</text></svg>",
          "caption": "第（2）问：过点 $P$ 作 $PH\\perp CD$，构造 $\\triangle BCE\\sim\\triangle CHP$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助垂线段 $PH\\perp CD$"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "$\\triangle BCE$"
            },
            {
              "color": "#e11d48",
              "style": "fill",
              "label": "$\\triangle CHP$，与 $\\triangle BCE$ 相似"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "相等的锐角 $\\angle CBE=\\angle HCP$"
            }
          ]
        },
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 335.81\"><polygon points=\"343.49,140.7 343.49,91.24 277.54,91.24\" fill=\"#2563eb\" fill-opacity=\"0.22\" stroke=\"none\"/><polygon points=\"343.49,140.7 343.49,51.68 224.78,51.68\" fill=\"#e11d48\" fill-opacity=\"0.13\" stroke=\"none\"/><polygon points=\"46.73,91.24 46.73,289.08 343.49,289.08 343.49,91.24\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"46.73\" y1=\"289.08\" x2=\"343.49\" y2=\"140.7\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"46.73\" y1=\"289.08\" x2=\"224.78\" y2=\"51.68\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"343.49\" y1=\"140.7\" x2=\"224.78\" y2=\"51.68\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"343.49\" y1=\"289.08\" x2=\"224.78\" y2=\"51.68\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"343.49\" y1=\"91.24\" x2=\"343.49\" y2=\"51.68\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"224.78\" y1=\"51.68\" x2=\"343.49\" y2=\"51.68\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"335.49,51.68 335.49,59.68 343.49,59.68\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"336.49,91.24 336.49,98.24 343.49,98.24\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"46.73\" cy=\"91.24\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"32.73\" y=\"85.24\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"46.73\" cy=\"289.08\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"32.73\" y=\"303.08\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"343.49\" cy=\"289.08\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"349.49\" y=\"303.08\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"343.49\" cy=\"91.24\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"351.49\" y=\"96.24\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"343.49\" cy=\"140.7\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"350.49\" y=\"146.7\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"224.78\" cy=\"51.68\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"212.78\" y=\"43.68\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text><circle cx=\"277.54\" cy=\"91.24\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"262.54\" y=\"107.24\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">F</text><circle cx=\"343.49\" cy=\"51.68\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"350.49\" y=\"47.68\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">H</text></svg>",
          "caption": "第（3）问：作 $PH\\perp CD$ 的延长线于点 $H$，由 $\\triangle EDF\\sim\\triangle EHP$ 求 $DF$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "延长线 $DH$ 与垂线段 $PH$"
            },
            {
              "color": "#16a34a",
              "style": "dash",
              "label": "对应点连线 $CP$"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "$\\triangle EDF$"
            },
            {
              "color": "#e11d48",
              "style": "fill",
              "label": "$\\triangle EHP$，与 $\\triangle EDF$ 相似"
            }
          ]
        }
      ],
      "check": "第（2）问换一种方法验：$BE=\\sqrt{12^2+4^2}=4\\sqrt{10}$，由面积法 $CQ=\\dfrac{12\\times4}{4\\sqrt{10}}=\\dfrac{12}{\\sqrt{10}}$，$CP=2CQ=\\dfrac{24}{\\sqrt{10}}$，由相似 $PH=\\dfrac{CE\\cdot CP}{BE}=\\dfrac{4\\times24}{4\\times10}=\\dfrac{12}{5}$，结果一致。",
      "pitfalls": [
        "第（2）（3）问在 $\\text{Rt}\\triangle EHP$ 中把直角边 $EH$ 错当成 $CH$（漏减 $CE$），会列出错误方程。",
        "第（3）问把 $CE=3DE$ 算成 $DE=\\dfrac{8}{3}$。$CE$ 和 $DE$ 合起来是 $4$ 份，$DE=8\\div4=2$。"
      ],
      "summary": "探究题三问层层递进：第（1）问的特例相似就是后两问的核心工具，遇到点移到内部或外部时，向同一条边（或这条边的延长线）作垂线即可把问题化归到第（1）问的模型。"
    },
    "25": {
      "answer": "（1）$y=\\dfrac{1}{3}x^2-\\dfrac{4}{3}x-4$；（2）$3\\sqrt{2}$；（3）点 $Q$ 的坐标为 $(4,-3)$ 或 $\\left(\\dfrac{38}{17},-\\dfrac{227}{289}\\right)$",
      "knowledge": [
        {
          "name": "铅垂高求坐标系中三角形的面积",
          "content": "点 $P$ 在线段 $BC$ 下方的抛物线上时，过点 $P$ 作竖直线交 $BC$ 于点 $D$，以 $PD$ 为公共底把 $\\triangle BCP$ 分成左右两个三角形，总面积等于 $\\dfrac{1}{2}\\times PD\\times$（点 $B$ 与点 $C$ 的水平距离）。求抛物线上动点三角形最大面积时用。"
        },
        {
          "name": "平移与对称转化线段差的最值",
          "content": "求对称轴上定长线段 $MN$ 两端连线之差 $|AM-NP|$ 的最大值时，先用轴对称把两定点转到对称轴同一侧，再用平移造平行四边形把两条线段接到同一个动点上，最后用“三角形任意两边之差小于第三边”得最大值（三点共线时取等号）。"
        },
        {
          "name": "一线三垂直构造等腰直角与相似三角形",
          "content": "在坐标系中已知一条斜线段，过端点作水平线和竖直线构成直角三角形，旋转 $90^\\circ$ 或构造直角时，利用全等或相似直角三角形可直接写出新端点的坐标。"
        }
      ],
      "keys": [
        {
          "q": "抛物线 y = ax² + bx - 4 与 x 轴交于 A(-2, 0)，B(6, 0) 两点，与 y 轴交于点 C",
          "m": "代入 $A$、$B$ 求 $a$、$b$；令 $x=0$ 得 $C(0,-4)$；$A$、$B$ 关于对称轴 $x=2$ 对称，所以 $AM=BM$。",
          "at": [
            [
              1,
              "把 $A(-2,0)$、$B(6,0)$ 代入 $y=ax^2+bx-4$"
            ],
            [
              3,
              "$\\because$ 点 $A(-2,0)$ 与点 $B(6,0)$ 关于对称轴直线 $x=2$ 对称"
            ]
          ]
        },
        {
          "q": "点 M，N 分别是对称轴上两动点（N 在 M 点下方）且 MN = 2",
          "m": "把点 $B$ 向下平移 $2$ 个单位到点 $G$，就能造出平行四边形 $BMNG$，把 $BM$ 换成 $NG$。",
          "at": [
            [
              3,
              "将点 $B(6,0)$ 向下平移 $2$ 个单位得到点 $G(6,-2)$"
            ]
          ]
        },
        {
          "q": "当 S△BCP / S△BCO 取得最大值时",
          "m": "$\\triangle BCO$ 的面积是定值 $12$，面积比最大就是 $S_{\\triangle BCP}$ 最大，先算出此时的点 $P$ 坐标。",
          "at": [
            [
              2,
              "$\\because S_{\\triangle BCO}=\\dfrac{1}{2}\\times OB\\times OC=12$ 是定值"
            ]
          ]
        },
        {
          "q": "沿射线 CB 方向平移 √13 个单位长度",
          "m": "算出 $CB=2\\sqrt{13}$，平移 $\\sqrt{13}$ 恰好是 $CB$ 的一半，即向右平移 $3$ 个单位、向上平移 $2$ 个单位。",
          "at": [
            [
              4,
              "$BC=\\sqrt{OB^2+OC^2}=\\sqrt{6^2+4^2}=2\\sqrt{13}$"
            ]
          ]
        },
        {
          "q": "∠OCB = ∠QHC + 45°",
          "m": "即 $\\angle QHC=\\angle OCB-45^\\circ$，射线 $HQ$ 可能在直线 $HC$ 的下方，也可能在上方，有两种情况。",
          "at": [
            [
              5,
              "情况一：点 $Q$ 在直线 $HC$ 的下方"
            ],
            [
              6,
              "情况二：点 $Q$ 在直线 $HC$ 的上方"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求 |AM - NP| 的最大值",
          "m": "把 $|AM-NP|$ 转化成 $|NG-NP|$，最大值就是线段 $PG$ 的长。"
        },
        {
          "goal": true,
          "q": "写出所有符合条件的点 Q 的坐标",
          "m": "分别求出两种情况下直线 $HQ$ 的表达式，再与平移后的抛物线 $y'$ 联立求交点。"
        }
      ],
      "idea": "第（1）问代入 $A$、$B$ 求解析式；第（2）问先用铅垂高求出面积最大时的点 $P(3,-5)$，再利用对称性 $AM=BM$ 与向下平移点 $B$ 造平行四边形，将 $|AM-NP|$ 转化为 $|NG-NP|\\le PG$；第（3）问先由 $BC=2\\sqrt{13}$ 确定平移是右移 $3$、上移 $2$，再分点 $Q$ 在直线 $HC$ 下方与上方两种情况，分别用平行线配 $45^\\circ$ 角与等腰直角三角形配相似三角形求出直线 $HQ$，联立抛物线 $y'$ 得出两个点 $Q$。",
      "steps": [
        {
          "title": "（1）待定系数法求抛物线表达式",
          "work": [
            "把 $A(-2,0)$、$B(6,0)$ 代入 $y=ax^2+bx-4$",
            "$4a-2b-4=0$，化简得 $2a-b=2$　①",
            "$36a+6b-4=0$，化简得 $18a+3b=2$　②",
            "①$\\times3+$②，得 $(6a-3b)+(18a+3b)=6+2$（消去 $b$）",
            "$24a=8$（合并同类项）",
            "$a=\\dfrac{1}{3}$（两边都除以 $24$）",
            "把 $a=\\dfrac{1}{3}$ 代入①，得 $\\dfrac{2}{3}-b=2$，解得 $b=-\\dfrac{4}{3}$",
            "$\\therefore$ 抛物线的表达式为 $y=\\dfrac{1}{3}x^2-\\dfrac{4}{3}x-4$"
          ],
          "why": "常数项 $-4$ 已经给出，只需要代入两个点就能求出 $a$ 和 $b$。"
        },
        {
          "title": "（2）求面积比最大时的点 $P$ 坐标",
          "work": [
            "在 $y=\\dfrac{1}{3}x^2-\\dfrac{4}{3}x-4$ 中令 $x=0$，得 $y=-4$，$\\therefore C(0,-4)$",
            "$\\because S_{\\triangle BCO}=\\dfrac{1}{2}\\times OB\\times OC=12$ 是定值，要使 $\\dfrac{S_{\\triangle BCP}}{S_{\\triangle BCO}}$ 最大，只需 $S_{\\triangle BCP}$ 最大",
            "设直线 $BC$ 的表达式为 $y=kx-4$，把 $B(6,0)$ 代入得 $6k-4=0$，$k=\\dfrac{2}{3}$，故直线 $BC$ 为 $y=\\dfrac{2}{3}x-4$",
            "设点 $P\\left(m,\\ \\dfrac{1}{3}m^2-\\dfrac{4}{3}m-4\\right)$（$0<m<6$），过点 $P$ 作竖直线交 $BC$ 于点 $D$（第一幅图中红色虚线），则 $D\\left(m,\\ \\dfrac{2}{3}m-4\\right)$",
            "$PD=\\left(\\dfrac{2}{3}m-4\\right)-\\left(\\dfrac{1}{3}m^2-\\dfrac{4}{3}m-4\\right)=-\\dfrac{1}{3}m^2+2m$（点 $D$ 在点 $P$ 上方，用上纵坐标减下纵坐标）",
            "$S_{\\triangle BCP}=\\dfrac{1}{2}\\times PD\\times OB=\\dfrac{1}{2}\\left(-\\dfrac{1}{3}m^2+2m\\right)\\times6=-m^2+6m$（以 $PD$ 为底分成左右两个三角形，高之和正好等于 $OB=6$）",
            "$S_{\\triangle BCP}=-(m-3)^2+9$（配方）",
            "$\\because-1<0$，且 $m=3$ 在 $0<m<6$ 内，$\\therefore$ 当 $m=3$ 时，$S_{\\triangle BCP}$ 取得最大值 $9$",
            "把 $m=3$ 代入抛物线表达式，得 $y=\\dfrac{1}{3}\\times9-\\dfrac{4}{3}\\times3-4=3-4-4=-5$，$\\therefore P(3,-5)$"
          ],
          "why": "先定出点 $P$ 的具体坐标，后面求 $|AM-NP|$ 最大值才有固定的点 $P$。"
        },
        {
          "title": "（2）对称加平移，求 $|AM-NP|$ 的最大值",
          "work": [
            "抛物线的对称轴是直线 $x=-\\dfrac{-\\frac{4}{3}}{2\\times\\frac{1}{3}}=2$",
            "$\\because$ 点 $A(-2,0)$ 与点 $B(6,0)$ 关于对称轴直线 $x=2$ 对称，点 $M$ 在直线 $x=2$ 上",
            "$\\therefore AM=BM$（第一幅图中绿色虚线，垂直平分线上的点到线段两端点的距离相等）",
            "将点 $B(6,0)$ 向下平移 $2$ 个单位得到点 $G(6,-2)$（第一幅图中蓝色虚线）",
            "$\\because BG=2=MN$，$BG\\parallel MN$（都竖直向下，且 $G$ 在 $B$ 下方、$N$ 在 $M$ 下方）",
            "$\\therefore$ 四边形 $BMNG$ 是平行四边形（一组对边平行且相等的四边形是平行四边形）",
            "$\\therefore NG=BM=AM$（平行四边形的对边相等）",
            "$\\therefore|AM-NP|=|NG-NP|$",
            "点 $G(6,-2)$ 与点 $P(3,-5)$ 都在对称轴 $x=2$ 的右侧，由三角形任意两边之差小于第三边，得 $|NG-NP|\\le PG$",
            "由 $G(6,-2)$、$P(3,-5)$ 得直线 $GP$ 为 $y=x-8$，令 $x=2$ 得交点 $N(2,-6)$（图中蓝色点），此时 $M(2,-4)$；当点 $N$ 运动到此处时，$G$、$P$、$N$ 三点共线且点 $P$ 在线段 $GN$ 上，等号成立",
            "$\\therefore|AM-NP|$ 的最大值 $=PG=\\sqrt{(6-3)^2+(-2-(-5))^2}=\\sqrt{3^2+3^2}=\\sqrt{18}=3\\sqrt{2}$"
          ],
          "why": "求 $|AM-NP|$ 最大值需要两个定点在动点所在直线的同一侧、且连到同一个动点上。利用 $A$、$B$ 天然对称直接把 $AM$ 换成 $BM$，再向下平移 $B$ 到 $G$ 就同时解决了“同侧”和“合二为一”两个难题。"
        },
        {
          "title": "（3）求平移后的抛物线 $y'$ 与点 $H$ 的坐标",
          "work": [
            "在 $\\text{Rt}\\triangle BOC$ 中，$OB=6$，$OC=4$",
            "$BC=\\sqrt{OB^2+OC^2}=\\sqrt{6^2+4^2}=2\\sqrt{13}$（勾股定理）",
            "$\\because$ 沿射线 $CB$ 方向平移的距离 $\\sqrt{13}$ 恰好等于 $BC$ 长度的 $\\dfrac{1}{2}$",
            "$\\therefore$ 按相似直角三角形比例，水平向右平移的距离为 $\\dfrac{1}{2}\\times6=3$，竖直向上平移的距离为 $\\dfrac{1}{2}\\times4=2$",
            "点 $B(6,0)$ 向右平移 $3$ 个单位、向上平移 $2$ 个单位，得到点 $H(9,2)$（注意 $C$、$B$、$H$ 三点共线）",
            "原抛物线配方得 $y=\\dfrac{1}{3}(x-2)^2-\\dfrac{16}{3}$",
            "向右平移 $3$ 个单位、向上平移 $2$ 个单位，得 $y'=\\dfrac{1}{3}(x-2-3)^2-\\dfrac{16}{3}+2=\\dfrac{1}{3}(x-5)^2-\\dfrac{10}{3}$",
            "展开得 $y'=\\dfrac{1}{3}x^2-\\dfrac{10}{3}x+5$"
          ],
          "why": "沿斜线平移拆成“向右多少、向上多少”，就能直接套用抛物线左右和上下平移的规律。"
        },
        {
          "title": "（3）情况一：点 $Q$ 在直线 $HC$ 下方，求 $Q_1$",
          "work": [
            "由条件 $\\angle OCB=\\angle QHC+45^\\circ$，得 $\\angle QHC=\\angle OCB-45^\\circ$（在 $\\text{Rt}\\triangle BOC$ 中 $OB=6>OC=4$，故 $\\angle OCB>45^\\circ$，$\\angle QHC$ 为锐角）",
            "情况一：点 $Q$ 在直线 $HC$ 的下方（第二幅图中红色虚线）",
            "过点 $H(9,2)$ 作 $HK\\perp x$ 轴于点 $K(9,0)$",
            "$\\because HK\\parallel OC$（都垂直于 $x$ 轴），且 $C$、$B$、$H$ 三点共线",
            "$\\therefore\\angle KHC=\\angle OCB$（两直线平行，内错角相等）",
            "$\\because\\angle KHC=\\angle Q_1HC+\\angle Q_1HK$，且 $\\angle OCB=\\angle Q_1HC+45^\\circ$",
            "$\\therefore\\angle Q_1HK=45^\\circ$",
            "设射线 $HQ_1$ 交 $x$ 轴于点 $D$，在 $\\text{Rt}\\triangle HKD$ 中，$\\angle DKH=90^\\circ$，$\\angle KHD=45^\\circ$",
            "$\\therefore\\angle KDH=45^\\circ$，$KD=KH=2$（等角对等边），点 $D$ 在点 $K(9,0)$ 左侧，得 $D(7,0)$",
            "设直线 $HQ_1$ 的表达式为 $y=k_1x+b_1$，代入 $H(9,2)$、$D(7,0)$，解得 $k_1=1$，$b_1=-7$，即 $y=x-7$",
            "联立 $\\dfrac{1}{3}x^2-\\dfrac{10}{3}x+5=x-7$，两边同乘 $3$ 得 $x^2-10x+15=3x-21$",
            "$x^2-13x+36=0$（移项、合并），$(x-4)(x-9)=0$（因式分解）",
            "解得 $x=9$（对应点 $H$，舍去）或 $x=4$，代入 $y=x-7$ 得 $y=-3$",
            "$\\therefore Q_1(4,-3)$"
          ],
          "why": "作竖直线 $HK$ 把 $\\angle OCB$ 搬到点 $H$ 处，减去 $\\angle Q_1HC$ 剩下的正好是 $45^\\circ$，立刻得到等腰直角三角形 $HKD$，写出直线 $HQ_1$ 非常直接。"
        },
        {
          "title": "（3）情况二：点 $Q$ 在直线 $HC$ 上方，求 $Q_2$",
          "work": [
            "情况二：点 $Q$ 在直线 $HC$ 的上方（第二幅图中蓝色与绿色虚线）",
            "过点 $B(6,0)$ 在直线 $HB$ 上方作 $BT\\perp HB$，并使 $BT=BH$，连接 $HT$（第二幅图中蓝色虚线）",
            "分别过点 $T$、$H$ 作 $x$ 轴的垂线，垂足为 $T_1$、$H_1(9,0)$，则 $BH_1=3$，$HH_1=2$",
            "由 $\\angle TBT_1+\\angle HBH_1=90^\\circ$ 和 $\\angle BHH_1+\\angle HBH_1=90^\\circ$ 得 $\\angle TBT_1=\\angle BHH_1$，加 $\\angle TT_1B=\\angle BH_1H=90^\\circ$、$BT=BH$，得 $\\triangle TT_1B\\cong\\triangle BH_1H$（AAS）",
            "$\\therefore T_1B=HH_1=2$，$TT_1=BH_1=3$，点 $T$ 在点 $B(6,0)$ 左上方，得 $T(4,3)$",
            "$\\because BT=BH$，$\\angle HBT=90^\\circ$，$\\therefore\\triangle HBT$（第二幅图中蓝色阴影三角形）是等腰直角三角形，$\\angle BHT=45^\\circ$",
            "$\\because\\angle Q_2HB=\\angle OCB-45^\\circ$，且在 $\\text{Rt}\\triangle BOC$ 中 $\\angle OCB+\\angle OBC=90^\\circ$",
            "$\\therefore\\angle Q_2HT=\\angle BHT-\\angle Q_2HB=45^\\circ-(\\angle OCB-45^\\circ)=90^\\circ-\\angle OCB=\\angle OBC$",
            "过点 $T$ 作 $TS\\perp HT$ 交射线 $HQ_2$ 于点 $S$（第二幅图中绿色虚线），则 $\\triangle HTS\\sim\\triangle BOC$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{TS}{HT}=\\dfrac{OC}{OB}=\\dfrac{4}{6}=\\dfrac{2}{3}$（相似三角形的对应边成比例）",
            "过点 $T(4,3)$ 作竖直线交过点 $H(9,2)$ 的水平线于点 $U(4,2)$，则 $TU=1$，$HU=5$；过点 $S$ 作竖直线交过点 $T(4,3)$ 的水平线于点 $V$",
            "由 $\\angle HTS=90^\\circ$、$\\angle UTV=90^\\circ$ 得 $\\angle HTU=\\angle STV$（同角的余角相等），又 $\\angle HUT=\\angle SVT=90^\\circ$，得 $\\triangle STV\\sim\\triangle HTU$（两角分别相等）",
            "$\\therefore\\dfrac{TV}{TU}=\\dfrac{SV}{HU}=\\dfrac{TS}{HT}=\\dfrac{2}{3}$，算得 $TV=\\dfrac{2}{3}$，$SV=\\dfrac{10}{3}$，点 $S$ 在点 $T(4,3)$ 左下方，得 $S\\left(4-\\dfrac{2}{3},\\ 3-\\dfrac{10}{3}\\right)=\\left(\\dfrac{10}{3},\\ -\\dfrac{1}{3}\\right)$",
            "设直线 $HS$ 为 $y=k_2x+b_2$，代入 $H(9,2)$ 和 $S\\left(\\dfrac{10}{3},-\\dfrac{1}{3}\\right)$（两式相减得 $\\dfrac{17}{3}k_2=\\dfrac{7}{3}$），解得 $k_2=\\dfrac{7}{17}$，$b_2=-\\dfrac{29}{17}$，即 $y=\\dfrac{7}{17}x-\\dfrac{29}{17}$",
            "联立 $\\dfrac{1}{3}x^2-\\dfrac{10}{3}x+5=\\dfrac{7}{17}x-\\dfrac{29}{17}$，两边同乘 $51$ 得 $17x^2-170x+255=21x-87$",
            "$17x^2-191x+342=0$（移项、合并），$(x-9)(17x-38)=0$（已知 $x=9$ 是点 $H$，按此分解出因式 $x-9$）",
            "舍去 $x=9$，得 $x=\\dfrac{38}{17}$，代入 $y=\\dfrac{7}{17}x-\\dfrac{29}{17}$ 得 $y=\\dfrac{7\\times38-29\\times17}{289}=\\dfrac{266-493}{289}=-\\dfrac{227}{289}$",
            "$\\therefore Q_2\\left(\\dfrac{38}{17},-\\dfrac{227}{289}\\right)$",
            "综上，符合条件的点 $Q$ 的坐标为 $(4,-3)$ 或 $\\left(\\dfrac{38}{17},-\\dfrac{227}{289}\\right)$"
          ],
          "why": "在 $HB$ 上方构造等腰直角三角形 $HBT$ 得到 $45^\\circ$ 角，正好把 $\\angle Q_2HT$ 化简成已知直角三角形的锐角 $\\angle OBC$，再用两次“一线三垂直”算出点 $S$ 坐标，就能求出直线 $HQ_2$（考试中题目只要求写其中一种情况的过程，写情况一最简便）。"
        }
      ],
      "crux": 3,
      "end": [
        6,
        "符合条件的点 $Q$ 的坐标为 $(4,-3)$ 或 $\\left(\\dfrac{38}{17},-\\dfrac{227}{289}\\right)$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 350.64\"><line x1=\"22\" y1=\"76.76\" x2=\"398\" y2=\"76.76\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"131.51\" y1=\"328.64\" x2=\"131.51\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M398,76.76 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M131.51,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"40.25,25.04 42.31,31.16 44.36,37.21 46.41,43.18 48.47,49.07 50.52,54.88 52.57,60.62 54.63,66.28 56.68,71.86 58.73,77.37 60.79,82.79 62.84,88.15 64.89,93.42 66.95,98.62 69,103.74 71.05,108.78 73.11,113.75 75.16,118.64 77.21,123.45 79.27,128.19 81.32,132.85 83.37,137.43 85.43,141.93 87.48,146.36 89.53,150.71 91.59,154.98 93.64,159.18 95.69,163.3 97.75,167.34 99.8,171.31 101.85,175.2 103.91,179.01 105.96,182.74 108.01,186.4 110.07,189.98 112.12,193.48 114.17,196.91 116.23,200.26 118.28,203.53 120.33,206.73 122.39,209.85 124.44,212.89 126.5,215.85 128.55,218.74 130.6,221.55 132.66,224.29 134.71,226.94 136.76,229.52 138.82,232.02 140.87,234.45 142.92,236.8 144.98,239.07 147.03,241.26 149.08,243.38 151.14,245.42 153.19,247.39 155.24,249.27 157.3,251.08 159.35,252.82 161.4,254.47 163.46,256.05 165.51,257.55 167.56,258.98 169.62,260.32 171.67,261.59 173.72,262.79 175.78,263.9 177.83,264.94 179.88,265.91 181.94,266.79 183.99,267.6 186.04,268.33 188.1,268.99 190.15,269.56 192.2,270.06 194.26,270.49 196.31,270.83 198.36,271.1 200.42,271.3 202.47,271.41 204.52,271.45 206.58,271.41 208.63,271.3 210.68,271.1 212.74,270.83 214.79,270.49 216.84,270.06 218.9,269.56 220.95,268.99 223,268.33 225.06,267.6 227.11,266.79 229.17,265.91 231.22,264.94 233.27,263.9 235.33,262.79 237.38,261.59 239.43,260.32 241.49,258.98 243.54,257.55 245.59,256.05 247.65,254.47 249.7,252.82 251.75,251.08 253.81,249.27 255.86,247.39 257.91,245.42 259.97,243.38 262.02,241.26 264.07,239.07 266.13,236.8 268.18,234.45 270.23,232.02 272.29,229.52 274.34,226.94 276.39,224.29 278.45,221.55 280.5,218.74 282.55,215.85 284.61,212.89 286.66,209.85 288.71,206.73 290.77,203.53 292.82,200.26 294.87,196.91 296.93,193.48 298.98,189.98 301.03,186.4 303.09,182.74 305.14,179.01 307.19,175.2 309.25,171.31 311.3,167.34 313.35,163.3 315.41,159.18 317.46,154.98 319.51,150.71 321.57,146.36 323.62,141.93 325.67,137.43 327.73,132.85 329.78,128.19 331.83,123.45 333.89,118.64 335.94,113.75 338,108.78 340.05,103.74 342.1,98.62 344.16,93.42 346.21,88.15 348.26,82.79 350.32,77.37 352.37,71.86 354.42,66.28 356.48,60.62 358.53,54.88 360.58,49.07 362.64,43.18 364.69,37.21 366.74,31.16 368.8,25.04\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"131.51\" y1=\"222.78\" x2=\"350.54\" y2=\"76.76\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"131.51\" y1=\"222.78\" x2=\"241.03\" y2=\"259.28\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"350.54\" y1=\"76.76\" x2=\"241.03\" y2=\"259.28\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"204.52\" y1=\"317.69\" x2=\"204.52\" y2=\"36.6\" stroke=\"#9ca3af\" stroke-width=\"1.3\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"241.03\" y1=\"149.77\" x2=\"241.03\" y2=\"259.28\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"350.54\" y1=\"76.76\" x2=\"350.54\" y2=\"149.77\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"350.54\" y1=\"149.77\" x2=\"204.52\" y2=\"295.79\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"58.5\" y1=\"76.76\" x2=\"204.52\" y2=\"222.78\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"350.54\" y1=\"76.76\" x2=\"204.52\" y2=\"222.78\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"394\" y=\"94.76\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"139.51\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"117.51\" y=\"92.76\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"58.5\" cy=\"76.76\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"40.5\" y=\"70.76\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"350.54\" cy=\"76.76\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"359.5\" y=\"71\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"131.51\" cy=\"222.78\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"115.51\" y=\"228.78\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"241.03\" cy=\"259.28\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"249.03\" y=\"271.28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">P</text><circle cx=\"241.03\" cy=\"149.77\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"227.03\" y=\"143.77\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">D</text><circle cx=\"350.54\" cy=\"149.77\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"357.54\" y=\"153.77\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">G</text><circle cx=\"204.52\" cy=\"222.78\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"187.52\" y=\"236.78\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">M</text><circle cx=\"204.52\" cy=\"295.79\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"188.52\" y=\"303.79\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">N</text><text x=\"210.52\" y=\"44.25\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"12\" fill=\"#9ca3af\">x = 2</text></svg>",
          "caption": "第（2）问：铅垂高 $PD$ 求最大面积点 $P(3,-5)$，对称加平移把 $|AM-NP|$ 转化为 $|NG-NP|\\le PG$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "铅垂高 $PD$，面积最大时 $P(3,-5)$"
            },
            {
              "color": "#16a34a",
              "style": "dash",
              "label": "对称线段 $AM=BM$"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "将 $B$ 下移 $2$ 格得 $G(6,-2)$，直线 $GP$ 交对称轴于 $N(2,-6)$"
            }
          ]
        },
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 357.36\"><polygon points=\"362.9,101.2 259.6,170.07 190.73,66.77\" fill=\"#2563eb\" fill-opacity=\"0.13\" stroke=\"none\"/><line x1=\"22\" y1=\"170.07\" x2=\"418\" y2=\"170.07\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"52.99\" y1=\"335.36\" x2=\"52.99\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M418,170.07 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M52.99,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"63.32,31.3 65.34,37.6 67.37,43.82 69.39,49.96 71.41,56.02 73.44,62 75.46,67.9 77.48,73.73 79.51,79.47 81.53,85.14 83.55,90.72 85.58,96.23 87.6,101.66 89.62,107.01 91.64,112.28 93.67,117.47 95.69,122.58 97.71,127.61 99.74,132.56 101.76,137.43 103.78,142.23 105.81,146.94 107.83,151.58 109.85,156.13 111.87,160.61 113.9,165.01 115.92,169.33 117.94,173.57 119.97,177.73 121.99,181.81 124.01,185.81 126.04,189.73 128.06,193.57 130.08,197.34 132.11,201.02 134.13,204.63 136.15,208.15 138.17,211.6 140.2,214.97 142.22,218.25 144.24,221.46 146.27,224.59 148.29,227.64 150.31,230.62 152.34,233.51 154.36,236.32 156.38,239.05 158.4,241.71 160.43,244.28 162.45,246.78 164.47,249.2 166.5,251.53 168.52,253.79 170.54,255.97 172.57,258.07 174.59,260.09 176.61,262.03 178.64,263.89 180.66,265.68 182.68,267.38 184.7,269 186.73,270.55 188.75,272.02 190.77,273.4 192.8,274.71 194.82,275.94 196.84,277.09 198.87,278.16 200.89,279.15 202.91,280.06 204.93,280.89 206.96,281.64 208.98,282.32 211,282.91 213.03,283.43 215.05,283.86 217.07,284.22 219.1,284.5 221.12,284.69 223.14,284.81 225.17,284.85 227.19,284.81 229.21,284.69 231.23,284.5 233.26,284.22 235.28,283.86 237.3,283.43 239.33,282.91 241.35,282.32 243.37,281.64 245.4,280.89 247.42,280.06 249.44,279.15 251.46,278.16 253.49,277.09 255.51,275.94 257.53,274.71 259.56,273.4 261.58,272.02 263.6,270.55 265.63,269 267.65,267.38 269.67,265.68 271.7,263.89 273.72,262.03 275.74,260.09 277.76,258.07 279.79,255.97 281.81,253.79 283.83,251.53 285.86,249.2 287.88,246.78 289.9,244.28 291.93,241.71 293.95,239.05 295.97,236.32 297.99,233.51 300.02,230.62 302.04,227.64 304.06,224.59 306.09,221.46 308.11,218.25 310.13,214.97 312.16,211.6 314.18,208.15 316.2,204.63 318.23,201.02 320.25,197.34 322.27,193.57 324.29,189.73 326.32,185.81 328.34,181.81 330.36,177.73 332.39,173.57 334.41,169.33 336.43,165.01 338.46,160.61 340.48,156.13 342.5,151.58 344.52,146.94 346.55,142.23 348.57,137.43 350.59,132.56 352.62,127.61 354.64,122.58 356.66,117.47 358.69,112.28 360.71,107.01 362.73,101.66 364.76,96.23 366.78,90.72 368.8,85.14 370.82,79.47 372.85,73.73 374.87,67.9 376.89,62 378.92,56.02 380.94,49.96 382.96,43.82 384.99,37.6 387.01,31.3\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"52.99\" y1=\"307.81\" x2=\"362.9\" y2=\"101.2\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"362.9\" y1=\"101.2\" x2=\"362.9\" y2=\"170.07\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"362.9\" y1=\"101.2\" x2=\"190.73\" y2=\"273.37\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"259.6\" y1=\"170.07\" x2=\"190.73\" y2=\"66.77\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"362.9\" y1=\"101.2\" x2=\"190.73\" y2=\"66.77\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"190.73\" y1=\"66.77\" x2=\"167.77\" y2=\"181.55\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"362.9\" y1=\"101.2\" x2=\"129.96\" y2=\"197.12\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"414\" y=\"188.07\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"60.99\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"38.99\" y=\"186.07\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"362.9,163.07 355.9,163.07 355.9,170.07\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"265.42,166.19 261.54,160.36 255.72,164.25\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"197.59,68.14 196.22,75 189.36,73.63\" stroke=\"#16a34a\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"52.99\" cy=\"307.81\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"36.99\" y=\"313.81\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"259.6\" cy=\"170.07\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"256.6\" y=\"187.07\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"362.9\" cy=\"101.2\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"369.9\" y=\"97.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">H</text><circle cx=\"362.9\" cy=\"170.07\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"368.9\" y=\"185.07\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">K</text><circle cx=\"294.03\" cy=\"170.07\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"299.03\" y=\"187.07\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">D</text><circle cx=\"190.73\" cy=\"273.37\" r=\"3\" fill=\"#e11d48\"/><text x=\"180\" y=\"295\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">Q<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"190.73\" cy=\"66.77\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"178.73\" y=\"58.77\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">T</text><circle cx=\"167.77\" cy=\"181.55\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"163.77\" y=\"199.55\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">S</text><circle cx=\"129.96\" cy=\"197.12\" r=\"3\" fill=\"#16a34a\"/><text x=\"102.96\" y=\"203.12\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">Q<tspan font-size=\"11\" dy=\"4\">2</tspan></text></svg>",
          "caption": "第（3）问：平移后的抛物线 $y'$ 与满足 $\\angle OCB=\\angle QHC+45^\\circ$ 的两种位置 $Q_1$、$Q_2$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "情况一：作 $HK\\perp x$ 轴得 $\\angle Q_1HK=45^\\circ$，交 $y'$ 于 $Q_1(4,-3)$"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "情况二：等腰直角三角形 $HBT$（$\\angle BHT=45^\\circ$）"
            },
            {
              "color": "#16a34a",
              "style": "dash",
              "label": "情况二：作 $TS\\perp HT$ 得 $\\triangle HTS\\sim\\triangle BOC$，直线 $HS$ 交 $y'$ 于 $Q_2$"
            }
          ]
        }
      ],
      "check": "第（2）问代入取等时的坐标验算：$M(2,-4)$、$N(2,-6)$ 时，$AM=\\sqrt{(2-(-2))^2+(-4-0)^2}=4\\sqrt{2}$，$NP=\\sqrt{(3-2)^2+(-5-(-6))^2}=\\sqrt{2}$，$|AM-NP|=4\\sqrt{2}-\\sqrt{2}=3\\sqrt{2}$。第（3）问把 $Q_1(4,-3)$ 代入 $y'=\\dfrac{1}{3}(4-5)^2-\\dfrac{10}{3}=\\dfrac{1}{3}-\\dfrac{10}{3}=-3$，在 $y'$ 上，正确。",
      "pitfalls": [
        "第（2）问没有利用 $A$、$B$ 对称，直接把 $A(-2,0)$ 下移 $2$ 个单位到 $(-2,-2)$ 后，点 $(-2,-2)$ 和点 $P(3,-5)$ 在对称轴两侧，直接连线求出的不是最大值。",
        "第（3）问只算出直线 $HC$ 下方的 $Q_1(4,-3)$，漏掉直线 $HC$ 上方的第二种情况 $Q_2\\left(\\dfrac{38}{17},-\\dfrac{227}{289}\\right)$。"
      ],
      "summary": "二次函数综合压轴题：面积最值用铅垂高配方；定长动点差最值用对称加平移转化为两定点距离；定角存在性一定分直线上下两侧讨论，善用平行线和等腰直角三角形构造 $45^\\circ$ 角。"
    }
  }
};
