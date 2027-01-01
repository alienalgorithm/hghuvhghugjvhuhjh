/* 2025 年 9 月济南市天桥区泺口实验学校九年级（上）月考数学 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-9-math-a-luokou-sep-2025"] = {
  "q": {
    "1": {
      "answer": "D",
      "knowledge": [
        {
          "name": "成比例线段",
          "content": "四条线段按从小到大的顺序排成 $a$，$b$，$c$，$d$ 后，若满足 $\\dfrac{a}{b}=\\dfrac{c}{d}$，也就是最短线段与最长线段的乘积等于中间两条线段的乘积（$ad=bc$），那么这四条线段是成比例线段。判断四条线段能否成比例时用。"
        }
      ],
      "keys": [
        {
          "q": "四组线段",
          "m": "题目没有固定四条线段的先后顺序，把每组线段按从小到大排好后再检验。",
          "at": [
            [
              1,
              "按从小到大排列"
            ]
          ]
        },
        {
          "goal": true,
          "q": "是成比例线段",
          "m": "找出满足“最小数乘最大数等于中间两数之积”的那一组。"
        }
      ],
      "idea": "把每组的四条线段按从小到大排列，分别算出“首尾两数之积”和“中间两数之积”，两个积相等的就是成比例线段。",
      "steps": [
        {
          "title": "排序并检验首尾之积与中间两数之积",
          "work": [
            "把 D 项的四条线段按从小到大排列：$8\\text{ cm}$，$10\\text{ cm}$，$12\\text{ cm}$，$15\\text{ cm}$",
            "首尾两数之积：$8\\times15=120$",
            "中间两数之积：$10\\times12=120$",
            "$\\because 8\\times15=10\\times12$（且按题目原顺序也有 $\\dfrac{12}{8}=\\dfrac{15}{10}=\\dfrac{3}{2}$）",
            "$\\therefore$ D 项的四条线段是成比例线段"
          ],
          "why": "直接拿四条线段试各种比例很慢，按从小到大排好后只算两组乘积，一次就能判断。"
        }
      ],
      "end": [
        1,
        "$\\therefore$ D 项的四条线段是成比例线段"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "排好顺序是 $5$，$6$，$7$，$8$，首尾之积 $5\\times8=40$，中间两数之积 $6\\times7=42$，两个积不相等；容易把相邻两数的差都等于 $1$ 误当成成比例。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "排好顺序是 $2$，$3$，$5$，$6$，首尾之积 $2\\times6=12$，中间两数之积 $3\\times5=15$，两个积不相等。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "排好顺序是 $2$，$4$，$6$，$8$，首尾之积 $2\\times8=16$，中间两数之积 $4\\times6=24$，两个积不相等；相邻两数每次加 $2$ 也不是成比例。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "排好顺序后 $8\\times15=10\\times12=120$，四条线段成比例。"
        }
      ],
      "pitfalls": [
        "把“相邻两数相差一样”（比如 $2$，$4$，$6$，$8$）当成“成比例”，成比例看的是比值（商）相等，不是差相等。"
      ],
      "summary": "判断四条线段是否成比例：先从小到大排好，再看最小乘最大是否等于中间两个数的积。"
    },
    "2": {
      "answer": "B",
      "knowledge": [
        {
          "name": "反比例函数图象上点的坐标特征",
          "content": "点 $(x,y)$ 在反比例函数 $y=\\dfrac{k}{x}$（$k\\ne0$）的图象上，当且仅当横坐标与纵坐标的乘积等于 $k$（即 $xy=k$）。判断一个点是否在双曲线上时用。"
        }
      ],
      "keys": [
        {
          "q": "$y=-\\frac{8}{x}$",
          "m": "比例系数 $k=-8$，图象上每个点的横、纵坐标相乘都等于 $-8$。",
          "at": [
            [
              1,
              "横坐标与纵坐标的乘积等于 $-8$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "图象上的点",
          "m": "分别算出四个选项中横、纵坐标的乘积，找乘积等于 $-8$ 的点。"
        }
      ],
      "idea": "反比例函数 $y=-\\dfrac{8}{x}$ 等价于 $xy=-8$，直接算每个选项的横、纵坐标乘积，看哪一项等于 $-8$。",
      "steps": [
        {
          "title": "用 $xy=-8$ 检验坐标乘积",
          "work": [
            "由 $y=-\\dfrac{8}{x}$ 两边同乘 $x$，得 $xy=-8$（图象上的点，横坐标与纵坐标的乘积等于 $-8$）",
            "检验点 $(4,-2)$：$4\\times(-2)=-8$",
            "$\\therefore$ 点 $(4,-2)$ 在反比例函数 $y=-\\dfrac{8}{x}$ 的图象上"
          ],
          "why": "算两个数的乘积比代入分数再约分更不容易出错。"
        }
      ],
      "end": [
        1,
        "$\\therefore$ 点 $(4,-2)$ 在反比例函数 $y=-\\dfrac{8}{x}$ 的图象上"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "横、纵坐标之积 $(-2)\\times6=-12$，不等于 $-8$；当 $x=-2$ 时，$y=-\\dfrac{8}{-2}=4$，不是 $6$。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "$4\\times(-2)=-8$，满足 $y=-\\dfrac{8}{x}$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "$4\\times2=8$，不等于 $-8$，漏掉了表达式前面的负号。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "$6\\times2=12$，不等于 $-8$；当 $x=6$ 时，$y=-\\dfrac{8}{6}=-\\dfrac{4}{3}$，不是 $2$。"
        }
      ],
      "pitfalls": [
        "漏看 $y=-\\dfrac{8}{x}$ 里的负号，只算 $4\\times2=8$，会错选 C。"
      ],
      "summary": "判断点在不在 $y=\\dfrac{k}{x}$ 的图象上：直接把横、纵坐标相乘，看积是不是等于 $k$。"
    },
    "3": {
      "answer": "C",
      "knowledge": [
        {
          "name": "比例的基本性质",
          "content": "如果 $\\dfrac{a}{b}=\\dfrac{c}{d}$（$b$，$d$ 都不为 $0$），那么 $ad=bc$（两外项的积等于两内项的积，即交叉相乘相等）。检验等式改写成比例式对不对时用。"
        }
      ],
      "keys": [
        {
          "q": "$7x=9y$",
          "m": "把每个比例式交叉相乘，正确的变形都必须变回 $7x=9y$。",
          "at": [
            [
              1,
              "交叉相乘后都必须得到 $7x=9y$"
            ]
          ]
        },
        {
          "q": "错误的是",
          "m": "本题要选写错的那一项，不是选写对的。",
          "at": [
            [
              "idea",
              "找出交叉相乘后不能变回 $7x=9y$ 的那一项"
            ]
          ]
        },
        {
          "goal": true,
          "q": "写成比例式",
          "m": "逐个把四个选项的比例式交叉相乘，和 $7x=9y$ 对照。"
        }
      ],
      "idea": "把四个选项的比例式分别交叉相乘，找出交叉相乘后不能变回 $7x=9y$ 的那一项。",
      "steps": [
        {
          "title": "用交叉相乘检验比例式",
          "work": [
            "由比例的基本性质，由 $7x=9y$ 改写出的正确比例式，交叉相乘后都必须得到 $7x=9y$",
            "把 C 项 $\\dfrac{y}{9}=\\dfrac{x}{7}$ 交叉相乘，得 $7y=9x$",
            "$7y=9x$ 与原等式 $7x=9y$ 不一致，$\\therefore$ 写错的是 C 项"
          ],
          "why": "交叉相乘能把所有分数比例式统一还原成乘法等式，一眼就能看出和 $7x=9y$ 相不相同。"
        }
      ],
      "end": [
        1,
        "$\\therefore$ 写错的是 C 项"
      ],
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "把 $\\dfrac{7}{y}=\\dfrac{9}{x}$ 交叉相乘得 $7x=9y$，变形正确。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "把 $\\dfrac{x}{y}=\\dfrac{9}{7}$ 交叉相乘得 $7x=9y$，变形正确。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "把 $\\dfrac{y}{9}=\\dfrac{x}{7}$ 交叉相乘得 $7y=9x$，把 $7$ 和 $9$ 配错了字母，与 $7x=9y$ 不一致。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "把 $\\dfrac{y}{7}=\\dfrac{x}{9}$ 交叉相乘得 $9y=7x$，变形正确。"
        }
      ],
      "pitfalls": [
        "看到 $7x=9y$ 就直接按顺序把 $7$ 写在 $x$ 下面、$9$ 写在 $y$ 下面，会误以为 $\\dfrac{y}{9}=\\dfrac{x}{7}$ 是对的。乘在一起的两个数必须站在斜对角的位置。"
      ],
      "summary": "把等积式改写成比例式，或判断比例式对不对：用交叉相乘还原，看是不是原来的等式。"
    },
    "4": {
      "answer": "C",
      "knowledge": [
        {
          "name": "平行线分线段成比例定理",
          "content": "两条直线被一组平行线所截，所得的对应线段成比例。题干出现三条平行线和两条截线、已知三段求第四段时用。"
        }
      ],
      "keys": [
        {
          "q": "$l_1\\parallel l_2\\parallel l_3$",
          "m": "三条平行线截两条直线，上面两段的比等于下面两段的比，即 $\\dfrac{AB}{BC}=\\dfrac{DE}{EF}$。",
          "at": [
            [
              1,
              "$\\because l_1\\parallel l_2\\parallel l_3$"
            ]
          ]
        },
        {
          "q": "$AB=4$，$DE=3$，$EF=6$",
          "m": "比例式里四条线段已知三条，代入就能算出 $BC$。",
          "at": [
            [
              1,
              "代入 $AB=4$，$DE=3$，$EF=6$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$BC$ 的长",
          "m": "把比例式里的 $BC$ 解出来。"
        }
      ],
      "idea": "用平行线分线段成比例定理列出 $\\dfrac{AB}{BC}=\\dfrac{DE}{EF}$，代入已知的三条线段长度求出 $BC$。",
      "steps": [
        {
          "title": "列比例式求 $BC$",
          "work": [
            "$\\because l_1\\parallel l_2\\parallel l_3$",
            "$\\therefore \\dfrac{AB}{BC}=\\dfrac{DE}{EF}$（平行线分线段成比例定理）",
            "$\\dfrac{4}{BC}=\\dfrac{3}{6}$（代入 $AB=4$，$DE=3$，$EF=6$）",
            "$\\dfrac{4}{BC}=\\dfrac{1}{2}$（把 $\\dfrac{3}{6}$ 约分）",
            "$BC=8$（交叉相乘）"
          ],
          "why": "$AB$ 与 $DE$ 夹在 $l_1$、$l_2$ 之间，$BC$ 与 $EF$ 夹在 $l_2$、$l_3$ 之间，这两组线段是对应线段。"
        }
      ],
      "end": [
        1,
        "$BC=8$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把 $BC$ 错当成与 $AB$ 相等；右边 $EF=6$ 是 $DE=3$ 的 $2$ 倍，所以 $BC$ 也应是 $AB$ 的 $2$ 倍。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "直接把 $EF=6$ 抄成了 $BC$；两条截线倾斜角度不同，平行线只保证对应线段的比相等，不保证长度相等。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "$\\dfrac{4}{8}=\\dfrac{3}{6}=\\dfrac{1}{2}$，对应线段的比相等。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "$4+8=12$ 是整条线段 $AC$ 的长，题目问的是下段 $BC$ 的长。"
        }
      ],
      "pitfalls": [
        "把比例式写成 $\\dfrac{AB}{BC}=\\dfrac{EF}{DE}$，左右上下顺序写反，会错算成 $BC=2$。"
      ],
      "summary": "三条平行线截两条直线：找准夹在同两条平行线之间的对应线段，按“上段比下段”列比例式。"
    },
    "5": {
      "answer": "B",
      "knowledge": [
        {
          "name": "反比例函数的图象与性质",
          "content": "反比例函数 $y=\\dfrac{k}{x}$（$k\\ne0$）的图象是双曲线，与坐标轴不相交。当 $k>0$ 时，双曲线的两支分别位于第一、三象限；当 $k<0$ 时，两支分别位于第二、四象限。由表达式选图象时用。"
        }
      ],
      "keys": [
        {
          "q": "$y=\\frac{5}{x}$",
          "m": "这是反比例函数，且比例系数 $k=5>0$。",
          "at": [
            [
              1,
              "反比例函数 $y=\\dfrac{5}{x}$ 中，$k=5>0$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "图像大致是",
          "m": "先选出双曲线，再看两支是不是在第一、三象限。"
        }
      ],
      "idea": "先认出 $y=\\dfrac{5}{x}$ 是反比例函数，图象是双曲线；再根据 $k=5>0$ 确定双曲线在第一、三象限。",
      "steps": [
        {
          "title": "判断图象形状和所在象限",
          "work": [
            "反比例函数 $y=\\dfrac{5}{x}$ 的图象是双曲线",
            "在反比例函数 $y=\\dfrac{5}{x}$ 中，$k=5>0$",
            "$\\therefore$ 双曲线的两支分别位于第一、三象限（反比例函数的图象性质）",
            "对照四个选项，只有图 B 是位于第一、三象限的双曲线"
          ],
          "why": "先定形状排除直线和抛物线，再看 $k$ 的正负区分第一、三象限和第二、四象限。"
        }
      ],
      "end": [
        1,
        "只有图 B 是位于第一、三象限的双曲线"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "图 A 虽然是双曲线，但两支在第二、四象限，对应 $k<0$ 的反比例函数（如 $y=-\\dfrac{5}{x}$）。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "图 B 是双曲线，且两支分别在第一、三象限，与 $k=5>0$ 一致。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "图 C 是经过原点的直线，这是正比例函数 $y=kx$（$k<0$）的图象。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "图 D 是开口向下的抛物线，这是二次函数 $y=ax^2$（$a<0$）的图象。"
        }
      ],
      "pitfalls": [
        "记混 $k>0$ 和 $k<0$ 对应的象限，会错选 A。记不住时可以代一个正数 $x=1$，算出 $y=5>0$，点 $(1,5)$ 在第一象限，立刻就能确定选 B。"
      ],
      "summary": "认反比例函数 $y=\\dfrac{k}{x}$ 的图象：形状是双曲线，$k>0$ 在一、三象限，$k<0$ 在二、四象限。"
    },
    "6": {
      "answer": "D",
      "knowledge": [
        {
          "name": "相似多边形的判定",
          "content": "各角分别相等、各边成比例的两个多边形是相似多边形。在方格网里，把一个图形的横向格数和纵向格数同时放大或缩小相同的倍数，得到的新图形就与原图形相似。"
        }
      ],
      "keys": [
        {
          "q": "网格中小正方形的边长均为 $1$",
          "m": "可以数出每个阴影图形横向和纵向占的格数，再用勾股定理核对各条斜边的长度。",
          "at": [
            [
              1,
              "数出四个阴影图形横向和纵向占的格数"
            ]
          ]
        },
        {
          "goal": true,
          "q": "是相似图形",
          "m": "找出横向和纵向按相同倍数变化、对应边成比例且对应角相等的一对图形。"
        }
      ],
      "idea": "先数出甲、乙、丙、丁四个图形横向和纵向各占几格，排除只拉长一个方向的图形，再核对剩下两个图形的对应边和对应角。",
      "steps": [
        {
          "title": "比较四个图形横向和纵向占的格数",
          "work": [
            "数出四个阴影图形横向和纵向占的格数：",
            "甲横向占 $4$ 格、纵向占 $2$ 格（宽与高的比是 $4:2=2:1$）",
            "乙横向占 $8$ 格、纵向占 $2$ 格（宽与高的比是 $8:2=4:1$）",
            "丙横向占 $4$ 格、纵向占 $4$ 格（宽与高的比是 $4:4=1:1$）",
            "丁横向占 $8$ 格、纵向占 $4$ 格（宽与高的比是 $8:4=2:1$）"
          ],
          "why": "相似图形的宽高比必须相同，先比宽高比就能快速锁定甲和丁。"
        },
        {
          "title": "核对甲和丁的各条对应边与对应角",
          "work": [
            "甲上方两条斜边长都是 $\\sqrt{2^2+1^2}=\\sqrt{5}$，下方四条斜边长都是 $\\sqrt{1^2+1^2}=\\sqrt{2}$（勾股定理）",
            "丁上方两条斜边长都是 $\\sqrt{4^2+2^2}=2\\sqrt{5}$，下方四条斜边长都是 $\\sqrt{2^2+2^2}=2\\sqrt{2}$（勾股定理）",
            "丁每条边横向和纵向跨过的格数都是甲对应边的 $2$ 倍，因此各条对应边之比都是 $2:1$，各对应角也分别相等",
            "$\\therefore$ 甲和丁是相似图形"
          ],
          "why": "不能只看外框的宽高比，还要确认里面的每一条边都按同一个倍数放大。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$\\therefore$ 甲和丁是相似图形"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "乙只是把甲横向拉长成了 $2$ 倍，纵向仍是 $2$ 格，图形变扁了，上方斜边长 $\\sqrt{4^2+1^2}=\\sqrt{17}$，与甲的 $\\sqrt{5}$ 不成 $2:1$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "丙的宽高比是 $4:4=1:1$，丁的宽高比是 $8:4=2:1$，丙和丁的宽与高没有按相同倍数变化。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "乙的宽高比是 $8:2=4:1$，丙的宽高比是 $4:4=1:1$，形状明显不同。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "丁的横向和纵向都放大为甲的 $2$ 倍，六条对应边都成 $2:1$ 且对应角相等。"
        }
      ],
      "pitfalls": [
        "只看乙和甲一样高、或者丙和丁一样高，就误以为这两个图形相似。相似要求横向和纵向同时按相同的倍数缩放。"
      ],
      "summary": "网格里找相似图形：先看横向和纵向是不是按同一倍数变化，再用勾股定理核对各条对应边的比。"
    },
    "7": {
      "answer": "D",
      "knowledge": [
        {
          "name": "反比例函数的增减性",
          "content": "反比例函数 $y=\\dfrac{k}{x}$（$k>0$）的图象在第一、三象限，在每个象限内 $y$ 随 $x$ 的增大而减小。注意增减性只能在同一个象限内用，不能跨象限直接比横坐标大小。"
        }
      ],
      "keys": [
        {
          "q": "$y=\\frac{k}{x}(k>0)$",
          "m": "$k>0$ 说明第一象限的点纵坐标为正、第三象限的点纵坐标为负，且在每个象限内 $y$ 随 $x$ 增大而减小。",
          "at": [
            [
              1,
              "$\\because k>0$"
            ]
          ]
        },
        {
          "q": "$A(-1,y_1)$、$B(2,y_2)$、$C(-2,y_3)$",
          "m": "先按横坐标的正负分出点所在象限，再比较同一象限内两个点的纵坐标。",
          "at": [
            [
              1,
              "点 $B(2,y_2)$ 的横坐标 $2>0$"
            ],
            [
              2,
              "点 $A(-1,y_1)$ 和点 $C(-2,y_3)$ 的横坐标都是负数"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$y_1$、$y_2$、$y_3$ 的大小关系",
          "m": "把三个纵坐标按从小到大或从大到小排列起来。"
        }
      ],
      "idea": "先把三个点按横坐标的正负分到第一象限和第三象限，正数一定大于负数，再在第三象限内用增减性比较 $y_1$ 和 $y_3$。",
      "steps": [
        {
          "title": "先定象限，判断正负",
          "work": [
            "$\\because k>0$",
            "$\\therefore$ 反比例函数 $y=\\dfrac{k}{x}$ 的图象在第一、三象限，且在每个象限内 $y$ 随 $x$ 的增大而减小（反比例函数的性质）",
            "点 $B(2,y_2)$ 的横坐标 $2>0$，点 $B$ 在第一象限，$\\therefore y_2>0$"
          ],
          "why": "先分正负，能立刻确定 $y_2$ 是最大的，避免跨象限用错增减性。"
        },
        {
          "title": "比较第三象限内的 $y_1$ 和 $y_3$",
          "work": [
            "点 $A(-1,y_1)$ 和点 $C(-2,y_3)$ 的横坐标都是负数，两点都在第三象限，$\\therefore y_1<0$，$y_3<0$",
            "$\\because -2<-1$，且在第三象限内 $y$ 随 $x$ 的增大而减小",
            "$\\therefore y_3>y_1$，即 $y_1<y_3<0$",
            "结合 $y_2>0$，得 $y_1<y_3<y_2$"
          ],
          "why": "点 $A$ 和点 $C$ 都在第三象限，可以用同一个象限内的增减性。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$y_1<y_3<y_2$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把 $y_1$ 排在了最大；点 $A$ 在第三象限，$y_1$ 是负数，而点 $B$ 在第一象限，$y_2$ 是正数，$y_1$ 不可能大于 $y_2$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "在第三象限内把增减性用反了，以为横坐标 $-2<-1$ 就推出 $y_3<y_1$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "三个点的横坐标分别是 $-1$、$2$、$-2$，互不相同，算出的纵坐标不相等。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "$y_1<y_3<0<y_2$，三个纵坐标的大小顺序完全正确。"
        }
      ],
      "check": "取一个具体的正数 $k=2$ 代入检验：$y_1=\\dfrac{2}{-1}=-2$，$y_2=\\dfrac{2}{2}=1$，$y_3=\\dfrac{2}{-2}=-1$。因为 $-2<-1<1$，所以 $y_1<y_3<y_2$，正确。",
      "pitfalls": [
        "不看象限，直接按 $-2<-1<2$ 和“$y$ 随 $x$ 增大而减小”推出 $y_3>y_1>y_2$，跨象限使用增减性一定会错。"
      ],
      "summary": "比较反比例函数上点的纵坐标：先分象限比正负，再在同一象限内用增减性，也可以取具体的 $k$ 值直接算出来核对。"
    },
    "8": {
      "answer": "C",
      "knowledge": [
        {
          "name": "两角分别相等的两个三角形相似",
          "content": "一个三角形的两个角分别等于另一个三角形的两个角，这两个三角形相似。出现平行线夹着对顶的两个三角形（“8”字形）时，先用内错角相等证相似。"
        },
        {
          "name": "相似三角形对应高的比等于相似比",
          "content": "两个三角形相似时，对应边上的高之比等于对应边之比。题目给的是顶点到对边的距离（即高）时用。"
        }
      ],
      "keys": [
        {
          "q": "$AB\\parallel CD$",
          "m": "有平行线就有相等的内错角，可以证明 $\\triangle AOB$ 与 $\\triangle COD$ 相似。",
          "at": [
            [
              1,
              "$\\because AB\\parallel CD$"
            ]
          ]
        },
        {
          "q": "点 $O$ 到 $AB$ 的距离为 $10\\text{cm}$",
          "m": "$10\\text{ cm}$ 是 $\\triangle AOB$ 中边 $AB$ 上的高。",
          "at": [
            [
              2,
              "$AB$ 边上的高为 $10\\text{ cm}$"
            ]
          ]
        },
        {
          "q": "点 $O$ 到 $CD$ 的距离为 $15\\text{cm}$",
          "m": "$15\\text{ cm}$ 是 $\\triangle COD$ 中边 $CD$ 上的高。",
          "at": [
            [
              2,
              "$CD$ 边上的高为 $15\\text{ cm}$"
            ]
          ]
        },
        {
          "q": "蜡烛火焰 $AB$ 的高度是 $2\\text{cm}$",
          "m": "$AB=2\\text{ cm}$，代入比例式就能解出 $CD$。",
          "at": [
            [
              2,
              "代入 $AB=2$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "像 $CD$ 的高度",
          "m": "求出线段 $CD$ 的长。"
        }
      ],
      "idea": "先由 $AB\\parallel CD$ 证明 $\\triangle AOB\\sim\\triangle COD$，再用“对应边的比等于对应高的比”列方程求 $CD$。",
      "steps": [
        {
          "title": "证明 $\\triangle AOB$ 与 $\\triangle COD$ 相似",
          "work": [
            "$\\because AB\\parallel CD$",
            "$\\therefore \\angle A=\\angle C$，$\\angle B=\\angle D$（两直线平行，内错角相等）",
            "$\\therefore \\triangle AOB\\sim\\triangle COD$（两角分别相等的两个三角形相似）"
          ],
          "why": "$AC$ 与 $BD$ 相交于点 $O$ 且 $AB\\parallel CD$，正好形成一对“8”字形相似三角形。"
        },
        {
          "title": "用对应高的比求 $CD$",
          "work": [
            "$\\because \\triangle AOB\\sim\\triangle COD$，$AB$ 边上的高为 $10\\text{ cm}$，$CD$ 边上的高为 $15\\text{ cm}$",
            "$\\therefore \\dfrac{AB}{CD}=\\dfrac{10}{15}$（相似三角形对应高的比等于相似比）",
            "$\\dfrac{2}{CD}=\\dfrac{2}{3}$（代入 $AB=2$，把 $\\dfrac{10}{15}$ 约分）",
            "$CD=3$（cm）（分子相等，分母也相等）"
          ],
          "why": "题目给出的两个距离就是两个相似三角形对应边上的高。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$CD=3$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "点 $O$ 到像 $CD$ 的距离 $15\\text{ cm}$ 比到火焰 $AB$ 的距离 $10\\text{ cm}$ 更远，像应该被放大，不会仍等于 $2\\text{ cm}$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "当 $CD=\\dfrac{5}{2}\\text{ cm}$ 时，$AB:CD=2:\\dfrac{5}{2}=4:5$，不等于高的比 $10:15=2:3$。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "$2:3$ 等于 $10:15$，满足对应边的比等于对应高的比。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "$2:4=1:2$，而对应高的比是 $10:15=2:3$，两个比不相等。"
        }
      ],
      "pitfalls": [
        "把对应关系写反，列成 $\\dfrac{2}{CD}=\\dfrac{15}{10}$，会错算成 $CD=\\dfrac{4}{3}\\text{ cm}$。左边分子是 $AB$，右边分子就必须是 $AB$ 边上的高 $10$。"
      ],
      "summary": "小孔成像模型：用平行线证“8”字形三角形相似，再用“物高比像高等于物距比像距”列比例式。"
    },
    "9": {
      "answer": "C",
      "knowledge": [
        {
          "name": "反比例函数系数 $k$ 的几何意义",
          "content": "过反比例函数 $y=\\dfrac{k}{x}$（$k\\ne0$）图象上任意一点向 $x$ 轴或 $y$ 轴作垂线，该点、垂足和原点围成的直角三角形面积恒等于 $\\dfrac{1}{2}|k|$。反比例函数图象上求多边形面积时用。"
        }
      ],
      "keys": [
        {
          "q": "$P(4,5)$",
          "m": "由此得到矩形 $OCPD$ 的宽 $OC=4$、长 $OD=5$，面积为 $20$。",
          "at": [
            [
              1,
              "$\\because$ 点 $P$ 的坐标为 $(4,5)$"
            ]
          ]
        },
        {
          "q": "$PC\\perp x$ 轴于点 $C$，$PD\\perp y$ 轴于点 $D$",
          "m": "四边形 $OCPD$ 是矩形，且 $\\triangle OAC$、$\\triangle OBD$ 都是直角三角形。",
          "at": [
            [
              1,
              "$\\because PC\\perp x$ 轴于点 $C$，$PD\\perp y$ 轴于点 $D$"
            ]
          ]
        },
        {
          "q": "$y=\\frac{8}{x}(x>0)$",
          "m": "点 $A$、$B$ 在这条双曲线上，所以 $\\triangle OAC$ 和 $\\triangle OBD$ 的面积都等于 $\\dfrac{1}{2}\\times8=4$。",
          "at": [
            [
              2,
              "点 $A$，$B$ 都在反比例函数 $y=\\dfrac{8}{x}$ 的图象上"
            ]
          ]
        },
        {
          "goal": true,
          "q": "四边形 $BOAP$ 的面积",
          "m": "用矩形 $OCPD$ 的面积减去两个空白直角三角形的面积。"
        }
      ],
      "idea": "四边形 $BOAP$ 不是规则图形，先算出外围矩形 $OCPD$ 的面积，再减去 $\\triangle OAC$ 和 $\\triangle OBD$ 的面积。",
      "steps": [
        {
          "title": "求矩形 $OCPD$ 的面积",
          "work": [
            "$\\because PC\\perp x$ 轴于点 $C$，$PD\\perp y$ 轴于点 $D$，$\\angle COD=90^\\circ$",
            "$\\therefore$ 四边形 $OCPD$ 是矩形（有三个角是直角的四边形是矩形）",
            "$\\because$ 点 $P$ 的坐标为 $(4,5)$",
            "$\\therefore OC=4$，$OD=5$",
            "$\\therefore S_{\\text{矩形}OCPD}=OC\\times OD=4\\times5=20$"
          ],
          "why": "点 $P$ 的横、纵坐标直接决定了外围矩形的长和宽。"
        },
        {
          "title": "减去两个空白直角三角形的面积",
          "work": [
            "$\\because$ 点 $A$，$B$ 都在反比例函数 $y=\\dfrac{8}{x}$ 的图象上，且 $AC\\perp x$ 轴，$BD\\perp y$ 轴",
            "$\\therefore S_{\\triangle OAC}=\\dfrac{1}{2}\\times8=4$，$S_{\\triangle OBD}=\\dfrac{1}{2}\\times8=4$（反比例函数系数 $k$ 的几何意义）",
            "$\\therefore S_{\\text{四边形}BOAP}=S_{\\text{矩形}OCPD}-S_{\\triangle OAC}-S_{\\triangle OBD}=20-4-4=12$"
          ],
          "why": "用大矩形减去两个空白三角形，不用把阴影再切开算，最不容易算错。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$\\therefore S_{\\text{四边形}BOAP}=S_{\\text{矩形}OCPD}-S_{\\triangle OAC}-S_{\\triangle OBD}=20-4-4=12$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "$8$ 是两个空白三角形的面积之和 $4+4$，或者直接把 $k=8$ 当成了阴影面积。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "把矩形 $OCPD$ 的面积 $20$ 误除以 $2$ 得到 $10$，没有用 $k=8$ 算空白三角形。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "矩形面积 $20$ 减去两个面积各为 $4$ 的空白直角三角形，正好得 $12$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "只减去了其中一个直角三角形的面积（$20-4=16$），漏减了另一个直角三角形。"
        }
      ],
      "check": "直接求点 $A$、$B$ 的坐标检验：点 $A$ 横坐标为 $4$，纵坐标为 $\\dfrac{8}{4}=2$，所以 $S_{\\triangle OAC}=\\dfrac{1}{2}\\times4\\times2=4$；点 $B$ 纵坐标为 $5$，横坐标为 $\\dfrac{8}{5}$，所以 $S_{\\triangle OBD}=\\dfrac{1}{2}\\times\\dfrac{8}{5}\\times5=4$；$20-4-4=12$，正确。",
      "pitfalls": [
        "忘记直角三角形面积要乘 $\\dfrac{1}{2}$，把两个空白三角形面积都算成 $8$，会错算出 $20-8-8=4$。"
      ],
      "summary": "反比例函数里的不规则阴影面积：用外围矩形面积减去空白直角三角形的面积，每个空白直角三角形面积都是 $\\dfrac{1}{2}|k|$。"
    },
    "10": {
      "answer": "C",
      "knowledge": [
        {
          "name": "以原点为位似中心的坐标变化规律",
          "content": "以原点 $O$ 为位似中心，把图形放大为原来的 $k$ 倍时，若新图形与原图形在原点同侧，对应点坐标为 $(kx,ky)$；若在原点异侧，对应点坐标为 $(-kx,-ky)$。题目没有限定同侧或异侧时，两种情况都要写。"
        }
      ],
      "keys": [
        {
          "q": "$E(-2,1)$",
          "m": "把点 $E$ 的横坐标 $-2$ 和纵坐标 $1$ 同时乘 $2$ 或 $-2$。",
          "at": [
            [
              1,
              "由 $E(-2,1)$"
            ]
          ]
        },
        {
          "q": "以点 $O$ 为位似中心",
          "m": "位似中心是原点，且题干没有限定新图形在原点的哪一侧，必须分同侧、异侧两种情况。",
          "at": [
            [
              1,
              "题目没有限定新三角形与 $\\triangle EFO$ 在原点 $O$ 的同侧还是异侧"
            ]
          ]
        },
        {
          "q": "放大为原来的 $2$ 倍",
          "m": "同侧时坐标乘 $2$，异侧时坐标乘 $-2$。",
          "at": [
            [
              1,
              "横、纵坐标都乘 $2$"
            ],
            [
              2,
              "横、纵坐标都乘 $-2$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "对应点 $E_1$ 的坐标",
          "m": "把两种情况得到的两个坐标都写出来。"
        }
      ],
      "idea": "题干没有规定新三角形与原三角形在原点同侧还是异侧，所以分别把 $E(-2,1)$ 的横、纵坐标乘 $2$ 和乘 $-2$。",
      "steps": [
        {
          "title": "情况一：在原点 $O$ 的同侧放大",
          "work": [
            "题目没有限定新三角形与 $\\triangle EFO$ 在原点 $O$ 的同侧还是异侧，分两种情况",
            "① 在原点 $O$ 的同侧（图中红色虚线三角形），横、纵坐标都乘 $2$",
            "由 $E(-2,1)$ 得 $(-2\\times2,\\ 1\\times2)$，即 $(-4,2)$（图中点 $E_1$）"
          ],
          "why": "同侧放大时，点到原点的方向不变，距离变为原来的 $2$ 倍。"
        },
        {
          "title": "情况二：在原点 $O$ 的异侧放大",
          "work": [
            "② 在原点 $O$ 的异侧（图中蓝色虚线三角形），横、纵坐标都乘 $-2$",
            "$(-2)\\times(-2)=4$，$1\\times(-2)=-2$，得对应点坐标为 $(4,-2)$（图中点 $E_2$）",
            "综上，点 $E_1$ 的坐标是 $(-4,2)$ 或 $(4,-2)$"
          ],
          "why": "异侧放大时，点转到了原点的另一边，横、纵坐标都改变符号并乘 $2$。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "综上，点 $E_1$ 的坐标是 $(-4,2)$ 或 $(4,-2)$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "只算了同侧放大时的 $(-4,2)$，漏掉了异侧放大时的 $(4,-2)$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "把点 $E(-2,1)$ 的横、纵坐标看反成 $(-1,2)$ 再乘 $\\pm2$，才会得到 $(-2,4)$ 或 $(2,-4)$。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "同侧放大得 $(-4,2)$，异侧放大得 $(4,-2)$，两种情况完整无漏。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "只算了异侧放大时的 $(4,-2)$，漏掉了同侧放大时的 $(-4,2)$。"
        }
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 252.89\"><polygon points=\"210,126.44 70.74,56.81 140.37,196.07\" fill=\"#e11d48\" fill-opacity=\"0.13\" stroke=\"none\"/><polygon points=\"210,126.44 349.26,196.07 279.63,56.81\" fill=\"#2563eb\" fill-opacity=\"0.13\" stroke=\"none\"/><line x1=\"22\" y1=\"126.44\" x2=\"398\" y2=\"126.44\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"210\" y1=\"230.89\" x2=\"210\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M398,126.44 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M210,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polygon points=\"210,126.44 70.74,56.81 140.37,196.07\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"210,126.44 349.26,196.07 279.63,56.81\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"210,126.44 140.37,91.63 175.19,161.26\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"394\" y=\"144.44\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"218\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"216\" y=\"144\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"140.37\" cy=\"91.63\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"142.37\" y=\"83.63\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"175.19\" cy=\"161.26\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"181.19\" y=\"173.26\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"70.74\" cy=\"56.81\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"54.74\" y=\"46.81\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\">E<tspan font-size=\"11\" dy=\"4\">1</tspan><tspan dy=\"-4\">(-4,2)</tspan></text><circle cx=\"140.37\" cy=\"196.07\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"124.37\" y=\"212.07\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">F<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"349.26\" cy=\"196.07\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"305.26\" y=\"215.07\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#2563eb\">E<tspan font-size=\"11\" dy=\"4\">2</tspan><tspan dy=\"-4\">(4,-2)</tspan></text><circle cx=\"279.63\" cy=\"56.81\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"284.63\" y=\"50.81\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">F<tspan font-size=\"11\" dy=\"4\">2</tspan></text></svg>",
          "caption": "以原点 $O$ 为位似中心将 $\\triangle EFO$ 放大 $2$ 倍的两种位置",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "同侧放大 $2$ 倍得到的 $\\triangle E_1F_1O$，点 $E_1(-4,2)$"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "异侧放大 $2$ 倍得到的 $\\triangle E_2F_2O$，点 $E_2(4,-2)$"
            }
          ]
        }
      ],
      "pitfalls": [
        "忘记位似可以在原点的另一侧，只把坐标乘 $2$，会漏解错选 A。"
      ],
      "summary": "以原点为位似中心求坐标：先看题干有没有写“同侧”“异侧”或限定象限；没有限定时，乘 $k$ 和乘 $-k$ 两种情况都要写。"
    },
    "11": {
      "answer": "A",
      "knowledge": [
        {
          "name": "两边成比例且夹角相等的两个三角形相似",
          "content": "如果两个三角形的两组对应边的比相等，并且这两组边的夹角也相等，那么这两个三角形相似。动点题里两个三角形有公共角且没有固定顶点顺序时，要把夹角的两种对应方式都列出来。"
        }
      ],
      "keys": [
        {
          "q": "$AB=6\\text{cm}$，$AC=12\\text{cm}$",
          "m": "写比例式要用到这两条边，也决定了两点最多运动 $6$ 秒。",
          "at": [
            [
              1,
              "$0<t<6$"
            ],
            [
              2,
              "$\\dfrac{t}{6}=\\dfrac{12-2t}{12}$"
            ],
            [
              3,
              "$\\dfrac{t}{12}=\\dfrac{12-2t}{6}$"
            ]
          ]
        },
        {
          "q": "动点 $D$ 从 $A$ 点出发到 $B$ 点止",
          "m": "点 $D$ 走过的路程就是 $AD$，速度 $1\\text{ cm/秒}$，所以 $AD=t$。",
          "at": [
            [
              1,
              "$AD=1\\times t=t$"
            ]
          ]
        },
        {
          "q": "动点 $E$ 从 $C$ 点出发到 $A$ 点止",
          "m": "点 $E$ 从点 $C$ 出发，走过的路程是 $CE=2t$，剩下的才是 $AE=12-2t$。",
          "at": [
            [
              1,
              "$CE=2t$，$AE=AC-CE=12-2t$"
            ]
          ]
        },
        {
          "q": "以点 $A$、$D$、$E$ 为顶点的三角形与 $\\triangle ABC$ 相似",
          "m": "没有用“$\\sim$”固定对应顶点，公共角 $\\angle A$ 对 $\\angle A$，另两个顶点分 $D$ 对 $B$ 和 $D$ 对 $C$ 两种情况。",
          "at": [
            [
              2,
              "① 当 $\\triangle ADE\\sim\\triangle ABC$ 时"
            ],
            [
              3,
              "② 当 $\\triangle ADE\\sim\\triangle ACB$ 时"
            ]
          ]
        },
        {
          "goal": true,
          "q": "运动的时间",
          "m": "分别解出两种情况的时间 $t$，检查是否都在 $0$～$6$ 秒之间。"
        }
      ],
      "idea": "先用时间 $t$ 表示 $AD$ 和 $AE$，因为 $\\angle A$ 是公共角且没有固定顶点顺序，分 $\\triangle ADE\\sim\\triangle ABC$ 和 $\\triangle ADE\\sim\\triangle ACB$ 两种情况列比例式求 $t$。",
      "steps": [
        {
          "title": "用时间 $t$ 表示 $AD$ 和 $AE$",
          "work": [
            "设运动的时间为 $t$ 秒",
            "点 $D$ 从 $A$ 到 $B$ 用时 $6\\div1=6$ 秒，点 $E$ 从 $C$ 到 $A$ 用时 $12\\div2=6$ 秒；要围成三角形，两点都不能与点 $A$ 重合，故 $0<t<6$",
            "$AD=1\\times t=t$（cm）",
            "$CE=2t$，$AE=AC-CE=12-2t$（cm）",
            "两个三角形共用 $\\angle A$，只要夹 $\\angle A$ 的两组边成比例就相似，分两种对应方式"
          ],
          "why": "动点问题先写出每条动线段关于 $t$ 的表达式和 $t$ 的范围，后面列方程就不会乱。"
        },
        {
          "title": "情况一：$\\triangle ADE\\sim\\triangle ABC$",
          "work": [
            "① 当 $\\triangle ADE\\sim\\triangle ABC$ 时（图中红色虚线 $D_1E_1$），$AD$ 对应 $AB$，$AE$ 对应 $AC$",
            "$\\dfrac{AD}{AB}=\\dfrac{AE}{AC}$（相似三角形的对应边成比例）",
            "$\\dfrac{t}{6}=\\dfrac{12-2t}{12}$（代入 $AD=t$，$AB=6$，$AE=12-2t$，$AC=12$）",
            "$2t=12-2t$（两边都乘 $12$）",
            "$4t=12$（移项、合并）",
            "$t=3$（在 $0$～$6$ 秒之间，保留）"
          ],
          "why": "这时 $D_1E_1$ 与 $BC$ 平行，点 $D$ 对点 $B$、点 $E$ 对点 $C$。"
        },
        {
          "title": "情况二：$\\triangle ADE\\sim\\triangle ACB$",
          "work": [
            "② 当 $\\triangle ADE\\sim\\triangle ACB$ 时（图中蓝色虚线 $D_2E_2$），$AD$ 对应 $AC$，$AE$ 对应 $AB$",
            "$\\dfrac{AD}{AC}=\\dfrac{AE}{AB}$（相似三角形的对应边成比例）",
            "$\\dfrac{t}{12}=\\dfrac{12-2t}{6}$（代入 $AD=t$，$AC=12$，$AE=12-2t$，$AB=6$）",
            "$t=2(12-2t)$（两边都乘 $12$）",
            "$t=24-4t$（去括号）",
            "$5t=24$（移项、合并）",
            "$t=4.8$（在 $0$～$6$ 秒之间，保留）",
            "综上，运动的时间是 $3$ 秒或 $4.8$ 秒"
          ],
          "why": "题目只说“以点 $A$、$D$、$E$ 为顶点的三角形”，没有规定点 $D$ 一定要对应点 $B$，所以交叉对应也要算。"
        }
      ],
      "crux": 3,
      "end": [
        3,
        "综上，运动的时间是 $3$ 秒或 $4.8$ 秒"
      ],
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "两种对应方式分别解出 $3$ 秒和 $4.8$ 秒，都在 $0$～$6$ 秒之内。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "只算了 $DE\\parallel BC$ 的一种情况，漏掉了 $\\triangle ADE\\sim\\triangle ACB$ 时的 $4.8$ 秒。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "当 $t=4.5$ 秒时，$AD=4.5$，$AE=12-9=3$，无论 $\\dfrac{4.5}{6}=\\dfrac{3}{4}$ 与 $\\dfrac{3}{12}=\\dfrac{1}{4}$，还是 $\\dfrac{4.5}{12}=\\dfrac{3}{8}$ 与 $\\dfrac{3}{6}=\\dfrac{1}{2}$，都不相等。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "$4.8$ 秒是正确的，但第一种情况的解是 $3$ 秒，不是 $4.5$ 秒。"
        }
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 191.69\"><polygon points=\"132.29,49.55 47.43,144.26 368.33,144.26\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"89.86\" y1=\"96.9\" x2=\"250.31\" y2=\"96.9\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"64.4\" y1=\"125.32\" x2=\"179.5\" y2=\"68.49\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"132.29\" cy=\"49.55\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"128.29\" y=\"39.55\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"47.43\" cy=\"144.26\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"31.43\" y=\"152.26\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"368.33\" cy=\"144.26\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"374.33\" y=\"152.26\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"89.86\" cy=\"96.9\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"65.86\" y=\"98.9\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">D<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"250.31\" cy=\"96.9\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"256.31\" y=\"88.9\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">E<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"64.4\" cy=\"125.32\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"37.4\" y=\"129.32\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">D<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"179.5\" cy=\"68.49\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"185.5\" y=\"58.49\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">E<tspan font-size=\"11\" dy=\"4\">2</tspan></text></svg>",
          "caption": "以点 $A$、$D$、$E$ 为顶点的三角形与 $\\triangle ABC$ 相似的两种位置",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "$t=3$ 秒时的 $D_1E_1$（$\\triangle AD_1E_1\\sim\\triangle ABC$）"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "$t=4.8$ 秒时的 $D_2E_2$（$\\triangle AD_2E_2\\sim\\triangle ACB$）"
            }
          ]
        }
      ],
      "pitfalls": [
        "没看清点 $E$ 是从点 $C$ 出发，把 $AE$ 错写成 $2t$，会导致两个方程都列错。",
        "看到相似只想到 $DE\\parallel BC$ 的一种对应，漏掉反过来的 $\\triangle ADE\\sim\\triangle ACB$，会错选 B。"
      ],
      "summary": "含公共角的动点相似题：题干没写“$\\sim$”固定顺序时，把夹角的两种对应关系都列方程求解，再看解在不在运动时间范围内。"
    },
    "12": {
      "answer": "A",
      "knowledge": [
        {
          "name": "全等三角形的判定（AAS）与性质",
          "content": "两角分别相等且其中一组等角的对边相等的两个三角形全等，全等三角形的对应边相等。正方形斜放在坐标系里时，过顶点向坐标轴作垂线，常构造出全等的直角三角形求顶点坐标。"
        },
        {
          "name": "点的上下平移规律",
          "content": "把点 $(x,y)$ 沿 $y$ 轴向下平移 $a$ 个单位，横坐标不变，纵坐标减 $a$，得到 $(x,y-a)$。求图形平移后顶点落在曲线上的平移距离时用。"
        }
      ],
      "keys": [
        {
          "q": "直线 $y=-3x+3$ 交 $x$ 轴于 $A$ 点，交 $y$ 轴于 $B$ 点",
          "m": "分别令 $y=0$ 和 $x=0$，算出 $A(1,0)$ 和 $B(0,3)$，得到 $OA=1$，$OB=3$。",
          "at": [
            [
              1,
              "在直线 $y=-3x+3$ 中，令 $y=0$"
            ]
          ]
        },
        {
          "q": "在第一象限作正方形 $ABCD$",
          "m": "$AB=AD=BC$ 且 $\\angle BAD=\\angle ABC=90^\\circ$，过 $D$、$C$ 向坐标轴作垂线可证直角三角形全等。",
          "at": [
            [
              2,
              "$\\because$ 四边形 $ABCD$ 是正方形"
            ]
          ]
        },
        {
          "q": "顶点 $D$ 恰好落在双曲线 $y=\\frac{k}{x}$ 上",
          "m": "算出点 $D$ 的坐标后，把横、纵坐标相乘就得到 $k$。",
          "at": [
            [
              4,
              "$\\because$ 点 $D(4,1)$ 落在双曲线 $y=\\dfrac{k}{x}$ 上"
            ]
          ]
        },
        {
          "q": "沿 $y$ 轴向下平移 $a$ 个单位，可以使得顶点 $C$ 落在双曲线上",
          "m": "点 $C$ 向下平移 $a$ 个单位变成 $(3,4-a)$，代入双曲线即可求 $a$。",
          "at": [
            [
              4,
              "把点 $C(3,4)$ 沿 $y$ 轴向下平移 $a$ 个单位，得到点 $C'(3,4-a)$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$a$ 的值",
          "m": "用点 $C$ 原来的纵坐标减去双曲线上横坐标为 $3$ 处的纵坐标。"
        }
      ],
      "idea": "先由直线求出 $A$、$B$ 的坐标，再分别过点 $D$、$C$ 向坐标轴作垂线，构造与 $\\triangle AOB$ 全等的直角三角形求出 $D$、$C$ 的坐标；最后用点 $D$ 求出双曲线的 $k$，再算点 $C$ 向下平移到双曲线上的距离 $a$。",
      "steps": [
        {
          "title": "求点 $A$ 和点 $B$ 的坐标",
          "work": [
            "在直线 $y=-3x+3$ 中，令 $y=0$，得 $-3x+3=0$，解得 $x=1$，$\\therefore A(1,0)$，$OA=1$",
            "令 $x=0$，得 $y=3$，$\\therefore B(0,3)$，$OB=3$"
          ],
          "why": "$OA$ 和 $OB$ 是 $\\triangle AOB$（图中橙色填充）的两条直角边，后面构造全等都要用到这两个数。"
        },
        {
          "title": "过点 $D$ 作垂线，求点 $D$ 的坐标",
          "work": [
            "过点 $D$ 作 $DE\\perp x$ 轴于点 $E$（图中红色虚线）",
            "$\\because$ 四边形 $ABCD$ 是正方形",
            "$\\therefore AB=DA$，$\\angle BAD=90^\\circ$（正方形的四条边相等，四个角都是直角）",
            "$\\because$ 点 $O$，$A$，$E$ 在 $x$ 轴上，$\\angle BAD=90^\\circ$",
            "$\\therefore \\angle BAO+\\angle DAE=180^\\circ-90^\\circ=90^\\circ$（平角是 $180^\\circ$）",
            "$\\because \\angle AOB=90^\\circ$",
            "$\\therefore \\angle BAO+\\angle ABO=90^\\circ$（直角三角形的两个锐角互余）",
            "$\\therefore \\angle DAE=\\angle ABO$（同角的余角相等）",
            "在 $\\triangle AOB$ 和 $\\triangle DEA$ 中，$\\angle AOB=\\angle DEA=90^\\circ$，$\\angle ABO=\\angle DAE$，$AB=DA$",
            "$\\therefore \\triangle AOB\\cong\\triangle DEA$（AAS，图中橙色与红色填充三角形）",
            "$\\therefore AE=OB=3$，$DE=OA=1$（全等三角形的对应边相等）",
            "$\\therefore OE=OA+AE=1+3=4$，点 $D$ 在第一象限，故 $D(4,1)$"
          ],
          "why": "在坐标系里求斜着放的正方形顶点坐标，向坐标轴作垂线最容易构造全等直角三角形。"
        },
        {
          "title": "过点 $C$ 作垂线，求点 $C$ 的坐标",
          "work": [
            "过点 $C$ 作 $CF\\perp y$ 轴于点 $F$（图中蓝色虚线）",
            "由正方形的性质得 $CB=BA$，$\\angle ABC=90^\\circ$",
            "$\\because$ 点 $O$，$B$，$F$ 在 $y$ 轴上，$\\angle ABC=90^\\circ$",
            "$\\therefore \\angle ABO+\\angle CBF=180^\\circ-90^\\circ=90^\\circ$（平角是 $180^\\circ$）",
            "$\\because \\angle ABO+\\angle BAO=90^\\circ$（直角三角形的两个锐角互余）",
            "$\\therefore \\angle CBF=\\angle BAO$（同角的余角相等）",
            "在 $\\triangle CFB$ 和 $\\triangle BOA$ 中，$\\angle CFB=\\angle BOA=90^\\circ$，$\\angle CBF=\\angle BAO$，$CB=BA$",
            "$\\therefore \\triangle CFB\\cong\\triangle BOA$（AAS，图中蓝色与橙色填充三角形）",
            "$\\therefore CF=BO=3$，$BF=OA=1$（全等三角形的对应边相等）",
            "$\\therefore OF=OB+BF=3+1=4$，点 $C$ 在第一象限，故 $C(3,4)$"
          ],
          "why": "点 $B$ 在 $y$ 轴上，过点 $C$ 向 $y$ 轴作垂线，同样能借直角 $\\angle ABC$ 证出全等。"
        },
        {
          "title": "求 $k$ 和向下平移的距离 $a$",
          "work": [
            "$\\because$ 点 $D(4,1)$ 落在双曲线 $y=\\dfrac{k}{x}$ 上",
            "$\\therefore k=4\\times1=4$，双曲线的表达式为 $y=\\dfrac{4}{x}$",
            "把点 $C(3,4)$ 沿 $y$ 轴向下平移 $a$ 个单位，得到点 $C'(3,4-a)$（图中绿色虚线）",
            "$\\because$ 点 $C'(3,4-a)$ 落在双曲线 $y=\\dfrac{4}{x}$ 上",
            "$\\therefore 4-a=\\dfrac{4}{3}$",
            "$\\therefore a=4-\\dfrac{4}{3}=\\dfrac{8}{3}$"
          ],
          "why": "向下平移只减纵坐标、不改横坐标，把横坐标 $3$ 代入双曲线就得到目标纵坐标。"
        }
      ],
      "crux": 2,
      "end": [
        4,
        "$\\therefore a=4-\\dfrac{4}{3}=\\dfrac{8}{3}$"
      ],
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "点 $C$ 从 $(3,4)$ 向下平移 $\\dfrac{8}{3}$ 个单位到 $\\left(3,\\dfrac{4}{3}\\right)$，满足 $3\\times\\dfrac{4}{3}=4$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "若向下平移 $\\dfrac{7}{3}$ 个单位，点 $C$ 移到 $\\left(3,\\dfrac{5}{3}\\right)$，此时 $3\\times\\dfrac{5}{3}=5$，不等于 $4$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "若向下平移 $2$ 个单位，点 $C$ 移到 $(3,2)$，此时 $3\\times2=6$，不等于 $4$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "$\\dfrac{4}{3}$ 是平移后点 $C'$ 的纵坐标，不是平移距离，还要用点 $C$ 原来的纵坐标 $4$ 减去 $\\dfrac{4}{3}$。"
        }
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 373.72\"><polygon points=\"85.63,311.23 143.48,311.23 85.63,137.69\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"317.02,253.38 317.02,311.23 143.48,311.23\" fill=\"#e11d48\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"259.17,79.85 85.63,79.85 85.63,137.69\" fill=\"#2563eb\" fill-opacity=\"0.15\" stroke=\"none\"/><line x1=\"22\" y1=\"311.23\" x2=\"398\" y2=\"311.23\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"85.63\" y1=\"351.72\" x2=\"85.63\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M398,311.23 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M85.63,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"72.9\" y1=\"99.51\" x2=\"155.05\" y2=\"345.94\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"143.48,311.23 85.63,137.69 259.17,79.85 317.02,253.38\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"133.06,29.05 134.65,38.17 136.23,46.72 137.82,54.74 139.4,62.3 140.98,69.42 142.57,76.14 144.15,82.51 145.73,88.53 147.32,94.25 148.9,99.68 150.48,104.84 152.07,109.76 153.65,114.45 155.23,118.93 156.82,123.21 158.4,127.3 159.98,131.22 161.57,134.97 163.15,138.57 164.74,142.03 166.32,145.35 167.9,148.54 169.49,151.61 171.07,154.57 172.65,157.42 174.24,160.17 175.82,162.82 177.4,165.38 178.99,167.86 180.57,170.25 182.15,172.56 183.74,174.8 185.32,176.97 186.9,179.07 188.49,181.1 190.07,183.08 191.66,184.99 193.24,186.85 194.82,188.65 196.41,190.4 197.99,192.11 199.57,193.76 201.16,195.37 202.74,196.94 204.32,198.46 205.91,199.95 207.49,201.39 209.07,202.8 210.66,204.18 212.24,205.52 213.83,206.82 215.41,208.1 216.99,209.34 218.58,210.55 220.16,211.74 221.74,212.89 223.33,214.03 224.91,215.13 226.49,216.21 228.08,217.27 229.66,218.3 231.24,219.31 232.83,220.3 234.41,221.27 235.99,222.22 237.58,223.14 239.16,224.05 240.75,224.94 242.33,225.81 243.91,226.67 245.5,227.51 247.08,228.33 248.66,229.13 250.25,229.92 251.83,230.7 253.41,231.46 255,232.2 256.58,232.93 258.16,233.65 259.75,234.36 261.33,235.05 262.91,235.73 264.5,236.4 266.08,237.06 267.67,237.7 269.25,238.34 270.83,238.96 272.42,239.57 274,240.17 275.58,240.77 277.17,241.35 278.75,241.92 280.33,242.49 281.92,243.04 283.5,243.59 285.08,244.12 286.67,244.65 288.25,245.17 289.83,245.69 291.42,246.19 293,246.69 294.59,247.18 296.17,247.66 297.75,248.13 299.34,248.6 300.92,249.06 302.5,249.51 304.09,249.96 305.67,250.4 307.25,250.84 308.84,251.27 310.42,251.69 312,252.1 313.59,252.51 315.17,252.92 316.76,253.32 318.34,253.71 319.92,254.1 321.51,254.49 323.09,254.86 324.67,255.24 326.26,255.61 327.84,255.97 329.42,256.33 331.01,256.68 332.59,257.03 334.17,257.38 335.76,257.72 337.34,258.06 338.92,258.39 340.51,258.72 342.09,259.04 343.68,259.36 345.26,259.68 346.84,259.99 348.43,260.3 350.01,260.6 351.59,260.91 353.18,261.2 354.76,261.5 356.34,261.79 357.93,262.08 359.51,262.36 361.09,262.64 362.68,262.92 364.26,263.19 365.84,263.46 367.43,263.73 369.01,264 370.6,264.26 372.18,264.52 373.76,264.78 375.35,265.03 376.93,265.28 378.51,265.53 380.1,265.78 381.68,266.02 383.26,266.26 384.85,266.5 386.43,266.73\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"317.02\" y1=\"253.38\" x2=\"317.02\" y2=\"311.23\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"259.17\" y1=\"79.85\" x2=\"85.63\" y2=\"79.85\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"259.17\" y1=\"79.85\" x2=\"259.17\" y2=\"234.1\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"394\" y=\"329.23\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"93.63\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"71.63\" y=\"327.23\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"317.02,303.23 309.02,303.23 309.02,311.23\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"93.63,79.85 93.63,87.85 85.63,87.85\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M259.17,163.94 l-4,-8 l8,0 z\" fill=\"#16a34a\"/><circle cx=\"143.48\" cy=\"311.23\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"127.48\" y=\"329.23\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"85.63\" cy=\"137.69\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"67.63\" y=\"142.69\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"259.17\" cy=\"79.85\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"265.17\" y=\"73.85\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"317.02\" cy=\"253.38\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"323.02\" y=\"247.38\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"317.02\" cy=\"311.23\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"313.02\" y=\"329.23\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">E</text><circle cx=\"85.63\" cy=\"79.85\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"67.63\" y=\"84.85\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">F</text><circle cx=\"259.17\" cy=\"234.1\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"265.17\" y=\"230.1\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">C'</text></svg>",
          "caption": "过点 $D$、$C$ 分别向坐标轴作垂线证全等，再把点 $C$ 向下平移到双曲线上的点 $C'$",
          "legend": [
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\triangle AOB$（$OA=1$，$OB=3$）"
            },
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "垂线 $DE$ 及与 $\\triangle AOB$ 全等的 $\\triangle DEA$"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "垂线 $CF$ 及与 $\\triangle AOB$ 全等的 $\\triangle CFB$"
            },
            {
              "color": "#16a34a",
              "style": "dash",
              "label": "点 $C(3,4)$ 向下平移 $\\dfrac{8}{3}$ 个单位到达点 $C'$"
            }
          ]
        }
      ],
      "pitfalls": [
        "求出 $AE=3$ 就把点 $D$ 的横坐标写成 $3$，漏加 $OA=1$；$OE=OA+AE=4$。",
        "算出 $y=\\dfrac{4}{3}$ 就直接选 D，忘记用原来的纵坐标 $4$ 减去 $\\dfrac{4}{3}$。"
      ],
      "summary": "坐标系里斜放的正方形求顶点坐标：过顶点向坐标轴作垂线，构造全等直角三角形；上下平移时横坐标不变、纵坐标上加下减。"
    },
    "13": {
      "answer": "3",
      "knowledge": [
        {
          "name": "比例的基本性质与代换求值",
          "content": "由 $\\dfrac{x}{y}=\\dfrac{a}{b}$ 可以交叉相乘得 $bx=ay$，或者设 $x=ak$、$y=bk$（$k\\ne0$），代入分式约去公共字母就能算出值。"
        }
      ],
      "keys": [
        {
          "q": "$\\frac{x}{y}=\\frac{3}{4}$",
          "m": "交叉相乘得 $4x=3y$，可以直接把分子里的 $4x$ 换成 $3y$。",
          "at": [
            [
              1,
              "交叉相乘得 $4x=3y$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "分式 $\\frac{4x+3y}{2y}=$",
          "m": "统一成只含 $y$ 的分式，再约分求值。"
        }
      ],
      "idea": "由 $\\dfrac{x}{y}=\\dfrac{3}{4}$ 得到 $4x=3y$，把分式分子里的 $4x$ 换成 $3y$，合并后约去 $y$。",
      "steps": [
        {
          "title": "用 $4x=3y$ 代换并约分",
          "work": [
            "$\\because \\dfrac{x}{y}=\\dfrac{3}{4}$",
            "$\\therefore$ 交叉相乘得 $4x=3y$（比例的基本性质）",
            "$\\dfrac{4x+3y}{2y}=\\dfrac{3y+3y}{2y}$（把分子里的 $4x$ 换成 $3y$）",
            "$=\\dfrac{6y}{2y}$（合并分子）",
            "$=3$（因为 $y\\ne0$，分子、分母同除以 $2y$）"
          ],
          "why": "要求的分式分子正好有 $4x$，换成 $3y$ 后分子、分母都只剩字母 $y$，一步就能约掉。"
        }
      ],
      "end": [
        1,
        "$=3$"
      ],
      "check": "用设 $k$ 法验一遍：设 $x=3k$，$y=4k$（$k\\ne0$），代入得 $\\dfrac{4\\times3k+3\\times4k}{2\\times4k}=\\dfrac{24k}{8k}=3$，结果一致。",
      "pitfalls": [
        "把 $4x$ 错代成 $4y$，或者约分时漏掉分母的 $2$，会错填 $6$。"
      ],
      "summary": "已知两个字母的比求齐次分式的值：用交叉相乘代换，或者用设 $k$ 法把所有字母换成同一个 $k$ 再约分。"
    },
    "14": {
      "answer": "-4",
      "knowledge": [
        {
          "name": "反比例函数图象上点的坐标特征",
          "content": "点 $(x,y)$ 在反比例函数 $y=\\dfrac{k}{x}$（$k\\ne0$）的图象上，把点的横坐标代入 $x$、纵坐标代入 $y$，等式成立（即 $xy=k$）。已知一个坐标求另一个坐标时用。"
        }
      ],
      "keys": [
        {
          "q": "点 $(a,-3)$",
          "m": "把 $x=a$，$y=-3$ 代入反比例函数表达式。",
          "at": [
            [
              1,
              "把 $x=a$，$y=-3$ 代入"
            ]
          ]
        },
        {
          "q": "$y=\\frac{12}{x}$",
          "m": "图象上的点满足 $xy=12$。",
          "at": [
            [
              1,
              "$-3=\\dfrac{12}{a}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$a$ 的值",
          "m": "解关于 $a$ 的方程。"
        }
      ],
      "idea": "把 $x=a$、$y=-3$ 直接代入 $y=\\dfrac{12}{x}$，解方程求出 $a$。",
      "steps": [
        {
          "title": "代入坐标求 $a$",
          "work": [
            "把 $x=a$，$y=-3$ 代入 $y=\\dfrac{12}{x}$，得 $-3=\\dfrac{12}{a}$",
            "$-3a=12$（两边都乘 $a$）",
            "$a=-4$（两边都除以 $-3$）"
          ],
          "why": "点在函数图象上，点的坐标就一定满足函数表达式。"
        }
      ],
      "end": [
        1,
        "$a=-4$"
      ],
      "check": "把 $a=-4$ 代入检验：$(-4)\\times(-3)=12$，满足 $xy=12$，正确。",
      "pitfalls": [
        "忘记负号，算成 $12\\div3=4$，会错填 $4$。"
      ],
      "summary": "已知点在反比例函数 $y=\\dfrac{k}{x}$ 图象上求未知坐标：直接用 $xy=k$ 列方程。"
    },
    "15": {
      "answer": "12",
      "knowledge": [
        {
          "name": "两角分别相等的两个三角形相似",
          "content": "一个三角形的两个角分别等于另一个三角形的两个角，这两个三角形相似。测量旗杆、大树高度时，物体垂直于地面得直角，再加公共角证相似。"
        },
        {
          "name": "相似三角形的对应边成比例",
          "content": "两个三角形相似时，对应边的比相等。列比例式时要找准大三角形的整条底边。"
        }
      ],
      "keys": [
        {
          "q": "长 $3.2\\text{m}$ 的竹竿",
          "m": "竹竿竖直立在地面上，长度 $DE=3.2\\text{ m}$。",
          "at": [
            [
              2,
              "代入 $DE=3.2$"
            ]
          ]
        },
        {
          "q": "恰好落在地面上的同一点",
          "m": "旗杆顶端 $A$、竹竿顶端 $D$ 和地面上的影子交点 $C$ 共线，两个直角三角形共用 $\\angle C$。",
          "at": [
            [
              1,
              "$\\angle C=\\angle C$（公共角）"
            ]
          ]
        },
        {
          "q": "竹竿与这一点相距 $8\\text{m}$，与旗杆相距 $22\\text{m}$",
          "m": "$CE=8\\text{ m}$，$EB=22\\text{ m}$，大三角形的底边是 $CB=8+22=30\\text{ m}$，不是 $22\\text{ m}$。",
          "at": [
            [
              2,
              "$CB=CE+EB=8+22=30$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "旗杆的高度",
          "m": "列比例式求出线段 $AB$ 的长。"
        }
      ],
      "idea": "给竹竿、旗杆和影子重合点标上字母，证明两个直角三角形相似，用整段影长 $CB=8+22=30\\text{ m}$ 列比例式求旗杆高度。",
      "steps": [
        {
          "title": "标字母，证明 $\\triangle CDE\\sim\\triangle CAB$",
          "work": [
            "记影子重合点为 $C$，竹竿为 $DE$（点 $E$ 在地面上，图中蓝色填充为 $\\triangle CDE$），旗杆为 $AB$（点 $B$ 在地面上，图中红色实线）",
            "$\\because$ 竹竿 $DE$ 和旗杆 $AB$ 都垂直于地面 $CB$",
            "$\\therefore \\angle DEC=\\angle ABC=90^\\circ$（垂直的定义）",
            "又 $\\angle C=\\angle C$（公共角）",
            "$\\therefore \\triangle CDE\\sim\\triangle CAB$（两角分别相等的两个三角形相似）"
          ],
          "why": "竹竿和旗杆都竖直立在地面上，再加上公共角 $\\angle C$，直接凑齐两对相等的角。"
        },
        {
          "title": "列比例式求旗杆的高 $AB$",
          "work": [
            "$\\because \\triangle CDE\\sim\\triangle CAB$",
            "$\\therefore \\dfrac{DE}{AB}=\\dfrac{CE}{CB}$（相似三角形的对应边成比例）",
            "$CB=CE+EB=8+22=30$（m）",
            "$\\dfrac{3.2}{AB}=\\dfrac{8}{30}$（代入 $DE=3.2$，$CE=8$，$CB=30$）",
            "$8AB=3.2\\times30=96$（交叉相乘）",
            "$AB=12$（两边都除以 $8$）"
          ],
          "why": "与 $CE$ 对应的是大三角形的整条直角边 $CB$，必须先把 $8$ 和 $22$ 加起来。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$AB=12$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 219.44\"><polygon points=\"41.11,173.06 125.56,139.28 125.56,173.06\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"41.11\" y1=\"173.06\" x2=\"357.78\" y2=\"173.06\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"125.56\" y1=\"139.28\" x2=\"125.56\" y2=\"173.06\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"41.11\" y1=\"173.06\" x2=\"357.78\" y2=\"46.39\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"357.78\" y1=\"46.39\" x2=\"357.78\" y2=\"173.06\" stroke=\"#e11d48\" stroke-width=\"2.4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"125.56,165.06 117.56,165.06 117.56,173.06\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"357.78,165.06 349.78,165.06 349.78,173.06\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"41.11\" cy=\"173.06\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"25.11\" y=\"179.06\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"125.56\" cy=\"173.06\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"121.56\" y=\"191.06\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"357.78\" cy=\"173.06\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"362.78\" y=\"189.06\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"125.56\" cy=\"139.28\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"115.56\" y=\"129.28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"357.78\" cy=\"46.39\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"362.78\" y=\"40.39\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">A</text><text x=\"73.33\" y=\"191.06\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">8 m</text><text x=\"227.67\" y=\"191.06\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">22 m</text><text x=\"131.56\" y=\"160.17\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">3.2 m</text></svg>",
          "caption": "给影子重合点 $C$、竹竿 $DE$ 和旗杆 $AB$ 标上字母",
          "legend": [
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "竹竿与地面、光线围成的 $\\triangle CDE$"
            },
            {
              "color": "#e11d48",
              "style": "solid",
              "label": "待求高度的旗杆 $AB$"
            }
          ]
        }
      ],
      "pitfalls": [
        "把竹竿到旗杆的距离 $22\\text{ m}$ 直接当成大三角形的底边 $CB$，列成 $\\dfrac{3.2}{AB}=\\dfrac{8}{22}$，会错填 $8.8$。"
      ],
      "summary": "用竹竿测旗杆高度：先证两个共角直角三角形相似，列比例式时大三角形的底边一定要把两段距离加起来。"
    },
    "16": {
      "answer": "300",
      "knowledge": [
        {
          "name": "反比例函数的实际应用",
          "content": "两个量成反比例时，设 $y=\\dfrac{k}{x}$（$k\\ne0$），先由已知的一组对应值（或图象上的一个点）求出 $k$，再把新的自变量值代入求函数值。"
        }
      ],
      "keys": [
        {
          "q": "近视眼镜的度数 $y$（度）与镜片焦距 $x$（米）成反比例",
          "m": "可以设函数表达式为 $y=\\dfrac{k}{x}$（$k\\ne0$）。",
          "at": [
            [
              1,
              "设 $y=\\dfrac{k}{x}$（$k\\ne0$）"
            ]
          ]
        },
        {
          "q": "图象经过点 $(0.2,500)$",
          "src": "题图",
          "m": "把 $x=0.2$、$y=500$ 代入就能算出 $k$。",
          "at": [
            [
              1,
              "把 $x=0.2$，$y=500$ 代入"
            ]
          ]
        },
        {
          "q": "焦距由 $0.2$ 米调整到 $0.5$ 米",
          "m": "把 $x=0.5$ 代入表达式算出调整后的度数。",
          "at": [
            [
              2,
              "把 $x=0.5$ 代入 $y=\\dfrac{100}{x}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "度数减少了",
          "m": "用原来的 $500$ 度减去调整后的度数，不要直接填调整后的度数。"
        }
      ],
      "idea": "先从题图读出点 $(0.2,500)$ 求出反比例函数表达式，再把 $x=0.5$ 代入算出调整后的度数，最后与 $500$ 度作差。",
      "steps": [
        {
          "title": "求反比例函数表达式",
          "work": [
            "设 $y=\\dfrac{k}{x}$（$k\\ne0$）",
            "由题图知函数图象经过点 $(0.2,500)$，把 $x=0.2$，$y=500$ 代入得 $500=\\dfrac{k}{0.2}$",
            "$k=500\\times0.2=100$",
            "$\\therefore y=\\dfrac{100}{x}$"
          ],
          "why": "只有一个未知数 $k$，代入题图里标出的一个点就能确定完整表达式。"
        },
        {
          "title": "求调整后的度数和减少的度数",
          "work": [
            "把 $x=0.5$ 代入 $y=\\dfrac{100}{x}$，得 $y=\\dfrac{100}{0.5}=200$（度）",
            "近视眼镜的度数减少了 $500-200=300$（度）"
          ],
          "why": "$200$ 度是矫正后的度数，题目问的是“减少了”多少度，还要再用 $500$ 减去 $200$。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$500-200=300$"
      ],
      "pitfalls": [
        "算出 $x=0.5$ 对应 $200$ 度就直接填 $200$，漏看了题目中的“减少了”三个字。"
      ],
      "summary": "反比例函数应用题：先用已知点求 $k$，再代入新值求解，最后对照问题看要不要作差。"
    },
    "17": {
      "answer": "10",
      "knowledge": [
        {
          "name": "相似三角形面积的比等于相似比的平方",
          "content": "两个三角形相似，对应边的比是 $m:n$ 时，面积的比是 $m^2:n^2$。求被平行线截出的小三角形或四边形面积时用。"
        }
      ],
      "keys": [
        {
          "q": "$DE\\parallel AB$",
          "m": "平行线带来相等的同位角，可得 $\\triangle CDE\\sim\\triangle CAB$。",
          "at": [
            [
              1,
              "$\\because DE\\parallel AB$"
            ]
          ]
        },
        {
          "q": "$\\frac{CD}{AD}=2:1$",
          "m": "$CD$ 占 $2$ 份、$AD$ 占 $1$ 份，整条边 $CA$ 占 $3$ 份，所以相似比 $CD:CA=2:3$。",
          "at": [
            [
              2,
              "$\\because \\dfrac{CD}{AD}=\\dfrac{2}{1}$"
            ]
          ]
        },
        {
          "q": "$\\triangle ABC$ 的面积是 $18$",
          "m": "按面积比算出 $S_{\\triangle CDE}$，再用 $18$ 减去 $S_{\\triangle CDE}$。",
          "at": [
            [
              2,
              "代入 $S_{\\triangle CAB}=18$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "四边形 $ABED$ 的面积",
          "m": "用大三角形 $\\triangle ABC$ 的面积减去小三角形 $\\triangle CDE$ 的面积。"
        }
      ],
      "idea": "先证 $\\triangle CDE\\sim\\triangle CAB$，由 $CD:AD=2:1$ 推出相似比 $CD:CA=2:3$，把相似比平方得面积比 $4:9$，算出 $S_{\\triangle CDE}$ 后再用 $18$ 相减。",
      "steps": [
        {
          "title": "证明 $\\triangle CDE\\sim\\triangle CAB$",
          "work": [
            "$\\because DE\\parallel AB$",
            "$\\therefore \\angle CDE=\\angle A$，$\\angle CED=\\angle B$（两直线平行，同位角相等）",
            "$\\therefore \\triangle CDE\\sim\\triangle CAB$（两角分别相等的两个三角形相似）"
          ],
          "why": "$DE$ 平行于 $AB$，把 $\\triangle ABC$ 截出一个与原三角形相似的小三角形 $\\triangle CDE$。"
        },
        {
          "title": "用相似比求 $S_{\\triangle CDE}$ 和四边形 $ABED$ 的面积",
          "work": [
            "$\\because \\dfrac{CD}{AD}=\\dfrac{2}{1}$",
            "$\\therefore \\dfrac{CD}{CA}=\\dfrac{CD}{CD+AD}=\\dfrac{2}{2+1}=\\dfrac{2}{3}$",
            "$\\because \\triangle CDE\\sim\\triangle CAB$",
            "$\\therefore \\dfrac{S_{\\triangle CDE}}{S_{\\triangle CAB}}=\\left(\\dfrac{CD}{CA}\\right)^2=\\left(\\dfrac{2}{3}\\right)^2=\\dfrac{4}{9}$（相似三角形面积的比等于相似比的平方）",
            "$S_{\\triangle CDE}=18\\times\\dfrac{4}{9}=8$（代入 $S_{\\triangle CAB}=18$）",
            "$\\therefore S_{\\text{四边形}ABED}=S_{\\triangle ABC}-S_{\\triangle CDE}=18-8=10$"
          ],
          "why": "四边形 $ABED$ 和 $\\triangle ABC$ 不相似，必须先算出相似的 $\\triangle CDE$ 的面积，再用总面积相减。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$\\therefore S_{\\text{四边形}ABED}=S_{\\triangle ABC}-S_{\\triangle CDE}=18-8=10$"
      ],
      "pitfalls": [
        "把 $CD:AD=2:1$ 直接当成相似比；$AD$ 不是 $\\triangle CAB$ 的边，对应边是整条边 $CA$，相似比是 $2:3$。",
        "把面积比忘平方，直接用 $18\\times\\dfrac{2}{3}=12$ 算 $S_{\\triangle CDE}$ 错填 $6$，或算出 $S_{\\triangle CDE}=8$ 后忘了用 $18-8$ 求四边形面积。"
      ],
      "summary": "平行线分三角形求面积：先找小三角形与大三角形整条对应边的相似比，平方得到面积比，再用减法求下方四边形的面积。"
    },
    "18": {
      "answer": "$\\frac{1+\\sqrt{5}}{2}$",
      "knowledge": [
        {
          "name": "等腰直角三角形的判定与全等构造",
          "content": "三角形有两个角都是 $45^\\circ$ 时，第三个角是 $90^\\circ$，且这两条直角边相等。在坐标系中遇到直角顶点不在坐标轴上的等腰直角三角形，过直角顶点作坐标轴的垂线，再作垂线可构造全等直角三角形。"
        },
        {
          "name": "一元二次方程的求根公式",
          "content": "方程 $ax^2+bx+c=0$（$a\\ne0$）当 $\\Delta=b^2-4ac\\ge0$ 时，根为 $x=\\dfrac{-b\\pm\\sqrt{b^2-4ac}}{2a}$。方程不易因式分解时用。"
        }
      ],
      "keys": [
        {
          "q": "$y=\\frac{k}{x}(x>0)$",
          "m": "双曲线在第一象限，$k>0$，点 $A$、$B$ 的横、纵坐标之积都等于 $k$。",
          "at": [
            [
              1,
              "点 $A$ 在双曲线 $y=\\dfrac{k}{x}$（$x>0$）上"
            ],
            [
              3,
              "点 $B(k+1,k-1)$ 在双曲线 $y=\\dfrac{k}{x}$ 上"
            ]
          ]
        },
        {
          "q": "点 $A$ 在点 $B$ 的左侧",
          "m": "点 $A$ 横坐标较小、纵坐标较大，点 $B$ 的纵坐标在 $0$ 与 $k$ 之间。",
          "at": [
            [
              2,
              "点 $A$ 在点 $B$ 的左侧且两点都在第一象限"
            ]
          ]
        },
        {
          "q": "点 $A$ 的横坐标为 $1$",
          "m": "代入双曲线直接得到 $A(1,k)$。",
          "at": [
            [
              1,
              "把 $x=1$ 代入得 $y=k$，故 $A(1,k)$"
            ]
          ]
        },
        {
          "q": "$\\angle AOB=\\angle OBA=45^\\circ$",
          "m": "可得 $\\angle OAB=90^\\circ$ 且 $OA=AB$，为构造全等三角形提供直角和等边。",
          "at": [
            [
              1,
              "$\\because \\angle AOB=\\angle OBA=45^\\circ$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$k$ 的值",
          "m": "用 $k$ 表示出点 $B$ 的坐标，代入双曲线解关于 $k$ 的一元二次方程。"
        }
      ],
      "idea": "先由两个 $45^\\circ$ 角得出 $\\triangle OAB$ 是以点 $A$ 为直角顶点的等腰直角三角形，再作垂线 $AC\\perp x$ 轴、$BD\\perp AC$，证 $\\triangle ACO\\cong\\triangle BDA$，用 $k$ 表示出点 $B$ 的坐标并代入双曲线求 $k$。",
      "steps": [
        {
          "title": "表示点 $A$ 的坐标，确定 $\\triangle OAB$ 的形状",
          "work": [
            "$\\because$ 点 $A$ 在双曲线 $y=\\dfrac{k}{x}$（$x>0$）上，且横坐标为 $1$",
            "$\\therefore$ 由题图知双曲线在第一象限，$k>0$；把 $x=1$ 代入得 $y=k$，故 $A(1,k)$",
            "$\\because \\angle AOB=\\angle OBA=45^\\circ$",
            "$\\therefore \\angle OAB=180^\\circ-45^\\circ-45^\\circ=90^\\circ$（三角形内角和为 $180^\\circ$）",
            "$\\therefore OA=AB$（等角对等边，图中绿色短刻度线与直角标出）"
          ],
          "why": "先用 $k$ 表示出点 $A$，再把两个 $45^\\circ$ 角转化成“直角加等边”，后面就能构造全等。"
        },
        {
          "title": "作垂线证全等，用 $k$ 表示点 $B$ 的坐标",
          "work": [
            "过点 $A$ 作 $AC\\perp x$ 轴于点 $C$，过点 $B$ 作 $BD\\perp AC$ 于点 $D$（图中红色虚线）",
            "$\\because$ 点 $A$ 在点 $B$ 的左侧且两点都在第一象限，且 $k>0$ 时在第一象限内 $y$ 随 $x$ 增大而减小",
            "$\\therefore$ 点 $B$ 的横坐标大于 $1$、纵坐标在 $0$ 与 $k$ 之间，故点 $D$ 在线段 $AC$ 上，线段 $AC$ 在 $\\angle OAB$ 内部",
            "$\\therefore \\angle OAC+\\angle DAB=\\angle OAB=90^\\circ$",
            "$\\because BD\\perp AC$，$\\therefore \\angle BDA=90^\\circ$",
            "$\\therefore \\angle ABD+\\angle DAB=90^\\circ$（直角三角形的两个锐角互余）",
            "$\\therefore \\angle OAC=\\angle ABD$（同角的余角相等）",
            "在 $\\triangle ACO$ 和 $\\triangle BDA$ 中，$\\angle ACO=\\angle BDA=90^\\circ$，$\\angle OAC=\\angle ABD$，$OA=AB$",
            "$\\therefore \\triangle ACO\\cong\\triangle BDA$（AAS，图中红色与蓝色填充三角形）",
            "$\\therefore BD=AC=k$，$AD=OC=1$（全等三角形的对应边相等）",
            "$\\therefore CD=AC-AD=k-1$，点 $B$ 到 $y$ 轴的距离为 $OC+BD=1+k$，到 $x$ 轴的距离为 $CD=k-1$",
            "$\\therefore$ 点 $B$ 的坐标为 $(k+1,k-1)$"
          ],
          "why": "直角顶点 $A$ 的坐标已知，过点 $A$ 作垂直于 $x$ 轴的线段 $AC$，再过点 $B$ 向线段 $AC$ 作垂线，就能把 $OA$、$AB$ 放进一对全等直角三角形里。"
        },
        {
          "title": "代入双曲线解方程求 $k$",
          "work": [
            "$\\because$ 点 $B(k+1,k-1)$ 在双曲线 $y=\\dfrac{k}{x}$ 上",
            "$\\therefore (k+1)(k-1)=k$",
            "$k^2-1=k$（平方差公式展开）",
            "$k^2-k-1=0$（移项）",
            "方程中 $a=1$，$b=-1$，$c=-1$，$\\Delta=(-1)^2-4\\times1\\times(-1)=5$",
            "$k=\\dfrac{1\\pm\\sqrt{5}}{2}$（一元二次方程求根公式）",
            "$\\because k>0$（且点 $B$ 在第一象限，需 $k-1>0$）",
            "$\\therefore$ 舍去负根 $\\dfrac{1-\\sqrt{5}}{2}$，得 $k=\\dfrac{1+\\sqrt{5}}{2}$"
          ],
          "why": "点 $B$ 也在双曲线上，横、纵坐标的乘积等于 $k$，正好列出只含 $k$ 的方程。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "$k=\\dfrac{1+\\sqrt{5}}{2}$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 328.67\"><polygon points=\"153.04,119.78 153.04,266 62.67,266\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"299.26,210.15 153.04,210.15 153.04,119.78\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"22\" y1=\"266\" x2=\"388\" y2=\"266\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"62.67\" y1=\"306.67\" x2=\"62.67\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M388,266 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M62.67,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"113.27,4.89 114.88,12.91 116.48,20.45 118.09,27.56 119.69,34.27 121.29,40.61 122.9,46.61 124.5,52.3 126.11,57.71 127.71,62.84 129.31,67.73 130.92,72.39 132.52,76.84 134.13,81.08 135.73,85.14 137.34,89.03 138.94,92.75 140.54,96.32 142.15,99.74 143.75,103.03 145.36,106.19 146.96,109.24 148.56,112.16 150.17,114.98 151.77,117.7 153.38,120.32 154.98,122.86 156.58,125.3 158.19,127.66 159.79,129.95 161.4,132.16 163,134.3 164.6,136.37 166.21,138.38 167.81,140.33 169.42,142.21 171.02,144.05 172.62,145.83 174.23,147.55 175.83,149.23 177.44,150.86 179.04,152.45 180.65,154 182.25,155.5 183.85,156.96 185.46,158.38 187.06,159.77 188.67,161.12 190.27,162.44 191.87,163.73 193.48,164.98 195.08,166.21 196.69,167.4 198.29,168.57 199.89,169.71 201.5,170.82 203.1,171.91 204.71,172.97 206.31,174.01 207.91,175.02 209.52,176.02 211.12,176.99 212.73,177.94 214.33,178.87 215.93,179.78 217.54,180.68 219.14,181.55 220.75,182.41 222.35,183.25 223.96,184.07 225.56,184.88 227.16,185.67 228.77,186.44 230.37,187.21 231.98,187.95 233.58,188.68 235.18,189.4 236.79,190.11 238.39,190.8 240,191.48 241.6,192.15 243.2,192.81 244.81,193.45 246.41,194.08 248.02,194.71 249.62,195.32 251.22,195.92 252.83,196.51 254.43,197.09 256.04,197.66 257.64,198.23 259.24,198.78 260.85,199.32 262.45,199.86 264.06,200.39 265.66,200.9 267.27,201.41 268.87,201.92 270.47,202.41 272.08,202.9 273.68,203.38 275.29,203.85 276.89,204.32 278.49,204.77 280.1,205.23 281.7,205.67 283.31,206.11 284.91,206.54 286.51,206.97 288.12,207.39 289.72,207.8 291.33,208.21 292.93,208.61 294.53,209.01 296.14,209.4 297.74,209.79 299.35,210.17 300.95,210.54 302.55,210.92 304.16,211.28 305.76,211.64 307.37,212 308.97,212.35 310.58,212.7 312.18,213.04 313.78,213.38 315.39,213.71 316.99,214.04 318.6,214.37 320.2,214.69 321.8,215.01 323.41,215.32 325.01,215.63 326.62,215.94 328.22,216.24 329.82,216.54 331.43,216.83 333.03,217.12 334.64,217.41 336.24,217.7 337.84,217.98 339.45,218.26 341.05,218.53 342.66,218.8 344.26,219.07 345.86,219.34 347.47,219.6 349.07,219.86 350.68,220.12 352.28,220.37 353.89,220.62 355.49,220.87 357.09,221.12 358.7,221.36 360.3,221.6 361.91,221.84 363.51,222.08 365.11,222.31 366.72,222.54 368.32,222.77 369.93,222.99\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"62.67\" y1=\"266\" x2=\"153.04\" y2=\"119.78\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"62.67\" y1=\"266\" x2=\"299.26\" y2=\"210.15\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"153.04\" y1=\"119.78\" x2=\"299.26\" y2=\"210.15\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"153.04\" y1=\"119.78\" x2=\"153.04\" y2=\"266\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"299.26\" y1=\"210.15\" x2=\"153.04\" y2=\"210.15\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"384\" y=\"284\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"70.67\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"48.67\" y=\"282\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"153.04,258 145.04,258 145.04,266\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"153.04,202.15 161.04,202.15 161.04,210.15\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"148.31,127.43 155.96,132.17 160.69,124.51\" stroke=\"#16a34a\" stroke-width=\"1.3\" fill=\"none\"/><line x1=\"103.6\" y1=\"190.26\" x2=\"112.11\" y2=\"195.52\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><line x1=\"228.78\" y1=\"160.71\" x2=\"223.52\" y2=\"169.22\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><circle cx=\"153.04\" cy=\"119.78\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"159.04\" y=\"111.78\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"299.26\" cy=\"210.15\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"305.26\" y=\"202.15\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"153.04\" cy=\"266\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"149.04\" y=\"284\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">C</text><circle cx=\"153.04\" cy=\"210.15\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"135.04\" y=\"215.15\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">D</text></svg>",
          "caption": "过点 $A$ 作 $AC\\perp x$ 轴、过点 $B$ 作 $BD\\perp AC$，证 $\\triangle ACO\\cong\\triangle BDA$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "垂线 $AC$（$AC\\perp x$ 轴）与 $BD$（$BD\\perp AC$）"
            },
            {
              "color": "#e11d48",
              "style": "fill",
              "label": "$\\triangle ACO$"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "$\\triangle BDA$，与 $\\triangle ACO$ 全等"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "$OA=AB$ 且 $\\angle OAB=90^\\circ$"
            }
          ]
        }
      ],
      "pitfalls": [
        "把点 $B$ 的纵坐标错写成 $1$ 或 $k+1$；点 $D$ 在点 $A$ 下方 $1$ 个单位处，纵坐标应是 $k-1$。",
        "解出两个根后忘记根据第一象限条件舍去负根 $\\dfrac{1-\\sqrt{5}}{2}$。"
      ],
      "summary": "反比例函数里的等腰直角三角形：用 $k$ 表示一个顶点，作垂直于坐标轴的辅助线证全等，再用 $k$ 表示另一个顶点代入双曲线列方程。"
    },
    "19": {
      "answer": "（1）$x_1=4$，$x_2=1$；（2）$x_1=-7$，$x_2=1$",
      "knowledge": [
        {
          "name": "因式分解法解一元二次方程",
          "content": "把一元二次方程化成右边为 $0$、左边是两个一次因式乘积的形式 $(ax+b)(cx+d)=0$，就能拆成两个一元一次方程 $ax+b=0$ 或 $cx+d=0$ 分别求解。方程两边有公因式或容易分解成两数相乘时用。"
        }
      ],
      "keys": [
        {
          "q": "$x(x-4)=(x-4)$",
          "m": "等号两边都有公因式 $(x-4)$，把右边整体移到左边再提取公因式，不能直接两边同除以 $(x-4)$。",
          "at": [
            [
              1,
              "$x(x-4)-(x-4)=0$"
            ]
          ]
        },
        {
          "q": "$x^2+6x-7=0$",
          "m": "常数项 $-7=7\\times(-1)$，且 $7+(-1)=6$ 正好等于一次项系数，直接因式分解。",
          "at": [
            [
              2,
              "$(x+7)(x-1)=0$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "解方程",
          "m": "分别求出两个一元二次方程的全部根。"
        }
      ],
      "idea": "两道小题都用因式分解法：第（1）题移项后提取公因式 $(x-4)$；第（2）题把 $x^2+6x-7$ 分解成 $(x+7)(x-1)$。",
      "steps": [
        {
          "title": "（1）移项并提取公因式",
          "work": [
            "$x(x-4)-(x-4)=0$（把右边的 $(x-4)$ 整体移到左边）",
            "$(x-4)(x-1)=0$（提取公因式 $(x-4)$，注意第二项剩下 $-1$）",
            "$x-4=0$ 或 $x-1=0$（两个因式的积为 $0$，至少有一个因式为 $0$）",
            "$\\therefore x_1=4$，$x_2=1$"
          ],
          "why": "如果两边直接除以 $(x-4)$，当 $x=4$ 时除数是 $0$，会把 $x=4$ 这个根丢掉，所以一定要先移项再提公因式。"
        },
        {
          "title": "（2）因式分解求解",
          "work": [
            "$x^2+6x-7=0$",
            "$(x+7)(x-1)=0$（$-7=7\\times(-1)$，且 $7+(-1)=6$）",
            "$x+7=0$ 或 $x-1=0$（两个因式的积为 $0$，至少有一个因式为 $0$）",
            "$\\therefore x_1=-7$，$x_2=1$"
          ],
          "why": "二次项系数是 $1$，常数项 $-7$ 只有 $7\\times(-1)$ 和 $(-7)\\times1$ 两种整数拆法，凑出 $+6$ 很快。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore x_1=-7$，$x_2=1$"
      ],
      "check": "把根代回原方程检验：（1）$x=4$ 时左边 $4\\times0=0$、右边 $0$；$x=1$ 时左边 $1\\times(-3)=-3$、右边 $-3$。（2）$x=-7$ 时 $(-7)^2+6\\times(-7)-7=49-42-7=0$；$x=1$ 时 $1^2+6\\times1-7=0$。四个根都正确。",
      "pitfalls": [
        "第（1）题两边直接约去 $(x-4)$ 只得 $x=1$，漏掉根 $x=4$。",
        "第（2）题符号写反成 $(x-7)(x+1)=0$，展开是一次项 $-6x$，不是 $+6x$。"
      ],
      "summary": "解一元二次方程先看有没有公因式或能否直接因式分解，提公因式前先移项让右边等于 $0$，切忌两边同除以含未知数的式子。"
    },
    "20": {
      "answer": "$\\triangle ABC\\sim\\triangle ADE$",
      "knowledge": [
        {
          "name": "两角分别相等的两个三角形相似",
          "content": "如果一个三角形的两个角分别与另一个三角形的两个角相等，那么这两个三角形相似。题目已知一对角相等、另一对角相差同一个公共角时用。"
        }
      ],
      "keys": [
        {
          "q": "$\\angle B=\\angle D$",
          "m": "已经有一对对应角相等，只需再证出一对对应角相等。",
          "at": [
            [
              1,
              "$\\angle B=\\angle D$（已知）"
            ]
          ]
        },
        {
          "q": "$\\angle 1=\\angle 2$",
          "m": "把 $\\angle 1$ 和 $\\angle 2$ 都加上中间的 $\\angle DAC$，就得到 $\\angle BAC=\\angle DAE$。",
          "at": [
            [
              1,
              "$\\because \\angle 1=\\angle 2$（已知）"
            ]
          ]
        },
        {
          "q": "$\\angle DAC$ 夹在 $\\angle 1$ 和 $\\angle 2$ 之间",
          "src": "题图",
          "m": "$\\angle 1+\\angle DAC=\\angle BAC$，$\\angle 2+\\angle DAC=\\angle DAE$。",
          "at": [
            [
              1,
              "$\\therefore \\angle 1+\\angle DAC=\\angle 2+\\angle DAC$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求证：$\\triangle ABC\\sim\\triangle ADE$",
          "m": "凑齐两对对应角相等后写出相似结论，注意顶点顺序一一对应。"
        }
      ],
      "idea": "先把 $\\angle 1=\\angle 2$ 两边同时加上中间夹着的 $\\angle DAC$，得到 $\\angle BAC=\\angle DAE$，再结合 $\\angle B=\\angle D$ 证明相似。",
      "steps": [
        {
          "title": "由等角加公共角证相似",
          "work": [
            "证明：$\\because \\angle 1=\\angle 2$（已知）",
            "$\\therefore \\angle 1+\\angle DAC=\\angle 2+\\angle DAC$（等式两边同时加同一个角，结果仍相等）",
            "即 $\\angle BAC=\\angle DAE$",
            "在 $\\triangle ABC$ 和 $\\triangle ADE$ 中，$\\angle B=\\angle D$（已知），$\\angle BAC=\\angle DAE$（已证）",
            "$\\therefore \\triangle ABC\\sim\\triangle ADE$（两角分别相等的两个三角形相似）"
          ],
          "why": "$\\angle 1$ 和 $\\angle 2$ 不是 $\\triangle ABC$ 与 $\\triangle ADE$ 的完整内角，各自加上中间的 $\\angle DAC$ 后正好拼成两个三角形的顶角。"
        }
      ],
      "end": [
        1,
        "$\\therefore \\triangle ABC\\sim\\triangle ADE$"
      ],
      "pitfalls": [
        "不写加 $\\angle DAC$ 的过程，直接由 $\\angle 1=\\angle 2$ 跳到相似，会因缺少角相等的推导而扣分。"
      ],
      "summary": "看到两对有公共顶点、错开一个公共角的等角，先把两边都加上（或减去）这个公共角，凑出三角形的内角再证相似。"
    },
    "21": {
      "answer": "（1）$\\triangle DEF$ 见图解，顶点为 $D(1,1)$，$E(2,1)$，$F(3,2)$；（2）$(2,1)$；（3）$\\left(\\dfrac{x}{2},\\dfrac{y}{2}\\right)$",
      "knowledge": [
        {
          "name": "以原点为位似中心的坐标变换",
          "content": "以原点 $O$ 为位似中心，在同侧把图形按相似比 $m:n$ 变换（新图形是原图形的 $\\dfrac{n}{m}$ 倍），原图形上点 $(x,y)$ 的对应点坐标为 $\\left(\\dfrac{n}{m}x,\\dfrac{n}{m}y\\right)$。在网格坐标系中画位似图形、求对应点坐标时用。"
        }
      ],
      "keys": [
        {
          "q": "每个小正方形的边长为 $1$",
          "m": "可以直接在网格中读出 $A(2,2)$、$B(4,2)$、$C(6,4)$。",
          "at": [
            [
              1,
              "由网格读出 $A(2,2)$，$B(4,2)$，$C(6,4)$"
            ]
          ]
        },
        {
          "q": "以原点 $O$ 为位似中心，在第一象限内",
          "m": "$\\triangle DEF$ 与 $\\triangle ABC$ 都在第一象限（原点同侧），对应点坐标乘正数。",
          "at": [
            [
              1,
              "在第一象限内（与 $\\triangle ABC$ 在原点 $O$ 的同侧）"
            ]
          ]
        },
        {
          "q": "$\\triangle ABC$ 与 $\\triangle DEF$ 的相似比为 $2:1$",
          "m": "$\\triangle DEF$ 的边长是 $\\triangle ABC$ 的 $\\dfrac{1}{2}$，各点横、纵坐标都乘 $\\dfrac{1}{2}$。",
          "at": [
            [
              1,
              "对应点的横、纵坐标都乘 $\\dfrac{1}{2}$"
            ],
            [
              3,
              "横、纵坐标都乘 $\\dfrac{1}{2}$"
            ]
          ]
        },
        {
          "q": "点 $B$ 坐标为 $(4,2)$",
          "m": "点 $E$ 对应点 $B$，把 $(4,2)$ 乘 $\\dfrac{1}{2}$ 即得 $E(2,1)$。",
          "at": [
            [
              2,
              "由 $B(4,2)$ 得 $E(2,1)$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "画出 $\\triangle DEF$",
          "m": "先算出 $D$、$E$、$F$ 三个顶点坐标，再描点顺次连线。"
        },
        {
          "goal": true,
          "q": "点 $E$ 的坐标",
          "m": "把点 $B(4,2)$ 的横、纵坐标都乘 $\\dfrac{1}{2}$。"
        },
        {
          "goal": true,
          "q": "对应的点的坐标",
          "m": "写出一般点 $(x,y)$ 变换后的坐标。"
        }
      ],
      "idea": "由网格读出 $A$、$B$、$C$ 的坐标，同侧按 $2:1$ 缩小就是把横、纵坐标都乘 $\\dfrac{1}{2}$，先算出 $D$、$E$、$F$ 坐标再描点连线，并按同样规律写出第（2）（3）问。",
      "steps": [
        {
          "title": "（1）算出 $D$、$E$、$F$ 的坐标并画图",
          "work": [
            "由网格读出 $A(2,2)$，$B(4,2)$，$C(6,4)$",
            "$\\because$ 以原点 $O$ 为位似中心，在第一象限内（与 $\\triangle ABC$ 在原点 $O$ 的同侧），且 $\\triangle ABC$ 与 $\\triangle DEF$ 的相似比为 $2:1$",
            "$\\therefore$ 对应点的横、纵坐标都乘 $\\dfrac{1}{2}$",
            "由 $A(2,2)$ 得 $D\\left(2\\times\\dfrac{1}{2},\\ 2\\times\\dfrac{1}{2}\\right)$，即 $D(1,1)$",
            "由 $B(4,2)$ 得 $E\\left(4\\times\\dfrac{1}{2},\\ 2\\times\\dfrac{1}{2}\\right)$，即 $E(2,1)$",
            "由 $C(6,4)$ 得 $F\\left(6\\times\\dfrac{1}{2},\\ 4\\times\\dfrac{1}{2}\\right)$，即 $F(3,2)$",
            "在坐标系中描出点 $D(1,1)$，$E(2,1)$，$F(3,2)$，顺次连接，$\\triangle DEF$（图中红色实线三角形）即为所求"
          ],
          "why": "先算准三个顶点的坐标再描点，画出的图形精确，还能用蓝色虚线核对对应顶点与原点 $O$ 在同一直线上。"
        },
        {
          "title": "（2）写出点 $E$ 的坐标",
          "work": [
            "点 $E$ 是点 $B$ 的对应点，由 $B(4,2)$ 得 $E(2,1)$"
          ],
          "why": "题干说明了点 $A$，$B$，$C$ 分别对应点 $D$，$E$，$F$。"
        },
        {
          "title": "（3）写出线段 $AC$ 上点 $(x,y)$ 对应的点的坐标",
          "work": [
            "位似变换中图形上每个点都按相同规律变化，横、纵坐标都乘 $\\dfrac{1}{2}$",
            "$\\therefore$ 线段 $AC$ 上点 $(x,y)$ 对应的点的坐标为 $\\left(\\dfrac{x}{2},\\dfrac{y}{2}\\right)$"
          ],
          "why": "整个图形都在同一变换下，不只是顶点，边上任意一点也乘 $\\dfrac{1}{2}$。"
        }
      ],
      "crux": 1,
      "end": [
        3,
        "$\\left(\\dfrac{x}{2},\\dfrac{y}{2}\\right)$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 356.63\"><line x1=\"93.7\" y1=\"306.3\" x2=\"93.7\" y2=\"46.0\" stroke=\"#cbd5e1\" stroke-width=\"0.9\" stroke-dasharray=\"3 3\"/><line x1=\"137.1\" y1=\"306.3\" x2=\"137.1\" y2=\"46.0\" stroke=\"#cbd5e1\" stroke-width=\"0.9\" stroke-dasharray=\"3 3\"/><line x1=\"180.5\" y1=\"306.3\" x2=\"180.5\" y2=\"46.0\" stroke=\"#cbd5e1\" stroke-width=\"0.9\" stroke-dasharray=\"3 3\"/><line x1=\"223.9\" y1=\"306.3\" x2=\"223.9\" y2=\"46.0\" stroke=\"#cbd5e1\" stroke-width=\"0.9\" stroke-dasharray=\"3 3\"/><line x1=\"267.2\" y1=\"306.3\" x2=\"267.2\" y2=\"46.0\" stroke=\"#cbd5e1\" stroke-width=\"0.9\" stroke-dasharray=\"3 3\"/><line x1=\"310.6\" y1=\"306.3\" x2=\"310.6\" y2=\"46.0\" stroke=\"#cbd5e1\" stroke-width=\"0.9\" stroke-dasharray=\"3 3\"/><line x1=\"354.0\" y1=\"306.3\" x2=\"354.0\" y2=\"46.0\" stroke=\"#cbd5e1\" stroke-width=\"0.9\" stroke-dasharray=\"3 3\"/><line x1=\"50.4\" y1=\"262.9\" x2=\"354.0\" y2=\"262.9\" stroke=\"#cbd5e1\" stroke-width=\"0.9\" stroke-dasharray=\"3 3\"/><line x1=\"50.4\" y1=\"219.5\" x2=\"354.0\" y2=\"219.5\" stroke=\"#cbd5e1\" stroke-width=\"0.9\" stroke-dasharray=\"3 3\"/><line x1=\"50.4\" y1=\"176.1\" x2=\"354.0\" y2=\"176.1\" stroke=\"#cbd5e1\" stroke-width=\"0.9\" stroke-dasharray=\"3 3\"/><line x1=\"50.4\" y1=\"132.8\" x2=\"354.0\" y2=\"132.8\" stroke=\"#cbd5e1\" stroke-width=\"0.9\" stroke-dasharray=\"3 3\"/><line x1=\"50.4\" y1=\"89.4\" x2=\"354.0\" y2=\"89.4\" stroke=\"#cbd5e1\" stroke-width=\"0.9\" stroke-dasharray=\"3 3\"/><line x1=\"50.4\" y1=\"46.0\" x2=\"354.0\" y2=\"46.0\" stroke=\"#cbd5e1\" stroke-width=\"0.9\" stroke-dasharray=\"3 3\"/><polygon points=\"93.73,262.89 137.11,262.89 180.48,219.52\" fill=\"#e11d48\" fill-opacity=\"0.16\" stroke=\"none\"/><line x1=\"20\" y1=\"306.27\" x2=\"380\" y2=\"306.27\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"50.36\" y1=\"336.63\" x2=\"50.36\" y2=\"20\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M380,306.27 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M50.36,20 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"93.73\" y1=\"303.27\" x2=\"93.73\" y2=\"309.27\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"137.11\" y1=\"303.27\" x2=\"137.11\" y2=\"309.27\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"180.48\" y1=\"303.27\" x2=\"180.48\" y2=\"309.27\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"223.86\" y1=\"303.27\" x2=\"223.86\" y2=\"309.27\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"267.23\" y1=\"303.27\" x2=\"267.23\" y2=\"309.27\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"310.6\" y1=\"303.27\" x2=\"310.6\" y2=\"309.27\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"47.36\" y1=\"262.89\" x2=\"53.36\" y2=\"262.89\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"47.36\" y1=\"219.52\" x2=\"53.36\" y2=\"219.52\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"47.36\" y1=\"176.14\" x2=\"53.36\" y2=\"176.14\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"47.36\" y1=\"132.77\" x2=\"53.36\" y2=\"132.77\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"47.36\" y1=\"89.4\" x2=\"53.36\" y2=\"89.4\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"50.36\" y1=\"306.27\" x2=\"137.11\" y2=\"219.52\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"50.36\" y1=\"306.27\" x2=\"223.86\" y2=\"219.52\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"50.36\" y1=\"306.27\" x2=\"310.6\" y2=\"132.77\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"137.11,219.52 223.86,219.52 310.6,132.77\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"93.73,262.89 137.11,262.89 180.48,219.52\" stroke=\"#e11d48\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"376\" y=\"324.27\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"58.36\" y=\"26\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"36.36\" y=\"322.27\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><text x=\"89.73\" y=\"322.27\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">1</text><text x=\"133.11\" y=\"322.27\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">2</text><text x=\"176.48\" y=\"322.27\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">3</text><text x=\"219.86\" y=\"322.27\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">4</text><text x=\"263.23\" y=\"322.27\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">5</text><text x=\"306.6\" y=\"322.27\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">6</text><text x=\"32.36\" y=\"266.89\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">1</text><text x=\"32.36\" y=\"223.52\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">2</text><text x=\"32.36\" y=\"180.14\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">3</text><text x=\"32.36\" y=\"136.77\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">4</text><text x=\"32.36\" y=\"93.4\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">5</text><circle cx=\"137.11\" cy=\"219.52\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"122.11\" y=\"213.52\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"223.86\" cy=\"219.52\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"229.86\" y=\"233.52\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"310.6\" cy=\"132.77\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"316.6\" y=\"126.77\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"93.73\" cy=\"262.89\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"78.73\" y=\"257.89\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">D</text><circle cx=\"137.11\" cy=\"262.89\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"141.11\" y=\"276.89\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">E</text><circle cx=\"180.48\" cy=\"219.52\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"180\" y=\"233\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">F</text></svg>",
          "caption": "以原点 $O$ 为位似中心，在第一象限内按相似比 $2:1$ 缩小得到 $\\triangle DEF$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "solid",
              "label": "第（1）问画出的 $\\triangle DEF$（$D(1,1)$，$E(2,1)$，$F(3,2)$）"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "位似中心 $O$ 与各组对应顶点的连线"
            }
          ]
        }
      ],
      "pitfalls": [
        "把“$\\triangle ABC$ 与 $\\triangle DEF$ 的相似比为 $2:1$”看反，把坐标乘 $2$ 放大，画错成 $D(4,4)$、$E(8,4)$、$F(12,8)$。先看谁在前谁在后，$\\triangle ABC$ 占 $2$ 份、$\\triangle DEF$ 占 $1$ 份，是缩小为原来的 $\\dfrac{1}{2}$。"
      ],
      "summary": "网格作位似图形：先看清放大还是缩小、同侧还是异侧，把顶点坐标同乘比例系数后再描点连线。"
    },
    "22": {
      "answer": "（1）一次函数 $y_1=x+2$，反比例函数 $y_2=\\dfrac{3}{x}$；（2）$-3<x<0$ 或 $x>1$；（3）$4$",
      "knowledge": [
        {
          "name": "待定系数法求一次函数与反比例函数表达式",
          "content": "反比例函数 $y=\\dfrac{m}{x}$ 只需代入一个交点即可求出 $m$；一次函数 $y=kx+b$ 需要代入两个点的坐标列二元一次方程组求 $k$ 和 $b$。"
        },
        {
          "name": "利用函数图象解不等式",
          "content": "$y_1>y_2$ 表示在相同横坐标处，一次函数图象在反比例函数图象的上方。以两交点横坐标和 $y$ 轴（$x=0$）为分界线分区观察即可写出 $x$ 的范围。"
        },
        {
          "name": "割补法求坐标系中三角形的面积",
          "content": "三角形的三条边都不在坐标轴上时，用直线与坐标轴的交点把三角形拆成两个共底的三角形，底在坐标轴上、高就是顶点的横（或纵）坐标绝对值。"
        }
      ],
      "keys": [
        {
          "q": "相交于 $A(1,3)$，$B(n,-1)$ 两点",
          "m": "点 $A$ 坐标完整，先代入 $y_2$ 求 $m$，再代入点 $B$ 求 $n$，最后用 $A$、$B$ 求一次函数。",
          "at": [
            [
              1,
              "把 $A(1,3)$ 代入 $y_2=\\dfrac{m}{x}$"
            ],
            [
              1,
              "把 $B(n,-1)$ 代入 $y_2=\\dfrac{3}{x}$"
            ],
            [
              2,
              "把 $A(1,3)$ 和 $B(-3,-1)$ 代入 $y_1=kx+b$"
            ]
          ]
        },
        {
          "q": "$y_1>y_2$",
          "m": "找出直线画在双曲线上方时对应的 $x$ 的取值范围，注意 $x\\ne0$ 把图象分成了左右两支。",
          "at": [
            [
              3,
              "直线 $y_1$ 在双曲线 $y_2$ 上方的部分"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求一次函数和反比例函数的表达式",
          "m": "依次算出 $m$、$n$、$k$、$b$ 并写出完整表达式。"
        },
        {
          "goal": true,
          "q": "求 $\\triangle ABO$ 的面积",
          "m": "找到直线与 $y$ 轴的交点 $C$，把 $\\triangle ABO$ 拆成 $\\triangle AOC$ 和 $\\triangle BOC$ 分别算面积。"
        }
      ],
      "idea": "第（1）问由点 $A$ 先定反比例函数，再求点 $B$ 和一次函数；第（2）问用 $x=-3$、$x=0$、$x=1$ 把图象分成四段，找出直线在双曲线上方的两段；第（3）问以直线与 $y$ 轴的交点 $C$ 为界，把 $\\triangle ABO$ 拆成两个三角形求面积。",
      "steps": [
        {
          "title": "（1）求反比例函数表达式和点 $B$ 的坐标",
          "work": [
            "把 $A(1,3)$ 代入 $y_2=\\dfrac{m}{x}$，得 $3=\\dfrac{m}{1}$，解得 $m=3$",
            "$\\therefore$ 反比例函数的表达式为 $y_2=\\dfrac{3}{x}$",
            "把 $B(n,-1)$ 代入 $y_2=\\dfrac{3}{x}$，得 $-1=\\dfrac{3}{n}$，解得 $n=-3$",
            "$\\therefore$ 点 $B$ 的坐标为 $(-3,-1)$"
          ],
          "why": "反比例函数只有 $m$ 一个未知数，先用已知点 $A$ 求出 $m$，才能算出点 $B$ 的横坐标 $n$。"
        },
        {
          "title": "（1）求一次函数表达式",
          "work": [
            "把 $A(1,3)$ 和 $B(-3,-1)$ 代入 $y_1=kx+b$，得 $k+b=3$，$-3k+b=-1$",
            "用第一个方程减第二个方程：$(k+b)-(-3k+b)=3-(-1)$",
            "$4k=4$（去括号、合并同类项）",
            "$k=1$（两边都除以 $4$）",
            "把 $k=1$ 代入 $k+b=3$，得 $1+b=3$，$b=2$",
            "$\\therefore$ 一次函数的表达式为 $y_1=x+2$"
          ],
          "why": "两个方程里都有 $+b$，直接相减就能消去 $b$，算出 $k$。"
        },
        {
          "title": "（2）按交点和 $y$ 轴分区，写出 $y_1>y_2$ 时 $x$ 的范围",
          "work": [
            "过点 $B(-3,-1)$、$A(1,3)$ 分别作竖直线 $x=-3$ 和 $x=1$（图中绿色虚线），连同 $y$ 轴（$x=0$）把 $x$ 分成四段",
            "当 $x<-3$ 时，直线在双曲线下方（$y_1<y_2$）",
            "当 $-3<x<0$ 时，直线在双曲线上方（$y_1>y_2$）",
            "当 $0<x<1$ 时，直线在双曲线下方（$y_1<y_2$）",
            "当 $x>1$ 时，直线在双曲线上方（$y_1>y_2$）",
            "$\\therefore$ 直线 $y_1$ 在双曲线 $y_2$ 上方的部分对应 $x$ 的取值范围是 $-3<x<0$ 或 $x>1$"
          ],
          "why": "反比例函数在 $x=0$ 处断开，用两条绿色虚线和 $y$ 轴划清界限，就不会漏写 $x<0$。"
        },
        {
          "title": "（3）沿 $y$ 轴拆分求 $\\triangle ABO$ 的面积",
          "work": [
            "设直线 $y_1=x+2$ 与 $y$ 轴交于点 $C$，令 $x=0$ 得 $y_1=2$，$\\therefore C(0,2)$，$OC=2$",
            "连接 $OA$（图中红色虚线）和 $OB$（图中蓝色虚线），$y$ 轴把 $\\triangle ABO$ 分成 $\\triangle AOC$（图中红色填充）和 $\\triangle BOC$（图中蓝色填充）",
            "点 $A(1,3)$ 到 $y$ 轴的距离是 $1$，$\\therefore S_{\\triangle AOC}=\\dfrac{1}{2}\\times OC\\times1=\\dfrac{1}{2}\\times2\\times1=1$",
            "点 $B(-3,-1)$ 到 $y$ 轴的距离是 $|-3|=3$，$\\therefore S_{\\triangle BOC}=\\dfrac{1}{2}\\times OC\\times3=\\dfrac{1}{2}\\times2\\times3=3$",
            "$\\therefore S_{\\triangle ABO}=S_{\\triangle AOC}+S_{\\triangle BOC}=1+3=4$"
          ],
          "why": "$\\triangle AOC$ 和 $\\triangle BOC$ 共用 $y$ 轴上的边 $OC$ 作底，高就是点 $A$ 和点 $B$ 横坐标的绝对值，计算最简单。"
        }
      ],
      "crux": 4,
      "end": [
        4,
        "$\\therefore S_{\\triangle ABO}=S_{\\triangle AOC}+S_{\\triangle BOC}=1+3=4$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 394.07\"><polygon points=\"242.41,220.8 285.63,91.15 242.41,134.37\" fill=\"#e11d48\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"242.41,220.8 112.76,264.02 242.41,134.37\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><line x1=\"22\" y1=\"220.8\" x2=\"398\" y2=\"220.8\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"242.41\" y1=\"372.07\" x2=\"242.41\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M398,220.8 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M242.41,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"112.76\" y1=\"359.1\" x2=\"112.76\" y2=\"43.61\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"285.63\" y1=\"359.1\" x2=\"285.63\" y2=\"43.61\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"270.51,21.34 271.25,26.47 271.99,31.35 272.73,36 273.48,40.41 274.22,44.63 274.96,48.65 275.71,52.49 276.45,56.16 277.19,59.68 277.93,63.05 278.68,66.28 279.42,69.38 280.16,72.36 280.91,75.23 281.65,77.98 282.39,80.64 283.13,83.19 283.88,85.66 284.62,88.04 285.36,90.33 286.1,92.55 286.85,94.7 287.59,96.77 288.33,98.78 289.08,100.72 289.82,102.6 290.56,104.42 291.3,106.19 292.05,107.91 292.79,109.57 293.53,111.19 294.28,112.76 295.02,114.28 295.76,115.77 296.5,117.21 297.25,118.61 297.99,119.98 298.73,121.31 299.48,122.6 300.22,123.87 300.96,125.1 301.7,126.3 302.45,127.46 303.19,128.61 303.93,129.72 304.68,130.81 305.42,131.87 306.16,132.9 306.9,133.92 307.65,134.9 308.39,135.87 309.13,136.82 309.88,137.74 310.62,138.65 311.36,139.53 312.1,140.4 312.85,141.25 313.59,142.08 314.33,142.89 315.07,143.69 315.82,144.47 316.56,145.23 317.3,145.98 318.05,146.72 318.79,147.44 319.53,148.14 320.27,148.84 321.02,149.52 321.76,150.18 322.5,150.84 323.25,151.48 323.99,152.11 324.73,152.73 325.47,153.34 326.22,153.94 326.96,154.53 327.7,155.1 328.45,155.67 329.19,156.23 329.93,156.78 330.67,157.32 331.42,157.85 332.16,158.37 332.9,158.88 333.65,159.38 334.39,159.88 335.13,160.37 335.87,160.85 336.62,161.32 337.36,161.79 338.1,162.24 338.84,162.7 339.59,163.14 340.33,163.58 341.07,164.01 341.82,164.43 342.56,164.85 343.3,165.26 344.04,165.67 344.79,166.07 345.53,166.46 346.27,166.85 347.02,167.23 347.76,167.61 348.5,167.99 349.24,168.35 349.99,168.71 350.73,169.07 351.47,169.42 352.22,169.77 352.96,170.11 353.7,170.45 354.44,170.79 355.19,171.12 355.93,171.44 356.67,171.76 357.42,172.08 358.16,172.39 358.9,172.7 359.64,173.01 360.39,173.31 361.13,173.6 361.87,173.9 362.61,174.19 363.36,174.47 364.1,174.76 364.84,175.04 365.59,175.31 366.33,175.58 367.07,175.85 367.81,176.12 368.56,176.38 369.3,176.64 370.04,176.9 370.79,177.15 371.53,177.41 372.27,177.65 373.01,177.9 373.76,178.14 374.5,178.38 375.24,178.62 375.99,178.85 376.73,179.09 377.47,179.31 378.21,179.54 378.96,179.77 379.7,179.99 380.44,180.21 381.19,180.43 381.93,180.64 382.67,180.85 383.41,181.06 384.16,181.27 384.9,181.48 385.64,181.68 386.39,181.88 387.13,182.08 387.87,182.28 388.61,182.48 389.36,182.67\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"34.97,247.82 36.04,247.96 37.12,248.1 38.19,248.24 39.27,248.39 40.34,248.53 41.42,248.68 42.49,248.83 43.57,248.98 44.64,249.14 45.72,249.29 46.79,249.45 47.87,249.61 48.94,249.77 50.02,249.93 51.09,250.09 52.17,250.26 53.24,250.43 54.32,250.59 55.39,250.77 56.47,250.94 57.54,251.11 58.62,251.29 59.69,251.47 60.77,251.65 61.84,251.84 62.92,252.02 63.99,252.21 65.07,252.4 66.14,252.59 67.22,252.79 68.29,252.99 69.37,253.19 70.44,253.39 71.52,253.59 72.59,253.8 73.67,254.01 74.74,254.22 75.82,254.44 76.89,254.66 77.97,254.88 79.04,255.1 80.12,255.33 81.19,255.56 82.27,255.79 83.34,256.03 84.42,256.27 85.49,256.51 86.57,256.76 87.64,257.01 88.72,257.26 89.79,257.52 90.87,257.78 91.94,258.04 93.02,258.31 94.09,258.58 95.17,258.86 96.24,259.14 97.32,259.42 98.39,259.71 99.47,260 100.54,260.3 101.62,260.6 102.69,260.91 103.77,261.22 104.84,261.54 105.92,261.86 106.99,262.18 108.07,262.51 109.14,262.85 110.22,263.19 111.29,263.54 112.37,263.89 113.44,264.25 114.52,264.62 115.59,264.99 116.67,265.37 117.74,265.75 118.82,266.14 119.9,266.54 120.97,266.95 122.05,267.36 123.12,267.78 124.2,268.2 125.27,268.64 126.35,269.08 127.42,269.53 128.5,269.99 129.57,270.46 130.65,270.94 131.72,271.43 132.8,271.92 133.87,272.43 134.95,272.95 136.02,273.47 137.1,274.01 138.17,274.56 139.25,275.12 140.32,275.69 141.4,276.28 142.47,276.87 143.55,277.48 144.62,278.1 145.7,278.74 146.77,279.39 147.85,280.06 148.92,280.74 150,281.44 151.07,282.15 152.15,282.88 153.22,283.63 154.3,284.4 155.37,285.18 156.45,285.99 157.52,286.81 158.6,287.66 159.67,288.53 160.75,289.42 161.82,290.33 162.9,291.27 163.97,292.24 165.05,293.23 166.12,294.25 167.2,295.3 168.27,296.38 169.35,297.5 170.42,298.64 171.5,299.82 172.57,301.04 173.65,302.29 174.72,303.59 175.8,304.92 176.87,306.3 177.95,307.73 179.02,309.2 180.1,310.73 181.17,312.3 182.25,313.94 183.32,315.63 184.4,317.39 185.47,319.21 186.55,321.11 187.62,323.08 188.7,325.12 189.77,327.25 190.85,329.47 191.92,331.79 193,334.2 194.07,336.72 195.15,339.36 196.22,342.12 197.3,345.01 198.37,348.04 199.45,351.23 200.52,354.57 201.6,358.1 202.67,361.81 203.75,365.73 204.82,369.88 205.9,374.27 206.97,378.92\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"52.25\" y1=\"324.53\" x2=\"346.14\" y2=\"30.64\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"242.41\" y1=\"220.8\" x2=\"285.63\" y2=\"91.15\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"242.41\" y1=\"220.8\" x2=\"112.76\" y2=\"264.02\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"394\" y=\"238.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"250.41\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"227\" y=\"241\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"285.63\" cy=\"91.15\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"294\" y=\"97\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">A(1,3)</text><circle cx=\"112.76\" cy=\"264.02\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"40.76\" y=\"274.02\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">B(-3,-1)</text><circle cx=\"242.41\" cy=\"134.37\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"198.41\" y=\"129.37\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">C(0,2)</text><text x=\"96.76\" y=\"37.61\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#16a34a\">x=-3</text><text x=\"289.63\" y=\"39.61\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#16a34a\">x=1</text></svg>",
          "caption": "过点 $A$、$B$ 作竖直线分区，再沿 $y$ 轴把 $\\triangle ABO$ 拆成 $\\triangle AOC$ 与 $\\triangle BOC$",
          "legend": [
            {
              "color": "#16a34a",
              "style": "dash",
              "label": "竖直线 $x=-3$ 和 $x=1$（第（2）问分区用）"
            },
            {
              "color": "#e11d48",
              "style": "fill",
              "label": "$\\triangle AOC$（红色虚线为 $OA$，底 $OC=2$，高 $1$）"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "$\\triangle BOC$（蓝色虚线为 $OB$，底 $OC=2$，高 $3$）"
            }
          ]
        }
      ],
      "check": "第（3）问换用直线与 $x$ 轴的交点检验：令 $y_1=0$ 得 $x=-2$，交点为 $D(-2,0)$，$OD=2$。$S_{\\triangle ABO}=S_{\\triangle AOD}+S_{\\triangle BOD}=\\dfrac{1}{2}\\times2\\times3+\\dfrac{1}{2}\\times2\\times1=3+1=4$，结果一致。",
      "pitfalls": [
        "第（2）问漏掉 $x=0$ 的断点，把 $-3<x<0$ 错写成 $x>-3$。",
        "第（3）问把点 $B$ 的横坐标 $-3$ 直接代入面积公式，没取绝对值，会算成 $1-3=-2$。"
      ],
      "summary": "一次函数与反比例函数综合：先用完整交点定双曲线，看图解不等式一定要用两交点和 $y$ 轴分四段，求斜三角形面积沿坐标轴拆开算。"
    },
    "23": {
      "answer": "（1）$\\sqrt{2}$；（2）$DF=\\sqrt{2}AE$（证明见解析）；（3）$30^\\circ$ 或 $150^\\circ$",
      "knowledge": [
        {
          "name": "等腰直角三角形的三边关系",
          "content": "等腰直角三角形的斜边等于直角边的 $\\sqrt{2}$ 倍。正方形的对角线把正方形分成两个等腰直角三角形，所以正方形的对角线等于边长的 $\\sqrt{2}$ 倍。"
        },
        {
          "name": "两边成比例且夹角相等的两个三角形相似",
          "content": "两个三角形有两组边的比相等且夹角相等，这两个三角形相似。两个等腰直角三角形共用一个顶点并发生旋转时，先找这组相似三角形。"
        },
        {
          "name": "线段垂直平分线的性质与判定",
          "content": "到线段两个端点距离相等的点，在这条线段的垂直平分线上；线段垂直平分线上的点，到这条线段两个端点的距离相等。出现 $AE=DE$ 时想到作 $AD$ 的垂直平分线。"
        }
      ],
      "keys": [
        {
          "q": "正方形 $ABCD$",
          "m": "四条边相等、四个角是 $90^\\circ$，对角线 $BD=\\sqrt{2}AB$ 且 $\\angle ABD=45^\\circ$。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是正方形"
            ],
            [
              2,
              "在正方形 $ABCD$ 中"
            ],
            [
              4,
              "$\\because$ 四边形 $ABCD$ 是正方形"
            ]
          ]
        },
        {
          "q": "$EF\\perp AB$，交 $BD$ 于点 $F$",
          "m": "$\\angle BEF=90^\\circ$ 且 $\\angle EBF=45^\\circ$，所以 $\\triangle EBF$ 是等腰直角三角形，$BF=\\sqrt{2}BE$。",
          "at": [
            [
              1,
              "$\\because EF\\perp AB$"
            ]
          ]
        },
        {
          "q": "将 $\\triangle EBF$ 绕点 $B$ 顺时针旋转",
          "m": "旋转不改变 $\\triangle EBF$ 的形状和大小，$\\dfrac{BF}{BE}=\\sqrt{2}$、$\\angle EBF=45^\\circ$ 保持不变。",
          "at": [
            [
              2,
              "$\\because$ 旋转不改变 $\\triangle EBF$ 的形状和大小"
            ]
          ]
        },
        {
          "q": "$BE=BA$",
          "m": "结合正方形 $BA=BC$ 得 $BE=BC$，点 $E$ 在以 $B$ 为圆心、$BA$ 为半径的圆上旋转。",
          "at": [
            [
              4,
              "$\\because BE=BA$，$BA=BC$"
            ]
          ]
        },
        {
          "q": "$\\alpha(0^\\circ<\\alpha<360^\\circ)$",
          "m": "点 $E$ 可以转到正方形内部，也可以转到 $BC$ 下方的外部，要分两种位置。",
          "at": [
            [
              5,
              "① 当点 $E$ 在直线 $BC$ 上方（正方形内部，图中点 $E_1$）时"
            ],
            [
              5,
              "② 当点 $E$ 在直线 $BC$ 下方（正方形外部，图中点 $E_2$）时"
            ]
          ]
        },
        {
          "q": "$AE=DE$",
          "m": "说明点 $E$ 在 $AD$ 的垂直平分线上，而正方形中这条线同时也是 $BC$ 的垂直平分线。",
          "at": [
            [
              4,
              "$\\because AE=DE$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "猜想 $DF$ 与 $AE$ 的数量关系",
          "m": "先证 $\\triangle DBF\\sim\\triangle ABE$，再用相似比得出 $DF=\\sqrt{2}AE$。"
        }
      ],
      "idea": "第（1）问用两个等腰直角三角形写出 $BD=\\sqrt{2}AB$ 和 $BF=\\sqrt{2}BE$，作差即得比值；第（2）问旋转后仍共用顶点 $B$，证 $\\triangle DBF\\sim\\triangle ABE$；第（3）问由 $AE=DE$ 确定点 $E$ 在正方形对称轴 $MN$ 上，推出 $\\triangle EBC$ 为等边三角形，再分 $BC$ 上下两位置求旋转角。",
      "steps": [
        {
          "title": "（1）利用等腰直角三角形求 $\\dfrac{DF}{AE}$",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是正方形",
            "$\\therefore \\angle DAB=90^\\circ$，$AD=AB$，$\\angle ABD=45^\\circ$（正方形的四个角都是直角，四条边相等，对角线平分一组对角）",
            "$BD=\\sqrt{AB^2+AD^2}=\\sqrt{2}AB$（勾股定理）",
            "$\\because EF\\perp AB$",
            "$\\therefore \\angle BEF=90^\\circ$",
            "在直角三角形 $EBF$ 中，$\\angle EBF=45^\\circ$，$\\therefore \\angle EFB=90^\\circ-45^\\circ=45^\\circ$（直角三角形的两个锐角互余）",
            "$\\therefore EF=BE$（等角对等边）",
            "$\\therefore BF=\\sqrt{BE^2+EF^2}=\\sqrt{2}BE$（勾股定理）",
            "$\\because$ 点 $E$ 在边 $AB$ 上，点 $F$ 在对角线 $BD$ 上",
            "$\\therefore AE=AB-BE$，$DF=BD-BF=\\sqrt{2}AB-\\sqrt{2}BE=\\sqrt{2}(AB-BE)=\\sqrt{2}AE$",
            "$\\therefore \\dfrac{DF}{AE}=\\sqrt{2}$"
          ],
          "why": "$BD$ 和 $BF$ 分别是大、小两个等腰直角三角形的斜边，相减正好提公因式 $\\sqrt{2}$。"
        },
        {
          "title": "（2）猜想并证明 $\\triangle DBF\\sim\\triangle ABE$",
          "work": [
            "猜想：$DF=\\sqrt{2}AE$",
            "证明：在正方形 $ABCD$ 中，由第（1）问得 $\\angle ABD=45^\\circ$，$BD=\\sqrt{2}BA$，$\\therefore \\dfrac{BD}{BA}=\\sqrt{2}$",
            "$\\because$ 旋转不改变 $\\triangle EBF$ 的形状和大小",
            "$\\therefore \\angle EBF=45^\\circ$，$BF=\\sqrt{2}BE$，即 $\\dfrac{BF}{BE}=\\sqrt{2}$",
            "$\\therefore \\dfrac{BD}{BA}=\\dfrac{BF}{BE}$",
            "$\\because \\angle ABD=\\angle EBF=45^\\circ$",
            "$\\therefore \\angle ABD-\\angle EBD=\\angle EBF-\\angle EBD$（等式两边同时减去 $\\angle EBD$）",
            "即 $\\angle ABE=\\angle DBF$（第一幅图中绿色弧线标出）",
            "$\\therefore \\triangle DBF\\sim\\triangle ABE$（两边成比例且夹角相等的两个三角形相似，第一幅图中红色和蓝色填充三角形）"
          ],
          "why": "$DF$ 在 $\\triangle DBF$ 里，$AE$ 在 $\\triangle ABE$ 里，两个三角形共用顶点 $B$，且两组夹边的比都是 $\\sqrt{2}$。"
        },
        {
          "title": "（2）由相似写出数量关系",
          "work": [
            "$\\because \\triangle DBF\\sim\\triangle ABE$",
            "$\\therefore \\dfrac{DF}{AE}=\\dfrac{BD}{BA}=\\sqrt{2}$（相似三角形的对应边成比例）",
            "$\\therefore DF=\\sqrt{2}AE$"
          ],
          "why": "顶点 $D$、$B$、$F$ 依次对应 $A$、$B$、$E$，所以第三组对应边 $DF$ 与 $AE$ 的比也等于 $\\sqrt{2}$。"
        },
        {
          "title": "（3）证 $\\triangle EBC$ 为等边三角形",
          "work": [
            "作 $AD$ 的垂直平分线 $MN$，交 $AD$ 于点 $M$，交 $BC$ 于点 $N$（第二幅图中绿色虚线）",
            "$\\because$ 四边形 $ABCD$ 是正方形",
            "$\\therefore AD\\parallel BC$，$AD=BC$，且 $MN\\perp AD$，$AM=DM$",
            "$\\therefore MN\\perp BC$（两直线平行，垂直于其中一条也垂直于另一条），四边形 $ABNM$ 有三个直角是矩形，故 $BN=AM=\\dfrac{1}{2}AD=\\dfrac{1}{2}BC$，即 $BN=CN$，直线 $MN$ 也是 $BC$ 的垂直平分线",
            "$\\because AE=DE$",
            "$\\therefore$ 点 $E$ 在直线 $MN$ 上（到线段两个端点距离相等的点在这条线段的垂直平分线上）",
            "$\\therefore EB=EC$（线段垂直平分线上的点到这条线段两个端点的距离相等）",
            "$\\because BE=BA$，$BA=BC$（正方形的四条边相等）",
            "$\\therefore EB=EC=BC$",
            "$\\therefore \\triangle EBC$ 是等边三角形（三条边都相等的三角形是等边三角形）",
            "$\\therefore \\angle EBC=60^\\circ$（等边三角形的每个内角都是 $60^\\circ$）"
          ],
          "why": "看到 $AE=DE$ 就想到 $AD$ 的垂直平分线，在正方形里这条线同时垂直平分 $BC$，立刻得到 $EB=EC$。"
        },
        {
          "title": "（3）分两种位置求旋转角 $\\alpha$",
          "work": [
            "直线 $MN$ 与以点 $B$ 为圆心、$BA$ 为半径的圆（第二幅图中灰色虚线圆弧）有两个交点，分别在直线 $BC$ 的上方和下方",
            "① 当点 $E$ 在直线 $BC$ 上方（正方形内部，图中点 $E_1$）时，$\\triangle E_1BC$ 为等边三角形（图中红色虚线），$\\angle E_1BC=60^\\circ$",
            "$\\because \\angle ABC=90^\\circ$，$\\therefore \\alpha=\\angle ABE_1=\\angle ABC-\\angle E_1BC=90^\\circ-60^\\circ=30^\\circ$",
            "② 当点 $E$ 在直线 $BC$ 下方（正方形外部，图中点 $E_2$）时，$\\triangle E_2BC$ 为等边三角形（图中蓝色虚线），$\\angle E_2BC=60^\\circ$",
            "射线 $BE$ 从 $BA$ 顺时针转过 $BC$ 再转到 $BE_2$，旋转角 $\\alpha=\\angle ABC+\\angle E_2BC=90^\\circ+60^\\circ=150^\\circ$",
            "综上，当 $\\alpha=30^\\circ$ 或 $150^\\circ$ 时，$AE=DE$"
          ],
          "why": "题目给的旋转角范围是 $0^\\circ$～$360^\\circ$，点 $E$ 转到 $BC$ 下方时同样满足 $AE=DE$，不能只看题图 3 里正方形内部的位置。"
        }
      ],
      "crux": 4,
      "end": [
        5,
        "综上，当 $\\alpha=30^\\circ$ 或 $150^\\circ$ 时，$AE=DE$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 373.66\"><polygon points=\"60.04,60.04 60.04,313.62 121.92,174.63\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"313.62,60.04 60.04,313.62 260.92,236.51\" fill=\"#e11d48\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"60.04,60.04 60.04,313.62 313.62,313.62 313.62,60.04\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"60.04\" y1=\"313.62\" x2=\"313.62\" y2=\"60.04\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"60.04,313.62 121.92,174.63 260.92,236.51\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"60.04\" y1=\"60.04\" x2=\"121.92\" y2=\"174.63\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"313.62\" y1=\"60.04\" x2=\"260.92\" y2=\"236.51\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M60.04,285.62 A28,28 0 0,1 71.43,288.04\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M79.84,293.82 A28,28 0 0,1 86.18,303.59\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"60.04\" cy=\"60.04\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"45.04\" y=\"54.04\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"60.04\" cy=\"313.62\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"44.04\" y=\"327.62\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"313.62\" cy=\"313.62\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"319.62\" y=\"327.62\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"313.62\" cy=\"60.04\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"319.62\" y=\"54.04\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"121.92\" cy=\"174.63\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"127.92\" y=\"169.63\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"260.92\" cy=\"236.51\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"266.92\" y=\"248.51\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text></svg>",
          "caption": "第（2）问：旋转后 $\\triangle DBF$ 与 $\\triangle ABE$ 相似",
          "legend": [
            {
              "color": "#e11d48",
              "style": "fill",
              "label": "$\\triangle DBF$"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "$\\triangle ABE$，与 $\\triangle DBF$ 相似"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "相等的夹角 $\\angle DBF=\\angle ABE$"
            }
          ]
        },
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 555.86\"><polygon points=\"190,92.45 72.76,295.52 307.24,295.52\" fill=\"#e11d48\" fill-opacity=\"0.13\" stroke=\"none\"/><polygon points=\"190,498.59 72.76,295.52 307.24,295.52\" fill=\"#2563eb\" fill-opacity=\"0.13\" stroke=\"none\"/><polyline points=\"152.96,515.86 164.45,511.33 175.69,506.2 186.64,500.49 197.28,494.21 207.57,487.37 217.49,480.01 227,472.13 236.09,463.76 244.72,454.93 252.88,445.65 260.53,435.95 267.67,425.87 274.26,415.42 280.3,404.64 285.76,393.56 290.63,382.21 294.89,370.62 298.54,358.81 301.56,346.83 303.94,334.71 305.69,322.48 306.78,310.18 307.23,297.83 307.03,285.48 306.17,273.16 304.67,260.9 302.53,248.73 299.74,236.7 296.33,224.82 292.3,213.15 287.65,201.7 282.42,190.51 276.59,179.62 270.21,169.04 263.27,158.82 255.81,148.97 247.84,139.54 239.38,130.53 230.46,121.99 221.1,113.92 211.33,106.36 201.18,99.33 190.67,92.84 179.83,86.91 168.7,81.56 157.29,76.8 145.66,72.65 133.82,69.12 121.81,66.22 109.67,63.96 97.42,62.34 85.11,61.36 72.76,61.03\" stroke=\"#9ca3af\" stroke-width=\"1.4\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"72.76,61.03 72.76,295.52 307.24,295.52 307.24,61.03\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"190\" y1=\"40.52\" x2=\"190\" y2=\"521.21\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"72.76\" y1=\"295.52\" x2=\"190\" y2=\"92.45\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"307.24\" y1=\"295.52\" x2=\"190\" y2=\"92.45\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"72.76\" y1=\"61.03\" x2=\"190\" y2=\"92.45\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"307.24\" y1=\"61.03\" x2=\"190\" y2=\"92.45\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"72.76\" y1=\"295.52\" x2=\"190\" y2=\"498.59\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"307.24\" y1=\"295.52\" x2=\"190\" y2=\"498.59\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"72.76\" y1=\"61.03\" x2=\"190\" y2=\"498.59\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"307.24\" y1=\"61.03\" x2=\"190\" y2=\"498.59\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"190,287.52 198,287.52 198,295.52\" stroke=\"#16a34a\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M72.76,271.52 A24,24 0 0,1 84.76,274.73\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"72.76\" cy=\"61.03\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"56.76\" y=\"55.03\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"72.76\" cy=\"295.52\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"56.76\" y=\"303.52\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"307.24\" cy=\"295.52\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"315.24\" y=\"305.52\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"307.24\" cy=\"61.03\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"313.24\" y=\"55.03\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"190\" cy=\"61.03\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"170\" y=\"53.03\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">M</text><circle cx=\"190\" cy=\"295.52\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"196\" y=\"311.52\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">N</text><circle cx=\"190\" cy=\"92.45\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"160\" y=\"106\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">E<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"190\" cy=\"498.59\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"197\" y=\"512.59\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">E<tspan font-size=\"11\" dy=\"4\">2</tspan></text></svg>",
          "caption": "第（3）问：点 $E$ 在垂直平分线 $MN$ 上的两种位置（$\\alpha=30^\\circ$ 或 $150^\\circ$）",
          "legend": [
            {
              "color": "#16a34a",
              "style": "dash",
              "label": "$AD$ 与 $BC$ 的垂直平分线 $MN$"
            },
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "$\\alpha=30^\\circ$ 时的位置 $E_1$ 及等边三角形 $E_1BC$"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "$\\alpha=150^\\circ$ 时的位置 $E_2$ 及等边三角形 $E_2BC$"
            },
            {
              "color": "#9ca3af",
              "style": "dash",
              "label": "以 $B$ 为圆心、$BA$ 为半径的圆弧（点 $E$ 的运动轨迹）"
            }
          ]
        }
      ],
      "pitfalls": [
        "第（2）问把相似三角形对应顶点顺序写错，写成 $\\triangle DBF\\sim\\triangle EBA$，对应边就对不上了。",
        "第（3）问只盯着题图 3 里点 $E$ 在正方形内部的情况，漏掉点 $E$ 转到 $BC$ 下方时的 $150^\\circ$。"
      ],
      "summary": "正方形配等腰直角三角形旋转：前两问用“两边成比例且夹角相等”证手拉手相似；出现“到两顶点等距”就画垂直平分线，并检查旋转圆与直线的全部交点。"
    },
    "24": {
      "answer": "（1）$k=8$，直线 $OA$ 的解析式为 $y=2x$；（2）存在，$Q(0,6)$；（3）$n=\\sqrt{3}$ 或 $n=\\dfrac{5}{2}$",
      "knowledge": [
        {
          "name": "三角形的三边关系（两边之差小于第三边）",
          "content": "三角形中任意两边之差小于第三边；当三点共线且短边端点在中间时，两条线段长度之差取得最大值，等于两定点间的距离。同侧两定点在定直线上求线段差的最大值时用。"
        },
        {
          "name": "反比例函数与图形交点的分类讨论",
          "content": "动直线垂直于 $x$ 轴并与折线（多边形边界）相交时，先以折点横坐标分段，再比较每段上两点纵坐标的大小，用“上方纵坐标减下方纵坐标”表示线段长度。"
        }
      ],
      "keys": [
        {
          "q": "端点 $A(2,4)$",
          "m": "点 $A$ 同时在双曲线和直线 $OA$ 上，代入直接算出 $k$ 和直线 $OA$ 的解析式。",
          "at": [
            [
              1,
              "把 $A(2,4)$ 代入 $y=\\dfrac{k}{x}$"
            ],
            [
              1,
              "把 $A(2,4)$ 代入 $y=ax$"
            ]
          ]
        },
        {
          "q": "沿 $x$ 轴正方向平移 $3$ 个单位得到线段 $CB$",
          "m": "点 $O(0,0)$ 移到 $C(3,0)$，点 $A(2,4)$ 移到 $B(5,4)$，边 $AB$ 是一条水平线段（$y=4$）。",
          "at": [
            [
              4,
              "把 $O(0,0)$、$A(2,4)$ 沿 $x$ 轴正方向平移 $3$ 个单位，得 $C(3,0)$，$B(5,4)$"
            ]
          ]
        },
        {
          "q": "点 $D$ 的横坐标为 $4$",
          "m": "点 $D$ 在双曲线 $y=\\dfrac{8}{x}$ 上，把 $x=4$ 代入得到 $D(4,2)$。",
          "at": [
            [
              2,
              "把 $x=4$ 代入 $y=\\dfrac{8}{x}$"
            ]
          ]
        },
        {
          "q": "使得 $|DQ-AQ|$ 的值最大",
          "m": "点 $A$ 和点 $D$ 在 $y$ 轴同侧，连接 $DA$ 并延长交 $y$ 轴于点 $Q$，此时 $|DQ-AQ|$ 取最大值 $AD$。",
          "at": [
            [
              2,
              "由三角形任意两边之差小于第三边"
            ]
          ]
        },
        {
          "q": "且 $n<3$",
          "m": "结合 $x>0$ 得 $0<n<3$；以点 $A$ 的横坐标 $2$ 为分界，分点 $N$ 在边 $OA$ 上和在边 $AB$ 上两种情况。",
          "at": [
            [
              4,
              "点 $P$ 在 $x>0$ 的双曲线上且 $n<3$，所以 $0<n<3$"
            ]
          ]
        },
        {
          "q": "$\\frac{PN}{PM}=\\frac{1}{4}$",
          "m": "即 $PN=\\dfrac{1}{4}PM$，把 $PN$、$PM$ 都用 $n$ 表示，分别列方程求 $n$。",
          "at": [
            [
              5,
              "由 $\\dfrac{PN}{PM}=\\dfrac{1}{4}$ 得 $PN=\\dfrac{1}{4}PM$"
            ],
            [
              6,
              "$4-\\dfrac{8}{n}=\\dfrac{1}{4}\\times\\dfrac{8}{n}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求出 $n$ 的值",
          "m": "解出两个方程，并检验每个解是否在各自的分段范围内。"
        }
      ],
      "idea": "第（1）问用点 $A(2,4)$ 求 $k$ 和直线 $OA$；第（2）问先算出 $D(4,2)$，由 $A$、$D$ 在 $y$ 轴同侧，作直线 $AD$ 交 $y$ 轴得最大值点 $Q$；第（3）问以 $n=2$ 为界分成 $0<n<2$（$N$ 在 $OA$ 上，$P$ 在 $N$ 上方）和 $2<n<3$（$N$ 在 $AB$ 上，$N$ 在 $P$ 上方）两段分别列方程。",
      "steps": [
        {
          "title": "（1）求 $k$ 的值和直线 $OA$ 的解析式",
          "work": [
            "把 $A(2,4)$ 代入 $y=\\dfrac{k}{x}$，得 $4=\\dfrac{k}{2}$，解得 $k=8$",
            "$\\therefore$ 反比例函数的解析式为 $y=\\dfrac{8}{x}$（$x>0$）",
            "直线 $OA$ 经过原点 $O(0,0)$，设直线 $OA$ 的解析式为 $y=ax$（$a\\ne0$）",
            "把 $A(2,4)$ 代入 $y=ax$，得 $4=2a$，解得 $a=2$",
            "$\\therefore$ 直线 $OA$ 的解析式为 $y=2x$"
          ],
          "why": "反比例函数和正比例函数都各只有一个待定系数，代入点 $A(2,4)$ 一次就能求出来。"
        },
        {
          "title": "（2）说明存在性并确定点 $Q$ 的位置",
          "work": [
            "存在；先求点 $D$ 的坐标：把 $x=4$ 代入 $y=\\dfrac{8}{x}$，得 $y=\\dfrac{8}{4}=2$，$\\therefore D(4,2)$",
            "点 $A(2,4)$ 和点 $D(4,2)$ 都在 $y$ 轴右侧（同侧）",
            "在 $y$ 轴上任取一点 $Q$：当 $Q$，$A$，$D$ 不共线时，由三角形任意两边之差小于第三边，得 $|DQ-AQ|<AD$",
            "当点 $Q$ 是直线 $AD$ 与 $y$ 轴的交点时（第一幅图中红色虚线与 $y$ 轴交点），点 $A$ 在线段 $QD$ 上，此时 $|DQ-AQ|=AD$",
            "$\\therefore$ 点 $Q$ 为直线 $AD$ 与 $y$ 轴的交点时，$|DQ-AQ|$ 取得最大值 $AD$"
          ],
          "why": "两定点在定直线同侧求线段差的最大值，不用作对称，直接连线延长与定直线相交就行。"
        },
        {
          "title": "（2）求直线 $AD$ 的解析式和点 $Q$ 的坐标",
          "work": [
            "设直线 $AD$ 的解析式为 $y=px+q$（$p\\ne0$）",
            "把 $A(2,4)$ 和 $D(4,2)$ 代入，得 $2p+q=4$，$4p+q=2$",
            "用第二个方程减第一个方程：$(4p+q)-(2p+q)=2-4$",
            "$2p=-2$，$p=-1$（两边都除以 $2$）",
            "把 $p=-1$ 代入 $2p+q=4$，得 $-2+q=4$，$q=6$",
            "$\\therefore$ 直线 $AD$ 的解析式为 $y=-x+6$",
            "令 $x=0$，得 $y=6$，$\\therefore$ 点 $Q$ 的坐标为 $(0,6)$"
          ],
          "why": "点 $Q$ 在 $y$ 轴上，求出直线 $AD$ 后令 $x=0$ 就得到点 $Q$ 的纵坐标。"
        },
        {
          "title": "（3）确定四边形 $OABC$ 各边和 $n$ 的分段",
          "work": [
            "把 $O(0,0)$、$A(2,4)$ 沿 $x$ 轴正方向平移 $3$ 个单位，得 $C(3,0)$，$B(5,4)$",
            "四边形 $OABC$ 在 $x$ 轴上方的边有：边 $OA$（$y=2x$，$0<x\\le2$）、边 $AB$（$y=4$，$2\\le x\\le5$）和边 $CB$（$3<x\\le5$）",
            "$\\because$ 点 $P$ 在 $x>0$ 的双曲线上且 $n<3$，所以 $0<n<3$，直线 $l$（$x=n$）不会与边 $CB$ 相交",
            "点 $P$ 的坐标为 $\\left(n,\\dfrac{8}{n}\\right)$，点 $M$ 为 $(n,0)$，$\\therefore PM=\\dfrac{8}{n}$",
            "当 $n=2$ 时，点 $P$ 和点 $N$ 都与点 $A(2,4)$ 重合，$PN=0$，不满足 $\\dfrac{PN}{PM}=\\dfrac{1}{4}$",
            "因此分 $0<n<2$ 和 $2<n<3$ 两种情况讨论"
          ],
          "why": "点 $A(2,4)$ 是边 $OA$ 与边 $AB$ 的转折点，也是双曲线与折线的交点，过 $x=2$ 后点 $P$ 和点 $N$ 的上下位置会对调，必须分段。"
        },
        {
          "title": "（3）情况一：$0<n<2$（点 $N$ 在边 $OA$ 上）",
          "work": [
            "当 $0<n<2$ 时，直线 $l$ 交边 $OA$ 于点 $N(n,2n)$（第二幅图中红色虚线上的点 $P_1$、$N_1$）",
            "$\\because 0<n<2$，$\\therefore \\dfrac{8}{n}>4$ 且 $2n<4$，点 $P$ 在点 $N$ 的上方",
            "$\\therefore PN=\\dfrac{8}{n}-2n$",
            "由 $\\dfrac{PN}{PM}=\\dfrac{1}{4}$ 得 $PN=\\dfrac{1}{4}PM$",
            "$\\dfrac{8}{n}-2n=\\dfrac{1}{4}\\times\\dfrac{8}{n}$",
            "$\\dfrac{8}{n}-2n=\\dfrac{2}{n}$",
            "$2n=\\dfrac{6}{n}$（移项、合并）",
            "$2n^2=6$（$n>0$，两边都乘 $n$）",
            "$n^2=3$（两边都除以 $2$）",
            "$n=\\sqrt{3}$ 或 $n=-\\sqrt{3}$（$n>0$，舍去负根；$0<\\sqrt{3}<2$，保留）"
          ],
          "why": "这一段里双曲线在射线 $OA$ 的上方，所以用点 $P$ 的纵坐标减点 $N$ 的纵坐标。"
        },
        {
          "title": "（3）情况二：$2<n<3$（点 $N$ 在边 $AB$ 上）",
          "work": [
            "当 $2<n<3$ 时，直线 $l$ 交边 $AB$ 于点 $N(n,4)$（第二幅图中蓝色虚线上的点 $P_2$、$N_2$）",
            "$\\because 2<n<3$，$\\therefore \\dfrac{8}{n}<4$，点 $N$ 在点 $P$ 的上方",
            "$\\therefore PN=4-\\dfrac{8}{n}$",
            "由 $PN=\\dfrac{1}{4}PM$，得 $4-\\dfrac{8}{n}=\\dfrac{1}{4}\\times\\dfrac{8}{n}$",
            "$4-\\dfrac{8}{n}=\\dfrac{2}{n}$",
            "$4=\\dfrac{10}{n}$（移项、合并）",
            "$4n=10$（$n>0$，两边都乘 $n$）",
            "$n=\\dfrac{5}{2}$（两边都除以 $4$；$2<\\dfrac{5}{2}<3$，保留）",
            "综上，$n$ 的值为 $\\sqrt{3}$ 或 $\\dfrac{5}{2}$"
          ],
          "why": "这一段里水平边 $AB$ 在双曲线的上方，所以用点 $N$ 的纵坐标 $4$ 减点 $P$ 的纵坐标。"
        }
      ],
      "crux": 4,
      "end": [
        6,
        "综上，$n$ 的值为 $\\sqrt{3}$ 或 $\\dfrac{5}{2}$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 441.88\"><line x1=\"22\" y1=\"383.24\" x2=\"378\" y2=\"383.24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"69.12\" y1=\"419.88\" x2=\"69.12\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M378,383.24 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M69.12,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polygon points=\"69.12,383.24 173.82,173.82 330.88,173.82 226.18,383.24\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"132.99,39.94 134.42,47.47 135.85,54.68 137.29,61.59 138.72,68.21 140.15,74.57 141.59,80.67 143.02,86.54 144.45,92.18 145.89,97.62 147.32,102.85 148.75,107.9 150.19,112.76 151.62,117.46 153.05,122 154.49,126.39 155.92,130.63 157.35,134.73 158.79,138.7 160.22,142.55 161.65,146.28 163.08,149.89 164.52,153.4 165.95,156.8 167.38,160.1 168.82,163.31 170.25,166.42 171.68,169.45 173.12,172.4 174.55,175.27 175.98,178.06 177.42,180.77 178.85,183.41 180.28,185.99 181.72,188.5 183.15,190.95 184.58,193.34 186.02,195.66 187.45,197.94 188.88,200.15 190.31,202.32 191.75,204.43 193.18,206.5 194.61,208.52 196.05,210.49 197.48,212.42 198.91,214.3 200.35,216.15 201.78,217.95 203.21,219.72 204.65,221.45 206.08,223.14 207.51,224.8 208.95,226.42 210.38,228.01 211.81,229.57 213.25,231.1 214.68,232.6 216.11,234.07 217.54,235.51 218.98,236.92 220.41,238.31 221.84,239.67 223.28,241 224.71,242.31 226.14,243.6 227.58,244.86 229.01,246.1 230.44,247.32 231.88,248.52 233.31,249.69 234.74,250.85 236.18,251.98 237.61,253.1 239.04,254.2 240.48,255.28 241.91,256.34 243.34,257.38 244.77,258.41 246.21,259.42 247.64,260.41 249.07,261.39 250.51,262.35 251.94,263.3 253.37,264.23 254.81,265.15 256.24,266.06 257.67,266.95 259.11,267.83 260.54,268.69 261.97,269.54 263.41,270.38 264.84,271.21 266.27,272.02 267.71,272.82 269.14,273.61 270.57,274.39 272,275.16 273.44,275.92 274.87,276.67 276.3,277.4 277.74,278.13 279.17,278.85 280.6,279.56 282.04,280.25 283.47,280.94 284.9,281.62 286.34,282.29 287.77,282.95 289.2,283.61 290.64,284.25 292.07,284.89 293.5,285.52 294.94,286.14 296.37,286.75 297.8,287.35 299.23,287.95 300.67,288.54 302.1,289.12 303.53,289.7 304.97,290.27 306.4,290.83 307.83,291.38 309.27,291.93 310.7,292.47 312.13,293.01 313.57,293.54 315,294.06 316.43,294.58 317.87,295.09 319.3,295.59 320.73,296.09 322.17,296.59 323.6,297.07 325.03,297.56 326.47,298.03 327.9,298.5 329.33,298.97 330.76,299.43 332.2,299.89 333.63,300.34 335.06,300.79 336.5,301.23 337.93,301.67 339.36,302.1 340.8,302.53 342.23,302.95 343.66,303.37 345.1,303.78 346.53,304.2 347.96,304.6 349.4,305 350.83,305.4 352.26,305.8 353.7,306.19 355.13,306.57 356.56,306.95 357.99,307.33 359.43,307.71 360.86,308.08 362.29,308.45\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"69.12\" y1=\"69.12\" x2=\"278.53\" y2=\"278.53\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"374\" y=\"401.24\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"77.12\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"55.12\" y=\"399.24\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"173.82\" cy=\"173.82\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"181.82\" y=\"165.82\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">A(2,4)</text><circle cx=\"330.88\" cy=\"173.82\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"335.88\" y=\"167.82\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">B(5,4)</text><circle cx=\"226.18\" cy=\"383.24\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"218.18\" y=\"401.24\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">C(3,0)</text><circle cx=\"278.53\" cy=\"278.53\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"285.53\" y=\"282.53\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">D(4,2)</text><circle cx=\"69.12\" cy=\"69.12\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"76.12\" y=\"65.12\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\">Q(0,6)</text></svg>",
          "caption": "第（2）问：作直线 $AD$ 交 $y$ 轴于点 $Q(0,6)$，使 $|DQ-AQ|$ 取得最大值",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "直线 $AD$ 及交点 $Q(0,6)$，此时 $|DQ-AQ|=AD$"
            }
          ]
        },
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 430 430\"><line x1=\"22\" y1=\"358.98\" x2=\"408\" y2=\"358.98\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"58.76\" y1=\"408\" x2=\"58.76\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M408,358.98 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M58.76,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polygon points=\"58.76,358.98 181.3,113.9 365.11,113.9 242.57,358.98\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"149.44,27.8 150.94,33.19 152.44,38.41 153.94,43.47 155.45,48.36 156.95,53.11 158.45,57.72 159.95,62.19 161.45,66.53 162.95,70.74 164.45,74.83 165.95,78.81 167.45,82.68 168.96,86.45 170.46,90.11 171.96,93.67 173.46,97.15 174.96,100.53 176.46,103.83 177.96,107.04 179.46,110.17 180.96,113.23 182.47,116.21 183.97,119.12 185.47,121.96 186.97,124.74 188.47,127.45 189.97,130.1 191.47,132.69 192.97,135.22 194.47,137.69 195.98,140.11 197.48,142.48 198.98,144.8 200.48,147.07 201.98,149.29 203.48,151.47 204.98,153.6 206.48,155.68 207.98,157.73 209.49,159.73 210.99,161.7 212.49,163.62 213.99,165.51 215.49,167.37 216.99,169.18 218.49,170.97 219.99,172.72 221.49,174.44 223,176.12 224.5,177.78 226,179.41 227.5,181 229,182.57 230.5,184.11 232,185.63 233.5,187.12 235,188.58 236.51,190.02 238.01,191.44 239.51,192.83 241.01,194.2 242.51,195.54 244.01,196.87 245.51,198.17 247.01,199.45 248.51,200.72 250.02,201.96 251.52,203.18 253.02,204.38 254.52,205.57 256.02,206.74 257.52,207.89 259.02,209.02 260.52,210.14 262.02,211.23 263.53,212.32 265.03,213.39 266.53,214.44 268.03,215.47 269.53,216.5 271.03,217.5 272.53,218.5 274.03,219.48 275.53,220.44 277.04,221.4 278.54,222.34 280.04,223.26 281.54,224.18 283.04,225.08 284.54,225.97 286.04,226.85 287.54,227.72 289.04,228.57 290.55,229.42 292.05,230.25 293.55,231.07 295.05,231.88 296.55,232.69 298.05,233.48 299.55,234.26 301.05,235.03 302.55,235.8 304.06,236.55 305.56,237.3 307.06,238.03 308.56,238.76 310.06,239.48 311.56,240.19 313.06,240.89 314.56,241.58 316.06,242.27 317.57,242.94 319.07,243.61 320.57,244.27 322.07,244.93 323.57,245.57 325.07,246.21 326.57,246.85 328.07,247.47 329.57,248.09 331.08,248.7 332.58,249.3 334.08,249.9 335.58,250.49 337.08,251.08 338.58,251.66 340.08,252.23 341.58,252.8 343.08,253.36 344.59,253.91 346.09,254.46 347.59,255 349.09,255.54 350.59,256.07 352.09,256.6 353.59,257.12 355.09,257.64 356.59,258.15 358.1,258.65 359.6,259.16 361.1,259.65 362.6,260.14 364.1,260.63 365.6,261.11 367.1,261.59 368.6,262.06 370.1,262.52 371.61,262.99 373.11,263.45 374.61,263.9 376.11,264.35 377.61,264.8 379.11,265.24 380.61,265.67 382.11,266.11 383.61,266.54 385.12,266.96 386.62,267.38 388.12,267.8 389.62,268.21\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"164.88\" y1=\"358.98\" x2=\"164.88\" y2=\"75.99\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"164.88\" y1=\"146.74\" x2=\"164.88\" y2=\"75.99\" stroke=\"#e11d48\" stroke-width=\"2.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"211.94\" y1=\"358.98\" x2=\"211.94\" y2=\"113.9\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"211.94\" y1=\"162.92\" x2=\"211.94\" y2=\"113.9\" stroke=\"#2563eb\" stroke-width=\"2.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"404\" y=\"376.98\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"66.76\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"44.76\" y=\"374.98\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"181.3\" cy=\"113.9\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"179.3\" y=\"103.9\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"365.11\" cy=\"113.9\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"371.11\" y=\"107.9\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"242.57\" cy=\"358.98\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"248.57\" y=\"374.98\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"303.84\" cy=\"236.44\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"309.84\" y=\"240.44\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"164.88\" cy=\"75.99\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"140.88\" y=\"72.99\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">P<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"164.88\" cy=\"146.74\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"139.88\" y=\"152.74\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">N<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"164.88\" cy=\"358.98\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"148.88\" y=\"376.98\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">M<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"211.94\" cy=\"113.9\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"216.94\" y=\"104.9\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">N<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"211.94\" cy=\"162.92\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"218.94\" y=\"160.92\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">P<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"211.94\" cy=\"358.98\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"201.94\" y=\"376.98\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">M<tspan font-size=\"11\" dy=\"4\">2</tspan></text></svg>",
          "caption": "第（3）问：直线 $l$ 与边 $OA$、$AB$ 相交的两种位置",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "$0<n<2$ 时的直线 $l$（$n=\\sqrt{3}$），粗线为 $P_1N_1$"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "$2<n<3$ 时的直线 $l$（$n=\\dfrac{5}{2}$），粗线为 $P_2N_2$"
            }
          ]
        }
      ],
      "check": "第（3）问代入检验：$n=\\sqrt{3}$ 时，$PM=\\dfrac{8}{\\sqrt{3}}$，$MN=2\\sqrt{3}=\\dfrac{6}{\\sqrt{3}}$，$PN=\\dfrac{2}{\\sqrt{3}}$，$\\dfrac{PN}{PM}=\\dfrac{1}{4}$；$n=\\dfrac{5}{2}$ 时，$PM=\\dfrac{16}{5}$，$MN=4=\\dfrac{20}{5}$，$PN=\\dfrac{4}{5}$，$\\dfrac{PN}{PM}=\\dfrac{1}{4}$。都正确。",
      "pitfalls": [
        "第（2）问误作点 $A$ 关于 $y$ 轴的对称点来求差的最大值；求“和最小”才作对称点，求同侧两点的“差最大”应直接连线延长交坐标轴。",
        "第（3）问只算 $0<n<2$ 而漏掉 $2<n<3$，或者在 $2<n<3$ 时仍写成 $\\dfrac{8}{n}-4$ 导致算出负长度。"
      ],
      "summary": "反比例函数综合题：同侧两点在定直线上求差最大就三点共线；竖直线与折线相交先按折点分段，每段都要分清哪一点在上方。"
    }
  }
};
