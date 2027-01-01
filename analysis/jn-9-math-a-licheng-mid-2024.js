/* 2024 年 11 月济南市历城区九年级（上）期中数学 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-9-math-a-licheng-mid-2024"] = {
  "q": {
    "1": {
      "answer": "B",
      "knowledge": [
        {
          "name": "简单几何体的俯视图",
          "content": "从物体的正上方往下看，看到的平面图形叫做俯视图。看得见的轮廓线和棱画成实线，被挡住、看不见的棱画成虚线。判断几何体的三视图时用。"
        }
      ],
      "keys": [
        {
          "q": "该几何体是平放的三棱柱，底面是长方形，顶部有一条从前到后的棱",
          "src": "题图",
          "m": "外轮廓由底面长方形决定，正上方能直接看到顶部那条棱。",
          "at": [
            [
              1,
              "平放的三棱柱，底面是长方形"
            ],
            [
              2,
              "顶部有一条从前到后的棱"
            ]
          ]
        },
        {
          "goal": true,
          "q": "俯视图",
          "m": "俯视图是从正上方往下看，不是从正面或左面看。"
        }
      ],
      "idea": "先看从正上方往下看时外面的轮廓是什么形状，再看顶部中间的棱能不能直接看到，确定画实线还是虚线。",
      "steps": [
        {
          "title": "确定外轮廓的形状",
          "work": [
            "题图中的几何体是一个平放的三棱柱，底面是长方形。",
            "从正上方往下看，这个几何体的外轮廓是一个长方形。"
          ],
          "why": "俯视图的外轮廓取决于几何体在水平面上的最大投影形状。"
        },
        {
          "title": "确定中间棱的画法",
          "work": [
            "三棱柱的顶部有一条从前到后的棱，位于底面长方形的中间上方。",
            "这条棱在最上面，没有被其他面挡住，从正上方往下看清晰可见。",
            "因此中间要画一条竖直实线，选 B。"
          ],
          "why": "选项 B、C、D 的外轮廓都是长方形，区别只在中间有没有线以及是实线还是虚线。"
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
          "reason": "外轮廓画成了三角形，把俯视图错画成了从正面看的形状；而且从正面看三棱柱时，后面的棱与前面的轮廓重合，里面并没有竖直虚线。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "外轮廓是长方形，中间的竖直实线表示顶部看得见的棱。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "中间画成了虚线。虚线表示被挡住、看不见的棱，而顶部这条棱在最上方，没有被挡住。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "漏画了顶部中间那条看得见的棱，这个图形是从左面看到的左视图。"
        }
      ],
      "pitfalls": [
        "把顶部看得见的棱误画成虚线，会错选 C。",
        "把从左面看到的纯长方形当成俯视图，会错选 D。"
      ],
      "summary": "判断俯视图：先确定从正上方看的外轮廓，再检查内部每条棱是否可见，可见画实线，被挡住画虚线。"
    },
    "2": {
      "answer": "D",
      "knowledge": [
        {
          "name": "一元二次方程根的判别式",
          "content": "对于一元二次方程 $ax^2+bx+c=0$（$a\\ne 0$），$\\Delta=b^2-4ac$。当 $\\Delta>0$ 时，方程有两个不相等的实数根；当 $\\Delta=0$ 时，方程有两个相等的实数根；当 $\\Delta<0$ 时，方程没有实数根。已知根的个数求字母系数时用。"
        }
      ],
      "keys": [
        {
          "q": "$x^2-6x+m=0$",
          "m": "可读出二次项系数 $a=1$，一次项系数 $b=-6$，常数项 $c=m$。",
          "at": [
            [
              1,
              "方程中 $a=1$，$b=-6$，$c=m$"
            ]
          ]
        },
        {
          "q": "有两个相等的实数根",
          "m": "说明根的判别式 $\\Delta=b^2-4ac=0$。",
          "at": [
            [
              1,
              "$\\because$ 方程有两个相等的实数根"
            ]
          ]
        },
        {
          "goal": true,
          "q": "实数 $m$ 的值",
          "m": "把系数代入 $\\Delta=0$ 列方程求出 $m$。"
        }
      ],
      "idea": "写出 $a$，$b$，$c$ 的值，令根的判别式 $\\Delta=b^2-4ac=0$，解一元一次方程求出 $m$。",
      "steps": [
        {
          "title": "由判别式等于 $0$ 求 $m$",
          "work": [
            "方程中 $a=1$，$b=-6$，$c=m$",
            "$\\because$ 方程有两个相等的实数根",
            "$\\therefore\\Delta=b^2-4ac=0$（一元二次方程有两个相等的实数根时，根的判别式等于 $0$）",
            "$(-6)^2-4\\times 1\\times m=0$（代入 $a=1$，$b=-6$，$c=m$）",
            "$36-4m=0$（计算 $(-6)^2=36$）",
            "$4m=36$（移项）",
            "$m=9$（两边都除以 $4$）"
          ],
          "why": "题目只告诉了实数根的个数，用根的判别式就能直接建立关于 $m$ 的方程。"
        }
      ],
      "end": [
        1,
        "$m=9$"
      ],
      "check": "把 $m=9$ 代回原方程得 $x^2-6x+9=0$，即 $(x-3)^2=0$，解得 $x_1=x_2=3$，确实有两个相等的实数根。",
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把配方成 $(x-3)^2$ 时常数项算成了 $3$，忘记给 $3$ 平方。$m=3$ 时 $\\Delta=36-4\\times 3=24>0$，有两个不相等的实数根。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "把一次项系数 $-6$ 的相反数直接当成 $m$。$m=6$ 时 $\\Delta=36-4\\times 6=12>0$，有两个不相等的实数根。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "$m=8$ 时 $\\Delta=36-4\\times 8=4>0$，方程为 $(x-2)(x-4)=0$，有两个不相等的实数根。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "$m=9$ 时 $\\Delta=36-4\\times 9=0$，方程有两个相等的实数根。"
        }
      ],
      "pitfalls": [
        "把“有两个相等的实数根”记成 $\\Delta>0$，或者计算 $b^2$ 时写成 $-6^2=-36$，都会算错 $m$。"
      ],
      "summary": "看到一元二次方程“有两个相等的实数根”，立刻列 $b^2-4ac=0$ 求未知字母。"
    },
    "3": {
      "answer": "A",
      "knowledge": [
        {
          "name": "平行线分线段成比例的基本事实",
          "content": "两条直线被一组平行线所截，所得的对应线段成比例。图形中有三条平行线且已知三条线段的长、求第四条线段的长时用。"
        }
      ],
      "keys": [
        {
          "q": "$AB\\parallel CD\\parallel EF$",
          "m": "三条平行线截直线 $AE$ 和直线 $BF$，可得对应线段成比例 $\\dfrac{AC}{AE}=\\dfrac{BD}{BF}$。",
          "at": [
            [
              1,
              "$\\because AB\\parallel CD\\parallel EF$"
            ]
          ]
        },
        {
          "q": "$AC=2$，$AE=5$，$BD=1.5$",
          "m": "点 $C$ 在线段 $AE$ 上，点 $D$ 在线段 $BF$ 上，$AC$ 对应 $BD$，$AE$ 对应 $BF$。",
          "at": [
            [
              1,
              "$\\dfrac{2}{5}=\\dfrac{1.5}{BF}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$BF$ 的长",
          "m": "把已知线段长度代入比例式求解 $BF$。"
        }
      ],
      "idea": "直接用平行线分线段成比例列出 $\\dfrac{AC}{AE}=\\dfrac{BD}{BF}$，代入已知数求出 $BF$。",
      "steps": [
        {
          "title": "列比例式求 $BF$",
          "work": [
            "$\\because AB\\parallel CD\\parallel EF$",
            "$\\therefore\\dfrac{AC}{AE}=\\dfrac{BD}{BF}$（两条直线被一组平行线所截，所得的对应线段成比例）",
            "$\\dfrac{2}{5}=\\dfrac{1.5}{BF}$（代入 $AC=2$，$AE=5$，$BD=1.5$）",
            "$2BF=5\\times 1.5$（交叉相乘）",
            "$2BF=7.5$",
            "$BF=\\dfrac{7.5}{2}=\\dfrac{15}{4}$（两边都除以 $2$，化成分数）"
          ],
          "why": "已知的是“上段 $AC$”与“整段 $AE$”，以及另一边的“上段 $BD$”，要求“整段 $BF$”，直接写“上段比整段”一步就能求出来。"
        }
      ],
      "end": [
        1,
        "$BF=\\dfrac{7.5}{2}=\\dfrac{15}{4}$"
      ],
      "check": "先算下段 $CE=AE-AC=5-2=3$，由 $\\dfrac{AC}{CE}=\\dfrac{BD}{DF}$ 得 $\\dfrac{2}{3}=\\dfrac{1.5}{DF}$，解得 $DF=2.25$，所以 $BF=BD+DF=1.5+2.25=3.75=\\dfrac{15}{4}$，正确。",
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "由 $\\dfrac{2}{5}=\\dfrac{1.5}{BF}$ 算得 $BF=\\dfrac{15}{4}$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "先算出 $CE=5-2=3$ 后，用 $\\dfrac{2}{3}=\\dfrac{1.5}{DF}$ 求出的是下段 $DF=\\dfrac{9}{4}$，忘记再加上 $BD=1.5$ 求整段 $BF$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "只算了 $\\dfrac{AE}{AC}=\\dfrac{5}{2}$，漏掉了乘 $BD=1.5$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "把 $AC=2$ 和 $AE=5$ 直接相加得到 $7$，没有按比例关系计算。"
        }
      ],
      "pitfalls": [
        "把 $AE=5$ 错看成下段 $CE=5$，列出 $\\dfrac{2}{5}=\\dfrac{1.5}{DF}$，或算出 $DF=\\dfrac{9}{4}$ 就直接选 B，没有看清题目要求的是整段 $BF$。"
      ],
      "summary": "平行线分线段成比例：左右两边保持相同的对应顺序（上比全等于上比全，或上比下等于上比下），再代入计算。"
    },
    "4": {
      "answer": "B",
      "knowledge": [
        {
          "name": "矩形的对角线性质",
          "content": "矩形的两条对角线相等且互相平分。在矩形 $ABCD$ 中，对角线交于点 $O$ 时，$OA=OB=OC=OD=\\dfrac{1}{2}AC$。已知矩形对角线夹角和边长求对角线时用。"
        },
        {
          "name": "等边三角形的判定",
          "content": "有一个角是 $60^\\circ$ 的等腰三角形是等边三角形。看到等腰三角形里有 $60^\\circ$ 或 $120^\\circ$ 的邻补角时用。"
        }
      ],
      "keys": [
        {
          "q": "矩形 $ABCD$ 的对角线 $AC$，$BD$ 相交于点 $O$",
          "m": "由矩形的性质可知 $OA=OB=\\dfrac{1}{2}AC$，$\\triangle AOB$ 是等腰三角形。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是矩形，对角线 $AC$，$BD$ 相交于点 $O$"
            ]
          ]
        },
        {
          "q": "$\\angle AOD=120^\\circ$",
          "m": "$\\angle AOB$ 与 $\\angle AOD$ 互为邻补角，可以算出 $\\angle AOB=60^\\circ$。",
          "at": [
            [
              1,
              "$\\because\\angle AOD=120^\\circ$"
            ]
          ]
        },
        {
          "q": "$AB=1$",
          "m": "证出 $\\triangle AOB$ 是等边三角形后，就能由 $AB=1$ 得到 $OA=1$。",
          "at": [
            [
              2,
              "$\\therefore OA=AB=1$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$AC$ 的长",
          "m": "先求 $OA$，再乘 $2$ 得 $AC$。"
        }
      ],
      "idea": "先由矩形性质得 $OA=OB$，再由邻补角算出 $\\angle AOB=60^\\circ$ 证出 $\\triangle AOB$ 是等边三角形，得到 $OA=AB=1$，最后把 $OA$ 乘 $2$ 得 $AC$。",
      "steps": [
        {
          "title": "证明 $\\triangle AOB$ 是等边三角形",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是矩形，对角线 $AC$，$BD$ 相交于点 $O$",
            "$\\therefore AC=BD$，$OA=\\dfrac{1}{2}AC$，$OB=\\dfrac{1}{2}BD$（矩形的对角线相等且互相平分）",
            "$\\therefore OA=OB$",
            "$\\because\\angle AOD=120^\\circ$",
            "$\\therefore\\angle AOB=180^\\circ-\\angle AOD=180^\\circ-120^\\circ=60^\\circ$（邻补角的定义）",
            "$\\therefore\\triangle AOB$ 是等边三角形（有一个角是 $60^\\circ$ 的等腰三角形是等边三角形）"
          ],
          "why": "已知边 $AB$ 在 $\\triangle AOB$ 里，就把目光集中到 $\\triangle AOB$，用边和角的关系确定 $\\triangle AOB$ 的形状。"
        },
        {
          "title": "求 $AC$ 的长",
          "work": [
            "$\\because\\triangle AOB$ 是等边三角形，$AB=1$",
            "$\\therefore OA=AB=1$（等边三角形的三条边都相等）",
            "$\\therefore AC=2OA=2\\times 1=2$"
          ],
          "why": "$OA$ 是对角线 $AC$ 的一半，求出 $OA$ 后乘 $2$ 就得到 $AC$。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore AC=2OA=2\\times 1=2$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "在直角三角形 $ABC$ 中，$BC=\\sqrt{AC^2-AB^2}=\\sqrt{2^2-1^2}=\\sqrt{3}$。$\\sqrt{3}$ 是边 $BC$（或 $AD$）的长，不是对角线 $AC$ 的长。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "由等边三角形 $AOB$ 得 $OA=1$，所以 $AC=2OA=2$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "把边 $BC=\\sqrt{3}$ 当成 $OA$ 再乘 $2$ 才会算出 $2\\sqrt{3}$，实际上 $OA=AB=1$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "把 $AC=2$ 又乘了一次 $2$ 才会得到 $4$。"
        }
      ],
      "pitfalls": [
        "把 $\\angle AOD=120^\\circ$ 错看成 $\\angle AOB=120^\\circ$，或把边 $BC=\\sqrt{3}$ 当成对角线 $AC$，会错选 A。"
      ],
      "summary": "矩形的对角线夹角是 $60^\\circ$ 或 $120^\\circ$ 时，一定会分出一个等边三角形，记住“短边等于对角线的一半”。"
    },
    "5": {
      "answer": "C",
      "knowledge": [
        {
          "name": "用频率估计概率",
          "content": "大量重复试验时，事件发生的频率会稳定在某个常数附近，这个常数就是该事件概率的估计值。从频率折线图反推物体颜色或数量时用。"
        }
      ],
      "keys": [
        {
          "q": "$4$ 个白球、$3$ 个红球、$2$ 个黄球和 $1$ 个黑球",
          "m": "袋中共有 $10$ 个球，可以分别算出摸到每种颜色球的概率。",
          "at": [
            [
              2,
              "袋中球的总数为 $4+3+2+1=10$（个）"
            ]
          ]
        },
        {
          "q": "除颜色外无其他差别",
          "m": "每个球被取到的可能性相同，可以用某种球的个数除以总个数求概率。",
          "at": [
            [
              2,
              "每个球被取到的可能性相同"
            ]
          ]
        },
        {
          "q": "试验次数增多到 $600$ 次、$700$ 次时，频率稳定在 $0.20$ 附近",
          "src": "题图",
          "m": "说明摸到这种颜色球的概率约是 $0.20$。",
          "at": [
            [
              1,
              "频率稳定在 $0.20$ 附近"
            ]
          ]
        },
        {
          "goal": true,
          "q": "该种球的颜色",
          "m": "比较四种颜色球的概率，找出最接近 $0.20$ 的颜色。"
        }
      ],
      "idea": "先从折线图读出频率稳定在哪个数值附近，再分别算出四种颜色球的概率，找出相等的那一种。",
      "steps": [
        {
          "title": "从折线图读出稳定的频率",
          "work": [
            "观察频率折线图，当试验次数达到 $400$ 次、$600$ 次、$700$ 次时，频率稳定在 $0.20$ 附近。",
            "因此摸到这种颜色球的概率约是 $0.20$。"
          ],
          "why": "试验次数越多，频率越接近真实概率，要看折线图右侧趋于平稳的数值。"
        },
        {
          "title": "计算各颜色球的概率并对照",
          "work": [
            "袋中球的总数为 $4+3+2+1=10$（个），每个球被取到的可能性相同。",
            "摸到黄球的概率为 $\\dfrac{2}{10}=0.20$，与稳定频率 $0.20$ 相等。",
            "所以该种球的颜色最有可能是黄球，选 C。"
          ],
          "why": "把概率与稳定频率对照，一致的颜色就是答案。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "选 C"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "黑球只有 $1$ 个，摸到黑球的概率是 $\\dfrac{1}{10}=0.10$，频率应稳定在 $0.10$ 附近，不是 $0.20$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "红球有 $3$ 个，摸到红球的概率是 $\\dfrac{3}{10}=0.30$，频率应稳定在 $0.30$ 附近，不是 $0.20$。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "黄球有 $2$ 个，摸到黄球的概率是 $\\dfrac{2}{10}=0.20$，与折线图稳定的频率 $0.20$ 一致。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "白球有 $4$ 个，摸到白球的概率是 $\\dfrac{4}{10}=0.40$，频率应稳定在 $0.40$ 附近，不是 $0.20$。"
        }
      ],
      "pitfalls": [
        "把折线图纵轴最顶端的刻度 $0.30$ 误当成稳定频率，会错选红球 B。要看折线最后平稳在 $0.20$。"
      ],
      "summary": "频率折线图估概率：看横轴右侧试验次数最大时折线稳定在哪个数附近，再与各事件的理论概率对照。"
    },
    "6": {
      "answer": "C",
      "knowledge": [
        {
          "name": "平行四边形的性质",
          "content": "平行四边形的两组对边分别平行且相等，周长等于相邻两边之和的 $2$ 倍。遇到平行四边形求边长和周长时用。"
        },
        {
          "name": "两角分别相等的两个三角形相似",
          "content": "一个三角形的两个角分别等于另一个三角形的两个角，这两个三角形相似，相似三角形的对应边成比例。平行线夹出“8”字形两个三角形时用。"
        }
      ],
      "keys": [
        {
          "q": "$\\square ABCD$",
          "m": "平行四边形对边平行且相等，得到 $AB\\parallel CD$（即 $AB\\parallel DF$），$AB=CD$，$AD=BC$。",
          "at": [
            [
              2,
              "$\\because$ 四边形 $ABCD$ 是平行四边形"
            ],
            [
              3,
              "$\\square ABCD$ 的周长 $=2(AD+AB)$"
            ]
          ]
        },
        {
          "q": "$DE:AE=1:2$",
          "m": "$AE$ 是 $DE$ 的 $2$ 倍，同时给出 $\\triangle ABE$ 与 $\\triangle DFE$ 的相似比。",
          "at": [
            [
              1,
              "$\\because DE:AE=1:2$"
            ]
          ]
        },
        {
          "q": "$DE=3$，$DF=4$",
          "m": "由 $DE=3$ 算出 $AE$ 和 $AD$，由 $DF=4$ 代入比例式算出 $AB$。",
          "at": [
            [
              1,
              "代入 $DE=3$"
            ],
            [
              2,
              "代入 $DF=4$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\square ABCD$ 的周长",
          "m": "求出相邻两边 $AD$ 和 $AB$，再算 $2(AD+AB)$。"
        }
      ],
      "idea": "先由 $DE$ 和 $DE:AE$ 算出 $AE$ 与整条边 $AD$，再证 $\\triangle ABE\\sim\\triangle DFE$ 求出 $AB$，最后算平行四边形的周长。",
      "steps": [
        {
          "title": "求 $AE$ 和 $AD$ 的长",
          "work": [
            "$\\because DE:AE=1:2$",
            "$\\therefore AE=2DE$",
            "代入 $DE=3$，得 $AE=2\\times 3=6$",
            "$\\because$ 点 $E$ 在边 $AD$ 上",
            "$\\therefore AD=DE+AE=3+6=9$"
          ],
          "why": "平行四边形的一条边是整条 $AD$，不是其中的一小段 $AE$，先把 $AD$ 算完整。"
        },
        {
          "title": "证明 $\\triangle ABE\\sim\\triangle DFE$，求 $AB$",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是平行四边形",
            "$\\therefore AB\\parallel CD$（平行四边形的对边平行）",
            "$\\because$ 点 $F$ 在 $CD$ 的延长线上",
            "$\\therefore AB\\parallel DF$",
            "$\\therefore\\angle BAE=\\angle FDE$，$\\angle ABE=\\angle DFE$（两直线平行，内错角相等）",
            "$\\therefore\\triangle ABE\\sim\\triangle DFE$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{AB}{DF}=\\dfrac{AE}{DE}$（相似三角形的对应边成比例）",
            "代入 $DF=4$，$AE=6$，$DE=3$，得 $\\dfrac{AB}{4}=\\dfrac{6}{3}$",
            "$\\dfrac{AB}{4}=2$",
            "$AB=8$（两边都乘 $4$）"
          ],
          "why": "已知的 $DF$ 和要求的 $AB$ 分别在 $\\triangle DFE$ 和 $\\triangle ABE$ 中，用平行线证这两个三角形相似就能把 $DE:AE$ 传到 $DF:AB$ 上。"
        },
        {
          "title": "求 $\\square ABCD$ 的周长",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是平行四边形",
            "$\\therefore BC=AD=9$，$CD=AB=8$（平行四边形的对边相等）",
            "$\\square ABCD$ 的周长 $=2(AD+AB)$",
            "$=2\\times(9+8)=34$"
          ],
          "why": "平行四边形的两组对边分别相等，相邻两边之和乘 $2$ 就是周长。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "$=2\\times(9+8)=34$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "求出的相邻两边是 $AD=9$、$AB=8$，周长应是 $2\\times(9+8)=34$，不是 $21$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "把 $AE=6$ 直接当成了边 $AD$，漏加了 $DE=3$，算成 $2\\times(6+8)=28$。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "$AD=9$，$AB=8$，周长为 $2\\times(9+8)=34$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "平行四边形相邻两边之和为 $AD+AB=17$，周长应为 $34$，不是 $48$。"
        }
      ],
      "pitfalls": [
        "把 $AE=6$ 当成平行四边形的边 $AD$，忘记加上 $DE=3$，会错算出 $2\\times(6+8)=28$ 而错选 B。",
        "写比例式时把对应边写反，列成 $\\dfrac{AB}{DF}=\\dfrac{DE}{AE}=\\dfrac{1}{2}$，会错算出 $AB=2$。"
      ],
      "summary": "平行四边形延长边交出“8”字形三角形：先证相似求另一条邻边，再把整条边长相加乘 $2$ 得周长。"
    },
    "7": {
      "answer": "A",
      "knowledge": [
        {
          "name": "一次函数 $y=ax+b$ 的图象与系数符号",
          "content": "对于一次函数 $y=ax+b$（$a\\ne 0$），$a>0$ 时直线从左向右上升，$a<0$ 时直线从左向右下降；$b>0$ 时直线与 $y$ 轴交于正半轴，$b<0$ 时交于负半轴。根据系数判断直线位置时用。"
        },
        {
          "name": "反比例函数 $y=\\dfrac{k}{x}$ 的图象与 $k$ 的符号",
          "content": "对于反比例函数 $y=\\dfrac{k}{x}$（$k\\ne 0$），$k>0$ 时两支双曲线在第一、三象限，$k<0$ 时在第二、四象限。已知 $k$ 的正负判断象限时用。"
        }
      ],
      "keys": [
        {
          "q": "$y=-kx+1$",
          "m": "常数项 $1>0$，说明直线一定与 $y$ 轴交于正半轴 $(0,1)$；一次项系数是 $-k$，与 $k$ 异号。",
          "at": [
            [
              1,
              "常数项 $1>0$"
            ],
            [
              2,
              "一次项系数 $-k<0$"
            ],
            [
              3,
              "一次项系数 $-k>0$"
            ]
          ]
        },
        {
          "q": "$y=\\frac{k}{x}\\ (k\\ne 0)$",
          "m": "反比例函数与一次函数共用同一个非零常数 $k$，必须按 $k>0$ 和 $k<0$ 分别核对。",
          "at": [
            [
              2,
              "当 $k>0$ 时"
            ],
            [
              3,
              "当 $k<0$ 时"
            ]
          ]
        },
        {
          "goal": true,
          "q": "图象可能是",
          "m": "先排除 $y$ 轴交点错误的选项，再分 $k>0$ 和 $k<0$ 逐项核对。"
        }
      ],
      "idea": "先用一次函数的常数项 $+1$ 确定直线必过 $y$ 轴正半轴，再分 $k>0$ 和 $k<0$ 两种情况检查两个函数的图象是否一致。",
      "steps": [
        {
          "title": "先看直线与 $y$ 轴的交点",
          "work": [
            "在一次函数 $y=-kx+1$ 中，令 $x=0$，得 $y=1$。",
            "$\\because$ 常数项 $1>0$",
            "$\\therefore$ 直线一定与 $y$ 轴交于正半轴 $(0,1)$，据此先排除与 $y$ 轴交于负半轴的选项 B。"
          ],
          "why": "常数项 $1$ 不含字母 $k$，与 $k$ 的正负无关，最容易直接判断。"
        },
        {
          "title": "讨论 $k>0$ 的情况",
          "work": [
            "当 $k>0$ 时，反比例函数 $y=\\dfrac{k}{x}$ 的图象在第一、三象限。",
            "同时一次函数 $y=-kx+1$ 的一次项系数 $-k<0$，常数项 $1>0$。",
            "$\\therefore$ 直线从左向右下降，且与 $y$ 轴交于正半轴，经过第一、二、四象限。",
            "选项 A 中双曲线在第一、三象限，直线经过第一、二、四象限，完全符合。"
          ],
          "why": "两个函数共用字母 $k$，必须看同一个 $k$ 对应的两幅图象能否同时出现。"
        },
        {
          "title": "核对 $k<0$ 的情况",
          "work": [
            "当 $k<0$ 时，反比例函数 $y=\\dfrac{k}{x}$ 的图象在第二、四象限。",
            "同时一次函数 $y=-kx+1$ 的一次项系数 $-k>0$，常数项 $1>0$。",
            "$\\therefore$ 直线应从左向右上升，经过第一、二、三象限。",
            "选项 D 的直线从左向右下降，不符合。综上选 A。"
          ],
          "why": "把 $k<0$ 也查一遍，确认其余选项确实矛盾，防止漏判。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "综上选 A"
      ],
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "双曲线在第一、三象限对应 $k>0$；直线过 $y$ 轴正半轴且从左向右下降对应 $-k<0$ 即 $k>0$，两个函数对应的 $k$ 符号一致。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "直线与 $y$ 轴交在负半轴，说明常数项小于 $0$，与 $y=-kx+1$ 的常数项 $+1$ 矛盾。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "双曲线在第一、三象限要求 $k>0$，但直线从左向右上升要求 $-k>0$ 即 $k<0$，同一个 $k$ 符号矛盾。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "双曲线在第二、四象限要求 $k<0$，但直线从左向右下降要求 $-k<0$ 即 $k>0$，同一个 $k$ 符号矛盾。"
        }
      ],
      "pitfalls": [
        "没有注意到一次项系数是 $-k$ 而不是 $k$，误以为 $k>0$ 时直线上升，会错选 C。"
      ],
      "summary": "两个函数共存选图象：先用不含字母的常数项排除错误选项，再分 $k>0$、$k<0$ 检查两图象的符号是否一致。"
    },
    "8": {
      "answer": "D",
      "knowledge": [
        {
          "name": "一元二次方程的面积问题（平移拼合法）",
          "content": "矩形空地里修建等宽通道或花带时，用“剩余空白矩形的长乘宽等于剩余面积”列方程，可以避免重复计算拐角重叠的小正方形。"
        }
      ],
      "keys": [
        {
          "q": "长 $30\\text{m}$，宽 $20\\text{m}$",
          "m": "整块矩形空地的面积是 $20\\times 30$，长和宽用来减去花带宽度得到空白矩形的边长。",
          "at": [
            [
              1,
              "整块空地的面积为 $20\\times 30$"
            ],
            [
              2,
              "空白矩形的长为 $(30-2x)\\text{m}$"
            ]
          ]
        },
        {
          "q": "划出三分之二的区域种花",
          "m": "花带面积占总面积的 $\\dfrac{2}{3}$，那么剩下未种花的空白矩形面积占总面积的 $1-\\dfrac{2}{3}=\\dfrac{1}{3}$。",
          "at": [
            [
              1,
              "空白区域的面积占总面积的 $1-\\dfrac{2}{3}=\\dfrac{1}{3}$"
            ]
          ]
        },
        {
          "q": "花带在左、右、上三条边上，宽度均为 $x\\text{m}$，底边没有花带",
          "src": "题图",
          "m": "空白矩形的水平方向减掉左右两个 $x$，竖直方向只减掉上边一个 $x$。",
          "at": [
            [
              2,
              "水平方向有左、右两条花带"
            ]
          ]
        },
        {
          "goal": true,
          "q": "可列方程为",
          "m": "把空白矩形的长乘宽与空白面积相等列成方程。"
        }
      ],
      "idea": "先算出未种花的空白区域占总面积的几分之几，再从题图读出空白矩形的长和宽，最后按面积相等列方程。",
      "steps": [
        {
          "title": "表示空白区域的面积",
          "work": [
            "整块空地的面积为 $20\\times 30$（$\\text{m}^2$）。",
            "$\\because$ 划出总面积的 $\\dfrac{2}{3}$ 种花",
            "$\\therefore$ 空白区域的面积占总面积的 $1-\\dfrac{2}{3}=\\dfrac{1}{3}$，即空白面积为 $\\dfrac{1}{3}\\times 20\\times 30$。"
          ],
          "why": "花带是倒 U 字形，直接算面积容易重算两个拐角；改算中间完整的空白矩形面积更不容易出错。"
        },
        {
          "title": "表示空白矩形的长和宽并列方程",
          "work": [
            "由设计方案可知，水平方向有左、右两条花带，各宽 $x\\text{m}$，所以空白矩形的长为 $(30-2x)\\text{m}$。",
            "竖直方向只有上边一条花带，宽 $x\\text{m}$，底边没有花带，所以空白矩形的宽为 $(20-x)\\text{m}$。",
            "根据“空白矩形的长 $\\times$ 宽 $=$ 空白区域面积”，列方程为 $(30-2x)(20-x)=\\dfrac{1}{3}\\times 20\\times 30$。"
          ],
          "why": "必须看清空白矩形到底减了几个 $x$，左右各一条减 $2x$，上面一条减 $x$。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$(30-2x)(20-x)=\\dfrac{1}{3}\\times 20\\times 30$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "犯了两处错：水平方向有左右两条花带应减 $2x$，写成了 $30-x$；右边应是空白面积占比 $\\dfrac{1}{3}$，错写成了种花占比 $\\dfrac{2}{3}$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "左边 $(30-2x)(20-x)$ 表示的是空白区域面积，却等于了种花区域面积 $\\dfrac{2}{3}\\times 20\\times 30$，把空白面积和种花面积弄混了。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "左边 $30x+2\\times 20x$ 重复算了左上角和右上角两个面积各为 $x^2$ 的重叠小正方形，而且右边把花带占比 $\\dfrac{2}{3}$ 写成了 $\\dfrac{1}{3}$。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "左边是空白矩形的面积 $(30-2x)(20-x)$，右边是空白区域的面积 $\\dfrac{1}{3}\\times 20\\times 30$，等量关系正确。"
        }
      ],
      "pitfalls": [
        "看到题目里写着“三分之二”，顺手把空白面积 $(30-2x)(20-x)$ 写成等于 $\\dfrac{2}{3}\\times 20\\times 30$，会错选 B。"
      ],
      "summary": "矩形花带列方程：优先用空白矩形列式，同时盯紧“花带占比”和“空白占比”不要写反。"
    },
    "9": {
      "answer": "A",
      "knowledge": [
        {
          "name": "尺规作一个角等于已知角",
          "content": "以已知角顶点为圆心画弧截出等腰三角形，再以相同半径在新角的顶点画弧并用圆规量取弦长交出第三边，利用 SSS 证明两个三角形全等，从而得到两个角相等。"
        },
        {
          "name": "两角分别相等的两个三角形相似",
          "content": "有两个角分别相等的两个三角形相似，对应边成比例。当小三角形与大三角形有公共角且再有一对角相等时，常出现“共边平方等于另两边乘积”的模型。"
        }
      ],
      "keys": [
        {
          "q": "以点 $C$ 为圆心，以 $BD$ 长为半径画弧",
          "m": "按步骤①～④作图是在作 $\\angle ACH=\\angle B$，由此可得一组相等的角。",
          "at": [
            [
              1,
              "由作图步骤可知 $BD=BE=CF=CG$，$DE=FG$"
            ]
          ]
        },
        {
          "q": "$AC=\\sqrt{10}$",
          "m": "证出 $\\triangle ACH\\sim\\triangle ABC$ 后，得到 $AC^2=AH\\cdot AB$，代入 $AC=\\sqrt{10}$ 即可列方程。",
          "at": [
            [
              3,
              "$(\\sqrt{10})^2=\\dfrac{1}{2}AB\\cdot AB$"
            ]
          ]
        },
        {
          "q": "点 $H$ 恰好为 $AB$ 的中点",
          "m": "说明 $AH=\\dfrac{1}{2}AB$，可以把 $AH$ 换成 $AB$ 来求解。",
          "at": [
            [
              3,
              "$\\because$ 点 $H$ 是 $AB$ 的中点"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$AB$ 的长",
          "m": "解出 $AB^2$ 再开算术平方根得到 $AB$。"
        }
      ],
      "idea": "先由尺规作图看出 $\\angle ACH=\\angle B$，再加上公共角 $\\angle A$ 证明 $\\triangle ACH\\sim\\triangle ABC$，列出比例式并代入 $AH=\\dfrac{1}{2}AB$ 求出 $AB$。",
      "steps": [
        {
          "title": "由尺规作图证明 $\\angle ACH=\\angle B$",
          "work": [
            "由作图步骤可知 $BD=BE=CF=CG$，$DE=FG$",
            "在 $\\triangle BDE$ 和 $\\triangle CFG$ 中，$BD=CF$，$BE=CG$，$DE=FG$",
            "$\\therefore\\triangle BDE\\cong\\triangle CFG$（SSS）",
            "$\\therefore\\angle DBE=\\angle FCG$（全等三角形的对应角相等），即 $\\angle B=\\angle ACH$"
          ],
          "why": "这四步尺规作图是课本上“作一个角等于已知角”的标准做法，核心作用是给出 $\\angle ACH=\\angle B$。"
        },
        {
          "title": "证明 $\\triangle ACH\\sim\\triangle ABC$",
          "work": [
            "在 $\\triangle ACH$ 和 $\\triangle ABC$ 中",
            "$\\angle ACH=\\angle B$（第 1 步已证）",
            "$\\angle A=\\angle A$（公共角）",
            "$\\therefore\\triangle ACH\\sim\\triangle ABC$（两角分别相等的两个三角形相似）"
          ],
          "why": "已知 $AC$ 且 $H$ 在 $AB$ 上，把 $AC$，$AH$，$AB$ 都放进 $\\triangle ACH$ 和 $\\triangle ABC$ 里，正好有一组等角和一个公共角。"
        },
        {
          "title": "列比例式求 $AB$",
          "work": [
            "$\\because\\triangle ACH\\sim\\triangle ABC$",
            "$\\therefore\\dfrac{AC}{AB}=\\dfrac{AH}{AC}$（相似三角形的对应边成比例）",
            "$\\therefore AC^2=AH\\cdot AB$（交叉相乘）",
            "$\\because$ 点 $H$ 是 $AB$ 的中点",
            "$\\therefore AH=\\dfrac{1}{2}AB$",
            "$(\\sqrt{10})^2=\\dfrac{1}{2}AB\\cdot AB$（代入 $AC=\\sqrt{10}$ 和 $AH=\\dfrac{1}{2}AB$）",
            "$10=\\dfrac{1}{2}AB^2$",
            "$AB^2=20$（两边都乘 $2$）",
            "$\\because AB>0$",
            "$\\therefore AB=\\sqrt{20}=2\\sqrt{5}$"
          ],
          "why": "按对应顶点 $A$ 对 $A$、$C$ 对 $B$、$H$ 对 $C$ 写比例式，就能得到含 $AC$，$AH$，$AB$ 的等式。"
        }
      ],
      "crux": 1,
      "end": [
        3,
        "$\\therefore AB=\\sqrt{20}=2\\sqrt{5}$"
      ],
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "当 $AB=2\\sqrt{5}$ 时，$AH=\\sqrt{5}$，满足 $AH\\cdot AB=\\sqrt{5}\\times 2\\sqrt{5}=10=AC^2$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "若 $AB=2\\sqrt{3}$，则 $AH=\\sqrt{3}$，$AH\\cdot AB=6\\ne 10$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "$\\sqrt{5}$ 是 $AH$ 的长，忘记乘 $2$ 求 $AB$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "若 $AB=\\dfrac{4}{3}\\sqrt{10}$，则 $AH=\\dfrac{2}{3}\\sqrt{10}$，$AH\\cdot AB=\\dfrac{80}{9}\\ne 10$。"
        }
      ],
      "pitfalls": [
        "解出 $AH=\\sqrt{5}$ 后直接当成 $AB$，忘记再乘 $2$，会错选 C。",
        "写相似三角形对应顶点时把顺序写乱，错写成 $\\dfrac{AC}{AB}=\\dfrac{CH}{BC}$，就用不上 $AH=\\dfrac{1}{2}AB$。"
      ],
      "summary": "遇到尺规作图先认出作出的几何关系（本题是作等角），再结合公共角证相似，利用对应边成比例列方程。"
    },
    "10": {
      "answer": "B",
      "knowledge": [
        {
          "name": "三角形相似与全等的综合（直角坐标系作垂线）",
          "content": "斜放的正方形或“L”型图形放在平面直角坐标系中时，过关键顶点向坐标轴作垂线，构造“一线三垂直”相似或全等直角三角形，可以把边长转化为横、纵坐标。"
        },
        {
          "name": "反比例函数中 $k$ 的求法",
          "content": "点 $(x,y)$ 在反比例函数 $y=\\dfrac{k}{x}$（$k\\ne 0$）的图象上时，$k=xy$。求出双曲线上任意一点的坐标即可算出 $k$。"
        }
      ],
      "keys": [
        {
          "q": "$4$ 个大小相同的小正方形",
          "m": "所有小正方形边长相等（设为 $a$），每个内角都是 $90^\\circ$，相邻小正方形的边共线或垂直。",
          "at": [
            [
              1,
              "设每个小正方形的边长为 $a$（$a>0$）"
            ]
          ]
        },
        {
          "q": "顶点 $A$，$B$，$C$ 在坐标轴上",
          "m": "点 $A$，$C$ 在 $y$ 轴上使 $AC$ 竖直；点 $B$ 在 $x$ 轴上可用来求 $OA$ 的长。",
          "at": [
            [
              1,
              "$\\because$ 点 $A$，$D$，$C$ 都在 $y$ 轴上"
            ],
            [
              3,
              "$\\because$ 点 $B$ 在 $x$ 轴上"
            ]
          ]
        },
        {
          "q": "$S_{\\triangle ADF}=\\frac{5}{4}$",
          "m": "把 $\\triangle ADF$ 的面积用 $a$ 表示出来，就能算出小正方形的边长 $a$。",
          "at": [
            [
              2,
              "$\\dfrac{1}{4}a^2=\\dfrac{5}{4}$"
            ]
          ]
        },
        {
          "q": "顶点 $E$ 在反比例函数 $y=\\frac{k}{x}\\ (x>0)$ 的图象上",
          "m": "求出点 $E$ 的横坐标和纵坐标，相乘即得 $k$。",
          "at": [
            [
              5,
              "$\\because$ 点 $E(4,6)$ 在反比例函数 $y=\\dfrac{k}{x}$ 的图象上"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$k$ 的值",
          "m": "先求边长 $a$，再作垂线算出点 $E$ 的坐标，最后算 $x_E\\cdot y_E$。"
        }
      ],
      "idea": "先借直角三角形 $AMC$ 求出 $DF=\\dfrac{1}{2}a$，由 $S_{\\triangle ADF}=\\dfrac{5}{4}$ 算出小正方形边长 $a=\\sqrt{5}$；再向 $y$ 轴作垂线构造相似和全等三角形，依次算出 $OA$、$OC$ 以及点 $E$ 的坐标，最后由 $k=x_E y_E$ 得出结果。",
      "steps": [
        {
          "title": "在 $\\triangle AMC$ 中找出 $DF$ 与边长 $a$ 的关系",
          "work": [
            "设每个小正方形的边长为 $a$（$a>0$），记最上方两个小正方形的公共顶点为 $M$（图中红色点 $M$），最下方小正方形的左下角顶点为 $P$（图中蓝色点 $P$）",
            "由小正方形拼法可知，点 $P$，$A$，$F$，$M$ 在同一条直线上，点 $C$，$M$，$E$ 在同一条直线上，且 $AF=FM=CM=ME=AP=PB=a$，$AM=2a$",
            "$\\angle AFD=\\angle AMC=90^\\circ$（小正方形的内角都是直角）",
            "$\\because$ 点 $A$，$D$，$C$ 都在 $y$ 轴上，$\\angle DAF=\\angle CAM$（公共角），$\\angle AFD=\\angle AMC=90^\\circ$",
            "$\\therefore\\triangle AFD\\sim\\triangle AMC$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{DF}{CM}=\\dfrac{AF}{AM}=\\dfrac{a}{2a}=\\dfrac{1}{2}$（相似三角形的对应边成比例）",
            "$\\therefore DF=\\dfrac{1}{2}CM=\\dfrac{1}{2}a$"
          ],
          "why": "$\\triangle ADF$ 的面积是已知的，但 $DF$ 不是整条小正方形的边，把 $\\triangle AFD$ 放进直角三角形 $AMC$ 里就能用相似求出 $DF$。"
        },
        {
          "title": "求小正方形边长 $a$ 和 $AC$ 的长",
          "work": [
            "$\\because\\angle AFD=90^\\circ$，$AF=a$，$DF=\\dfrac{1}{2}a$",
            "$\\therefore S_{\\triangle ADF}=\\dfrac{1}{2}\\cdot AF\\cdot DF=\\dfrac{1}{2}\\cdot a\\cdot\\dfrac{1}{2}a=\\dfrac{1}{4}a^2$",
            "$\\dfrac{1}{4}a^2=\\dfrac{5}{4}$（代入 $S_{\\triangle ADF}=\\dfrac{5}{4}$）",
            "$a^2=5$（两边都乘 $4$）",
            "$a=\\sqrt{5}$（$a>0$，取算术平方根）",
            "在 $\\mathrm{Rt}\\triangle AMC$ 中，$AM=2a=2\\sqrt{5}$，$CM=a=\\sqrt{5}$",
            "$\\therefore AC=\\sqrt{AM^2+CM^2}=\\sqrt{(2\\sqrt{5})^2+(\\sqrt{5})^2}=\\sqrt{20+5}=5$（勾股定理）"
          ],
          "why": "求出 $a=\\sqrt{5}$ 后顺手算出 $AC=5$，后面求相似比和点 $C$ 的纵坐标都要用到 $AC$。"
        },
        {
          "title": "作蓝色虚线垂线求 $OA$ 的长",
          "work": [
            "过点 $P$ 作 $PQ\\perp y$ 轴于点 $Q$，并延长 $PQ$，过点 $B$ 作 $BR\\perp PQ$ 的延长线于点 $R$（图中蓝色虚线）",
            "$\\because$ 点 $P$，$A$，$M$ 共线，点 $Q$，$A$，$C$ 在 $y$ 轴上",
            "$\\therefore\\angle QAP=\\angle CAM$（对顶角相等）",
            "$\\because\\angle AQP=\\angle AMC=90^\\circ$",
            "$\\therefore\\triangle AQP\\sim\\triangle AMC$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{AQ}{AM}=\\dfrac{QP}{CM}=\\dfrac{AP}{AC}=\\dfrac{\\sqrt{5}}{5}$（相似三角形的对应边成比例）",
            "$\\therefore AQ=\\dfrac{\\sqrt{5}}{5}\\times 2\\sqrt{5}=2$，$QP=\\dfrac{\\sqrt{5}}{5}\\times\\sqrt{5}=1$",
            "$\\because\\angle APB=90^\\circ$，且点 $Q$ 在线段 $PR$ 上",
            "$\\therefore\\angle APQ+\\angle BPR=\\angle APB=90^\\circ$；又在 $\\mathrm{Rt}\\triangle AQP$ 中 $\\angle APQ+\\angle QAP=90^\\circ$（直角三角形的两个锐角互余）",
            "$\\therefore\\angle QAP=\\angle RPB$（同角的余角相等）",
            "在 $\\triangle AQP$ 和 $\\triangle PRB$ 中，$\\angle AQP=\\angle PRB=90^\\circ$，$\\angle QAP=\\angle RPB$，$AP=PB=\\sqrt{5}$",
            "$\\therefore\\triangle AQP\\cong\\triangle PRB$（AAS）",
            "$\\therefore RB=QP=1$（全等三角形的对应边相等）",
            "$\\because$ 点 $B$ 在 $x$ 轴上，$\\angle QOB=\\angle OQR=\\angle QRB=90^\\circ$",
            "$\\therefore$ 四边形 $OQRB$ 是矩形（有三个角是直角的四边形是矩形），$OQ=RB=1$",
            "$\\therefore OA=OQ+AQ=1+2=3$"
          ],
          "why": "点 $B$ 落在 $x$ 轴上决定了整个模具的上下高度，过 $P$ 和 $B$ 作水平线和竖直线就能把 $OQ$ 和 $AQ$ 算出来。"
        },
        {
          "title": "作红色虚线垂线求点 $E$ 的坐标",
          "work": [
            "过点 $E$ 作 $EG\\perp y$ 轴于点 $G$（图中红色虚线）",
            "$\\because$ 点 $C$，$M$，$E$ 共线，$CE=CM+ME=2\\sqrt{5}$",
            "在 $\\triangle CGE$ 和 $\\triangle CMA$ 中，$\\angle CGE=\\angle CMA=90^\\circ$，$\\angle GCE=\\angle MCA$（公共角）",
            "$\\therefore\\triangle CGE\\sim\\triangle CMA$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{EG}{AM}=\\dfrac{CG}{CM}=\\dfrac{CE}{CA}=\\dfrac{2\\sqrt{5}}{5}$（相似三角形的对应边成比例）",
            "$\\therefore EG=\\dfrac{2\\sqrt{5}}{5}\\times 2\\sqrt{5}=4$，$CG=\\dfrac{2\\sqrt{5}}{5}\\times\\sqrt{5}=2$",
            "$\\because OC=OA+AC=3+5=8$",
            "$\\therefore OG=OC-CG=8-2=6$",
            "$\\therefore$ 点 $E$ 的坐标为 $(4,6)$"
          ],
          "why": "$EG$ 就是点 $E$ 的横坐标，$OG$ 就是点 $E$ 的纵坐标，用 $\\triangle CGE\\sim\\triangle CMA$ 一次求出这两段。"
        },
        {
          "title": "求 $k$ 的值",
          "work": [
            "$\\because$ 点 $E(4,6)$ 在反比例函数 $y=\\dfrac{k}{x}$ 的图象上",
            "$\\therefore k=4\\times 6=24$"
          ],
          "why": "双曲线上一点的横、纵坐标之积就等于比例系数 $k$。"
        }
      ],
      "crux": 3,
      "end": [
        5,
        "$\\therefore k=4\\times 6=24$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 469.07\"><polygon points=\"115.96,279.51 115.96,177.29 156.84,197.73\" fill=\"#f59e0b\" fill-opacity=\"0.22\" stroke=\"none\"/><line x1=\"26\" y1=\"402.18\" x2=\"394\" y2=\"402.18\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"115.96\" y1=\"443.07\" x2=\"115.96\" y2=\"26\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M394,402.18 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M115.96,26 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polygon points=\"75.07,361.29 156.84,402.18 197.73,320.4 115.96,279.51\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"115.96,279.51 197.73,320.4 238.62,238.62 156.84,197.73\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"156.84,197.73 238.62,238.62 279.51,156.84 197.73,115.96\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"75.07,156.84 156.84,197.73 197.73,115.96 115.96,75.07\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"228.4,45.33 229.36,48.34 230.32,51.31 231.27,54.23 232.23,57.09 233.19,59.91 234.15,62.69 235.11,65.42 236.07,68.11 237.02,70.75 237.98,73.35 238.94,75.92 239.9,78.44 240.86,80.92 241.82,83.37 242.77,85.78 243.73,88.15 244.69,90.49 245.65,92.79 246.61,95.06 247.57,97.3 248.52,99.5 249.48,101.67 250.44,103.82 251.4,105.93 252.36,108.01 253.32,110.06 254.27,112.08 255.23,114.08 256.19,116.05 257.15,117.99 258.11,119.91 259.07,121.8 260.02,123.66 260.98,125.5 261.94,127.32 262.9,129.11 263.86,130.88 264.82,132.63 265.77,134.35 266.73,136.05 267.69,137.73 268.65,139.39 269.61,141.03 270.57,142.65 271.52,144.25 272.48,145.83 273.44,147.39 274.4,148.93 275.36,150.45 276.32,151.96 277.27,153.44 278.23,154.91 279.19,156.36 280.15,157.8 281.11,159.22 282.07,160.62 283.02,162 283.98,163.37 284.94,164.73 285.9,166.07 286.86,167.39 287.82,168.7 288.77,170 289.73,171.28 290.69,172.54 291.65,173.79 292.61,175.03 293.57,176.26 294.52,177.47 295.48,178.67 296.44,179.86 297.4,181.03 298.36,182.19 299.32,183.34 300.27,184.48 301.23,185.61 302.19,186.72 303.15,187.83 304.11,188.92 305.07,190 306.02,191.07 306.98,192.13 307.94,193.18 308.9,194.21 309.86,195.24 310.82,196.26 311.77,197.27 312.73,198.26 313.69,199.25 314.65,200.23 315.61,201.2 316.57,202.16 317.52,203.11 318.48,204.05 319.44,204.99 320.4,205.91 321.36,206.83 322.32,207.73 323.27,208.63 324.23,209.52 325.19,210.41 326.15,211.28 327.11,212.15 328.07,213.01 329.02,213.86 329.98,214.7 330.94,215.53 331.9,216.36 332.86,217.18 333.82,218 334.77,218.8 335.73,219.6 336.69,220.4 337.65,221.18 338.61,221.96 339.57,222.73 340.52,223.5 341.48,224.26 342.44,225.01 343.4,225.76 344.36,226.5 345.32,227.23 346.27,227.96 347.23,228.68 348.19,229.4 349.15,230.11 350.11,230.81 351.07,231.51 352.02,232.2 352.98,232.89 353.94,233.57 354.9,234.25 355.86,234.92 356.82,235.59 357.77,236.25 358.73,236.9 359.69,237.55 360.65,238.2 361.61,238.83 362.57,239.47 363.52,240.1 364.48,240.72 365.44,241.34 366.4,241.96 367.36,242.57 368.32,243.18 369.27,243.78 370.23,244.38 371.19,244.97 372.15,245.56 373.11,246.14 374.07,246.72 375.02,247.29 375.98,247.86 376.94,248.43 377.9,248.99 378.86,249.55 379.82,250.11 380.77,250.66 381.73,251.2\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"279.51\" y1=\"156.84\" x2=\"115.96\" y2=\"156.84\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"75.07\" y1=\"361.29\" x2=\"156.84\" y2=\"361.29\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"156.84\" y1=\"402.18\" x2=\"156.84\" y2=\"361.29\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"390\" y=\"420.18\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"123.96\" y=\"32\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"99.96\" y=\"418.18\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"115.96,148.84 123.96,148.84 123.96,156.84\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"115.96,353.29 107.96,353.29 107.96,361.29\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"148.84,361.29 148.84,369.29 156.84,369.29\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"153.27,204.89 146.11,201.31 149.69,194.16\" stroke=\"#f59e0b\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"194.16,123.11 187,119.53 190.58,112.38\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"115.96\" cy=\"279.51\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"99.96\" y=\"283.51\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"156.84\" cy=\"402.18\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"160.84\" y=\"418.18\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"115.96\" cy=\"75.07\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"122.96\" y=\"71.07\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"115.96\" cy=\"177.29\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"96.96\" y=\"191.29\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"156.84\" cy=\"197.73\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"166.84\" y=\"195.73\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"279.51\" cy=\"156.84\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"287.51\" y=\"150.84\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"197.73\" cy=\"115.96\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"203.73\" y=\"107.96\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">M</text><circle cx=\"115.96\" cy=\"156.84\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"97.96\" y=\"152.84\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">G</text><circle cx=\"75.07\" cy=\"361.29\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"58.07\" y=\"365.29\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">P</text><circle cx=\"115.96\" cy=\"361.29\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"120.96\" y=\"355.29\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">Q</text><circle cx=\"156.84\" cy=\"361.29\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"162.84\" y=\"357.29\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">R</text></svg>",
          "caption": "过点 $P$，$B$，$E$ 作坐标轴的垂线，把小正方形的边长转化为横、纵坐标",
          "legend": [
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "已知面积为 $\\dfrac{5}{4}$ 的直角三角形 $ADF$"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "垂线 $PQ$（延长至 $R$）与 $BR$，用于证 $\\triangle AQP\\cong\\triangle PRB$ 求 $OA=3$"
            },
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "垂线 $EG\\perp y$ 轴，用于证 $\\triangle CGE\\sim\\triangle CMA$ 求 $E(4,6)$"
            }
          ]
        }
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把点 $E$ 的纵坐标算漏了 $OA=3$，错算成 $OG=AC-CG=5-2=3$，得 $k=4\\times 3=12$。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "点 $E$ 的坐标是 $(4,6)$，所以 $k=4\\times 6=24$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "实际求得点 $E$ 的坐标为 $(4,6)$，$k=4\\times 6=24$，不是 $36$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "把 $k=24$ 多乘了一次 $2$ 才会得到 $48$。"
        }
      ],
      "pitfalls": [
        "算点 $E$ 的纵坐标时只用 $AC-CG=5-2=3$，漏掉了底下的 $OA=3$，会错算出 $k=12$ 而选 A。",
        "没有通过相似求出 $DF=\\dfrac{1}{2}a$，误以为 $DF=a$ 或盲目猜成边长的其他比例，导致小正方形边长 $a$ 算错。"
      ],
      "summary": "坐标系中斜放小正方形求反比例函数 $k$：先由面积求边长，再向坐标轴作垂线造相似和全等，依次算出关键点的横、纵坐标。"
    },
    "11": {
      "answer": "$\\dfrac{3}{2}$",
      "knowledge": [
        {
          "name": "分式的拆项化简",
          "content": "$\\dfrac{x-y}{y}=\\dfrac{x}{y}-\\dfrac{y}{y}=\\dfrac{x}{y}-1$（$y\\ne 0$）。已知 $\\dfrac{x}{y}$ 的值，求 $\\dfrac{x-y}{y}$ 或 $\\dfrac{x+y}{y}$ 时用。"
        }
      ],
      "keys": [
        {
          "q": "$\\frac{x}{y}=\\frac{5}{2}$",
          "m": "不需要单独求 $x$ 和 $y$，把所求分式拆出 $\\dfrac{x}{y}$ 再整体代入。",
          "at": [
            [
              1,
              "代入 $\\dfrac{x}{y}=\\dfrac{5}{2}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\frac{x-y}{y}=$",
          "m": "分子相减可以拆成两个同分母分式相减。"
        }
      ],
      "idea": "把 $\\dfrac{x-y}{y}$ 拆成 $\\dfrac{x}{y}-1$，再代入已知比值计算。",
      "steps": [
        {
          "title": "拆项并代入求值",
          "work": [
            "$\\dfrac{x-y}{y}=\\dfrac{x}{y}-\\dfrac{y}{y}$（分母相同，分子可以拆开）",
            "$=\\dfrac{x}{y}-1$（$y\\ne 0$，$\\dfrac{y}{y}=1$）",
            "$=\\dfrac{5}{2}-1$（代入 $\\dfrac{x}{y}=\\dfrac{5}{2}$）",
            "$=\\dfrac{3}{2}$"
          ],
          "why": "题目只给了 $\\dfrac{x}{y}$ 的值，把要求的式子改写成含 $\\dfrac{x}{y}$ 的形式就可以直接代入。"
        }
      ],
      "end": [
        1,
        "$=\\dfrac{3}{2}$"
      ],
      "check": "设 $x=5k$，$y=2k$（$k\\ne 0$），则 $\\dfrac{x-y}{y}=\\dfrac{5k-2k}{2k}=\\dfrac{3k}{2k}=\\dfrac{3}{2}$，结果一致。",
      "pitfalls": [
        "把 $\\dfrac{y}{y}$ 误算成 $0$，会错填 $\\dfrac{5}{2}$。"
      ],
      "summary": "已知 $\\dfrac{x}{y}$ 求分式的值：把分子拆项凑出 $\\dfrac{x}{y}$，或设 $x=5k$、$y=2k$ 代入约分。"
    },
    "12": {
      "answer": "$\\dfrac{1}{3}$",
      "knowledge": [
        {
          "name": "用列表法求两步随机事件的概率",
          "content": "一次试验分两步完成，且每一种组合出现的可能性相同时，可以用列表法不重不漏地列出所有结果，再用“符合条件的结果数除以总结果数”计算概率。"
        }
      ],
      "keys": [
        {
          "q": "$3$ 个整本书阅读项目",
          "m": "每个项目可以用字母 $A$，$B$，$C$ 代替，方便列表。",
          "at": [
            [
              1,
              "用 $A$，$B$，$C$ 分别表示这三个阅读项目"
            ]
          ]
        },
        {
          "q": "甲、乙两名同学都通过抽签的方式从这三个阅读项目中随机抽取 $1$ 个",
          "m": "甲和乙各自独立从 $3$ 个项目里抽 $1$ 个，允许抽到同一个，总结果数是 $3\\times 3=9$。",
          "at": [
            [
              1,
              "共有 $3\\times 3=9$ 种等可能的结果"
            ]
          ]
        },
        {
          "goal": true,
          "q": "恰好抽到同一个阅读项目的概率",
          "m": "数出表格中两个字母相同的结果数，再除以 $9$。"
        }
      ],
      "idea": "把三个阅读项目记为 $A$，$B$，$C$，列出甲、乙抽签的 $3\\times 3$ 表格，数出相同项目的结果数后除以总结果数。",
      "steps": [
        {
          "title": "列表求概率",
          "work": [
            "用 $A$，$B$，$C$ 分别表示这三个阅读项目，列出甲、乙两人抽签的所有结果（见图解表格）",
            "由表格可知，共有 $3\\times 3=9$ 种等可能的结果",
            "其中甲、乙恰好抽到同一个阅读项目的结果有 $(A,A)$，$(B,B)$，$(C,C)$，共 $3$ 种（表中红色底纹格）",
            "$\\therefore P=\\dfrac{3}{9}=\\dfrac{1}{3}$"
          ],
          "why": "两个同学各自从 $3$ 个项目里抽 $1$ 个，用二维表格可以一眼看清所有 $9$ 种结果，不会漏掉或重复。"
        }
      ],
      "end": [
        1,
        "$\\therefore P=\\dfrac{3}{9}=\\dfrac{1}{3}$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 190\"><rect x=\"104\" y=\"56\" width=\"86\" height=\"40\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"190\" y=\"96\" width=\"86\" height=\"40\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"276\" y=\"136\" width=\"86\" height=\"40\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><line x1=\"14\" y1=\"14\" x2=\"14\" y2=\"176\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><line x1=\"104\" y1=\"14\" x2=\"104\" y2=\"176\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><line x1=\"190\" y1=\"14\" x2=\"190\" y2=\"176\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><line x1=\"276\" y1=\"14\" x2=\"276\" y2=\"176\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><line x1=\"362\" y1=\"14\" x2=\"362\" y2=\"176\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><line x1=\"14\" y1=\"14\" x2=\"362\" y2=\"14\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><line x1=\"14\" y1=\"56\" x2=\"362\" y2=\"56\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><line x1=\"14\" y1=\"96\" x2=\"362\" y2=\"96\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><line x1=\"14\" y1=\"136\" x2=\"362\" y2=\"136\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><line x1=\"14\" y1=\"176\" x2=\"362\" y2=\"176\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><line x1=\"14\" y1=\"14\" x2=\"104\" y2=\"56\" stroke=\"#1f2937\" stroke-width=\"1.1\"/><text x=\"96\" y=\"32\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"end\" fill=\"#1f2937\">乙</text><text x=\"24\" y=\"48\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\">甲</text><text x=\"147\" y=\"41\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">A</text><text x=\"59\" y=\"82\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">A</text><text x=\"147\" y=\"82\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#e11d48\">(A, A)</text><text x=\"233\" y=\"82\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(A, B)</text><text x=\"319\" y=\"82\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(A, C)</text><text x=\"233\" y=\"41\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">B</text><text x=\"59\" y=\"122\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">B</text><text x=\"147\" y=\"122\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(B, A)</text><text x=\"233\" y=\"122\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#e11d48\">(B, B)</text><text x=\"319\" y=\"122\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(B, C)</text><text x=\"319\" y=\"41\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">C</text><text x=\"59\" y=\"162\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">C</text><text x=\"147\" y=\"162\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(C, A)</text><text x=\"233\" y=\"162\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(C, B)</text><text x=\"319\" y=\"162\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#e11d48\">(C, C)</text></svg>",
          "caption": "甲、乙抽签结果列表：$A$《写给孩子的数学之美》，$B$《给孩子的数学思维课》，$C$《数学家的眼光》",
          "legend": [
            {
              "color": "#e11d48",
              "style": "fill",
              "label": "甲、乙恰好抽到同一个阅读项目的 $3$ 种结果"
            }
          ]
        }
      ],
      "pitfalls": [
        "把 $(A,B)$ 和 $(B,A)$ 当成同一种结果，误以为总结果只有 $6$ 种，会错算出 $\\dfrac{3}{6}=\\dfrac{1}{2}$。甲抽 $A$ 乙抽 $B$ 与甲抽 $B$ 乙抽 $A$ 是两种不同的结果。"
      ],
      "summary": "两人分别从 $n$ 个选项里随机选 $1$ 个，选到同一项的概率列表可知共有 $n^2$ 种结果、相同有 $n$ 种，概率为 $\\dfrac{1}{n}$。"
    },
    "13": {
      "answer": "$-6$",
      "knowledge": [
        {
          "name": "一元二次方程根与系数的关系",
          "content": "若一元二次方程 $ax^2+bx+c=0$（$a\\ne 0$）的两个实数根为 $x_1$，$x_2$，则 $x_1+x_2=-\\dfrac{b}{a}$，$x_1\\cdot x_2=\\dfrac{c}{a}$。已知一个根求另一个根时用。"
        }
      ],
      "keys": [
        {
          "q": "$x_1=1$",
          "m": "把 $x_1=1$ 代入两根之积公式就能直接得到 $x_2$。",
          "at": [
            [
              1,
              "把 $x_1=1$ 代入 $x_1\\cdot x_2=-6$"
            ]
          ]
        },
        {
          "q": "$x^2+kx-6=0$",
          "m": "方程的二次项系数 $a=1$，常数项 $c=-6$，两根之积不含未知字母 $k$。",
          "at": [
            [
              1,
              "方程 $x^2+kx-6=0$ 中，$a=1$，$c=-6$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "另一个根 $x_2=$",
          "m": "用 $x_1\\cdot x_2=\\dfrac{c}{a}$ 一步求出 $x_2$。"
        }
      ],
      "idea": "方程里常数项 $-6$ 已知而一次项系数 $k$ 未知，用两根之积 $x_1\\cdot x_2=\\dfrac{c}{a}$ 可以绕开 $k$ 直接求 $x_2$。",
      "steps": [
        {
          "title": "用两根之积求 $x_2$",
          "work": [
            "方程 $x^2+kx-6=0$ 中，$a=1$，$c=-6$",
            "$\\therefore x_1\\cdot x_2=\\dfrac{c}{a}=\\dfrac{-6}{1}=-6$（一元二次方程根与系数的关系）",
            "把 $x_1=1$ 代入 $x_1\\cdot x_2=-6$，得 $1\\times x_2=-6$",
            "$\\therefore x_2=-6$"
          ],
          "why": "两根之和 $-k$ 含有未知字母 $k$，两根之积 $\\dfrac{c}{a}$ 全是已知数，用两根之积最快。"
        }
      ],
      "end": [
        1,
        "$\\therefore x_2=-6$"
      ],
      "check": "先求 $k$ 再解方程验算：把 $x=1$ 代入原方程得 $1+k-6=0$，解得 $k=5$；方程为 $x^2+5x-6=0$，分解因式得 $(x-1)(x+6)=0$，另一个根确实是 $-6$。",
      "pitfalls": [
        "漏掉常数项 $-6$ 前面的负号，写成 $x_1\\cdot x_2=6$，会错填 $6$。"
      ],
      "summary": "已知一元二次方程一个根求另一个根：优先看两根之和与两根之积哪一个不含未知字母，直接代入求解。"
    },
    "14": {
      "answer": "$40$",
      "knowledge": [
        {
          "name": "反比例函数的实际应用",
          "content": "若变量 $y$ 与 $x$ 成反比例，则设 $y=\\dfrac{k}{x}$（$k\\ne 0$），代入图象上一个已知点的坐标求出 $k$，再把目标函数值代入表达式求出对应的自变量。"
        }
      ],
      "keys": [
        {
          "q": "燃烧完后 $y$ 与 $x$ 成反比例",
          "m": "药物燃烧完后（$x\\ge 10$），可设函数表达式为 $y=\\dfrac{k}{x}$（$k\\ne 0$）。",
          "at": [
            [
              1,
              "设燃烧完后 $y$ 与 $x$ 的函数表达式为 $y=\\dfrac{k}{x}$"
            ]
          ]
        },
        {
          "q": "药物 $10\\text{min}$ 燃烧完，此时教室内每立方米空气含药量为 $8\\text{mg}$",
          "m": "说明函数图象经过点 $(10,8)$，代入反比例函数就能算出 $k$。",
          "at": [
            [
              1,
              "把 $x=10$，$y=8$ 代入"
            ]
          ]
        },
        {
          "q": "含药量低于 $2\\text{mg}$ 时，对人体无毒害作用",
          "m": "在燃烧完后的下降阶段，令 $y=2$ 求出对应时间，此后含药量一直低于 $2\\text{mg}$。",
          "at": [
            [
              2,
              "令 $y=2$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "教室内的空气才能达到安全要求",
          "m": "求出反比例函数阶段 $y=2$ 对应的 $x$ 值。"
        }
      ],
      "idea": "先用燃烧完毕时的点 $(10,8)$ 求出反比例函数表达式，再在下降阶段令 $y=2$ 求出所需时间。",
      "steps": [
        {
          "title": "求燃烧完后的反比例函数表达式",
          "work": [
            "设燃烧完后 $y$ 与 $x$ 的函数表达式为 $y=\\dfrac{k}{x}$（$k\\ne 0$，$x\\ge 10$）",
            "把 $x=10$，$y=8$ 代入，得 $8=\\dfrac{k}{10}$",
            "$k=80$（两边都乘 $10$）",
            "$\\therefore$ 燃烧完后函数表达式为 $y=\\dfrac{80}{x}$（$x\\ge 10$）"
          ],
          "why": "药物 $10\\text{min}$ 燃烧完时，正比例阶段与反比例阶段刚好在点 $(10,8)$ 相接，所以点 $(10,8)$ 在反比例函数图象上。"
        },
        {
          "title": "求含药量降到 $2\\text{mg}$ 时的时间",
          "work": [
            "在 $y=\\dfrac{80}{x}$（$x\\ge 10$）中，令 $y=2$，得 $\\dfrac{80}{x}=2$",
            "$2x=80$（两边都乘 $x$）",
            "$x=40$（两边都除以 $2$）",
            "$\\because k=80>0$，在 $x\\ge 10$ 时 $y$ 随 $x$ 的增大而减小",
            "$\\therefore$ 当 $x>40$ 时，含药量一直低于 $2\\text{mg}$，经过 $40\\text{min}$ 后教室内的空气才能达到安全要求"
          ],
          "why": "燃烧阶段含药量还在升高，不可能一直保持安全；只有燃烧完后含药量降到 $2\\text{mg}$ 以下，教室空气才算真正安全。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$x=40$"
      ],
      "check": "当 $x=40$ 时，$y=\\dfrac{80}{40}=2$；当 $x=41$ 时，$y=\\dfrac{80}{41}<2$，满足低于 $2\\text{mg}$ 的安全要求。",
      "pitfalls": [
        "误用正比例阶段 $y=0.8x$ 令 $y=2$ 算出 $2.5\\text{min}$。$2.5\\text{min}$ 时药物还在燃烧，含药量正在升高，之后会超过 $2\\text{mg}$，并未达到安全要求。",
        "求出 $x=40$ 后再减去 $10$ 写成 $30$。题目问的是“从消毒开始”经过的时间，不是从燃烧完开始算，答案是 $40$。"
      ],
      "summary": "分段函数应用题先看所求时刻落在哪一段，代入转折点求该段表达式，再由目标函数值反求自变量。"
    },
    "15": {
      "answer": "$\\dfrac{4\\sqrt{5}}{15}$",
      "knowledge": [
        {
          "name": "三角形中位线定理",
          "content": "三角形的中位线平行于第三边，并且等于第三边的一半。图形里出现两条相邻边的中点时，连接这两个中点就能构造平行线与 $1:2$ 的相似三角形。"
        },
        {
          "name": "相似三角形的判定与性质",
          "content": "两角分别相等的两个三角形相似，相似三角形的对应边成比例。求一条线段上的两段长之差时，常先分别求出各段占整条线段的比例或长度。"
        }
      ],
      "keys": [
        {
          "q": "正方形 $ABCD$",
          "m": "四条边都相等，四个角都是 $90^\\circ$。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是正方形"
            ]
          ]
        },
        {
          "q": "$AB=2$",
          "m": "正方形边长是 $2$，可以算出 $AF=AE=BE=1$，并用勾股定理求出 $BF=\\sqrt{5}$。",
          "at": [
            [
              1,
              "$\\therefore AB=BC=AD=2$"
            ]
          ]
        },
        {
          "q": "$E$，$F$ 分别为边 $AB$，$AD$ 的中点",
          "m": "既得到 $BE=AF=1$（用来证 $\\triangle BAF\\cong\\triangle CBE$ 得 $BF\\perp EC$），又使 $EF$ 成为 $\\triangle ABD$ 的中位线。",
          "at": [
            [
              1,
              "$\\because E$，$F$ 分别是 $AB$，$AD$ 的中点"
            ],
            [
              2,
              "$\\because E$，$F$ 分别是边 $AB$，$AD$ 的中点"
            ]
          ]
        },
        {
          "q": "$BF$ 与 $ED$，$EC$ 分别交于点 $M$，$N$",
          "m": "点 $N$，$M$ 都在 $BF$ 上，分别求出 $BM$ 和 $BN$，相减就是 $MN$。",
          "at": [
            [
              4,
              "$\\because$ 点 $N$，$M$ 都在 $BF$ 上"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$MN$ 的长",
          "m": "用 $MN=BM-BN$ 计算最终结果。"
        }
      ],
      "idea": "先用勾股定理求出 $BF=\\sqrt{5}$；再连接中位线 $EF$ 和对角线 $BD$，用“8”字相似求出 $BM=\\dfrac{2}{3}BF$；接着证 $\\triangle BAF\\cong\\triangle CBE$ 得到 $BF\\perp EC$，用直角三角形相似求出 $BN$；最后由 $MN=BM-BN$ 得出答案。",
      "steps": [
        {
          "title": "求 $AF$，$BE$ 和 $BF$ 的长",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是正方形，$AB=2$",
            "$\\therefore AB=BC=AD=2$，$\\angle BAF=\\angle CBE=90^\\circ$（正方形四条边相等，四个角都是直角）",
            "$\\because E$，$F$ 分别是 $AB$，$AD$ 的中点",
            "$\\therefore AE=BE=\\dfrac{1}{2}AB=1$，$AF=FD=\\dfrac{1}{2}AD=1$",
            "在 $\\mathrm{Rt}\\triangle BAF$ 中，$BF=\\sqrt{AB^2+AF^2}=\\sqrt{2^2+1^2}=\\sqrt{5}$（勾股定理）"
          ],
          "why": "$M$ 和 $N$ 都在 $BF$ 上，先把整条线段 $BF$ 的长度算出来。"
        },
        {
          "title": "作红色虚线 $EF$ 和 $BD$，求 $BM$ 的长",
          "work": [
            "连接 $EF$，$BD$（图中红色虚线）",
            "$\\because E$，$F$ 分别是边 $AB$，$AD$ 的中点",
            "$\\therefore EF\\parallel BD$，$EF=\\dfrac{1}{2}BD$（三角形中位线定理）",
            "$\\therefore\\angle MEF=\\angle MDB$，$\\angle MFE=\\angle MBD$（两直线平行，内错角相等）",
            "$\\therefore\\triangle EMF\\sim\\triangle DMB$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{FM}{BM}=\\dfrac{EF}{BD}=\\dfrac{1}{2}$（相似三角形的对应边成比例）",
            "$\\therefore BM=\\dfrac{2}{3}BF=\\dfrac{2\\sqrt{5}}{3}$（$FM$ 占 $1$ 份，$BM$ 占 $2$ 份，整条 $BF$ 共 $3$ 份）"
          ],
          "why": "看见两条相邻边的中点 $E$，$F$，立刻想到连中位线 $EF$ 和第三边 $BD$，形成“8”字相似求线段比。"
        },
        {
          "title": "证 $BF\\perp EC$，求 $BN$ 的长",
          "work": [
            "在 $\\triangle BAF$ 和 $\\triangle CBE$ 中，$AB=BC=2$，$\\angle BAF=\\angle CBE=90^\\circ$，$AF=BE=1$",
            "$\\therefore\\triangle BAF\\cong\\triangle CBE$（SAS）",
            "$\\therefore\\angle ABF=\\angle BCE$（全等三角形的对应角相等）",
            "$\\because$ 在 $\\mathrm{Rt}\\triangle CBE$ 中，$\\angle BCE+\\angle BEC=90^\\circ$（直角三角形的两个锐角互余）",
            "$\\therefore\\angle ABF+\\angle BEC=90^\\circ$（等量代换）",
            "$\\therefore\\angle BNE=180^\\circ-(\\angle ABF+\\angle BEC)=90^\\circ$（图中蓝色直角符号）",
            "在 $\\triangle BNE$ 和 $\\triangle BAF$ 中，$\\angle BNE=\\angle BAF=90^\\circ$，$\\angle EBN=\\angle FBA$（公共角）",
            "$\\therefore\\triangle BNE\\sim\\triangle BAF$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{BN}{BA}=\\dfrac{BE}{BF}$（相似三角形的对应边成比例）",
            "$\\dfrac{BN}{2}=\\dfrac{1}{\\sqrt{5}}$（代入 $BA=2$，$BE=1$，$BF=\\sqrt{5}$）",
            "$BN=\\dfrac{2}{\\sqrt{5}}=\\dfrac{2\\sqrt{5}}{5}$（分子、分母都乘 $\\sqrt{5}$）"
          ],
          "why": "正方形中两条由边中点连出的“十字”线段 $BF$ 和 $EC$ 互相垂直，证出直角后就能用公共角快速证相似求 $BN$。"
        },
        {
          "title": "求 $MN$ 的长",
          "work": [
            "$\\because$ 点 $N$，$M$ 都在 $BF$ 上，且 $BN=\\dfrac{2\\sqrt{5}}{5}<BM=\\dfrac{2\\sqrt{5}}{3}$",
            "$\\therefore MN=BM-BN=\\dfrac{2\\sqrt{5}}{3}-\\dfrac{2\\sqrt{5}}{5}$（图中绿色实线段）",
            "$=\\dfrac{10\\sqrt{5}-6\\sqrt{5}}{15}=\\dfrac{4\\sqrt{5}}{15}$"
          ],
          "why": "求出同在 $BF$ 上的两段 $BM$ 和 $BN$，相减就得到中间夹着的 $MN$。"
        }
      ],
      "crux": 2,
      "end": [
        4,
        "$=\\dfrac{10\\sqrt{5}-6\\sqrt{5}}{15}=\\dfrac{4\\sqrt{5}}{15}$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 360\"><polygon points=\"65.93,180 141.98,141.98 180,65.93\" fill=\"#f59e0b\" fill-opacity=\"0.2\" stroke=\"none\"/><polygon points=\"294.07,65.93 141.98,141.98 65.93,294.07\" fill=\"#f59e0b\" fill-opacity=\"0.12\" stroke=\"none\"/><polygon points=\"65.93,65.93 65.93,294.07 294.07,294.07 294.07,65.93\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"65.93\" y1=\"294.07\" x2=\"180\" y2=\"65.93\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"65.93\" y1=\"180\" x2=\"294.07\" y2=\"65.93\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"65.93\" y1=\"180\" x2=\"294.07\" y2=\"294.07\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"65.93\" y1=\"180\" x2=\"180\" y2=\"65.93\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"65.93\" y1=\"294.07\" x2=\"294.07\" y2=\"65.93\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"141.98\" y1=\"141.98\" x2=\"111.56\" y2=\"202.81\" stroke=\"#16a34a\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"107.53,210.86 99.48,206.84 103.51,198.79\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"65.93\" cy=\"65.93\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"49.93\" y=\"61.93\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"65.93\" cy=\"294.07\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"49.93\" y=\"308.07\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"294.07\" cy=\"294.07\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"300.07\" y=\"308.07\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"294.07\" cy=\"65.93\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"300.07\" y=\"61.93\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"65.93\" cy=\"180\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"48.93\" y=\"185\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"180\" cy=\"65.93\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"176\" y=\"55.93\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"141.98\" cy=\"141.98\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"153.98\" y=\"155.98\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><circle cx=\"111.56\" cy=\"202.81\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"121.56\" y=\"198.81\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">N</text></svg>",
          "caption": "连接中位线 $EF$ 与对角线 $BD$ 求 $BM$，证 $BF\\perp EC$ 求 $BN$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助线 $EF$ 与 $BD$（$EF\\parallel BD$ 且 $EF=\\dfrac{1}{2}BD$）"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "相似的 $\\triangle EMF$ 与 $\\triangle DMB$（相似比 $1:2$）"
            },
            {
              "color": "#2563eb",
              "style": "mark",
              "label": "由全等证出的直角 $\\angle BNE=90^\\circ$"
            },
            {
              "color": "#16a34a",
              "style": "solid",
              "label": "所求线段 $MN=BM-BN$"
            }
          ]
        }
      ],
      "check": "延长 $EC$ 交 $DA$ 延长线于点 $P$，由 $\\triangle EBC\\cong\\triangle EAP$ 得 $AP=BC=2$，故 $PF=PA+AF=3$；再由 $PF\\parallel BC$ 得 $\\triangle FNP\\sim\\triangle BNC$，所以 $\\dfrac{FN}{BN}=\\dfrac{PF}{BC}=\\dfrac{3}{2}$，即 $BN=\\dfrac{2}{5}BF=\\dfrac{2\\sqrt{5}}{5}$，同样得 $MN=\\left(\\dfrac{2}{3}-\\dfrac{2}{5}\\right)\\sqrt{5}=\\dfrac{4\\sqrt{5}}{15}$，正确。",
      "pitfalls": [
        "由 $FM:BM=1:2$ 误把 $BM$ 算成 $\\dfrac{1}{2}BF$，忘记整条 $BF$ 一共是 $1+2=3$ 份。",
        "分数通分或分母有理化时算错，把 $\\dfrac{2}{3}-\\dfrac{2}{5}$ 错算成 $\\dfrac{2}{15}$。"
      ],
      "summary": "求同一条线段上两个交点之间的距离：先把整条线段算出来，再分别利用中位线相似和垂直相似求出两个交点到同一端点的距离后相减。"
    },
    "16": {
      "answer": "（1）$x_1=3+\\sqrt{3}$，$x_2=3-\\sqrt{3}$；（2）$x_1=\\dfrac{5}{2}$，$x_2=2$",
      "knowledge": [
        {
          "name": "配方法解一元二次方程",
          "content": "当二次项系数为 $1$ 且一次项系数为偶数时，把常数项移到右边，两边同时加上一次项系数一半的平方，把左边化成 $(x+m)^2=n$ 的形式再开平方求解。"
        },
        {
          "name": "因式分解法解一元二次方程",
          "content": "把方程所有项移到左边使右边为 $0$，提取公因式化成 $A\\cdot B=0$ 的形式，得到 $A=0$ 或 $B=0$ 分别求解。切忌两边同时除以含未知数的公因式。"
        }
      ],
      "keys": [
        {
          "q": "$x^2-6x+6=0$",
          "m": "二次项系数是 $1$，一次项系数 $-6$ 是偶数，加上 $(-3)^2=9$ 就能配方。",
          "at": [
            [
              1,
              "移项，得 $x^2-6x=-6$"
            ]
          ]
        },
        {
          "q": "$x(2x-5)=4x-10$",
          "m": "右边 $4x-10=2(2x-5)$，与左边有公因式 $(2x-5)$，移项提公因式最快。",
          "at": [
            [
              2,
              "把右边提取公因式 $2$，得 $4x-10=2(2x-5)$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "解方程",
          "m": "两个方程各自求出全部实数根。"
        }
      ],
      "idea": "第（1）题二次项系数为 $1$、一次项系数为偶数，用配方法；第（2）题两边都有 $(2x-5)$，移项后提公因式分解求解。",
      "steps": [
        {
          "title": "（1）用配方法解 $x^2-6x+6=0$",
          "work": [
            "移项，得 $x^2-6x=-6$",
            "两边都加 $9$，得 $x^2-6x+9=-6+9$（一次项系数 $-6$ 的一半是 $-3$，$(-3)^2=9$）",
            "$(x-3)^2=3$（左边化成完全平方式）",
            "$x-3=\\pm\\sqrt{3}$（两边开平方）",
            "$x-3=\\sqrt{3}$ 或 $x-3=-\\sqrt{3}$",
            "$x_1=3+\\sqrt{3}$，$x_2=3-\\sqrt{3}$"
          ],
          "why": "常数项 $6$ 不能在整数范围内拆成和为 $-6$ 的两个整数之积，配方比公式法计算量更小。"
        },
        {
          "title": "（2）用因式分解法解 $x(2x-5)=4x-10$",
          "work": [
            "把右边提取公因式 $2$，得 $4x-10=2(2x-5)$",
            "原方程化为 $x(2x-5)=2(2x-5)$",
            "移项，得 $x(2x-5)-2(2x-5)=0$",
            "$(2x-5)(x-2)=0$（提取公因式 $2x-5$）",
            "$2x-5=0$ 或 $x-2=0$（两个因式的积为 $0$，至少有一个因式为 $0$）",
            "$x_1=\\dfrac{5}{2}$，$x_2=2$"
          ],
          "why": "发现公因式 $(2x-5)$ 后移项分解，不用展开成一般式，步骤短且不容易算错。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$x_1=\\dfrac{5}{2}$，$x_2=2$"
      ],
      "check": "（1）用两根之和与积验算：$x_1+x_2=6$，$x_1 x_2=9-3=6$，与 $x^2-6x+6=0$ 吻合。（2）把 $x=\\dfrac{5}{2}$ 代入两边均为 $0$；把 $x=2$ 代入左边 $2\\times(-1)=-2$，右边 $8-10=-2$，均成立。",
      "pitfalls": [
        "第（1）题配方时只在方程左边加 $9$，忘记在右边也加 $9$，会把右边算成 $-6$ 而误判无解。",
        "第（2）题在 $x(2x-5)=2(2x-5)$ 时两边直接除以 $(2x-5)$，会丢掉 $x=\\dfrac{5}{2}$ 这个根。"
      ],
      "summary": "解一元二次方程先观察结构：有公因式先移项因式分解；二次项系数为 $1$ 且一次项系数为偶数优先配方。"
    },
    "17": {
      "answer": "$BE=DF$（证明见步骤）",
      "knowledge": [
        {
          "name": "菱形的性质",
          "content": "菱形的四条边都相等。在菱形 $ABCD$ 中，有 $AB=BC=CD=DA$。需要等边条件证全等时用。"
        },
        {
          "name": "全等三角形的判定（SAS）与性质",
          "content": "两边和它们的夹角分别相等的两个三角形全等，全等三角形的对应边相等。证明两条线段相等时常用。"
        }
      ],
      "keys": [
        {
          "q": "菱形 $ABCD$",
          "m": "菱形的四条边都相等，可得 $BC=CD$。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是菱形"
            ]
          ]
        },
        {
          "q": "$DE=BF$",
          "m": "用 $CD=BC$ 减去 $DE=BF$，就能得到 $CE=CF$。",
          "at": [
            [
              1,
              "$\\because DE=BF$"
            ]
          ]
        },
        {
          "q": "$\\angle C$ 同时是 $\\triangle BCE$ 和 $\\triangle DCF$ 的内角",
          "src": "题图",
          "m": "$\\angle C$ 是公共角，正好夹在 $BC$ 与 $CE$、$DC$ 与 $CF$ 之间。",
          "at": [
            [
              2,
              "$\\angle C=\\angle C$（公共角）"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求证：$BE=DF$",
          "m": "证 $\\triangle BCE\\cong\\triangle DCF$，再由对应边相等得出结论。"
        }
      ],
      "idea": "先用菱形四条边相等减去已知等线段得到 $CE=CF$，再结合公共角 $\\angle C$ 用 SAS 证明 $\\triangle BCE\\cong\\triangle DCF$，从而得出 $BE=DF$。",
      "steps": [
        {
          "title": "由菱形性质推出 $CE=CF$",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是菱形",
            "$\\therefore BC=CD$（菱形的四条边都相等）",
            "$\\because$ 点 $E$，$F$ 分别在边 $CD$，$BC$ 上",
            "$\\therefore CE=CD-DE$，$CF=BC-BF$",
            "$\\because DE=BF$",
            "$\\therefore CE=CF$（等量减等量，差相等）"
          ],
          "why": "$BE$ 和 $DF$ 分别在 $\\triangle BCE$ 和 $\\triangle DCF$ 里，需要把边上的已知条件 $DE=BF$ 转换成这两个三角形的边 $CE$ 和 $CF$。"
        },
        {
          "title": "用 SAS 证明三角形全等并得出结论",
          "work": [
            "在 $\\triangle BCE$ 和 $\\triangle DCF$ 中",
            "$BC=DC$（第 1 步已证）",
            "$\\angle C=\\angle C$（公共角）",
            "$CE=CF$（第 1 步已证）",
            "$\\therefore\\triangle BCE\\cong\\triangle DCF$（SAS）",
            "$\\therefore BE=DF$（全等三角形的对应边相等）"
          ],
          "why": "已有两组边相等，它们的夹角正好都是公共角 $\\angle C$，直接满足 SAS 条件。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore BE=DF$"
      ],
      "pitfalls": [
        "写全等对应顶点时顺序写错（例如写成 $\\triangle BCE\\cong\\triangle FCD$），要注意点 $B$ 对应点 $D$、点 $C$ 对应点 $C$、点 $E$ 对应点 $F$。"
      ],
      "summary": "在菱形中证线段相等：先用“四边相等”配合线段和差推出新等边，再找公共角或对角用 SAS 证全等。"
    },
    "18": {
      "answer": "（1）作图见图解，$A_1(-1,4)$，$C_1(5,-2)$；（2）$P(0,2)$；（3）作图见图解",
      "knowledge": [
        {
          "name": "网格中以非原点为中心的位似作图",
          "content": "以点 $B$ 为位似中心、相似比为 $k$ 放大图形时，先数出原顶点相对点 $B$ 的横向格数与纵向格数，把这两个格数都乘 $k$（同侧保持方向不变），再从点 $B$ 出发找到新顶点。"
        },
        {
          "name": "两点间距离公式（勾股定理求距离）",
          "content": "坐标系中两点 $(x_1,y_1)$ 与 $(x_2,y_2)$ 之间距离的平方等于 $(x_1-x_2)^2+(y_1-y_2)^2$。求坐标轴上满足等腰条件的点时用。"
        },
        {
          "name": "矩形的对角线互相平分",
          "content": "在格点网格里，以斜线段为对角线构造格点长方形或正方形，画出另一条对角线，两条对角线的交点就是这条斜线段的中点。仅用无刻度直尺找中点时用。"
        }
      ],
      "keys": [
        {
          "q": "$A(-2,1)$，$B(-3,-2)$，$C(1,-2)$",
          "m": "据此可以算出从点 $B$ 到点 $A$ 和点 $C$ 的横向、纵向格数。",
          "at": [
            [
              1,
              "从 $B(-3,-2)$ 到 $A(-2,1)$"
            ]
          ]
        },
        {
          "q": "以点 $B$ 为位似中心",
          "m": "位似中心不是原点 $O$，不能直接把坐标乘 $2$，必须以点 $B$ 为起点按格数放大。",
          "at": [
            [
              1,
              "以点 $B$ 为位似中心"
            ]
          ]
        },
        {
          "q": "相似比为 $2$",
          "m": "把从点 $B$ 出发的横向格数和纵向格数都乘 $2$。",
          "at": [
            [
              1,
              "将横向、纵向格数都乘 $2$"
            ]
          ]
        },
        {
          "q": "在 $y$ 轴上找一点 $P$",
          "m": "点 $P$ 在 $y$ 轴上，横坐标为 $0$，可以设 $P(0,y)$。",
          "at": [
            [
              2,
              "设点 $P$ 的坐标为 $(0,y)$"
            ]
          ]
        },
        {
          "q": "以 $AA_1$ 为底边的等腰三角形",
          "m": "底边是 $AA_1$，两条腰就是 $PA$ 和 $PA_1$，所以 $PA=PA_1$。",
          "at": [
            [
              2,
              "$\\therefore PA=PA_1$"
            ]
          ]
        },
        {
          "q": "仅用无刻度的直尺",
          "m": "不能测量长度，只能连接格点画直线，利用格点矩形的对角线互相平分确定中点 $D$，$E$。",
          "at": [
            [
              3,
              "利用格点矩形的对角线互相平分"
            ]
          ]
        },
        {
          "goal": true,
          "q": "与 $BC$ 边平行的中位线 $DE$",
          "m": "找出 $AB$ 的中点 $D$ 和 $AC$ 的中点 $E$ 后连接 $DE$。"
        }
      ],
      "idea": "第（1）问从点 $B$ 出发把到 $A$、$C$ 的横向和纵向格数各乘 $2$，顺次连线（异侧会超出网格，所以画在同侧）；第（2）问设 $P(0,y)$，由 $PA^2=PA_1^2$ 列方程求 $y$；第（3）问借助格点长方形和正方形的对角线找出 $AB$、$AC$ 的中点 $D$、$E$ 再相连。",
      "steps": [
        {
          "title": "（1）以点 $B$ 为位似中心画 $\\triangle A_1BC_1$ 并写坐标",
          "work": [
            "以点 $B$ 为位似中心，观察网格范围（横、纵坐标均在 $-5$ 到 $5$ 之间）：若画在点 $B$ 的异侧，点 $A_1$ 的纵坐标会到 $-8$ 超出网格，因此画在同侧",
            "从 $B(-3,-2)$ 到 $A(-2,1)$，向右平移 $1$ 格、向上平移 $3$ 格",
            "将横向、纵向格数都乘 $2$：从 $B(-3,-2)$ 向右平移 $2$ 格、向上平移 $6$ 格，得 $A_1(-3+2,\\ -2+6)$，即 $A_1(-1,4)$",
            "从 $B(-3,-2)$ 到 $C(1,-2)$，向右平移 $4$ 格、纵向不变；格数乘 $2$ 得向右平移 $8$ 格，即 $C_1(-3+8,\\ -2)$，得 $C_1(5,-2)$",
            "顺次连接 $A_1$，$B$，$C_1$，得到 $\\triangle A_1BC_1$（图解 1 中红色三角形）"
          ],
          "why": "位似中心不是原点时，“数格数再乘相似比”既能精准画图，又不容易算错坐标。"
        },
        {
          "title": "（2）列方程求点 $P$ 的坐标",
          "work": [
            "设点 $P$ 的坐标为 $(0,y)$",
            "$\\because\\triangle AA_1P$ 是以 $AA_1$ 为底边的等腰三角形",
            "$\\therefore PA=PA_1$，即 $PA^2=PA_1^2$",
            "由 $A(-2,1)$，$A_1(-1,4)$，$P(0,y)$ 及勾股定理得：",
            "$PA^2=(0-(-2))^2+(y-1)^2=4+(y-1)^2$",
            "$PA_1^2=(0-(-1))^2+(y-4)^2=1+(y-4)^2$",
            "$\\therefore 4+(y-1)^2=1+(y-4)^2$",
            "$4+y^2-2y+1=1+y^2-8y+16$（展开完全平方式）",
            "$5-2y=17-8y$（两边同时减去 $y^2$ 并合并常数）",
            "$6y=12$（移项、合并）",
            "$y=2$（两边都除以 $6$）",
            "$\\therefore$ 点 $P$ 的坐标为 $(0,2)$（图解 1 中蓝色点 $P$ 及蓝色虚线 $PA$，$PA_1$）"
          ],
          "why": "点 $P$ 只有一个未知数 $y$，利用 $PA^2=PA_1^2$ 可以消去 $y^2$，直接得到一元一次方程。"
        },
        {
          "title": "（3）仅用无刻度直尺作中位线 $DE$",
          "work": [
            "利用格点矩形的对角线互相平分来确定中点 $D$ 和 $E$：",
            "取格点 $M(-3,1)$ 和 $N(-2,-2)$，四边形 $AMBN$ 是宽 $1$ 格、高 $3$ 格的格点长方形，连接对角线 $MN$（图解 2 中左侧蓝色虚线）交 $AB$ 于点 $D$，则点 $D$ 为 $AB$ 的中点",
            "取格点 $K(1,1)$ 和 $N(-2,-2)$，四边形 $AKCN$ 是边长为 $3$ 格的格点正方形，连接对角线 $KN$（图解 2 中右侧蓝色虚线）交 $AC$ 于点 $E$，则点 $E$ 为 $AC$ 的中点",
            "连接 $DE$（图解 2 中红色实线），线段 $DE$ 即为与 $BC$ 边平行的中位线"
          ],
          "why": "$AB$ 和 $AC$ 的中点都不在格点上，不能直接点出来；用 $AB$ 和 $AC$ 做对角线围出格点长方形和正方形，连另一条对角线就能用无刻度直尺精准交出中点。"
        }
      ],
      "crux": 3,
      "end": [
        2,
        "点 $P$ 的坐标为 $(0,2)$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 400\"><polygon points=\"165.2,76.62 101.93,266.44 355.02,266.44\" fill=\"#e11d48\" fill-opacity=\"0.12\" stroke=\"none\"/><line x1=\"38.65\" y1=\"361.35\" x2=\"38.65\" y2=\"44.98\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"38.65\" y1=\"361.35\" x2=\"355.02\" y2=\"361.35\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"70.29\" y1=\"361.35\" x2=\"70.29\" y2=\"44.98\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"38.65\" y1=\"329.71\" x2=\"355.02\" y2=\"329.71\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"101.93\" y1=\"361.35\" x2=\"101.93\" y2=\"44.98\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"38.65\" y1=\"298.07\" x2=\"355.02\" y2=\"298.07\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"133.56\" y1=\"361.35\" x2=\"133.56\" y2=\"44.98\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"38.65\" y1=\"266.44\" x2=\"355.02\" y2=\"266.44\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"165.2\" y1=\"361.35\" x2=\"165.2\" y2=\"44.98\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"38.65\" y1=\"234.8\" x2=\"355.02\" y2=\"234.8\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"196.84\" y1=\"361.35\" x2=\"196.84\" y2=\"44.98\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"38.65\" y1=\"203.16\" x2=\"355.02\" y2=\"203.16\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"228.47\" y1=\"361.35\" x2=\"228.47\" y2=\"44.98\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"38.65\" y1=\"171.53\" x2=\"355.02\" y2=\"171.53\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"260.11\" y1=\"361.35\" x2=\"260.11\" y2=\"44.98\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"38.65\" y1=\"139.89\" x2=\"355.02\" y2=\"139.89\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"291.75\" y1=\"361.35\" x2=\"291.75\" y2=\"44.98\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"38.65\" y1=\"108.25\" x2=\"355.02\" y2=\"108.25\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"323.38\" y1=\"361.35\" x2=\"323.38\" y2=\"44.98\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"38.65\" y1=\"76.62\" x2=\"355.02\" y2=\"76.62\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"355.02\" y1=\"361.35\" x2=\"355.02\" y2=\"44.98\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"38.65\" y1=\"44.98\" x2=\"355.02\" y2=\"44.98\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"26\" y1=\"203.16\" x2=\"374\" y2=\"203.16\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"196.84\" y1=\"374\" x2=\"196.84\" y2=\"26\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M374,203.16 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M196.84,26 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polygon points=\"165.2,76.62 101.93,266.44 355.02,266.44\" stroke=\"#e11d48\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"133.56,171.53 101.93,266.44 228.47,266.44\" stroke=\"#1f2937\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"196.84\" y1=\"139.89\" x2=\"133.56\" y2=\"171.53\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"196.84\" y1=\"139.89\" x2=\"165.2\" y2=\"76.62\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"370\" y=\"221.16\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"204.84\" y=\"32\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"181.84\" y=\"218.16\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><line x1=\"167.44\" y1=\"160.18\" x2=\"162.96\" y2=\"151.24\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><line x1=\"176.55\" y1=\"110.49\" x2=\"185.49\" y2=\"106.02\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><circle cx=\"133.56\" cy=\"171.53\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"116.56\" y=\"167.53\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"101.93\" cy=\"266.44\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"84.93\" y=\"280.44\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"228.47\" cy=\"266.44\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"232.47\" y=\"282.44\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"165.2\" cy=\"76.62\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"143.2\" y=\"72.62\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">A<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"355.02\" cy=\"266.44\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"349.02\" y=\"284.44\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">C<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"196.84\" cy=\"139.89\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"204.84\" y=\"143.89\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">P</text></svg>",
          "caption": "图解 1：第（1）问的位似图形 $\\triangle A_1BC_1$ 与第（2）问的点 $P(0,2)$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "solid",
              "label": "以点 $B$ 为位似中心放大 $2$ 倍得到的 $\\triangle A_1BC_1$"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "等腰 $\\triangle AA_1P$ 的两腰 $PA$ 与 $PA_1$（$PA=PA_1=\\sqrt{5}$）"
            }
          ]
        },
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 333.8\"><line x1=\"44.48\" y1=\"289.32\" x2=\"44.48\" y2=\"58.34\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"90.68\" y1=\"289.32\" x2=\"90.68\" y2=\"58.34\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"136.87\" y1=\"289.32\" x2=\"136.87\" y2=\"58.34\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"183.07\" y1=\"289.32\" x2=\"183.07\" y2=\"58.34\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"275.46\" y1=\"289.32\" x2=\"275.46\" y2=\"58.34\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"321.66\" y1=\"289.32\" x2=\"321.66\" y2=\"58.34\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"44.48\" y1=\"289.32\" x2=\"321.66\" y2=\"289.32\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"44.48\" y1=\"243.13\" x2=\"321.66\" y2=\"243.13\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"44.48\" y1=\"196.93\" x2=\"321.66\" y2=\"196.93\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"44.48\" y1=\"104.54\" x2=\"321.66\" y2=\"104.54\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"44.48\" y1=\"58.34\" x2=\"321.66\" y2=\"58.34\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"26\" y1=\"150.73\" x2=\"354\" y2=\"150.73\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"229.27\" y1=\"307.8\" x2=\"229.27\" y2=\"26\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M354,150.73 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M229.27,26 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polygon points=\"136.87,104.54 90.68,243.13 275.46,243.13\" stroke=\"#1f2937\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"90.68\" y1=\"104.54\" x2=\"136.87\" y2=\"243.13\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"275.46\" y1=\"104.54\" x2=\"136.87\" y2=\"243.13\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"113.77\" y1=\"173.83\" x2=\"206.17\" y2=\"173.83\" stroke=\"#e11d48\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"350\" y=\"168.73\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"237.27\" y=\"32\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"235.27\" y=\"166.73\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"136.87\" cy=\"104.54\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"132.87\" y=\"94.54\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"90.68\" cy=\"243.13\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"74.68\" y=\"257.13\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"275.46\" cy=\"243.13\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"282.46\" y=\"257.13\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"90.68\" cy=\"104.54\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"72.68\" y=\"98.54\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">M</text><circle cx=\"136.87\" cy=\"243.13\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"132.87\" y=\"261.13\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">N</text><circle cx=\"275.46\" cy=\"104.54\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"282.46\" y=\"98.54\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">K</text><circle cx=\"113.77\" cy=\"173.83\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"94.77\" y=\"177.83\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">D</text><circle cx=\"206.17\" cy=\"173.83\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"201.17\" y=\"192.83\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">E</text></svg>",
          "caption": "图解 2：第（3）问用无刻度直尺借助格点矩形对角线作出中位线 $DE$",
          "legend": [
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "格点连线 $MN$（交 $AB$ 于中点 $D$）与 $KN$（交 $AC$ 于中点 $E$）"
            },
            {
              "color": "#e11d48",
              "style": "solid",
              "label": "所求中位线 $DE$（$DE\\parallel BC$）"
            }
          ]
        }
      ],
      "check": "第（2）问验算：$PA=\\sqrt{2^2+1^2}=\\sqrt{5}$，$PA_1=\\sqrt{1^2+2^2}=\\sqrt{5}$，确实相等。第（3）问验算：$D(-2.5,-0.5)$，$E(-0.5,-0.5)$，两点纵坐标相同所以 $DE\\parallel BC$，且 $DE=2=\\dfrac{1}{2}BC$。",
      "pitfalls": [
        "第（1）问误把原点 $O$ 当成位似中心，直接把 $A$，$C$ 坐标乘 $2$ 错写成 $A_1(-4,2)$、$C_1(2,-4)$。",
        "第（3）问只凭肉眼估摸 $AB$，$AC$ 的中点连线，没有留出格点连线的作图痕迹，会被扣分。"
      ],
      "summary": "格点作图：非原点位似按相对中心格数缩放；坐标轴上找等腰顶点用距离平方相等列方程；无刻度直尺找斜线段中点用格点矩形另一条对角线。"
    },
    "19": {
      "answer": "（1）$\\triangle ABD\\sim\\triangle ECA$（证明见步骤）；（2）$BD=9$",
      "knowledge": [
        {
          "name": "等腰三角形的性质与补角性质",
          "content": "等腰三角形的两个底角相等（等边对等角）；等角的补角相等。等腰三角形底边向两侧延长时，两个外角（邻补角）一定相等。"
        },
        {
          "name": "两角分别相等的两个三角形相似",
          "content": "两个三角形有两组角分别相等，则这两个三角形相似，且对应边成比例。按相似符号左右两侧的对应顶点顺序写比例式。"
        }
      ],
      "keys": [
        {
          "q": "$AB=AC$",
          "m": "第（1）问推出 $\\angle ABC=\\angle ACB$，第（2）问由 $AC=6$ 推出 $AB=6$。",
          "at": [
            [
              1,
              "$\\because AB=AC$"
            ],
            [
              3,
              "$\\because AB=AC=6$"
            ]
          ]
        },
        {
          "q": "点 $D$，$B$，$C$，$E$ 在同一条直线上",
          "m": "$\\angle ABD$ 与 $\\angle ABC$ 互补，$\\angle ECA$ 与 $\\angle ACB$ 互补，可推出第二对相等的角。",
          "at": [
            [
              1,
              "$\\because$ 点 $D$，$B$，$C$，$E$ 在同一条直线上"
            ]
          ]
        },
        {
          "q": "$\\angle D=\\angle CAE$",
          "m": "直接给出了第一对相等的角（即 $\\angle ADB=\\angle EAC$）。",
          "at": [
            [
              2,
              "$\\angle D=\\angle CAE$（已知）"
            ]
          ]
        },
        {
          "q": "$AC=6$，$CE=4$",
          "m": "代入相似比例式即可算出 $BD$。",
          "at": [
            [
              3,
              "代入 $AB=6$，$EC=4$，$CA=6$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求 $BD$ 的长度",
          "m": "按 $\\triangle ABD\\sim\\triangle ECA$ 的字母顺序写对应边的比求 $BD$。"
        }
      ],
      "idea": "第（1）问先由等边对等角和等角的补角相等证出 $\\angle ABD=\\angle ECA$，再结合已知的 $\\angle D=\\angle CAE$ 证相似；第（2）问直接用相似三角形对应边成比例求 $BD$。",
      "steps": [
        {
          "title": "（1）证 $\\angle ABD=\\angle ECA$",
          "work": [
            "$\\because AB=AC$",
            "$\\therefore\\angle ABC=\\angle ACB$（等边对等角）",
            "$\\because$ 点 $D$，$B$，$C$，$E$ 在同一条直线上",
            "$\\therefore\\angle ABD+\\angle ABC=180^\\circ$，$\\angle ECA+\\angle ACB=180^\\circ$（平角的定义）",
            "$\\therefore\\angle ABD=\\angle ECA$（等角的补角相等）"
          ],
          "why": "要证 $\\triangle ABD\\sim\\triangle ECA$，已知了一对角 $\\angle D=\\angle CAE$，还需要再找一对相等的角，而 $\\angle ABD$ 和 $\\angle ECA$ 正好是等腰三角形两底角的补角。"
        },
        {
          "title": "（1）证明 $\\triangle ABD\\sim\\triangle ECA$",
          "work": [
            "在 $\\triangle ABD$ 和 $\\triangle ECA$ 中",
            "$\\angle ABD=\\angle ECA$（第 1 步已证）",
            "$\\angle D=\\angle CAE$（已知）",
            "$\\therefore\\triangle ABD\\sim\\triangle ECA$（两角分别相等的两个三角形相似）"
          ],
          "why": "点 $B$ 对应点 $C$，点 $D$ 对应点 $A$，剩下点 $A$ 对应点 $E$，顶点顺序正好与要证的结论一致。"
        },
        {
          "title": "（2）用相似比求 $BD$",
          "work": [
            "$\\because AB=AC=6$",
            "$\\because\\triangle ABD\\sim\\triangle ECA$",
            "$\\therefore\\dfrac{AB}{EC}=\\dfrac{BD}{CA}$（相似三角形的对应边成比例）",
            "代入 $AB=6$，$EC=4$，$CA=6$，得 $\\dfrac{6}{4}=\\dfrac{BD}{6}$",
            "$4BD=36$（交叉相乘）",
            "$BD=9$（两边都除以 $4$）"
          ],
          "why": "$AB$ 是第 1、2 个字母，$EC$ 也是第 1、2 个字母；$BD$ 是第 2、3 个字母，$CA$ 也是第 2、3 个字母，按位置对应不会写反。"
        }
      ],
      "crux": 1,
      "end": [
        3,
        "$BD=9$"
      ],
      "pitfalls": [
        "第（2）问写比例式时只看图形左右位置，错把 $BD$ 和 $CE$ 当成对应边，列成 $\\dfrac{BD}{CE}=\\dfrac{AB}{AC}=1$ 而错得 $BD=4$。"
      ],
      "summary": "等腰三角形底边向两边延长时，两外角相等是隐藏的等角条件；写相似比例式一定严格按字母位置一一对应。"
    },
    "20": {
      "answer": "（1）$50$，$18$；（2）C 组补画高为 $10$ 的直条（见图解）；（3）$72$；（4）$456$ 人",
      "knowledge": [
        {
          "name": "条形统计图与扇形统计图的联合读图",
          "content": "抽查总人数 $=$ 某组人数 $\\div$ 该组所占百分比；某组对应扇形的圆心角度数 $=360^\\circ\\times$ 该组占比。"
        },
        {
          "name": "用样本估计总体",
          "content": "总体中符合某条件的人数 $\\approx$ 总体总人数 $\\times$ 样本中符合该条件的人数占比。"
        }
      ],
      "keys": [
        {
          "q": "条形图中 A 组有 $10$ 人、B 组有 $21$ 人、D 组有 $9$ 人；扇形图中 A 组占 $20\\%$、B 组占 $42\\%$、D 组占 $m\\%$",
          "src": "题图",
          "m": "A 组既有具体人数 $10$，又有占比 $20\\%$，两数相除就能算出总人数；再用 D 组人数 $9$ 除以总人数求 $m$。",
          "at": [
            [
              1,
              "A 组人数为 $10$ 名，占总人数的 $20\\%$"
            ],
            [
              1,
              "D 组人数为 $9$ 名"
            ]
          ]
        },
        {
          "q": "C. $1\\sim 1.5$ 小时；D. $1.5$ 小时及以上",
          "m": "“不低于 $1$ 小时”指大于或等于 $1$ 小时，包含 C 组和 D 组两组学生。",
          "at": [
            [
              4,
              "每天健身活动总时长不低于 $1$ 小时的是 C 组和 D 组"
            ]
          ]
        },
        {
          "q": "该校有 $1200$ 名学生",
          "m": "把全校人数 $1200$ 乘样本中 C、D 两组人数合起来的占比，得到估计人数。",
          "at": [
            [
              4,
              "全校共有 $1200$ 名学生"
            ]
          ]
        },
        {
          "goal": true,
          "q": "估计该校学生中每天健身活动总时长不低于 $1$ 小时的人数",
          "m": "先算样本中 C、D 两组总占比，再乘 $1200$。"
        }
      ],
      "idea": "先用 A 组的人数和百分比求出抽查总人数，再依次算出 D 组百分比 $m$、C 组人数、C 组扇形圆心角，最后用样本中 C、D 两组占比估计全校人数。",
      "steps": [
        {
          "title": "（1）求抽查总人数和 $m$",
          "work": [
            "由条形统计图和扇形统计图可知，A 组人数为 $10$ 名，占总人数的 $20\\%$",
            "本次抽查的总人数为 $10\\div 20\\%=50$（名）",
            "D 组人数为 $9$ 名，占总人数的百分比为 $\\dfrac{9}{50}\\times 100\\%=18\\%$",
            "$\\therefore m=18$"
          ],
          "why": "两个统计图必须找“人数和百分比同时已知”的那一组（A 组或 B 组）作为突破口。"
        },
        {
          "title": "（2）求 C 组人数并补全条形统计图",
          "work": [
            "C 组人数为 $50-10-21-9=10$（名）",
            "在条形统计图中 C 组对应位置补画高度为 $10$ 的直条，并在直条上方标上 $10$（图中红色虚线直条）"
          ],
          "why": "四组人数相加等于总人数 $50$，减掉其余三组人数就是 C 组人数。"
        },
        {
          "title": "（3）求 C 组对应扇形的圆心角",
          "work": [
            "C 组对应扇形的圆心角为 $360^\\circ\\times\\dfrac{10}{50}=72^\\circ$",
            "题目中已有“度”字，所以横线上填 $72$"
          ],
          "why": "整个圆周是 $360^\\circ$，C 组占样本的 $\\dfrac{10}{50}$，扇形圆心角也占 $360^\\circ$ 的 $\\dfrac{10}{50}$。"
        },
        {
          "title": "（4）估计全校不低于 $1$ 小时的人数",
          "work": [
            "每天健身活动总时长不低于 $1$ 小时的是 C 组和 D 组，样本中共有 $10+9=19$（名），占样本总人数的 $\\dfrac{19}{50}$",
            "全校共有 $1200$ 名学生，估计全校不低于 $1$ 小时的人数为：",
            "$1200\\times\\dfrac{19}{50}=456$（人）",
            "答：估计该校学生中每天健身活动总时长不低于 $1$ 小时的人数为 $456$ 人。"
          ],
          "why": "“不低于 $1$ 小时”包括 $1\\sim 1.5$ 小时的 C 组和 $1.5$ 小时及以上的 D 组，两组不能漏算任何一组。"
        }
      ],
      "crux": 1,
      "end": [
        4,
        "$1200\\times\\dfrac{19}{50}=456$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 230\"><line x1=\"48\" y1=\"162.8\" x2=\"336\" y2=\"162.8\" stroke=\"#e5e7eb\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"44\" y1=\"162.8\" x2=\"48\" y2=\"162.8\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><text x=\"40\" y=\"166.8\" font-family=\"Times New Roman, serif\" font-size=\"13\" text-anchor=\"end\" fill=\"#1f2937\">5</text><line x1=\"48\" y1=\"131.6\" x2=\"336\" y2=\"131.6\" stroke=\"#e5e7eb\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"44\" y1=\"131.6\" x2=\"48\" y2=\"131.6\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><text x=\"40\" y=\"135.6\" font-family=\"Times New Roman, serif\" font-size=\"13\" text-anchor=\"end\" fill=\"#1f2937\">10</text><line x1=\"48\" y1=\"100.4\" x2=\"336\" y2=\"100.4\" stroke=\"#e5e7eb\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"44\" y1=\"100.4\" x2=\"48\" y2=\"100.4\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><text x=\"40\" y=\"104.4\" font-family=\"Times New Roman, serif\" font-size=\"13\" text-anchor=\"end\" fill=\"#1f2937\">15</text><line x1=\"48\" y1=\"69.2\" x2=\"336\" y2=\"69.2\" stroke=\"#e5e7eb\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"44\" y1=\"69.2\" x2=\"48\" y2=\"69.2\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><text x=\"40\" y=\"73.2\" font-family=\"Times New Roman, serif\" font-size=\"13\" text-anchor=\"end\" fill=\"#1f2937\">20</text><line x1=\"48\" y1=\"38.0\" x2=\"336\" y2=\"38.0\" stroke=\"#e5e7eb\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><line x1=\"44\" y1=\"38.0\" x2=\"48\" y2=\"38.0\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><text x=\"40\" y=\"42.0\" font-family=\"Times New Roman, serif\" font-size=\"13\" text-anchor=\"end\" fill=\"#1f2937\">25</text><text x=\"40\" y=\"198\" font-family=\"Times New Roman, serif\" font-size=\"13\" text-anchor=\"end\" fill=\"#1f2937\">0</text><line x1=\"48\" y1=\"194\" x2=\"350\" y2=\"194\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><line x1=\"48\" y1=\"194\" x2=\"48\" y2=\"18\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><path d=\"M350,194 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M48,18 l-4,8 l8,0 z\" fill=\"#1f2937\"/><text x=\"56\" y=\"24\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\">人数</text><text x=\"346\" y=\"216\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"end\" fill=\"#1f2937\">选项</text><rect x=\"74\" y=\"131.6\" width=\"38\" height=\"62.4\" fill=\"#94a3b8\" fill-opacity=\"0.18\" stroke=\"#1f2937\" stroke-width=\"1.8\"/><text x=\"93\" y=\"125.6\" font-family=\"Times New Roman, serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">10</text><text x=\"93\" y=\"212\" font-family=\"Times New Roman, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">A</text><rect x=\"142\" y=\"63.0\" width=\"38\" height=\"131.0\" fill=\"#94a3b8\" fill-opacity=\"0.18\" stroke=\"#1f2937\" stroke-width=\"1.8\"/><text x=\"161\" y=\"57.0\" font-family=\"Times New Roman, serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">21</text><text x=\"161\" y=\"212\" font-family=\"Times New Roman, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">B</text><rect x=\"210\" y=\"131.6\" width=\"38\" height=\"62.4\" fill=\"#e11d48\" fill-opacity=\"0.22\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\"/><text x=\"229\" y=\"125.6\" font-family=\"Times New Roman, serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#e11d48\">10</text><text x=\"229\" y=\"212\" font-family=\"Times New Roman, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#e11d48\">C</text><rect x=\"278\" y=\"137.8\" width=\"38\" height=\"56.2\" fill=\"#94a3b8\" fill-opacity=\"0.18\" stroke=\"#1f2937\" stroke-width=\"1.8\"/><text x=\"297\" y=\"131.8\" font-family=\"Times New Roman, serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">9</text><text x=\"297\" y=\"212\" font-family=\"Times New Roman, serif\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">D</text></svg>",
          "caption": "第（2）问补全后的调查结果条形统计图",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "第（2）问补画的 C 组直条（人数为 $10$）"
            }
          ]
        }
      ],
      "check": "用 B 组核对总人数：$21\\div 42\\%=50$（名）；检查四组百分比之和：$20\\%+42\\%+20\\%+18\\%=100\\%$，全部吻合。",
      "pitfalls": [
        "第（1）问误把 $m$ 写成 $18\\%$，注意扇形图里写的是 $m\\%$，已经带了百分号，所以 $m$ 只填 $18$。",
        "第（4）问漏算 D 组或漏算 C 组，只算一组会得到错误人数。"
      ],
      "summary": "双统计图综合题：先找人数和百分比同时已知的一组算出总人数，再逐问算未知组人数、圆心角和总体估计值。"
    },
    "21": {
      "answer": "$18$ 米",
      "knowledge": [
        {
          "name": "等腰直角三角形的性质",
          "content": "有一个角是 $45^\\circ$ 的直角三角形是等腰直角三角形，它的两条直角边相等。题中出现 $45^\\circ$ 或 $135^\\circ$（减去 $90^\\circ$ 得 $45^\\circ$）时用。"
        },
        {
          "name": "利用平面镜反射和相似三角形测高",
          "content": "光线经水平平面镜反射时，反射角等于入射角，由等角的余角相等可得入射光线、反射光线与地面的夹角相等；再结合人、物都垂直于地面，可证两个直角三角形相似并列比例式。"
        }
      ],
      "keys": [
        {
          "q": "$\\angle ACD=135^\\circ$",
          "m": "过点 $C$ 作 $CH\\perp AB$ 后，从 $135^\\circ$ 中减去 $\\angle DCH=90^\\circ$，得到 $\\angle ACH=45^\\circ$。",
          "at": [
            [
              1,
              "$\\therefore\\angle ACH=\\angle ACD-\\angle DCH=135^\\circ-90^\\circ=45^\\circ$"
            ]
          ]
        },
        {
          "q": "$DG=5$ 米",
          "m": "加上 $BD$ 就是点 $B$ 到平面镜 $G$ 的距离 $BG$。",
          "at": [
            [
              2,
              "$\\therefore BG=BD+DG=(x-0.5)+5=x+4.5$"
            ]
          ]
        },
        {
          "q": "在小平面镜内看到这棵古树的顶端 $A$ 的像",
          "m": "由平面镜反射规律，得 $\\angle EGF=\\angle AGB$。",
          "at": [
            [
              3,
              "$\\because\\angle EGF=\\angle AGB$"
            ]
          ]
        },
        {
          "q": "$FG=2$ 米，小明眼睛与地面的距离 $EF=1.6$ 米，测量器的高度 $CD=0.5$ 米",
          "m": "$CD=0.5$ 用于得到 $BH=0.5$，$EF=1.6$ 和 $FG=2$ 代入相似比例式。",
          "at": [
            [
              1,
              "$\\therefore BH=CD=0.5$"
            ],
            [
              4,
              "$\\dfrac{1.6}{x}=\\dfrac{2}{x+4.5}$"
            ]
          ]
        },
        {
          "q": "$EF$，$CD$，$AB$ 均垂直于 $FB$",
          "m": "提供三个直角，既能证矩形 $CDBH$，又能证 $\\triangle EFG\\sim\\triangle ABG$。",
          "at": [
            [
              1,
              "$\\because CD\\perp FB$，$AB\\perp FB$"
            ],
            [
              3,
              "$\\because EF\\perp FB$，$AB\\perp FB$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "古树的高度 $AB$",
          "m": "设 $AB=x$ 米，用 $x$ 表示 $BG$ 后列比例方程求解。"
        }
      ],
      "idea": "先过点 $C$ 作 $CH\\perp AB$ 构造矩形 $CDBH$ 和等腰直角三角形 $ACH$，把无法直接测量的 $BD$ 用树高 $AB$ 表示出来；再由平面镜反射证 $\\triangle EFG\\sim\\triangle ABG$，列比例方程求出 $AB$。",
      "steps": [
        {
          "title": "作红色虚线 $CH\\perp AB$，证明 $AH=CH=BD$",
          "work": [
            "过点 $C$ 作 $CH\\perp AB$ 于点 $H$（图中红色虚线）",
            "$\\because CD\\perp FB$，$AB\\perp FB$，$CH\\perp AB$",
            "$\\therefore\\angle CDB=\\angle ABD=\\angle CHB=90^\\circ$（垂直的定义）",
            "$\\therefore$ 四边形 $CDBH$ 是矩形（有三个角是直角的四边形是矩形）",
            "$\\therefore BH=CD=0.5$（米），$CH=BD$，$\\angle DCH=90^\\circ$（矩形的对边相等，四个角都是直角）",
            "$\\therefore\\angle ACH=\\angle ACD-\\angle DCH=135^\\circ-90^\\circ=45^\\circ$",
            "在 $\\mathrm{Rt}\\triangle ACH$ 中，$\\angle AHC=90^\\circ$，$\\angle ACH=45^\\circ$",
            "$\\therefore\\angle CAH=90^\\circ-45^\\circ=45^\\circ$（直角三角形的两个锐角互余）",
            "$\\therefore\\angle CAH=\\angle ACH$",
            "$\\therefore AH=CH=BD$（等角对等边）"
          ],
          "why": "$\\angle ACD=135^\\circ$ 是钝角，作水平垂线 $CH$ 把它拆成 $90^\\circ$ 和 $45^\\circ$，就能把水平距离 $BD$ 和树高的上半段 $AH$ 联系起来。"
        },
        {
          "title": "设树高 $AB=x$ 米，用 $x$ 表示 $BG$",
          "work": [
            "设这棵古树的高度 $AB=x$（米）",
            "则 $AH=AB-BH=x-0.5$（米）",
            "$\\therefore BD=AH=x-0.5$（米）",
            "$\\therefore BG=BD+DG=(x-0.5)+5=x+4.5$（米）"
          ],
          "why": "题目无法到达树底 $B$，所以 $BD$ 未知，把 $BD$ 和 $BG$ 都用树高 $x$ 表示出来，就能只用一个未知数列方程。"
        },
        {
          "title": "证明 $\\triangle EFG\\sim\\triangle ABG$",
          "work": [
            "$\\because EF\\perp FB$，$AB\\perp FB$",
            "$\\therefore\\angle EFG=\\angle ABG=90^\\circ$（垂直的定义）",
            "$\\because\\angle EGF=\\angle AGB$（平面镜反射时反射角等于入射角，等角的余角相等，图中蓝色角弧）",
            "$\\therefore\\triangle EFG\\sim\\triangle ABG$（两角分别相等的两个三角形相似）"
          ],
          "why": "镜子反射给出一对相等的锐角，人与树都垂直于地面给出一对直角，直接证明相似。"
        },
        {
          "title": "列比例方程求 $AB$",
          "work": [
            "$\\because\\triangle EFG\\sim\\triangle ABG$",
            "$\\therefore\\dfrac{EF}{AB}=\\dfrac{FG}{BG}$（相似三角形的对应边成比例）",
            "$\\dfrac{1.6}{x}=\\dfrac{2}{x+4.5}$（代入 $EF=1.6$，$AB=x$，$FG=2$，$BG=x+4.5$）",
            "$2x=1.6(x+4.5)$（交叉相乘）",
            "$2x=1.6x+7.2$（去括号）",
            "$0.4x=7.2$（移项、合并）",
            "$x=18$（两边都除以 $0.4$）",
            "经检验，$x=18$ 是原分式方程的解且符合题意。",
            "答：这棵古树的高度 $AB$ 为 $18$ 米。"
          ],
          "why": "把用 $x$ 表示的 $AB$ 和 $BG$ 代入比例式，解出 $x$ 就是古树的高度。"
        }
      ],
      "crux": 1,
      "end": [
        4,
        "$x=18$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 348.14\"><polygon points=\"382.47,47.94 142.54,287.87 382.47,287.87\" fill=\"#f59e0b\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"46.57,272.78 46.57,294.72 73.99,294.72\" fill=\"#2563eb\" fill-opacity=\"0.18\" stroke=\"none\"/><line x1=\"30.11\" y1=\"294.72\" x2=\"405.77\" y2=\"294.72\" stroke=\"#1f2937\" stroke-width=\"1.4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"46.57\" y1=\"272.78\" x2=\"46.57\" y2=\"294.72\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"142.54\" y1=\"287.87\" x2=\"142.54\" y2=\"294.72\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"382.47\" y1=\"47.94\" x2=\"382.47\" y2=\"294.72\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"46.57\" y1=\"272.78\" x2=\"73.99\" y2=\"294.72\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"73.99\" y1=\"294.72\" x2=\"382.47\" y2=\"47.94\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"142.54\" y1=\"287.87\" x2=\"382.47\" y2=\"47.94\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"142.54\" y1=\"287.87\" x2=\"382.47\" y2=\"287.87\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"382.47,277.87 372.47,277.87 372.47,287.87\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M57.99,294.72 A16,16 0 0,1 61.49,284.73\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M91.16,280.98 A22,22 0 0,1 95.99,294.72\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><polyline points=\"46.57,286.72 54.57,286.72 54.57,294.72\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M158.09,272.31 A22,22 0 0,1 164.54,287.87\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><text x=\"190.52\" y=\"272.78\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#e11d48\">45°</text><circle cx=\"382.47\" cy=\"47.94\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"377.47\" y=\"37.94\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"382.47\" cy=\"294.72\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"378.47\" y=\"312.72\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"142.54\" cy=\"287.87\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"126.54\" y=\"281.87\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"142.54\" cy=\"294.72\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"138.54\" y=\"312.72\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"46.57\" cy=\"272.78\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"32.57\" y=\"264.78\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"46.57\" cy=\"294.72\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"36.57\" y=\"312.72\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"73.99\" cy=\"294.72\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"69.99\" y=\"312.72\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><circle cx=\"382.47\" cy=\"287.87\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"390.47\" y=\"285.87\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">H</text></svg>",
          "caption": "过点 $C$ 作 $CH\\perp AB$，构造等腰直角三角形 $ACH$ 与相似三角形",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助线 $CH\\perp AB$ 及分出的 $\\angle ACH=45^\\circ$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "等腰直角三角形 $ACH$（$AH=CH=BD$）"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "与 $\\triangle ABG$ 相似的 $\\triangle EFG$ 及反射形成的等角"
            }
          ]
        }
      ],
      "check": "当 $AB=18$ 米时，$AH=18-0.5=17.5$ 米，所以 $BD=17.5$ 米，$BG=17.5+5=22.5$ 米。检验比值：$\\dfrac{EF}{FG}=\\dfrac{1.6}{2}=0.8$，$\\dfrac{AB}{BG}=\\dfrac{18}{22.5}=0.8$，两个比值相等，正确。",
      "pitfalls": [
        "忘记减去测量器高度 $CD=0.5$ 米，直接写成 $BD=AB=x$，会错算出 $x=20$ 米。",
        "把 $BG$ 算成 $BD+DG+FG=x+6.5$。$G$ 是平面镜位置，相似三角形 $\\triangle ABG$ 的底边是 $BG$ 不是 $BF$。"
      ],
      "summary": "无法到达底部测高题：遇 $135^\\circ$ 作水平垂线拆成 $90^\\circ+45^\\circ$ 转换水平距离，再结合镜面反射相似列方程。"
    },
    "22": {
      "answer": "（1）$y=10x+100$（$0<x<20$）；（2）$48$ 元",
      "knowledge": [
        {
          "name": "待定系数法求一次函数表达式",
          "content": "设一次函数表达式为 $y=kx+b$（$k\\ne 0$），把图象上两个已知点的坐标代入组成二元一次方程组，解出 $k$ 和 $b$ 即可。"
        },
        {
          "name": "销售利润问题的数量关系",
          "content": "单件利润 $=$ 实际售价 $-$ 进价，总利润 $=$ 单件利润 $\\times$ 销售量。求售价或降价金额时，列出一元二次方程后必须按自变量取值范围检验舍根。"
        }
      ],
      "keys": [
        {
          "q": "进价为 $40$ 元，原计划以每个 $60$ 元的价格销售",
          "m": "不降价时每个排球获利 $60-40=20$ 元，降价 $x$ 元后每个获利 $(20-x)$ 元。",
          "at": [
            [
              2,
              "每个排球获利 $(60-40-x)=(20-x)$ 元"
            ]
          ]
        },
        {
          "q": "降价 $x$（元）（$0<x<20$）",
          "m": "$x$ 是降价的金额，不是最终售价；而且 $x$ 必须在 $0<x<20$ 内，负数根要舍去。",
          "at": [
            [
              1,
              "（$0<x<20$）"
            ],
            [
              2,
              "$\\because 0<x<20$"
            ]
          ]
        },
        {
          "q": "图象经过点 $(1,110)$ 和 $(3,130)$",
          "src": "题图",
          "m": "把这两个点的坐标代入 $y=kx+b$ 就能解出 $k$ 和 $b$。",
          "at": [
            [
              1,
              "把点 $(1,110)$ 和 $(3,130)$ 分别代入"
            ]
          ]
        },
        {
          "q": "获利 $1760$ 元",
          "m": "用单件利润乘销售量等于 $1760$ 列方程。",
          "at": [
            [
              2,
              "$(20-x)(10x+100)=1760$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "这种排球每个的实际售价",
          "m": "算出降价金额 $x$ 后，还要用 $60-x$ 算实际售价。"
        }
      ],
      "idea": "第（1）问从图上读出两点 $(1,110)$ 和 $(3,130)$ 用待定系数法求表达式；第（2）问用单件利润 $(20-x)$ 乘销售量 $(10x+100)$ 等于 $1760$ 解方程求 $x$，再算 $60-x$。",
      "steps": [
        {
          "title": "（1）待定系数法求 $y$ 与 $x$ 的函数关系式",
          "work": [
            "设 $y$ 与 $x$ 的函数关系式为 $y=kx+b$（$k\\ne 0$）",
            "由函数图象可知，直线经过点 $(1,110)$ 和 $(3,130)$",
            "把点 $(1,110)$ 和 $(3,130)$ 分别代入 $y=kx+b$，得：",
            "$k+b=110$  ①",
            "$3k+b=130$  ②",
            "②$-$①，得 $2k=20$",
            "$k=10$（两边都除以 $2$）",
            "把 $k=10$ 代入①，得 $10+b=110$",
            "$b=100$",
            "$\\therefore y=10x+100$（$0<x<20$）"
          ],
          "why": "一次函数只有 $k$ 和 $b$ 两个未知系数，图上正好给出了两个完整坐标的点，代入列方程组就能解出。"
        },
        {
          "title": "（2）列方程求降价金额 $x$ 及实际售价",
          "work": [
            "降价 $x$ 元后，每个排球的实际售价为 $(60-x)$ 元，每个排球获利 $(60-40-x)=(20-x)$ 元",
            "根据“每个的利润 $\\times$ 销售量 $=$ 总利润”，列方程：",
            "$(20-x)(10x+100)=1760$",
            "$200x+2000-10x^2-100x=1760$（去括号展开）",
            "$-10x^2+100x+2000=1760$（合并同类项）",
            "$-10x^2+100x+240=0$（移项、合并）",
            "$x^2-10x-24=0$（两边都除以 $-10$）",
            "$(x-12)(x+2)=0$（因式分解）",
            "$x_1=12$，$x_2=-2$",
            "$\\because 0<x<20$",
            "$\\therefore x=-2$ 舍去，取 $x=12$",
            "此时每个排球的实际售价为 $60-12=48$（元）",
            "答：这种排球每个的实际售价为 $48$ 元。"
          ],
          "why": "先把总利润方程化简成二次项系数为 $1$ 的标准形式再因式分解，最后把求出的降价金额换算成实际售价。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$60-12=48$"
      ],
      "check": "当实际售价为 $48$ 元时，降价 $x=12$ 元，每个获利 $48-40=8$ 元，销售量 $y=10\\times 12+100=220$ 个，总利润 $8\\times 220=1760$ 元，正确。",
      "pitfalls": [
        "第（1）问漏写自变量取值范围 $0<x<20$。",
        "第（2）问解出 $x=12$ 后直接答“实际售价为 $12$ 元”，忘了 $x$ 是降价金额，实际售价是 $60-12=48$ 元。"
      ],
      "summary": "降价销售利润题：分清未知数 $x$ 是“售价”还是“降价金额”，列“单件利润 $\\times$ 销量 $=$ 总利润”求解，并按范围舍根。"
    },
    "23": {
      "answer": "（1）$t=4$；（2）$t=\\dfrac{24}{7}$ 或 $t=2$",
      "knowledge": [
        {
          "name": "动点问题的线段表示与取值范围",
          "content": "路程 $=$ 速度 $\\times$ 时间。点从一端出发向另一端运动时，离出发点的距离是“速度 $\\times$ 时间”，离终点的距离是“总长 $-$ 速度 $\\times$ 时间”；两点同时停止时，时间上限取较早到达终点的时间。"
        },
        {
          "name": "分类讨论求相似三角形",
          "content": "两个直角三角形已经有一组直角相等，若要使其中一个锐角等于已知锐角且没有指明对应顶点，必须把两个锐角分别与已知锐角对应，分两种情况列比例式求解。"
        }
      ],
      "keys": [
        {
          "q": "$\\angle C=90^\\circ$，$AC=12\\text{cm}$，$BC=8\\text{cm}$",
          "m": "$\\triangle ABC$ 和 $\\triangle CPQ$ 都是直角三角形，可以算面积也可以作为相似的大三角形。",
          "at": [
            [
              1,
              "$S_{\\triangle ABC}=\\dfrac{1}{2}\\times 12\\times 8=48$"
            ],
            [
              3,
              "$\\angle C=90^\\circ$"
            ]
          ]
        },
        {
          "q": "点 $P$ 的速度是 $2\\text{cm/s}$，点 $Q$ 的速度是 $1\\text{cm/s}$",
          "m": "运动 $t$ 秒后，$CP=2t$，$BQ=t$，从而 $CQ=8-t$。",
          "at": [
            [
              1,
              "$CP=2t$，$BQ=t$，$CQ=8-t$"
            ]
          ]
        },
        {
          "q": "当有一点到达终点时，点 $P$，$Q$ 就停止运动",
          "m": "点 $P$ 走完 $AC$ 用 $6$ 秒，点 $Q$ 走完 $BC$ 用 $8$ 秒，所以运动时间满足 $0<t\\le 6$。",
          "at": [
            [
              1,
              "运动时间满足 $0<t\\le 6$"
            ]
          ]
        },
        {
          "q": "四边形 $APQB$ 的面积是 $\\triangle CPQ$ 面积的 $2$ 倍",
          "m": "四边形 $APQB$ 与 $\\triangle CPQ$ 拼成 $\\triangle ABC$，所以 $S_{\\triangle CPQ}$ 等于 $\\triangle ABC$ 面积的 $\\dfrac{1}{3}$。",
          "at": [
            [
              2,
              "$\\therefore 3S_{\\triangle CPQ}=S_{\\triangle ABC}$"
            ]
          ]
        },
        {
          "q": "$\\triangle CPQ$ 中有一个内角与 $\\angle A$ 相等",
          "m": "没有固定是哪个锐角等于 $\\angle A$，需要分 $\\angle CPQ=\\angle A$ 和 $\\angle CQP=\\angle A$ 两种情况讨论。",
          "at": [
            [
              3,
              "分两种情况讨论"
            ]
          ]
        },
        {
          "goal": true,
          "q": "当 $t$ 为多少",
          "m": "解出 $t$ 后检验是否在有效时间范围内。"
        }
      ],
      "idea": "先用 $t$ 表示 $CP$，$CQ$ 并定出 $t$ 的取值范围；第（1）问把四边形面积条件转化为 $S_{\\triangle CPQ}=\\dfrac{1}{3}S_{\\triangle ABC}$ 列方程；第（2）问因为 $\\angle C=90^\\circ$ 不可能等于锐角 $\\angle A$，分 $\\angle CPQ=\\angle A$ 和 $\\angle CQP=\\angle A$ 两种情况证相似求 $t$。",
      "steps": [
        {
          "title": "用 $t$ 表示 $CP$，$CQ$，确定 $t$ 的范围",
          "work": [
            "点 $P$ 到达点 $A$ 需要 $12\\div 2=6$（秒），点 $Q$ 到达点 $C$ 需要 $8\\div 1=8$（秒）",
            "$\\because$ 有一点到达终点时两点就停止运动，且要构成 $\\triangle CPQ$",
            "$\\therefore$ 运动时间满足 $0<t\\le 6$（第（1）问需要构成四边形 $APQB$，此时 $0<t<6$）",
            "运动 $t$ 秒时，$CP=2t$，$BQ=t$，$CQ=8-t$（单位均为 $\\text{cm}$）",
            "$S_{\\triangle ABC}=\\dfrac{1}{2}\\times 12\\times 8=48$（$\\text{cm}^2$）"
          ],
          "why": "做动点题第一步先写清每条动线段关于 $t$ 的式子和时间上限，避免后面把 $CQ$ 误写成 $t$ 或忘记舍根。"
        },
        {
          "title": "（1）列面积方程求 $t$",
          "work": [
            "$\\because S_{\\text{四边形}APQB}+S_{\\triangle CPQ}=S_{\\triangle ABC}$，且 $S_{\\text{四边形}APQB}=2S_{\\triangle CPQ}$",
            "$\\therefore 3S_{\\triangle CPQ}=S_{\\triangle ABC}$",
            "$S_{\\triangle CPQ}=\\dfrac{1}{3}\\times 48=16$",
            "$\\because\\angle C=90^\\circ$",
            "$\\therefore S_{\\triangle CPQ}=\\dfrac{1}{2}\\cdot CP\\cdot CQ=\\dfrac{1}{2}\\times 2t(8-t)=t(8-t)$",
            "$\\therefore t(8-t)=16$",
            "$8t-t^2=16$（去括号）",
            "$t^2-8t+16=0$（移项整理）",
            "$(t-4)^2=0$（因式分解）",
            "$t_1=t_2=4$",
            "$\\because 0<4<6$，符合题意",
            "$\\therefore$ 当 $t=4$ 时，四边形 $APQB$ 的面积是 $\\triangle CPQ$ 面积的 $2$ 倍"
          ],
          "why": "四边形 $APQB$ 不规则，换成算直角三角形 $CPQ$ 的面积等于大三角形面积的 $\\dfrac{1}{3}$，方程最简单。"
        },
        {
          "title": "（2）分两种情况用相似求 $t$",
          "work": [
            "在 $\\mathrm{Rt}\\triangle ABC$ 中，$\\angle C=90^\\circ$，$\\angle A$ 是锐角，所以 $\\triangle CPQ$ 中 $\\angle C\\ne\\angle A$，只可能是 $\\angle CPQ=\\angle A$ 或 $\\angle CQP=\\angle A$，分两种情况讨论：",
            "① 当 $\\angle CPQ=\\angle A$ 时（图解 1 中红色虚线 $PQ$）：",
            "$\\because\\angle C=\\angle C=90^\\circ$，$\\angle CPQ=\\angle A$",
            "$\\therefore\\triangle CPQ\\sim\\triangle CAB$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{CP}{CA}=\\dfrac{CQ}{CB}$（相似三角形的对应边成比例）",
            "$\\dfrac{2t}{12}=\\dfrac{8-t}{8}$（代入 $CP=2t$，$CA=12$，$CQ=8-t$，$CB=8$）",
            "$16t=12(8-t)$（交叉相乘）",
            "$16t=96-12t$（去括号）",
            "$28t=96$（移项、合并）",
            "$t=\\dfrac{96}{28}=\\dfrac{24}{7}$（两边都除以 $28$ 并约分），满足 $0<\\dfrac{24}{7}\\le 6$",
            "② 当 $\\angle CQP=\\angle A$ 时（图解 2 中绿色虚线 $PQ$）：",
            "$\\because\\angle C=\\angle C=90^\\circ$，$\\angle CQP=\\angle A$",
            "$\\therefore\\triangle CQP\\sim\\triangle CAB$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{CQ}{CA}=\\dfrac{CP}{CB}$（相似三角形的对应边成比例）",
            "$\\dfrac{8-t}{12}=\\dfrac{2t}{8}$（代入 $CQ=8-t$，$CA=12$，$CP=2t$，$CB=8$）",
            "$8(8-t)=24t$（交叉相乘）",
            "$64-8t=24t$（去括号）",
            "$32t=64$（移项、合并）",
            "$t=2$（两边都除以 $32$），满足 $0<2\\le 6$",
            "综上，当 $t=\\dfrac{24}{7}$ 或 $t=2$ 时，$\\triangle CPQ$ 中有一个内角与 $\\angle A$ 相等"
          ],
          "why": "两个直角三角形共享直角 $\\angle C$，两个锐角分别与 $\\angle A$ 相等就对应两种不同的顶点对应关系，必须各自按字母顺序写比例式。"
        }
      ],
      "crux": 3,
      "end": [
        3,
        "$t=\\dfrac{24}{7}$ 或 $t=2$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 240\"><polygon points=\"258.34,48.4 136.62,129.54 312.43,129.54\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"45.33,190.4 353.01,190.4 258.34,48.4\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"136.62\" y1=\"129.54\" x2=\"312.43\" y2=\"129.54\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"250.02,53.94 255.56,62.26 263.89,56.72\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M63.64,178.2 A22,22 0 0,1 67.33,190.4\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M153.26,118.45 A20,20 0 0,1 156.62,129.54\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"45.33\" cy=\"190.4\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"29.33\" y=\"202.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"353.01\" cy=\"190.4\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"359.01\" y=\"202.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"258.34\" cy=\"48.4\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"254.34\" y=\"38.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"136.62\" cy=\"129.54\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"118.62\" y=\"123.54\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">P</text><circle cx=\"312.43\" cy=\"129.54\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"320.43\" y=\"125.54\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">Q</text></svg>",
          "caption": "图解 1：第（2）问情况① $\\angle CPQ=\\angle A$（此时 $t=\\dfrac{24}{7}$，$PQ\\parallel AB$）",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "情况①对应的线段 $PQ$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "与 $\\triangle CAB$ 相似的 $\\triangle CPQ$"
            },
            {
              "color": "#2563eb",
              "style": "mark",
              "label": "相等的一对角 $\\angle CPQ=\\angle A$"
            }
          ]
        },
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 240\"><polygon points=\"258.34,48.4 187.34,95.73 329.34,154.9\" fill=\"#7c3aed\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"45.33,190.4 353.01,190.4 258.34,48.4\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"187.34\" y1=\"95.73\" x2=\"329.34\" y2=\"154.9\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"250.02,53.94 255.56,62.26 263.89,56.72\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M63.64,178.2 A22,22 0 0,1 67.33,190.4\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M309.03,146.44 A22,22 0 0,1 317.14,136.59\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"45.33\" cy=\"190.4\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"29.33\" y=\"202.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"353.01\" cy=\"190.4\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"359.01\" y=\"202.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"258.34\" cy=\"48.4\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"254.34\" y=\"38.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"187.34\" cy=\"95.73\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"169.34\" y=\"89.73\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">P</text><circle cx=\"329.34\" cy=\"154.9\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"337.34\" y=\"150.9\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">Q</text></svg>",
          "caption": "图解 2：第（2）问情况② $\\angle CQP=\\angle A$（此时 $t=2$）",
          "legend": [
            {
              "color": "#16a34a",
              "style": "dash",
              "label": "情况②对应的线段 $PQ$"
            },
            {
              "color": "#7c3aed",
              "style": "fill",
              "label": "与 $\\triangle CAB$ 相似的 $\\triangle CQP$"
            },
            {
              "color": "#2563eb",
              "style": "mark",
              "label": "相等的一对角 $\\angle CQP=\\angle A$"
            }
          ]
        }
      ],
      "check": "（1）$t=4$ 时，$CP=8$，$CQ=4$，$S_{\\triangle CPQ}=16$，$S_{\\text{四边形}APQB}=48-16=32=2\\times 16$。（2）$t=\\dfrac{24}{7}$ 时，$CP:CQ=\\dfrac{48}{7}:\\dfrac{32}{7}=3:2=CA:CB$；$t=2$ 时，$CQ:CP=6:4=3:2=CA:CB$，均正确。",
      "pitfalls": [
        "没有注意点 $Q$ 是从 $B$ 向 $C$ 运动，把 $CQ$ 错写成 $t$，会导致两问全错。",
        "第（2）问只想到 $PQ\\parallel AB$ 时的 $\\angle CPQ=\\angle A$，漏掉 $\\angle CQP=\\angle A$ 这一种情况。"
      ],
      "summary": "直角三角形双动点题：先定准每条边关于 $t$ 的表达式与时间上限；未指定对应顶点的相似必须分两种对应情况列比例式。"
    },
    "24": {
      "answer": "（1）$y=\\dfrac{12}{x}$；（2）$M(4,3)$；（3）$N\\left(\\dfrac{4}{3},4\\right)$ 或 $N\\left(\\dfrac{8}{3},8\\right)$",
      "knowledge": [
        {
          "name": "反比例函数与正比例函数的交点",
          "content": "两函数图象的交点坐标同时满足两个函数表达式。已知交点的一个坐标，先代入已知函数求出完整坐标，再代入另一个函数求出待定系数。"
        },
        {
          "name": "反比例函数中 $k$ 的几何意义与面积转化",
          "content": "过双曲线 $y=\\dfrac{k}{x}$ 上任意一点向 $x$ 轴作垂线，该点、垂足与原点围成的直角三角形面积为 $\\dfrac{1}{2}|k|$；因此双曲线上两点与原点围成的三角形面积，等于这两点向 $x$ 轴作垂线围成的直角梯形面积。"
        },
        {
          "name": "同高三角形的面积比",
          "content": "两个三角形共用一条底边所在直线且另一个顶点相同，则它们的高相等，面积的比等于底边的比。"
        }
      ],
      "keys": [
        {
          "q": "正比例函数 $y=3x\\ (x\\ge 0)$",
          "m": "点 $P$ 和点 $N$ 都在这条射线上，它们的纵坐标都是横坐标的 $3$ 倍。",
          "at": [
            [
              1,
              "$\\because$ 点 $P$ 在正比例函数 $y=3x$ 的图象上"
            ],
            [
              4,
              "$\\because$ 点 $N$ 在射线 $OP$ 上"
            ]
          ]
        },
        {
          "q": "点 $P$ 的纵坐标为 $6$",
          "m": "代入 $y=3x$ 求出点 $P$ 的横坐标，得到 $P(2,6)$。",
          "at": [
            [
              1,
              "代入 $y=6$，得 $3x=6$"
            ]
          ]
        },
        {
          "q": "点 $M$ 为双曲线上点 $P$ 右侧的一点",
          "m": "点 $M$ 在点 $P$ 右下方，横坐标大于 $2$、纵坐标小于 $6$，且横、纵坐标乘积等于 $12$。",
          "at": [
            [
              2,
              "点 $M$ 在点 $P$ 的右侧"
            ]
          ]
        },
        {
          "q": "$\\frac{PB}{BM}=\\frac{3}{2}$",
          "m": "可设 $PB=3n$，$BM=2n$（$n>0$），从而用 $n$ 表示出点 $M$ 的坐标。",
          "at": [
            [
              2,
              "设 $PB=3n$，$BM=2n$（$n>0$）"
            ]
          ]
        },
        {
          "q": "点 $N$ 是射线 $OP$ 上一点",
          "m": "射线 $OP$ 从 $O$ 出发经过 $P$ 无限延伸，所以点 $N$ 既可以在线段 $OP$ 上，也可以在 $OP$ 的延长线上。",
          "at": [
            [
              4,
              "点 $N$ 在射线 $OP$ 上有两种位置"
            ]
          ]
        },
        {
          "q": "$\\triangle PMN$ 的面积为 $3$",
          "m": "先求出 $\\triangle OPM$ 的面积，再用同高三角形面积比等于底边比求出 $PN$ 与 $OP$ 的比。",
          "at": [
            [
              4,
              "$\\because S_{\\triangle PMN}=3$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求点 $N$ 的坐标",
          "m": "分别按两种位置求出 $ON:OP$，再用相似求出点 $N$ 的横、纵坐标。"
        }
      ],
      "idea": "第（1）问先求交点 $P(2,6)$，再求 $k=12$；第（2）问设 $PB=3n$，$BM=2n$ 表示点 $M$ 的坐标代入双曲线求解；第（3）问过 $M$ 作 $MC\\perp x$ 轴先算出 $S_{\\triangle OPM}=9$，再由同高三角形面积比得 $PN=\\dfrac{1}{3}OP$，分点 $N$ 在线段 $OP$ 上和延长线上两种情况求出坐标。",
      "steps": [
        {
          "title": "（1）求点 $P$ 的坐标与反比例函数表达式",
          "work": [
            "$\\because$ 点 $P$ 在正比例函数 $y=3x$ 的图象上，且点 $P$ 的纵坐标为 $6$",
            "代入 $y=6$，得 $3x=6$",
            "$x=2$（两边都除以 $3$）",
            "$\\therefore$ 点 $P$ 的坐标为 $(2,6)$",
            "$\\because$ 点 $P(2,6)$ 在反比例函数 $y=\\dfrac{k}{x}$ 的图象上",
            "$\\therefore 6=\\dfrac{k}{2}$，解得 $k=12$",
            "$\\therefore$ 反比例函数的表达式为 $y=\\dfrac{12}{x}$（$x>0$）"
          ],
          "why": "先利用完全已知的正比例函数求出交点 $P$，就能确定双曲线中的 $k$。"
        },
        {
          "title": "（2）设参数表示点 $M$ 的坐标并求解",
          "work": [
            "$\\because PA\\perp x$ 轴，$MB\\perp AP$，且点 $M$ 在点 $P$ 的右侧（在第一象限双曲线上，$y$ 随 $x$ 的增大而减小）",
            "$\\therefore$ 点 $B$ 在线段 $AP$ 上（在点 $P$ 正下方），点 $M$ 在点 $B$ 正右侧",
            "由 $\\dfrac{PB}{BM}=\\dfrac{3}{2}$，设 $PB=3n$，$BM=2n$（$n>0$）",
            "$\\because P(2,6)$",
            "$\\therefore$ 点 $B$ 的坐标为 $(2,\\ 6-3n)$，点 $M$ 的坐标为 $(2+2n,\\ 6-3n)$",
            "$\\because$ 点 $M$ 在反比例函数 $y=\\dfrac{12}{x}$ 的图象上",
            "$\\therefore(2+2n)(6-3n)=12$（双曲线上点的横、纵坐标之积等于 $12$）",
            "$12-6n+12n-6n^2=12$（展开）",
            "$-6n^2+6n=0$（两边都减 $12$ 并合并同类项）",
            "$-6n(n-1)=0$（提公因式）",
            "$n_1=0$（$n>0$，舍去），$n_2=1$",
            "$\\therefore$ 点 $M$ 的横坐标为 $2+2\\times 1=4$，纵坐标为 $6-3\\times 1=3$",
            "$\\therefore$ 点 $M$ 的坐标为 $(4,3)$"
          ],
          "why": "利用已知比例设 $PB=3n$、$BM=2n$，就能直接用整式表示点 $M$ 的坐标，代入 $xy=12$ 避免分式方程。"
        },
        {
          "title": "（3）作红色虚线 $MC\\perp x$ 轴，求 $S_{\\triangle OPM}$",
          "work": [
            "连接 $OM$，过点 $M$ 作 $MC\\perp x$ 轴于点 $C$（图中红色虚线）",
            "$\\because P(2,6)$，$M(4,3)$",
            "$\\therefore A(2,0)$，$C(4,0)$，$OA=2$，$PA=6$，$OC=4$，$MC=3$，$AC=4-2=2$",
            "$S_{\\triangle OAP}=\\dfrac{1}{2}\\times OA\\times PA=\\dfrac{1}{2}\\times 2\\times 6=6$",
            "$S_{\\text{梯形}APMC}=\\dfrac{1}{2}\\times(PA+MC)\\times AC=\\dfrac{1}{2}\\times(6+3)\\times 2=9$",
            "$S_{\\triangle OMC}=\\dfrac{1}{2}\\times OC\\times MC=\\dfrac{1}{2}\\times 4\\times 3=6$",
            "$\\therefore S_{\\triangle OPM}=S_{\\triangle OAP}+S_{\\text{梯形}APMC}-S_{\\triangle OMC}=6+9-6=9$（图中橙色区域）"
          ],
          "why": "$\\triangle PMN$ 和 $\\triangle OPM$ 的底边 $PN$、$OP$ 在同一条射线 $OP$ 上且共用顶点 $M$，先算出 $S_{\\triangle OPM}$ 就能直接把面积转化为线段比。"
        },
        {
          "title": "（3）用同高面积比分两种情况求点 $N$ 的坐标",
          "work": [
            "$\\because$ 点 $N$ 在射线 $OP$ 上，$\\triangle PMN$ 与 $\\triangle OPM$ 分别以 $PN$ 和 $OP$ 为底边时，高都是点 $M$ 到直线 $OP$ 的距离",
            "$\\therefore\\dfrac{S_{\\triangle PMN}}{S_{\\triangle OPM}}=\\dfrac{PN}{OP}$（同高的两个三角形，面积的比等于底的比）",
            "$\\because S_{\\triangle PMN}=3$，$S_{\\triangle OPM}=9$",
            "$\\therefore\\dfrac{PN}{OP}=\\dfrac{3}{9}=\\dfrac{1}{3}$，即 $PN=\\dfrac{1}{3}OP$",
            "点 $N$ 在射线 $OP$ 上有两种位置：",
            "① 当点 $N$ 在线段 $OP$ 上时（图中蓝色点 $N_1$ 及蓝色虚线 $MN_1$）：",
            "$ON_1=OP-PN_1=\\dfrac{2}{3}OP$",
            "过点 $N_1$ 作 $N_1H_1\\perp x$ 轴于点 $H_1$，则 $N_1H_1\\parallel PA$，$\\angle ON_1H_1=\\angle OPA$（两直线平行，同位角相等），$\\angle OH_1N_1=\\angle OAP=90^\\circ$，所以 $\\triangle ON_1H_1\\sim\\triangle OPA$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{OH_1}{OA}=\\dfrac{N_1H_1}{PA}=\\dfrac{ON_1}{OP}=\\dfrac{2}{3}$（相似三角形的对应边成比例）",
            "$\\therefore OH_1=\\dfrac{2}{3}\\times 2=\\dfrac{4}{3}$，$N_1H_1=\\dfrac{2}{3}\\times 6=4$；因为点 $N_1$ 在第一象限，得 $N_1\\left(\\dfrac{4}{3},4\\right)$",
            "② 当点 $N$ 在 $OP$ 的延长线上时（图中绿色点 $N_2$ 及绿色虚线 $MN_2$）：",
            "$ON_2=OP+PN_2=\\dfrac{4}{3}OP$",
            "过点 $N_2$ 作 $N_2H_2\\perp x$ 轴于点 $H_2$，则 $N_2H_2\\parallel PA$，$\\angle ON_2H_2=\\angle OPA$（两直线平行，同位角相等），$\\angle OH_2N_2=\\angle OAP=90^\\circ$，所以 $\\triangle ON_2H_2\\sim\\triangle OPA$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{OH_2}{OA}=\\dfrac{N_2H_2}{PA}=\\dfrac{ON_2}{OP}=\\dfrac{4}{3}$（相似三角形的对应边成比例）",
            "$\\therefore OH_2=\\dfrac{4}{3}\\times 2=\\dfrac{8}{3}$，$N_2H_2=\\dfrac{4}{3}\\times 6=8$；因为点 $N_2$ 在第一象限，得 $N_2\\left(\\dfrac{8}{3},8\\right)$",
            "综上，点 $N$ 的坐标为 $\\left(\\dfrac{4}{3},4\\right)$ 或 $\\left(\\dfrac{8}{3},8\\right)$"
          ],
          "why": "点 $N$ 在射线 $OP$ 上可以在点 $P$ 的左下侧，也可以在点 $P$ 的右上侧，距离点 $P$ 都是 $\\dfrac{1}{3}OP$，两种位置都会围出面积为 $3$ 的三角形。"
        }
      ],
      "crux": 3,
      "end": [
        4,
        "$\\left(\\dfrac{4}{3},4\\right)$ 或 $\\left(\\dfrac{8}{3},8\\right)$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 390 526.8\"><polygon points=\"53.31,463.71 151.03,170.57 248.74,317.14\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><line x1=\"24\" y1=\"463.71\" x2=\"366\" y2=\"463.71\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"53.31\" y1=\"502.8\" x2=\"53.31\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M366,463.71 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M53.31,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"53.31\" y1=\"463.71\" x2=\"197.44\" y2=\"31.33\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"120.74,38.87 122.18,47.76 123.62,56.29 125.06,64.47 126.5,72.34 127.94,79.89 129.38,87.17 130.83,94.17 132.27,100.91 133.71,107.42 135.15,113.69 136.59,119.75 138.03,125.6 139.47,131.26 140.92,136.73 142.36,142.02 143.8,147.15 145.24,152.11 146.68,156.92 148.12,161.58 149.56,166.11 151,170.5 152.45,174.76 153.89,178.9 155.33,182.93 156.77,186.84 158.21,190.64 159.65,194.34 161.09,197.95 162.53,201.45 163.98,204.87 165.42,208.2 166.86,211.44 168.3,214.6 169.74,217.69 171.18,220.69 172.62,223.63 174.06,226.5 175.51,229.29 176.95,232.03 178.39,234.7 179.83,237.31 181.27,239.86 182.71,242.35 184.15,244.79 185.59,247.17 187.04,249.51 188.48,251.79 189.92,254.03 191.36,256.22 192.8,258.36 194.24,260.46 195.68,262.52 197.13,264.53 198.57,266.51 200.01,268.45 201.45,270.35 202.89,272.21 204.33,274.04 205.77,275.83 207.21,277.59 208.66,279.32 210.1,281.01 211.54,282.68 212.98,284.31 214.42,285.92 215.86,287.49 217.3,289.04 218.74,290.56 220.19,292.06 221.63,293.53 223.07,294.97 224.51,296.4 225.95,297.79 227.39,299.17 228.83,300.52 230.27,301.85 231.72,303.15 233.16,304.44 234.6,305.71 236.04,306.95 237.48,308.18 238.92,309.39 240.36,310.58 241.81,311.75 243.25,312.9 244.69,314.04 246.13,315.16 247.57,316.26 249.01,317.34 250.45,318.41 251.89,319.47 253.34,320.51 254.78,321.53 256.22,322.54 257.66,323.54 259.1,324.52 260.54,325.49 261.98,326.44 263.42,327.38 264.87,328.31 266.31,329.23 267.75,330.13 269.19,331.03 270.63,331.91 272.07,332.77 273.51,333.63 274.95,334.48 276.4,335.31 277.84,336.14 279.28,336.95 280.72,337.75 282.16,338.55 283.6,339.33 285.04,340.1 286.48,340.87 287.93,341.62 289.37,342.37 290.81,343.1 292.25,343.83 293.69,344.55 295.13,345.26 296.57,345.96 298.02,346.66 299.46,347.34 300.9,348.02 302.34,348.69 303.78,349.35 305.22,350 306.66,350.65 308.1,351.29 309.55,351.92 310.99,352.55 312.43,353.17 313.87,353.78 315.31,354.38 316.75,354.98 318.19,355.57 319.63,356.16 321.08,356.74 322.52,357.31 323.96,357.88 325.4,358.44 326.84,358.99 328.28,359.54 329.72,360.08 331.16,360.62 332.61,361.15 334.05,361.68 335.49,362.2 336.93,362.72 338.37,363.23 339.81,363.73 341.25,364.23 342.7,364.73 344.14,365.22 345.58,365.71 347.02,366.19 348.46,366.66 349.9,367.13 351.34,367.6\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"151.03\" y1=\"170.57\" x2=\"151.03\" y2=\"463.71\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"248.74\" y1=\"317.14\" x2=\"151.03\" y2=\"317.14\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"151.03\" y1=\"170.57\" x2=\"248.74\" y2=\"317.14\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"248.74\" y1=\"317.14\" x2=\"248.74\" y2=\"463.71\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"53.31\" y1=\"463.71\" x2=\"248.74\" y2=\"317.14\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"248.74\" y1=\"317.14\" x2=\"118.46\" y2=\"268.29\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"248.74\" y1=\"317.14\" x2=\"183.6\" y2=\"72.86\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"362\" y=\"481.71\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"61.31\" y=\"30\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"37.31\" y=\"479.71\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"151.03,455.71 143.03,455.71 143.03,463.71\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"151.03,309.14 159.03,309.14 159.03,317.14\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"248.74,455.71 240.74,455.71 240.74,463.71\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"151.03\" cy=\"170.57\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"133.03\" y=\"166.57\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text><circle cx=\"151.03\" cy=\"463.71\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"147.03\" y=\"481.71\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"151.03\" cy=\"317.14\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"134.03\" y=\"323.14\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"248.74\" cy=\"317.14\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"256.74\" y=\"315.14\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><circle cx=\"248.74\" cy=\"463.71\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"244.74\" y=\"481.71\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">C</text><circle cx=\"118.46\" cy=\"268.29\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"94.46\" y=\"266.29\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">N<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"183.6\" cy=\"72.86\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"159.6\" y=\"70.86\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">N<tspan font-size=\"11\" dy=\"4\">2</tspan></text></svg>",
          "caption": "作 $MC\\perp x$ 轴算出 $S_{\\triangle OPM}=9$，再由 $PN=\\dfrac{1}{3}OP$ 确定点 $N_1$ 与 $N_2$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助线 $MC\\perp x$ 轴及 $OM$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "面积为 $9$ 的 $\\triangle OPM$"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "情况①：在线段 $OP$ 上的点 $N_1\\left(\\dfrac{4}{3},4\\right)$ 与线段 $MN_1$"
            },
            {
              "color": "#16a34a",
              "style": "dash",
              "label": "情况②：在 $OP$ 延长线上的点 $N_2\\left(\\dfrac{8}{3},8\\right)$ 与线段 $MN_2$"
            }
          ]
        }
      ],
      "check": "用直线 $PM$ 验证第（3）问：直线 $PM$ 过 $(2,6)$ 和 $(4,3)$，表达式为 $y=-\\dfrac{3}{2}x+9$。当 $x=\\dfrac{4}{3}$ 时，直线 $PM$ 上点的纵坐标为 $7$，与 $N_1\\left(\\dfrac{4}{3},4\\right)$ 的铅垂距离为 $3$，$S_{\\triangle PMN_1}=\\dfrac{1}{2}\\times 3\\times(4-2)=3$；当 $x=\\dfrac{8}{3}$ 时，直线 $PM$ 上点的纵坐标为 $5$，与 $N_2\\left(\\dfrac{8}{3},8\\right)$ 的铅垂距离为 $3$，$S_{\\triangle PMN_2}=\\dfrac{1}{2}\\times 3\\times(4-2)=3$，全部正确。",
      "pitfalls": [
        "第（3）问看到“射线 $OP$”只考虑了在线段 $OP$ 内部的点 $N_1$，漏掉了在 $OP$ 延长线上的点 $N_2$。"
      ],
      "summary": "反比例函数综合求面积定动点：利用“双曲线三角形等于直角梯形”速算面积，再借同高面积比化为线段比，注意射线上的点有内、外两种位置。"
    },
    "25": {
      "answer": "（1）$DE=CF$；（2）$\\dfrac{3}{4}$；（3）$\\dfrac{12}{25}$；（4）$3\\sqrt{73}$",
      "knowledge": [
        {
          "name": "四边形内互相垂直线段的“十字架”模型",
          "content": "在正方形或矩形中，若两条分别连接对边（或邻边）的线段互相垂直，通过作垂线把斜线段放入两个直角三角形，由“同角的余角相等”可证两三角形全等或相似，从而把两条斜线段的比转化为邻边之比。"
        },
        {
          "name": "折叠的轴对称性质",
          "content": "图形沿折痕翻折时，折痕垂直平分任意一对对应点的连线，且折叠前后的对应边、对应角都相等。"
        },
        {
          "name": "轴对称求两条线段和的最小值（将军饮马模型）",
          "content": "求直线同侧两定点到直线上动点的距离之和 $AG+BG$ 的最小值时，作其中一个定点关于该直线的对称点 $B'$，连接 $AB'$，依据“两点之间线段最短”得最小值为 $AB'$。"
        }
      ],
      "keys": [
        {
          "q": "正方形 $ABCD$",
          "m": "邻边相等且四个角都是直角，配合垂直线段可证 $\\triangle DAE\\cong\\triangle CDF$。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是正方形"
            ]
          ]
        },
        {
          "q": "在矩形 $ABCD$ 中，$AD=4$，$CD=3$",
          "m": "过点 $E$ 作 $EH\\perp BC$ 后有 $EH=AB=CD=3$，证 $\\triangle EHF\\sim\\triangle DAG$ 即可把 $\\dfrac{EF}{DG}$ 化成 $\\dfrac{EH}{DA}=\\dfrac{3}{4}$。",
          "at": [
            [
              2,
              "$\\because$ 四边形 $ABCD$ 是矩形，$AD=4$，$CD=3$"
            ]
          ]
        },
        {
          "q": "$\\angle ACB=90^\\circ$，$AC=3$，$BC=4$",
          "m": "由勾股定理得 $AB=5$，由直角三角形面积法可算出高 $CH=\\dfrac{12}{5}$，再证 $\\triangle CHE\\sim\\triangle BAF$。",
          "at": [
            [
              3,
              "$\\because\\angle ACB=90^\\circ$，$AC=3$，$BC=4$"
            ]
          ]
        },
        {
          "q": "将四边形 $ABFE$ 沿 $EF$ 翻折，点 $B$ 的对应点 $G$ 恰好落在 $CD$ 上，点 $A$ 的对应点是点 $H$",
          "m": "翻折后 $EF$ 垂直平分 $BG$，得到 $EF\\perp BG$（由此用第（2）问模型得 $4EF=3BG$），并且由全等可得 $BH=AG$。",
          "at": [
            [
              4,
              "$\\because$ 四边形 $ABFE$ 沿 $EF$ 翻折，点 $B$ 的对应点是点 $G$"
            ],
            [
              5,
              "由翻折的性质得 $AB=HG$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$3BH+4EF$ 的最小值",
          "m": "转化为 $3(AG+BG)$ 后，作点 $B$ 关于直线 $CD$ 的对称点 $B'$ 求最短线段 $AB'$。"
        }
      ],
      "idea": "前三个小问层层递进，都是把互相垂直的两条线段放进两个直角三角形里，用“同角的余角相等”证全等或相似，求出两线段之比；第（4）问利用翻折得到 $EF\\perp BG$ 从而把 $4EF$ 换成 $3BG$，再证 $BH=AG$，把 $3BH+4EF$ 转化为 $3(AG+BG)$，最后用轴对称（将军饮马）求出最小值。",
      "steps": [
        {
          "title": "（1）证 $\\triangle DAE\\cong\\triangle CDF$ 得 $DE=CF$",
          "work": [
            "设 $DE$ 与 $CF$ 相交于点 $O$",
            "$\\because$ 四边形 $ABCD$ 是正方形",
            "$\\therefore AD=CD$，$\\angle DAE=\\angle CDF=90^\\circ$（正方形四条边相等，四个角都是直角）",
            "$\\because DE\\perp CF$",
            "$\\therefore\\angle DOF=90^\\circ$，从而在 $\\mathrm{Rt}\\triangle DOF$ 中 $\\angle ADE+\\angle DFC=90^\\circ$（直角三角形的两个锐角互余）",
            "又在 $\\mathrm{Rt}\\triangle CDF$ 中，$\\angle DCF+\\angle DFC=90^\\circ$",
            "$\\therefore\\angle ADE=\\angle DCF$（同角的余角相等）",
            "在 $\\triangle DAE$ 和 $\\triangle CDF$ 中，$\\angle DAE=\\angle CDF=90^\\circ$，$AD=CD$，$\\angle ADE=\\angle DCF$",
            "$\\therefore\\triangle DAE\\cong\\triangle CDF$（ASA）",
            "$\\therefore DE=CF$（全等三角形的对应边相等）"
          ],
          "why": "两条垂直线段分别作为两个直角三角形的斜边，借“同角的余角相等”找出一组等锐角就能证全等。"
        },
        {
          "title": "（2）作红色虚线 $EH\\perp BC$，证 $\\triangle EHF\\sim\\triangle DAG$ 求 $\\dfrac{EF}{DG}$",
          "work": [
            "过点 $E$ 作 $EH\\perp BC$ 于点 $H$（图解 1 左图红色虚线），设 $EF$ 与 $DG$ 交于点 $O$",
            "$\\because$ 四边形 $ABCD$ 是矩形，$AD=4$，$CD=3$",
            "$\\therefore\\angle DAG=\\angle B=\\angle C=90^\\circ$，$AB=CD=3$，$AD\\parallel BC$（矩形的四个角都是直角，对边平行且相等）",
            "$\\because EH\\perp BC$，$AD\\parallel BC$",
            "$\\therefore\\angle EHB=\\angle EHF=90^\\circ$，$EH\\perp AD$，四边形 $ABHE$ 是矩形（有三个角是直角的四边形是矩形）",
            "$\\therefore EH=AB=3$，$\\angle DEH=90^\\circ$（矩形的对边相等，四个角都是直角）",
            "$\\therefore\\angle FED+\\angle FEH=90^\\circ$",
            "$\\because EF\\perp DG$",
            "$\\therefore\\angle EOD=90^\\circ$，在 $\\mathrm{Rt}\\triangle EOD$ 中 $\\angle FED+\\angle GDA=90^\\circ$（直角三角形的两个锐角互余）",
            "$\\therefore\\angle FEH=\\angle GDA$（同角的余角相等）",
            "在 $\\triangle EHF$ 和 $\\triangle DAG$ 中，$\\angle EHF=\\angle DAG=90^\\circ$，$\\angle FEH=\\angle GDA$",
            "$\\therefore\\triangle EHF\\sim\\triangle DAG$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{EF}{DG}=\\dfrac{EH}{DA}=\\dfrac{3}{4}$（相似三角形的对应边成比例）"
          ],
          "why": "线段 $EF$ 两端都不在矩形顶点上，过点 $E$ 向对边作垂线就能给 $EF$ 配出一条长度等于 $AB$ 的直角边 $EH$，把 $\\triangle EHF$ 与 $\\triangle DAG$ 构成相似模型。"
        },
        {
          "title": "（3）作红色虚线 $CH\\perp AB$，证 $\\triangle CHE\\sim\\triangle BAF$ 求 $\\dfrac{CE}{BF}$",
          "work": [
            "过点 $C$ 作 $CH\\perp AB$ 于点 $H$（图解 1 右图红色虚线），设 $CE$ 与 $BF$ 交于点 $O$",
            "$\\because\\angle ACB=90^\\circ$，$AC=3$，$BC=4$",
            "$\\therefore AB=\\sqrt{AC^2+BC^2}=\\sqrt{3^2+4^2}=5$（勾股定理）",
            "由 $S_{\\triangle ACB}=\\dfrac{1}{2}AC\\cdot BC=\\dfrac{1}{2}AB\\cdot CH$，得 $3\\times 4=5\\cdot CH$",
            "$\\therefore CH=\\dfrac{12}{5}$",
            "$\\because CE\\perp BF$",
            "$\\therefore\\angle BOE=90^\\circ$，在 $\\mathrm{Rt}\\triangle BOE$ 中 $\\angle ABF+\\angle CEH=90^\\circ$（直角三角形的两个锐角互余）",
            "又在 $\\mathrm{Rt}\\triangle CHE$ 中，$\\angle CHE=90^\\circ$，$\\angle ECH+\\angle CEH=90^\\circ$",
            "$\\therefore\\angle ECH=\\angle ABF$（同角的余角相等）",
            "在 $\\triangle CHE$ 和 $\\triangle BAF$ 中，$\\angle CHE=\\angle BAF=90^\\circ$，$\\angle ECH=\\angle ABF$",
            "$\\therefore\\triangle CHE\\sim\\triangle BAF$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{CE}{BF}=\\dfrac{CH}{BA}=\\dfrac{\\dfrac{12}{5}}{5}=\\dfrac{12}{25}$（相似三角形的对应边成比例）"
          ],
          "why": "沿用第（2）问的思路，过点 $C$ 作 $CH\\perp AB$ 给斜线段 $CE$ 配出直角边 $CH$，就能让 $\\triangle CHE$ 与 $\\triangle BAF$ 相似。"
        },
        {
          "title": "（4）连接 $BG$ 并作 $EM\\perp BC$，把 $4EF$ 转化为 $3BG$",
          "work": [
            "连接 $BG$（图解 2 中红色虚线），过点 $E$ 作 $EM\\perp BC$ 于点 $M$（图解 2 中绿色虚线）",
            "$\\because$ 四边形 $ABFE$ 沿 $EF$ 翻折，点 $B$ 的对应点是点 $G$",
            "$\\therefore EF\\perp BG$（折叠时折痕垂直平分对应点的连线）",
            "与第（2）问完全相同的推理：在矩形 $ABCD$ 中，$EM=AB=3$，$BC=4$，$\\angle EMF=\\angle BCG=90^\\circ$",
            "设 $EF$ 与 $BG$ 交于点 $O$，在 $\\mathrm{Rt}\\triangle EMF$ 中 $\\angle MEF+\\angle MFE=90^\\circ$，在 $\\mathrm{Rt}\\triangle OBF$ 中 $\\angle GBC+\\angle MFE=90^\\circ$（直角三角形的两个锐角互余）",
            "$\\therefore\\angle MEF=\\angle GBC$（同角的余角相等）",
            "$\\therefore\\triangle EMF\\sim\\triangle BCG$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{EF}{BG}=\\dfrac{EM}{BC}=\\dfrac{3}{4}$（相似三角形的对应边成比例）",
            "$\\therefore 4EF=3BG$（交叉相乘）"
          ],
          "why": "系数 $3$ 和 $4$ 正好是矩形的两边长 $AB=3$ 和 $BC=4$，由翻折藏着的垂直关系 $EF\\perp BG$，立刻套用第（2）问的结论把 $4EF$ 换成 $3BG$。"
        },
        {
          "title": "（4）证明 $BH=AG$，把所求式子转化为 $3(AG+BG)$",
          "work": [
            "连接 $AG$，由翻折的性质得 $AB=HG$，$BF=GF$，$\\angle HGF=\\angle ABF=90^\\circ$",
            "$\\because BF=GF$",
            "$\\therefore\\angle FBG=\\angle FGB$（等边对等角）",
            "$\\therefore 90^\\circ-\\angle FBG=90^\\circ-\\angle FGB$，即 $\\angle ABG=\\angle HGB$（等角的余角相等）",
            "在 $\\triangle ABG$ 和 $\\triangle HGB$ 中，$AB=HG$，$\\angle ABG=\\angle HGB$，$BG=GB$（公共边）",
            "$\\therefore\\triangle ABG\\cong\\triangle HGB$（SAS）",
            "$\\therefore AG=BH$（全等三角形的对应边相等）",
            "$\\therefore 3BH+4EF=3AG+3BG=3(AG+BG)$"
          ],
          "why": "点 $H$ 和点 $G$ 都在动，不易直接求 $BH$；证出 $BH=AG$ 后，两条线段都连向同一个在定线段 $CD$ 上运动的动点 $G$，问题瞬间变成求 $AG+BG$ 的最小值。"
        },
        {
          "title": "（4）作点 $B$ 关于 $CD$ 的对称点 $B'$，求 $3(AG+BG)$ 的最小值",
          "work": [
            "延长 $BC$ 至点 $B'$，使 $CB'=BC=4$，连接 $AB'$（图解 2 中蓝色虚线）",
            "$\\because CD\\perp BB'$ 且 $CB=CB'$",
            "$\\therefore CD$ 是线段 $BB'$ 的垂直平分线，点 $B'$ 是点 $B$ 关于直线 $CD$ 的对称点（线段垂直平分线的定义）",
            "$\\therefore BG=B'G$（线段垂直平分线上的点到这条线段两个端点的距离相等）",
            "$\\therefore AG+BG=AG+B'G\\ge AB'$（两点之间线段最短）",
            "当点 $G$ 落在 $AB'$ 与 $CD$ 的交点处（因为 $CD\\parallel AB$ 且 $C$ 是 $BB'$ 的中点，$CG$ 是 $\\triangle ABB'$ 的中位线，所以 $CG=\\dfrac{1}{2}AB=\\dfrac{3}{2}$，即点 $G$ 为 $CD$ 的中点）时，$AG+BG$ 取得最小值 $AB'$",
            "在 $\\mathrm{Rt}\\triangle ABB'$ 中，$\\angle ABB'=90^\\circ$，$AB=3$，$BB'=BC+CB'=4+4=8$",
            "$\\therefore AB'=\\sqrt{AB^2+BB'^2}=\\sqrt{3^2+8^2}=\\sqrt{9+64}=\\sqrt{73}$（勾股定理）",
            "$\\therefore 3BH+4EF=3(AG+BG)$ 的最小值为 $3\\sqrt{73}$"
          ],
          "why": "点 $A$，$B$ 在直线 $CD$ 的同一侧，作点 $B$ 的对称点 $B'$ 就把折线 $AG+BG$ 拉直为线段 $AB'$，用勾股定理直接求出最小值。"
        }
      ],
      "crux": 5,
      "end": [
        6,
        "最小值为 $3\\sqrt{73}$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 460 212.73\"><polygon points=\"83.64,41.82 83.64,150.91 124.55,150.91\" fill=\"#f59e0b\" fill-opacity=\"0.18\" stroke=\"none\"/><polygon points=\"185.45,41.82 40,41.82 40,96.36\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"301.82,63.64 301.82,150.91 280,150.91\" fill=\"#f59e0b\" fill-opacity=\"0.2\" stroke=\"none\"/><polygon points=\"418.18,150.91 236.36,150.91 236.36,105.45\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"40,41.82 40,150.91 185.45,150.91 185.45,41.82\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"185.45\" y1=\"41.82\" x2=\"40\" y2=\"96.36\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"83.64\" y1=\"41.82\" x2=\"124.55\" y2=\"150.91\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"83.64\" y1=\"41.82\" x2=\"83.64\" y2=\"150.91\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"236.36,150.91 418.18,150.91 301.82,63.64 236.36,74.55\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"236.36\" y1=\"150.91\" x2=\"301.82\" y2=\"63.64\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"301.82\" y1=\"63.64\" x2=\"280\" y2=\"150.91\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"418.18\" y1=\"150.91\" x2=\"236.36\" y2=\"105.45\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"301.82\" y1=\"63.64\" x2=\"301.82\" y2=\"150.91\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"83.64,143.91 90.64,143.91 90.64,150.91\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"47,41.82 47,48.82 40,48.82\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"102.74,72.83 105.2,79.39 98.65,81.85\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"40\" cy=\"41.82\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"26\" y=\"37.82\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">A</text><circle cx=\"40\" cy=\"150.91\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"26\" y=\"163.91\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">B</text><circle cx=\"185.45\" cy=\"150.91\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"190.45\" y=\"163.91\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">C</text><circle cx=\"185.45\" cy=\"41.82\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"190.45\" y=\"37.82\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">D</text><circle cx=\"40\" cy=\"96.36\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"25\" y=\"100.36\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">G</text><circle cx=\"83.64\" cy=\"41.82\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"79.64\" y=\"33.82\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">E</text><circle cx=\"124.55\" cy=\"150.91\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"121.55\" y=\"165.91\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">F</text><circle cx=\"83.64\" cy=\"150.91\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"78.64\" y=\"165.91\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\">H</text><text x=\"100.73\" y=\"185.45\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">图 2</text><polyline points=\"301.82,143.91 308.82,143.91 308.82,150.91\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"236.36,143.91 243.36,143.91 243.36,150.91\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"297.62,69.24 303.22,73.44 307.42,67.84\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"289.83,111.6 296.62,113.3 294.92,120.09\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"236.36\" cy=\"150.91\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"222.36\" y=\"163.91\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">A</text><circle cx=\"418.18\" cy=\"150.91\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"423.18\" y=\"163.91\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">B</text><circle cx=\"301.82\" cy=\"63.64\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"297.82\" y=\"54.64\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">C</text><circle cx=\"236.36\" cy=\"74.55\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"222.36\" y=\"70.55\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">D</text><circle cx=\"236.36\" cy=\"105.45\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"222.36\" y=\"109.45\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">F</text><circle cx=\"280\" cy=\"150.91\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"271\" y=\"165.91\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">E</text><circle cx=\"301.82\" cy=\"150.91\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"302.82\" y=\"165.91\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\">H</text><text x=\"315.27\" y=\"185.45\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">图 3</text></svg>",
          "caption": "图解 1：第（2）问作 $EH\\perp BC$ 证 $\\triangle EHF\\sim\\triangle DAG$（左），第（3）问作 $CH\\perp AB$ 证 $\\triangle CHE\\sim\\triangle BAF$（右）",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助垂线 $EH\\perp BC$（图 2）与 $CH\\perp AB$（图 3）"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "构造出的直角三角形 $\\triangle EHF$ 与 $\\triangle CHE$"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "对应的相似直角三角形 $\\triangle DAG$ 与 $\\triangle BAF$"
            }
          ]
        },
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 450 266.29\"><polygon points=\"99.92,82.35 99.92,212.03 148.54,212.03\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"49.94,212.03 222.84,212.03 222.84,147.19\" fill=\"#f59e0b\" fill-opacity=\"0.12\" stroke=\"none\"/><polygon points=\"49.94,82.35 49.94,212.03 222.84,212.03 222.84,82.35\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"49.94\" y1=\"212.03\" x2=\"137.57\" y2=\"49.49\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"99.92\" y1=\"82.35\" x2=\"148.54\" y2=\"212.03\" stroke=\"#1f2937\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"99.92\" y1=\"82.35\" x2=\"137.57\" y2=\"49.49\" stroke=\"#9ca3af\" stroke-width=\"1.4\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"137.57\" y1=\"49.49\" x2=\"222.84\" y2=\"147.19\" stroke=\"#9ca3af\" stroke-width=\"1.4\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"222.84\" y1=\"147.19\" x2=\"148.54\" y2=\"212.03\" stroke=\"#9ca3af\" stroke-width=\"1.4\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"99.92\" y1=\"82.35\" x2=\"99.92\" y2=\"212.03\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"49.94\" y1=\"212.03\" x2=\"222.84\" y2=\"147.19\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"222.84\" y1=\"212.03\" x2=\"395.74\" y2=\"212.03\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"49.94\" y1=\"82.35\" x2=\"395.74\" y2=\"212.03\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"99.92,204.03 107.92,204.03 107.92,212.03\" stroke=\"#16a34a\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"133.58,172.12 141.07,169.31 143.88,176.8\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"49.94\" cy=\"82.35\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"33.94\" y=\"78.35\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"49.94\" cy=\"212.03\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"33.94\" y=\"226.03\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"222.84\" cy=\"212.03\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"218.84\" y=\"229.03\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"222.84\" cy=\"82.35\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"228.84\" y=\"76.35\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"99.92\" cy=\"82.35\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"87.92\" y=\"72.35\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"148.54\" cy=\"212.03\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"145.54\" y=\"229.03\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"99.92\" cy=\"212.03\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"93.92\" y=\"229.03\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">M</text><circle cx=\"222.84\" cy=\"147.19\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"231.84\" y=\"143.19\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><circle cx=\"137.57\" cy=\"49.49\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"143.57\" y=\"43.49\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">H</text><circle cx=\"395.74\" cy=\"212.03\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"401.74\" y=\"226.03\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">B'</text></svg>",
          "caption": "图解 2：第（4）问中 $4EF=3BG$、$BH=AG$，当 $A$，$G$，$B'$ 共线时 $AG+BG$ 取最小值 $AB'$",
          "legend": [
            {
              "color": "#16a34a",
              "style": "dash",
              "label": "垂线 $EM\\perp BC$，用于证 $\\triangle EMF\\sim\\triangle BCG$"
            },
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "对称点连线 $BG$（$BG\\perp EF$ 且 $BG=B'G$）"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "对称点 $B'$ 延长线 $CB'$ 及最短路径直线段 $AB'$（过点 $G$）"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "相似的 $\\triangle EMF$ 与 $\\triangle BCG$（相似比 $3:4$）"
            }
          ]
        }
      ],
      "check": "当 $G$ 取 $CD$ 中点（$CG=1.5$）时，在 $\\mathrm{Rt}\\triangle BCG$ 中算出 $BG=\\sqrt{4^2+1.5^2}=\\dfrac{\\sqrt{73}}{2}$，在 $\\mathrm{Rt}\\triangle ADG$ 中算出 $AG=\\sqrt{4^2+1.5^2}=\\dfrac{\\sqrt{73}}{2}$，由第 5 步已证 $BH=AG=\\dfrac{\\sqrt{73}}{2}$，且 $EF=\\dfrac{3}{4}BG=\\dfrac{3\\sqrt{73}}{8}$，代入得 $3BH+4EF=\\dfrac{3\\sqrt{73}}{2}+\\dfrac{3\\sqrt{73}}{2}=3\\sqrt{73}$；再在 $\\mathrm{Rt}\\triangle FCG$ 中由 $GF^2=FC^2+CG^2$ 及 $GF=BF$ 得 $BF^2=(4-BF)^2+1.5^2$，解得 $BF=GF=\\dfrac{73}{32}<4$，由 $\\triangle EMF\\sim\\triangle BCG$ 得 $MF=\\dfrac{3}{4}CG=\\dfrac{9}{8}$，故 $AE=BM=BF-MF=\\dfrac{37}{32}<4$，点 $E$，$F$ 确在边 $AD$，$BC$ 上，最小值可以取到。",
      "pitfalls": [
        "第（3）问求出 $CH=\\dfrac{12}{5}$ 后，错把 $\\dfrac{CE}{BF}$ 算成 $\\dfrac{CH}{AC}=\\dfrac{4}{5}$ 或 $\\dfrac{CH}{BC}=\\dfrac{3}{5}$。$\\triangle CHE\\sim\\triangle BAF$ 中与 $CH$ 对应的是 $BA=5$，不是 $AC$ 或 $BC$。",
        "第（4）问把 $4EF=3BG$ 写反成 $3EF=4BG$，或者把 $BB'$ 错算成 $4$ 而不是 $8$，都会算错最小值。"
      ],
      "summary": "压轴探究题要顺着前几问搭好的台阶往下走：把第（2）问的“矩形垂直线段比等于邻边比”迁移到翻折的垂直关系里，再用对称性转成“将军饮马”求最小值。"
    }
  }
};
