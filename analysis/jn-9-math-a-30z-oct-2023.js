/* 2023 年 10 月济南市槐荫区济南第三十中学九年级（上）10 月月考数学 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-9-math-a-30z-oct-2023"] = {
  "q": {
    "1": {
      "answer": "D",
      "knowledge": [
        {
          "name": "成比例线段的定义与判定",
          "content": "四条线段按从小到大的顺序排好，如果最短线段与最长线段的乘积，等于中间两条线段的乘积，这四条线段就成比例。判断给定的四条线段能不能组成比例时用。"
        }
      ],
      "keys": [
        {
          "q": "成比例",
          "m": "把每组四个数按从小到大排列，检查“最小数乘最大数”是否等于“中间两个数的乘积”。",
          "at": [
            [
              1,
              "比较“最小数乘最大数”与“中间两个数的乘积”"
            ]
          ]
        }
      ],
      "idea": "四个选项里的线段都已经按从小到大排好，逐组比较“第一个数乘第四个数”与“第二个数乘第三个数”是否相等。",
      "steps": [
        {
          "title": "逐组检验首尾乘积与中间乘积",
          "work": [
            "把四条线段按从小到大排列，比较“最小数乘最大数”与“中间两个数的乘积”",
            "A 组：$2\\times5=10$，$3\\times4=12$，$10\\ne12$，不成比例",
            "B 组：$2\\times8=16$，$4\\times6=24$，$16\\ne24$，不成比例",
            "C 组：$3\\times12=36$，$6\\times8=48$，$36\\ne48$，不成比例",
            "D 组：$1\\times15=15$，$3\\times5=15$，$1\\times15=3\\times5$，成比例，选 D"
          ],
          "why": "如果四条线段按从小到大排成 $a\\le b\\le c\\le d$ 后成比例，最小数 $a$ 只能和最大数 $d$ 配成一组乘积（写成 $\\dfrac{a}{b}=\\dfrac{c}{d}$ 或 $\\dfrac{a}{c}=\\dfrac{b}{d}$），交叉相乘都是 $ad=bc$，所以直接算首尾乘积与中间乘积最快。"
        }
      ],
      "end": [
        1,
        "成比例，选 D"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "相邻两个数都差 $1$，容易误以为规律整齐就成比例，其实 $2:3\\ne4:5$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "相邻两个数都差 $2$，等差不等于成比例，$2:4=1:2$，而 $6:8=3:4$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "$3:6=1:2$，而 $8:12=2:3$，两个比不相等。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "$1:3=5:15$，满足最小数与最大数的积等于中间两数的积。"
        }
      ],
      "pitfalls": [
        "把“相差同样多的数”（如 B 项的 $2,4,6,8$）当成“成比例”。成比例看的是商相等，不是差相等。"
      ],
      "summary": "判断四条线段是否成比例：先从小到大排好，再看“最小乘最大”是否等于“中间两数相乘”。"
    },
    "2": {
      "answer": "C",
      "knowledge": [
        {
          "name": "比例尺的定义与单位换算",
          "content": "比例尺等于图上距离比实际距离，写数值比例尺时，前项和后项必须化成同一个单位（通常都化成厘米）。$1\\text{km}=1000\\text{m}$，$1\\text{m}=100\\text{cm}$，所以 $1\\text{km}$ 等于 $100000\\text{cm}$。把线段比例尺改写成数值比例尺时用。"
        }
      ],
      "keys": [
        {
          "q": "线段比例尺",
          "m": "线段比例尺中，每一小格长度表示图上 $1\\text{cm}$，对应的数字是实际距离。",
          "at": [
            [
              1,
              "图上 $1\\text{cm}$ 表示实际距离 $40\\text{km}$"
            ]
          ]
        },
        {
          "q": "第一小格标有 $0$ 到 $40$ 千米",
          "src": "题图",
          "m": "图上 $1\\text{cm}$ 对应实际 $40\\text{km}$，不要用末端的 $160$ 千米。",
          "at": [
            [
              1,
              "图上 $1\\text{cm}$ 表示实际距离 $40\\text{km}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "改写成数值比例尺",
          "m": "把 $40\\text{km}$ 换成厘米，再写成 $1:$ 某数的形式。"
        }
      ],
      "idea": "先从线段比例尺读出图上 $1\\text{cm}$ 对应的实际距离 $40\\text{km}$，再把 $40\\text{km}$ 换算成厘米。",
      "steps": [
        {
          "title": "读出每一格代表的实际距离并换算单位",
          "work": [
            "由题图中的线段比例尺可知，图上 $1\\text{cm}$ 表示实际距离 $40\\text{km}$",
            "$40\\text{km}=40000\\text{m}$（$1\\text{km}=1000\\text{m}$，乘 $1000$）",
            "$40000\\text{m}=4000000\\text{cm}$（$1\\text{m}=100\\text{cm}$，乘 $100$）"
          ],
          "why": "数值比例尺不写单位，所以先把千米和厘米统一成厘米。"
        },
        {
          "title": "写出数值比例尺",
          "work": [
            "图上距离 $:$ 实际距离 $=1\\text{cm}:4000000\\text{cm}$",
            "数值比例尺为 $1:4000000$"
          ],
          "why": "两边单位相同后，去掉单位就是数值比例尺。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "数值比例尺为 $1:4000000$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "忘记统一单位，直接把 $1\\text{cm}$ 和 $40\\text{km}$ 写成 $1:40$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "把 $1\\text{km}$ 换算成厘米时记少了一个 $0$，算成了 $40\\times10000=400000$。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "$40\\text{km}$ 等于 $4000000\\text{cm}$，统一单位后比值正是 $1:4000000$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "只把千米换成了米（$40000\\text{m}$），漏掉了从米到厘米还要乘 $100$。"
        }
      ],
      "pitfalls": [
        "从千米换算到厘米要乘 $100000$（末尾添 $5$ 个 $0$），少添 $0$ 会错选 B 或 D。"
      ],
      "summary": "线段比例尺改数值比例尺：取第一格的数，把千米添 $5$ 个 $0$ 化成厘米，再写成 $1:$ 换算后的数。"
    },
    "3": {
      "answer": "C",
      "knowledge": [
        {
          "name": "设 $k$ 法解连比问题",
          "content": "几个比连等时，设它们的比值都等于 $k$，就能用同一个字母 $k$ 表示每个未知数。题目给出连比和各个未知数的和或差时用。"
        }
      ],
      "keys": [
        {
          "q": "$\\frac{a}{2}=\\frac{b}{3}=\\frac{c}{4}$",
          "m": "设这三个比的比值都是 $k$，得到 $a=2k$，$b=3k$，$c=4k$。",
          "at": [
            [
              1,
              "设 $\\dfrac{a}{2}=\\dfrac{b}{3}=\\dfrac{c}{4}=k$"
            ]
          ]
        },
        {
          "q": "$a+b+c=18$",
          "m": "把 $a$，$b$，$c$ 都换成含 $k$ 的式子，就能列方程求出 $k$。",
          "at": [
            [
              2,
              "$2k+3k+4k=18$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$a$ 的值",
          "m": "求出 $k$ 以后，再算 $a=2k$。"
        }
      ],
      "idea": "设连比的比值为 $k$，用 $k$ 表示 $a$，$b$，$c$，代入 $a+b+c=18$ 求出 $k$，再求 $a$。",
      "steps": [
        {
          "title": "设 $k$ 表示 $a$，$b$，$c$",
          "work": [
            "设 $\\dfrac{a}{2}=\\dfrac{b}{3}=\\dfrac{c}{4}=k$",
            "$\\therefore a=2k$，$b=3k$，$c=4k$（每个分式两边分别乘分母 $2$，$3$，$4$）"
          ],
          "why": "原本有 $a$，$b$，$c$ 三个未知数，设成 $k$ 后就只剩一个未知数 $k$。"
        },
        {
          "title": "代入和式求 $k$，再求 $a$",
          "work": [
            "把 $a=2k$，$b=3k$，$c=4k$ 代入 $a+b+c=18$",
            "$2k+3k+4k=18$",
            "$9k=18$（合并同类项）",
            "$k=2$（两边都除以 $9$）",
            "$\\therefore a=2k=2\\times2=4$"
          ],
          "why": "求出每一份 $k$ 是 $2$，$a$ 占 $2$ 份，乘 $2$ 就得到 $a$。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore a=2k=2\\times2=4$"
      ],
      "check": "当 $k=2$ 时，$a=4$，$b=6$，$c=8$。验算：$\\dfrac{4}{2}=\\dfrac{6}{3}=\\dfrac{8}{4}=2$，且 $4+6+8=18$，两个条件都成立。",
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "若 $a=1$，则 $b=1.5$，$c=2$，三数之和是 $4.5$，不是 $18$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "$2$ 是比值 $k$ 的值，不是 $a$ 的值，$a$ 等于 $2k$。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "由 $k=2$ 得 $a=2k=4$，此时 $b=6$，$c=8$，和正好是 $18$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "$8$ 是 $c=4k$ 的值，不是 $a$ 的值。"
        }
      ],
      "pitfalls": [
        "求出 $k=2$ 就直接选 B，忘了题目问的是 $a=2k$。"
      ],
      "summary": "遇到连等比例式，设比值为 $k$，把各个字母换成 $k$ 的倍数再代入条件方程。"
    },
    "4": {
      "answer": "D",
      "knowledge": [
        {
          "name": "相似多边形的判定",
          "content": "两个边数相同的多边形，必须同时满足“对应角相等”和“对应边成比例”这两个条件，才一定是相似图形。缺一个条件就不一定相似。"
        }
      ],
      "keys": [
        {
          "q": "一定",
          "m": "只要能举出一个不相似的反例，这一项就不满足“一定相似”。",
          "at": [
            [
              "A",
              "例如顶角分别为"
            ],
            [
              "B",
              "例如内角为"
            ],
            [
              "C",
              "例如长 $2$、宽 $1$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "相似形",
          "m": "找同时保证“对应角相等”和“对应边成比例”的图形。"
        }
      ],
      "idea": "用相似多边形的两个条件“对应角相等”和“对应边成比例”逐项检验，找出两个条件都必然满足的图形。",
      "steps": [
        {
          "title": "用两个条件逐项判断",
          "work": [
            "两个正方形的四个内角都是 $90^\\circ$，对应角一定相等",
            "设两个正方形的边长分别为 $a$ 和 $b$，任意一组对应边的比都是 $\\dfrac{a}{b}$，对应边一定成比例",
            "$\\therefore$ 两个正方形一定是相似形（对应角相等、对应边成比例的两个多边形相似），选 D"
          ],
          "why": "只有角固定不变、边长之间的比例也固定不变的图形，才不管大小怎么变都一定相似。"
        }
      ],
      "end": [
        1,
        "选 D"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "对应角不一定相等，例如顶角分别为 $30^\\circ$ 和 $100^\\circ$ 的两个等腰三角形不相似。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "对应角不一定相等，例如内角为 $60^\\circ,120^\\circ$ 的菱形与内角为 $90^\\circ$ 的菱形不相似。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "四个角都是 $90^\\circ$，但对应边不一定成比例，例如长 $2$、宽 $1$ 与长 $3$、宽 $1$ 的两个矩形不相似。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "四个角都是 $90^\\circ$，四条边都相等，对应角一定相等且对应边一定成比例。"
        }
      ],
      "pitfalls": [
        "只看“角都相等”就错选 C（矩形），或只看“四边都相等”就错选 B（菱形）。四边形相似必须边和角两个条件同时满足。"
      ],
      "summary": "判断两个图形是否一定相似：同时检查对应角是否必然相等、对应边是否必然成比例，只要能举出反例就不一定。"
    },
    "5": {
      "answer": "B",
      "knowledge": [
        {
          "name": "三边成比例的两个三角形相似",
          "content": "如果两个三角形的三条边按从小到大排列后，对应边的比都相等，那么这两个三角形相似。网格中的三角形容易用勾股定理算出三边长，常用这个定理判断相似。"
        },
        {
          "name": "勾股定理",
          "content": "直角三角形两条直角边的平方和等于斜边的平方。在正方形网格中，把斜线段放在直角边沿网格线的直角三角形里，就能算出线段长度。"
        }
      ],
      "keys": [
        {
          "q": "题图三角形在 $4\\times4$ 正方形网格中，三边对应的格点横纵格数分别是 $(1,1)$，$(2,2)$，$(3,1)$",
          "src": "题图",
          "m": "设小正方形边长为 $1$，用勾股定理算出题图三角形的三边长和三边比。",
          "at": [
            [
              1,
              "题图三角形的三条边长分别为 $\\sqrt{1^2+1^2}=\\sqrt{2}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "与图中的三角形相似",
          "m": "算出每个选项三角形的三边长，找出三边之比和题图相同的那一个。"
        }
      ],
      "idea": "设每个小正方形的边长为 $1$，先用勾股定理算出题图三角形的三边长及三边之比，再算出各选项三角形的三边长作比较。",
      "steps": [
        {
          "title": "求题图三角形的三边长和三边之比",
          "work": [
            "设每个小正方形的边长为 $1$",
            "题图三角形的三条边长分别为 $\\sqrt{1^2+1^2}=\\sqrt{2}$，$\\sqrt{2^2+2^2}=2\\sqrt{2}$，$\\sqrt{3^2+1^2}=\\sqrt{10}$（勾股定理）",
            "把三边长按从小到大写成连比：$\\sqrt{2}:2\\sqrt{2}:\\sqrt{10}=1:2:\\sqrt{5}$（各项都除以 $\\sqrt{2}$）"
          ],
          "why": "网格里的三角形顶点都在格点上，每条斜边都可以当成格线直角三角形的斜边来算长度。"
        },
        {
          "title": "求选项 B 三角形的三边长并验证比例",
          "work": [
            "选项 B 中的三角形两条直角边沿网格线，长分别为 $2$ 和 $4$",
            "斜边长为 $\\sqrt{2^2+4^2}=\\sqrt{20}=2\\sqrt{5}$（勾股定理）",
            "三边长按从小到大写成连比：$2:4:2\\sqrt{5}=1:2:\\sqrt{5}$（各项都除以 $2$）",
            "$\\therefore$ 选项 B 的三角形与题图三角形三边对应成比例，两三角形相似（三边成比例的两个三角形相似）"
          ],
          "why": "只要找到一个三边连比也是 $1:2:\\sqrt{5}$ 的三角形，就一定和题图三角形相似。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "两三角形相似（三边成比例的两个三角形相似）"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "三边长按从小到大为 $2$，$\\sqrt{1^2+3^2}=\\sqrt{10}$，$\\sqrt{3^2+3^2}=3\\sqrt{2}$，最短边与第二条边之比是 $2:\\sqrt{10}$，不等于 $1:2$，与题图三角形三边不成比例。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "两条直角边为 $2$ 和 $4$，斜边为 $2\\sqrt{5}$，三边之比是 $1:2:\\sqrt{5}$，与题图三角形一致。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "两条直角边为 $2$ 和 $3$，斜边为 $\\sqrt{13}$，直角边之比是 $2:3$，不是 $1:2$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "三边长按从小到大为 $\\sqrt{1^2+2^2}=\\sqrt{5}$，$\\sqrt{3^2+2^2}=\\sqrt{13}$，$4$，最短边与第二条边之比是 $\\sqrt{5}:\\sqrt{13}$，不等于 $1:2$，与题图三角形三边不成比例。"
        }
      ],
      "pitfalls": [
        "只凭眼睛看形状，不数网格格数算三边长，容易被图形摆放方向干扰。"
      ],
      "summary": "网格中找相似三角形：设格长是 $1$，用勾股定理算出三边长，从小到大化简成最简连比再对照。"
    },
    "6": {
      "answer": "B",
      "knowledge": [
        {
          "name": "黄金分割比",
          "content": "如果点 $C$ 把线段 $AB$ 分成较长一段 $AC$ 和较短一段 $BC$，满足 $\\dfrac{AC}{AB}=\\dfrac{BC}{AC}$，点 $C$ 就是 $AB$ 的黄金分割点。较长段与全长的比是 $\\dfrac{\\sqrt{5}-1}{2}\\approx0.618$。"
        }
      ],
      "keys": [
        {
          "q": "$AB=10\\text{cm}$",
          "m": "全长 $AB$ 是 $10\\text{cm}$，较长段等于全长乘黄金分割比。",
          "at": [
            [
              1,
              "$AC=\\dfrac{\\sqrt{5}-1}{2}\\times10\\approx0.618\\times10=6.18\\text{cm}$"
            ]
          ]
        },
        {
          "q": "$C$ 是 $AB$ 的黄金分割点",
          "m": "说明较长段与全长的比约是 $0.618$。",
          "at": [
            [
              1,
              "$\\because$ 点 $C$ 是线段 $AB$ 的黄金分割点"
            ]
          ]
        },
        {
          "q": "$AC>BC$",
          "m": "说明要求的是较长的那一段 $AC$，不是较短的那一段 $BC$。",
          "at": [
            [
              1,
              "$AC>BC$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$AC$ 的长约为",
          "m": "用 $0.618$ 乘全长 $10\\text{cm}$ 算出近似值。"
        }
      ],
      "idea": "先由 $AC>BC$ 确定 $AC$ 是较长线段，再用“较长线段 $=$ 黄金分割比 $\\times$ 全长”计算。",
      "steps": [
        {
          "title": "用黄金分割比求 $AC$",
          "work": [
            "$\\because$ 点 $C$ 是线段 $AB$ 的黄金分割点，且 $AC>BC$",
            "$\\therefore\\dfrac{AC}{AB}=\\dfrac{\\sqrt{5}-1}{2}\\approx0.618$（黄金分割的定义）",
            "$AC=\\dfrac{\\sqrt{5}-1}{2}\\times10\\approx0.618\\times10=6.18\\text{cm}$（代入 $AB=10\\text{cm}$）"
          ],
          "why": "$AC>BC$ 说明 $AC$ 是较长段，直接用全长乘 $0.618$ 就得到 $AC$。"
        }
      ],
      "end": [
        1,
        "$AC=\\dfrac{\\sqrt{5}-1}{2}\\times10\\approx0.618\\times10=6.18\\text{cm}$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "$10\\text{cm}$ 是整条线段 $AB$ 的长，点 $C$ 在 $AB$ 内部，$AC$ 一定小于 $10\\text{cm}$。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "较长段 $AC$ 约等于 $0.618\\times10=6.18\\text{cm}$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "$3.82\\text{cm}$ 是较短段 $BC=10-6.18$ 的长，题目要求的是较长段 $AC$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "$2\\text{cm}$ 与 $10\\text{cm}$ 的比是 $0.2$，不是黄金分割比 $0.618$。"
        }
      ],
      "pitfalls": [
        "没看清 $AC>BC$，误算成较短段 $10-6.18=3.82\\text{cm}$，会错选 C。"
      ],
      "summary": "黄金分割求线段长：先看清求较长段还是较短段，较长段约是全长的 $0.618$ 倍，较短段用全长减较长段。"
    },
    "7": {
      "answer": "C",
      "knowledge": [
        {
          "name": "相似三角形的判定定理",
          "content": "常用判定方法有两条：一是“两角分别相等的两个三角形相似”；二是“两边成比例且夹角相等的两个三角形相似”。注意必须是这两条边的夹角，不能是一边的对角。"
        }
      ],
      "keys": [
        {
          "q": "$\\triangle ABC\\sim\\triangle ACD$",
          "m": "对应顶点是 $A$ 对 $A$，$B$ 对 $C$，$C$ 对 $D$；写比例式和找对应角都要按这个顺序。",
          "at": [
            [
              1,
              "$\\therefore\\triangle ABC\\sim\\triangle ACD$"
            ]
          ]
        },
        {
          "q": "点 $D$ 在边 $AB$ 上，$\\angle A$ 是 $\\triangle ABC$ 与 $\\triangle ACD$ 的公共角",
          "src": "题图",
          "m": "题目已经暗含一对相等的角 $\\angle A=\\angle A$，再加一对角相等，或加夹 $\\angle A$ 的两边成比例即可。",
          "at": [
            [
              1,
              "$\\angle A=\\angle A$（公共角）"
            ]
          ]
        },
        {
          "goal": true,
          "q": "能单独判断 $\\triangle ABC\\sim\\triangle ACD$ 的个数",
          "m": "把①②③④逐条结合公共角 $\\angle A$ 判断，再数能判定的个数。"
        }
      ],
      "idea": "先抓住题图中的公共角 $\\angle A$，再把四个条件逐条检验：能凑出“两角相等”或“两边成比例且夹角是 $\\angle A$”的就成立。",
      "steps": [
        {
          "title": "逐条检验①②③④",
          "work": [
            "在 $\\triangle ABC$ 和 $\\triangle ACD$ 中，$\\angle A=\\angle A$（公共角）",
            "条件①：$\\angle ABC=\\angle ACD$，结合 $\\angle A=\\angle A$，$\\therefore\\triangle ABC\\sim\\triangle ACD$（两角分别相等的两个三角形相似），成立",
            "条件②：$\\angle ADC=\\angle ACB$，结合 $\\angle A=\\angle A$，$\\therefore\\triangle ABC\\sim\\triangle ACD$（两角分别相等的两个三角形相似），成立",
            "条件③：$\\dfrac{AC}{CD}=\\dfrac{AB}{BC}$ 可写成 $\\dfrac{AB}{AC}=\\dfrac{BC}{CD}$，在 $\\triangle ABC$ 中 $AB$ 与 $BC$ 的夹角是 $\\angle B$，不是 $\\angle A$；在 $\\triangle ACD$ 中 $AC$ 与 $CD$ 的夹角是 $\\angle ACD$，也不是 $\\angle A$，公共角 $\\angle A$ 是边 $BC$ 与 $CD$ 的对角，不是所给两组边的夹角，不能单独判定相似，不成立",
            "条件④：由 $AC^2=AD\\cdot AB$ 两边都除以 $AD\\cdot AC$，得 $\\dfrac{AC}{AD}=\\dfrac{AB}{AC}$，而 $AB$ 与 $AC$ 的夹角是 $\\angle A$，$AC$ 与 $AD$ 的夹角也是 $\\angle A$，$\\therefore\\triangle ABC\\sim\\triangle ACD$（两边成比例且夹角相等的两个三角形相似），成立",
            "能单独判定的条件是①②④，共 $3$ 个"
          ],
          "why": "两个三角形共用 $\\angle A$，条件①②补出第二对角，条件④把乘积式改写成比例式后正好夹住 $\\angle A$，只有条件③给的边没有夹住 $\\angle A$。"
        }
      ],
      "end": [
        1,
        "共 $3$ 个"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "漏判了条件，①②④三个条件都能单独判定相似。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "忘记把④的乘积式 $AC^2=AD\\cdot AB$ 改写成比例式 $\\dfrac{AC}{AD}=\\dfrac{AB}{AC}$，会漏掉④。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "①②用“两角分别相等”判定，④用“两边成比例且夹角相等”判定，③不满足夹角条件，共有 $3$ 个。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "把③误当成“两边成比例且夹角相等”，没有检查 $\\angle A$ 是不是所给两边的夹角。"
        }
      ],
      "pitfalls": [
        "看到③里的边在两个三角形里正好对应，就以为能证相似，没注意到 $\\angle A$ 不是 $AB,BC$ 和 $AC,CD$ 的夹角，会错选 D。"
      ],
      "summary": "用“两边成比例且夹角相等”判定相似时，必须核对相等的角是不是这两组比例线段的夹角。"
    },
    "8": {
      "answer": "B",
      "knowledge": [
        {
          "name": "利用相似三角形测高",
          "content": "两根都垂直于地面的物体互相平行，当观测点、标杆顶端与建筑物顶端在同一条直线上时，构成有公共角的两个相似直角三角形，对应边的比相等。"
        }
      ],
      "keys": [
        {
          "q": "标杆 $BE$ 高 $1.2\\text{m}$",
          "m": "$BE=1.2\\text{m}$，在比例式里对应建筑物高度 $CD$。",
          "at": [
            [
              2,
              "$\\dfrac{1.2}{CD}=\\dfrac{1}{9}$"
            ]
          ]
        },
        {
          "q": "$AB:BC=1:8$",
          "m": "注意 $BC$ 不是 $\\triangle ACD$ 的边，$\\triangle ACD$ 的底边是 $AC=AB+BC$，所以 $AB:AC=1:9$。",
          "at": [
            [
              2,
              "$\\because AB:BC=1:8$"
            ]
          ]
        },
        {
          "q": "$BE\\perp AC$，$CD\\perp AC$，点 $A$，$E$，$D$ 在同一条直线上",
          "src": "题图",
          "m": "两个直角说明 $BE\\parallel CD$，能直接证明 $\\triangle ABE\\sim\\triangle ACD$。",
          "at": [
            [
              1,
              "$\\because BE\\perp AC$，$CD\\perp AC$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "建筑物 $CD$ 的高",
          "m": "用 $\\dfrac{BE}{CD}=\\dfrac{AB}{AC}$ 列出方程求 $CD$。"
        }
      ],
      "idea": "先由两个直角证 $\\triangle ABE\\sim\\triangle ACD$，再把 $AB:BC=1:8$ 换成 $AB:AC=1:9$，最后列比例式求 $CD$。",
      "steps": [
        {
          "title": "证明 $\\triangle ABE$ 与 $\\triangle ACD$ 相似",
          "work": [
            "$\\because BE\\perp AC$，$CD\\perp AC$",
            "$\\therefore\\angle ABE=\\angle ACD=90^\\circ$（垂直的定义）",
            "$\\because\\angle A=\\angle A$（公共角）",
            "$\\therefore\\triangle ABE\\sim\\triangle ACD$（两角分别相等的两个三角形相似）"
          ],
          "why": "标杆和建筑物都垂直于地面，加上公共角 $\\angle A$，两对角相等就能证相似。"
        },
        {
          "title": "求出 $AB:AC$ 并列比例式求 $CD$",
          "work": [
            "$\\because AB:BC=1:8$",
            "设 $AB=k$（$k>0$），则 $BC=8k$",
            "$\\therefore AC=AB+BC=k+8k=9k$",
            "$\\therefore\\dfrac{AB}{AC}=\\dfrac{k}{9k}=\\dfrac{1}{9}$",
            "$\\because\\triangle ABE\\sim\\triangle ACD$",
            "$\\therefore\\dfrac{BE}{CD}=\\dfrac{AB}{AC}$（相似三角形的对应边成比例）",
            "$\\dfrac{1.2}{CD}=\\dfrac{1}{9}$（代入 $BE=1.2\\text{m}$，$\\dfrac{AB}{AC}=\\dfrac{1}{9}$）",
            "$CD=1.2\\times9=10.8\\text{m}$（交叉相乘）"
          ],
          "why": "$\\triangle ACD$ 的边是 $AC$，不是 $BC$，必须先算出 $AB$ 与整段 $AC$ 的比。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$CD=1.2\\times9=10.8\\text{m}$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "直接把 $AB:BC=1:8$ 当成相似比，算成 $1.2\\times8=9.6\\text{m}$，漏掉了 $AB$ 这一段。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "$AB:AC=1:(1+8)=1:9$，建筑物高为 $1.2\\times9=10.8\\text{m}$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "把 $AB:AC$ 错当成 $1:10$ 才会算出 $1.2\\times10=12\\text{m}$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "$1.2:14$ 约等于 $1:11.7$，不等于 $AB:AC=1:9$。"
        }
      ],
      "pitfalls": [
        "把 $AB:BC=1:8$ 直接写进比例式 $\\dfrac{BE}{CD}=\\dfrac{AB}{BC}$，会错选 A。$BC$ 是四边形的边，不是三角形的边。"
      ],
      "summary": "A 字型相似求平行边：比例式里用的是“小边比大边”$AB:AC$，如果题干给的是 $AB:BC$，要先相加算出 $AC$。"
    },
    "9": {
      "answer": "C",
      "knowledge": [
        {
          "name": "勾股定理",
          "content": "直角三角形中，两条直角边的平方和等于斜边的平方。已知两条直角边，先用来求出斜边长。"
        },
        {
          "name": "直角三角形斜边上高分出的相似三角形",
          "content": "直角三角形斜边上的高把原三角形分成两个小直角三角形，它们都与原直角三角形相似。已知直角边和斜边、求斜边上某一段的长时用。"
        }
      ],
      "keys": [
        {
          "q": "$\\angle BAC=90^\\circ$",
          "m": "$\\triangle ABC$ 是直角三角形，可以用勾股定理求斜边 $BC$，还提供一对直角。",
          "at": [
            [
              1,
              "$\\because\\angle BAC=90^\\circ$"
            ],
            [
              2,
              "$\\therefore\\angle BDA=\\angle BAC=90^\\circ$"
            ]
          ]
        },
        {
          "q": "$AB=3$，$AC=4$",
          "m": "知道两条直角边，就能算出斜边 $BC=5$。",
          "at": [
            [
              1,
              "$\\therefore BC=\\sqrt{AB^2+AC^2}=\\sqrt{3^2+4^2}=5$"
            ]
          ]
        },
        {
          "q": "$AD\\perp BC$",
          "m": "得到直角 $\\angle BDA=90^\\circ$，与 $\\angle BAC$ 相等。",
          "at": [
            [
              2,
              "$\\because AD\\perp BC$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$BD$ 的长",
          "m": "在 $\\triangle BDA$ 和 $\\triangle BAC$ 里列比例式求 $BD$。"
        }
      ],
      "idea": "先用勾股定理求出斜边 $BC$，再证明 $\\triangle BDA\\sim\\triangle BAC$，用对应边成比例求 $BD$。",
      "steps": [
        {
          "title": "用勾股定理求 $BC$",
          "work": [
            "$\\because\\angle BAC=90^\\circ$，$AB=3$，$AC=4$",
            "$\\therefore BC=\\sqrt{AB^2+AC^2}=\\sqrt{3^2+4^2}=5$（勾股定理）"
          ],
          "why": "$\\triangle ABC$ 已知两条直角边，先把斜边 $BC$ 算出来，后面写比例式要用。"
        },
        {
          "title": "证 $\\triangle BDA\\sim\\triangle BAC$ 并求 $BD$",
          "work": [
            "$\\because AD\\perp BC$",
            "$\\therefore\\angle BDA=90^\\circ$（垂直的定义）",
            "$\\therefore\\angle BDA=\\angle BAC=90^\\circ$",
            "$\\because\\angle B=\\angle B$（公共角）",
            "$\\therefore\\triangle BDA\\sim\\triangle BAC$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{BD}{BA}=\\dfrac{BA}{BC}$（相似三角形的对应边成比例）",
            "$\\dfrac{BD}{3}=\\dfrac{3}{5}$（代入 $BA=3$，$BC=5$）",
            "$BD=\\dfrac{9}{5}$（两边都乘 $3$）"
          ],
          "why": "要求的 $BD$ 和已知的 $AB$ 都在 $\\triangle BDA$ 里，$AB$ 和 $BC$ 都在 $\\triangle BAC$ 里，证这两个三角形相似就能直接求出 $BD$。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$BD=\\dfrac{9}{5}$"
      ],
      "check": "换面积法加勾股定理验算：由面积相等得 $AD=\\dfrac{3\\times4}{5}=\\dfrac{12}{5}$，在 $\\mathrm{Rt}\\triangle ABD$ 中，$BD=\\sqrt{3^2-\\left(\\dfrac{12}{5}\\right)^2}=\\sqrt{9-\\dfrac{144}{25}}=\\sqrt{\\dfrac{81}{25}}=\\dfrac{9}{5}$，一致。",
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "$5$ 是整条斜边 $BC$ 的长，不是线段 $BD$ 的长。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "$\\dfrac{12}{5}$ 是斜边上的高 $AD$ 的长，不是 $BD$ 的长。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "由 $\\triangle BDA\\sim\\triangle BAC$ 得 $BD=\\dfrac{AB^2}{BC}=\\dfrac{9}{5}$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "$\\dfrac{16}{5}$ 是线段 $CD=5-\\dfrac{9}{5}$ 的长，误把 $AC^2\\div BC$ 当成了 $BD$。"
        }
      ],
      "pitfalls": [
        "把对应顶点写错，或误算成高 $AD=\\dfrac{12}{5}$、另一段 $CD=\\dfrac{16}{5}$，会错选 B 或 D。"
      ],
      "summary": "直角三角形作斜边上的高：利用小直角三角形与大直角三角形相似，可由 $BA^2=BD\\cdot BC$ 求斜边上的线段长。"
    },
    "10": {
      "answer": "D",
      "knowledge": [
        {
          "name": "相似多边形面积比与相似比的关系",
          "content": "相似多边形的面积比等于相似比的平方。已知面积比求相似比时，要对面积比开算术平方根。"
        },
        {
          "name": "以原点为位似中心的坐标变化规律",
          "content": "以原点 $O$ 为位似中心、相似比为 $k$ 时，新图形与原图形在原点同侧，对应点坐标乘 $k$；在原点异侧，对应点坐标乘 $-k$。题目没有限定同侧还是异侧时，两种情况都要写。"
        }
      ],
      "keys": [
        {
          "q": "矩形 $OABC$",
          "m": "矩形对边相等且四个角是直角，结合题图上 $A$，$C$ 的刻度可直接读出点 $B$ 的坐标。",
          "at": [
            [
              1,
              "点 $B$ 的坐标是 $(-4,6)$"
            ]
          ]
        },
        {
          "q": "点 $A$ 在 $-4$ 处，点 $C$ 在 $6$ 处",
          "src": "题图",
          "m": "点 $A(-4,0)$，点 $C(0,6)$，所以矩形在第二象限，点 $B$ 的横坐标是 $-4$、纵坐标是 $6$。",
          "at": [
            [
              1,
              "由题图知 $A(-4,0)$，$C(0,6)$"
            ]
          ]
        },
        {
          "q": "关于点 $O$ 位似",
          "m": "位似中心是原点 $O$，没有说明同侧还是异侧，要分同侧、异侧两种情况。",
          "at": [
            [
              2,
              "分两种情况求点 $B'$ 的坐标"
            ]
          ]
        },
        {
          "q": "面积等于矩形 $OABC$ 面积的 $\\frac{1}{4}$",
          "m": "面积比是 $\\dfrac{1}{4}$，开平方得到相似比是 $\\dfrac{1}{2}$。",
          "at": [
            [
              1,
              "$\\therefore$ 矩形 $OA'B'C'$ 与矩形 $OABC$ 的相似比 $k=\\sqrt{\\dfrac{1}{4}}=\\dfrac{1}{2}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "点 $B'$ 的坐标",
          "m": "把 $B(-4,6)$ 分别乘 $\\dfrac{1}{2}$ 和 $-\\dfrac{1}{2}$。"
        }
      ],
      "idea": "先从题图读出点 $B$ 的坐标，再把面积比 $\\dfrac{1}{4}$ 开平方得相似比 $\\dfrac{1}{2}$，最后分同侧和异侧两种情况乘 $\\dfrac{1}{2}$ 与 $-\\dfrac{1}{2}$。",
      "steps": [
        {
          "title": "读出点 $B$ 的坐标，求相似比",
          "work": [
            "由题图知 $A(-4,0)$，$C(0,6)$",
            "$\\because$ 四边形 $OABC$ 是矩形，$OA$ 在 $x$ 轴上，$OC$ 在 $y$ 轴上",
            "$\\therefore$ 点 $B$ 的坐标是 $(-4,6)$",
            "$\\because$ 矩形 $OA'B'C'$ 与矩形 $OABC$ 位似，面积比为 $\\dfrac{1}{4}$",
            "$\\therefore$ 矩形 $OA'B'C'$ 与矩形 $OABC$ 的相似比 $k=\\sqrt{\\dfrac{1}{4}}=\\dfrac{1}{2}$（相似多边形的面积比等于相似比的平方）"
          ],
          "why": "坐标变化用的是相似比，不是面积比，所以必须先把面积比开平方。"
        },
        {
          "title": "分同侧、异侧两种情况求点 $B'$",
          "work": [
            "题目没有说明两个矩形在原点同侧还是异侧，分两种情况求点 $B'$ 的坐标",
            "情况一（同侧，图中红色虚线矩形）：横、纵坐标都乘 $\\dfrac{1}{2}$，得 $B'\\left(-4\\times\\dfrac{1}{2},\\ 6\\times\\dfrac{1}{2}\\right)=(-2,3)$",
            "情况二（异侧，图中蓝色虚线矩形）：横、纵坐标都乘 $-\\dfrac{1}{2}$，得 $B'\\left(-4\\times\\left(-\\dfrac{1}{2}\\right),\\ 6\\times\\left(-\\dfrac{1}{2}\\right)\\right)=(2,-3)$",
            "$\\therefore$ 点 $B'$ 的坐标是 $(-2,3)$ 或 $(2,-3)$"
          ],
          "why": "位似图形既可以在位似中心的同一侧，也可以在位似中心的两侧，漏掉任何一侧都会少解。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$\\therefore$ 点 $B'$ 的坐标是 $(-2,3)$ 或 $(2,-3)$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 469.2\"><polygon points=\"227.2,286.4 153.2,286.4 153.2,175.4 227.2,175.4\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"227.2,286.4 301.2,286.4 301.2,397.4 227.2,397.4\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"20\" y1=\"286.4\" x2=\"390\" y2=\"286.4\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"227.2\" y1=\"449.2\" x2=\"227.2\" y2=\"20\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M390,286.4 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M227.2,20 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polygon points=\"227.2,286.4 79.2,286.4 79.2,64.4 227.2,64.4\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"79.2\" y1=\"64.4\" x2=\"301.2\" y2=\"397.4\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"227.2,286.4 153.2,286.4 153.2,175.4 227.2,175.4\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"227.2,286.4 301.2,286.4 301.2,397.4 227.2,397.4\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"386\" y=\"304.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"235.2\" y=\"26\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"213.2\" y=\"302.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"79.2\" cy=\"286.4\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"85.2\" y=\"302.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"59.2\" y=\"302.4\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-4</text><circle cx=\"79.2\" cy=\"64.4\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"47.2\" y=\"56.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">B(-4, 6)</text><circle cx=\"227.2\" cy=\"64.4\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"234.2\" y=\"59.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"235.2\" y=\"76.4\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">6</text><circle cx=\"153.2\" cy=\"175.4\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"85.2\" y=\"167.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\">B'(-2, 3)</text><circle cx=\"301.2\" cy=\"397.4\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"308.2\" y=\"411.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#2563eb\">B'(2, -3)</text></svg>",
          "caption": "矩形 $OA'B'C'$ 位于原点 $O$ 同侧（红）与异侧（蓝）的两种位置",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "情况一：与原矩形在原点同侧，$B'(-2,3)$"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "情况二：与原矩形在原点异侧，$B'(2,-3)$"
            },
            {
              "color": "#16a34a",
              "style": "dash",
              "label": "位似对应点连线，过位似中心 $O$"
            }
          ]
        }
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "只算了两个矩形在原点同侧的情况，漏掉了在原点异侧的 $(2,-3)$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "只算了两个矩形在原点异侧的情况，漏掉了在原点同侧的 $(-2,3)$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "第二个坐标把横、纵坐标的数值写反了，应该是 $(2,-3)$，不是 $(3,-2)$。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "相似比是 $\\dfrac{1}{2}$，同侧乘 $\\dfrac{1}{2}$ 得 $(-2,3)$，异侧乘 $-\\dfrac{1}{2}$ 得 $(2,-3)$，两种情况齐全。"
        }
      ],
      "pitfalls": [
        "忘记分类讨论，只算同侧错选 A。",
        "没有把面积比 $\\dfrac{1}{4}$ 开平方，错把相似比当成 $\\dfrac{1}{4}$。"
      ],
      "summary": "已知以原点为中心的位似面积比求坐标：先对面积比开平方得相似比 $k$，未限定象限时分别乘 $k$ 和 $-k$。"
    },
    "11": {
      "answer": "$\\frac{5}{4}$",
      "knowledge": [
        {
          "name": "分式的拆分与整体代入",
          "content": "分子是加减式、分母是单项式时，可以把分子拆开分别除以分母：$\\dfrac{2a-b}{a}=\\dfrac{2a}{a}-\\dfrac{b}{a}=2-\\dfrac{b}{a}$。已知两个字母的比求分式的值时用。"
        }
      ],
      "keys": [
        {
          "q": "$\\frac{b}{a}=\\frac{3}{4}$",
          "m": "把要求的式子拆出 $\\dfrac{b}{a}$，就能直接整体替换成 $\\dfrac{3}{4}$。",
          "at": [
            [
              1,
              "$=2-\\dfrac{3}{4}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\frac{2a-b}{a}$ 的值",
          "m": "拆分分子，化出 $\\dfrac{b}{a}$ 再代入计算。"
        }
      ],
      "idea": "把 $\\dfrac{2a-b}{a}$ 拆成 $2-\\dfrac{b}{a}$，再把 $\\dfrac{b}{a}=\\dfrac{3}{4}$ 整体代入。",
      "steps": [
        {
          "title": "拆分分子再整体代入",
          "work": [
            "$\\dfrac{2a-b}{a}=\\dfrac{2a}{a}-\\dfrac{b}{a}$（同分母分式减法的逆用）",
            "$=2-\\dfrac{b}{a}$（约去分子、分母中的 $a$，$a\\ne0$）",
            "$=2-\\dfrac{3}{4}$（代入 $\\dfrac{b}{a}=\\dfrac{3}{4}$）",
            "$=\\dfrac{8}{4}-\\dfrac{3}{4}=\\dfrac{5}{4}$"
          ],
          "why": "题目只给了 $\\dfrac{b}{a}$ 的值，拆成 $2-\\dfrac{b}{a}$ 就不用分别求 $a$ 和 $b$。"
        }
      ],
      "end": [
        1,
        "$=\\dfrac{8}{4}-\\dfrac{3}{4}=\\dfrac{5}{4}$"
      ],
      "check": "取特殊值 $a=4$，$b=3$，满足 $\\dfrac{b}{a}=\\dfrac{3}{4}$，代入原式得 $\\dfrac{2\\times4-3}{4}=\\dfrac{5}{4}$，正确。",
      "pitfalls": [
        "把 $\\dfrac{2a}{a}$ 约分漏写成 $2-b$，忘记分母 $a$ 也要除在 $b$ 下面。"
      ],
      "summary": "已知两字母的比求齐次分式的值：把分子拆开构造出已知的比，再整体代入。"
    },
    "12": {
      "answer": "24",
      "knowledge": [
        {
          "name": "相似三角形的面积比与周长比",
          "content": "两个相似三角形的面积比等于相似比的平方，周长比等于相似比。已知面积比求周长时，先对面积比开平方得到周长比，再列比例式。"
        }
      ],
      "keys": [
        {
          "q": "面积比为 $9:16$",
          "m": "面积比是相似比的平方，开平方得相似比和周长比都是 $3:4$。",
          "at": [
            [
              1,
              "$\\because$ 两个相似三角形的面积比为 $9:16=3^2:4^2$"
            ]
          ]
        },
        {
          "q": "较大的三角形的周长为 $32\\text{cm}$",
          "m": "$32$ 对应周长比 $3:4$ 里较大的数 $4$。",
          "at": [
            [
              2,
              "$\\dfrac{x}{32}=\\dfrac{3}{4}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "较小的三角形的周长",
          "m": "设较小三角形的周长为 $x\\text{cm}$，列比例式求 $x$。"
        }
      ],
      "idea": "先把面积比 $9:16$ 开平方得到周长比 $3:4$，再按对应关系列比例式求较小三角形的周长。",
      "steps": [
        {
          "title": "由面积比求周长比",
          "work": [
            "$\\because$ 两个相似三角形的面积比为 $9:16=3^2:4^2$",
            "$\\therefore$ 两个三角形的相似比为 $3:4$（相似三角形面积的比等于相似比的平方）",
            "$\\therefore$ 两个三角形的周长比为 $3:4$（相似三角形周长的比等于相似比）"
          ],
          "why": "面积比不能直接拿来算周长，要先回到相似比，相似比就是周长比。"
        },
        {
          "title": "列比例式求较小三角形的周长",
          "work": [
            "设较小的三角形的周长为 $x\\text{cm}$",
            "$\\dfrac{x}{32}=\\dfrac{3}{4}$（较小周长比上较大周长等于 $3:4$）",
            "$4x=96$（交叉相乘）",
            "$x=24$（两边都除以 $4$）",
            "$\\therefore$ 较小的三角形的周长为 $24\\text{cm}$"
          ],
          "why": "较小三角形对应 $3$，较大三角形对应 $4$，按“小比大”列式不会写反。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$x=24$"
      ],
      "pitfalls": [
        "直接用面积比 $9:16$ 算周长，算成 $32\\times\\dfrac{9}{16}=18$，混淆了面积比和周长比。"
      ],
      "summary": "已知面积比求周长：先把面积比开平方得到周长比，再对准“小对小、大对大”列比例式。"
    },
    "13": {
      "answer": "24",
      "knowledge": [
        {
          "name": "平行线分线段成比例定理",
          "content": "两条直线被一组平行线所截，所得的对应线段成比例。看到三条平行线截两条直线，已知三条线段的长度或比值求另一条线段时用。"
        }
      ],
      "keys": [
        {
          "q": "$AB\\parallel CD\\parallel EF$",
          "m": "三条平行线截两条直线，对应线段成比例：$\\dfrac{BD}{DF}=\\dfrac{AC}{CE}$。",
          "at": [
            [
              1,
              "$\\because AB\\parallel CD\\parallel EF$"
            ]
          ]
        },
        {
          "q": "$\\frac{AC}{CE}=\\frac{1}{2}$",
          "m": "右边对应线段之比 $\\dfrac{BD}{DF}$ 也等于 $\\dfrac{1}{2}$。",
          "at": [
            [
              1,
              "$\\dfrac{8}{DF}=\\dfrac{1}{2}$"
            ]
          ]
        },
        {
          "q": "$BD=8$",
          "m": "代入比例式先算出 $DF$。",
          "at": [
            [
              1,
              "$\\dfrac{8}{DF}=\\dfrac{1}{2}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$BF=$",
          "m": "注意要求的是整段 $BF=BD+DF$，不是单独的 $DF$。"
        }
      ],
      "idea": "先用平行线分线段成比例求出 $DF$，再把 $BD$ 和 $DF$ 相加得到 $BF$。",
      "steps": [
        {
          "title": "用平行线分线段成比例求 $DF$",
          "work": [
            "$\\because AB\\parallel CD\\parallel EF$",
            "$\\therefore\\dfrac{BD}{DF}=\\dfrac{AC}{CE}$（平行线分线段成比例定理）",
            "$\\dfrac{8}{DF}=\\dfrac{1}{2}$（代入 $BD=8$，$\\dfrac{AC}{CE}=\\dfrac{1}{2}$）",
            "$DF=16$（交叉相乘）"
          ],
          "why": "$AC$ 与 $BD$ 在上面两条平行线之间，$CE$ 与 $DF$ 在下面两条平行线之间，正好对应。"
        },
        {
          "title": "相加求 $BF$",
          "work": [
            "$\\because$ 点 $D$ 在线段 $BF$ 上",
            "$\\therefore BF=BD+DF=8+16=24$"
          ],
          "why": "题干问的是 $BF$，不是 $DF$，必须加上 $BD$ 才算完。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore BF=BD+DF=8+16=24$"
      ],
      "pitfalls": [
        "算出 $DF=16$ 就直接填 $16$，忘记题目求的是整条线段 $BF$。"
      ],
      "summary": "平行线分线段成比例：先对齐“上比下”算出未知段，最后看清题目问的是单段还是整段。"
    },
    "14": {
      "answer": "60",
      "knowledge": [
        {
          "name": "相似三角形对应高的比等于相似比",
          "content": "两个三角形相似时，对应边上的高之比等于对应边之比。小孔成像中，蜡烛和像互相平行，构成一对相似三角形，蜡烛到小孔的距离与像到小孔的距离（纸筒长）就是对应高。"
        }
      ],
      "keys": [
        {
          "q": "纸筒的长度为 $15\\text{cm}$",
          "m": "小孔到像的距离（$\\triangle OCD$ 的高 $OF$）等于 $15\\text{cm}$。",
          "at": [
            [
              2,
              "$\\dfrac{20}{5}=\\dfrac{x}{15}$"
            ]
          ]
        },
        {
          "q": "长为 $20\\text{cm}$ 的蜡烛",
          "m": "$\\triangle OAB$ 的底边 $AB=20\\text{cm}$。",
          "at": [
            [
              2,
              "$\\dfrac{20}{5}=\\dfrac{x}{15}$"
            ]
          ]
        },
        {
          "q": "高度为 $5\\text{cm}$ 的像",
          "m": "$\\triangle OCD$ 的底边 $CD=5\\text{cm}$。",
          "at": [
            [
              2,
              "$\\dfrac{20}{5}=\\dfrac{x}{15}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "距离纸筒",
          "m": "求蜡烛到小孔的水平距离（$\\triangle OAB$ 的高 $OE$）。"
        }
      ],
      "idea": "把小孔成像画成几何图：蜡烛 $AB$ 与像 $CD$ 平行，证明 $\\triangle OAB\\sim\\triangle OCD$，再用对应高的比等于相似比列方程。",
      "steps": [
        {
          "title": "画出几何模型，证明 $\\triangle OAB\\sim\\triangle OCD$",
          "work": [
            "用线段 $AB$ 表示蜡烛，点 $O$ 表示小孔，线段 $CD$ 表示倒立的像，过点 $O$ 分别作 $OE\\perp AB$ 于点 $E$（图中红色虚线）、$OF\\perp CD$ 于点 $F$（图中蓝色虚线）",
            "由小孔成像原理，光线 $AC$ 与 $BD$ 相交于点 $O$，且蜡烛与像竖直平行，即 $AB\\parallel CD$",
            "$\\therefore\\angle OAB=\\angle OCD$，$\\angle OBA=\\angle ODC$（两直线平行，内错角相等）",
            "$\\therefore\\triangle OAB\\sim\\triangle OCD$（两角分别相等的两个三角形相似，图中两个淡橙色三角形）"
          ],
          "why": "原图是生活插图，没有字母，标出 $AB$，$CD$，$O$ 和两条高 $OE$，$OF$ 后，就能按标准几何题来写。"
        },
        {
          "title": "用对应高的比等于相似比求 $OE$",
          "work": [
            "设蜡烛到纸筒（小孔 $O$）的距离 $OE=x\\text{cm}$",
            "$\\because\\triangle OAB\\sim\\triangle OCD$，$OE$ 和 $OF$ 分别是对应边 $AB$，$CD$ 上的高",
            "$\\therefore\\dfrac{AB}{CD}=\\dfrac{OE}{OF}$（相似三角形对应高的比等于相似比）",
            "$\\dfrac{20}{5}=\\dfrac{x}{15}$（代入 $AB=20\\text{cm}$，$CD=5\\text{cm}$，$OF=15\\text{cm}$）",
            "$4=\\dfrac{x}{15}$（把 $\\dfrac{20}{5}$ 化简）",
            "$x=60$（两边都乘 $15$）",
            "$\\therefore$ 蜡烛应放在距离纸筒 $60\\text{cm}$ 的地方"
          ],
          "why": "蜡烛长和像高是一组对应边，蜡烛到小孔的距离和纸筒长是这一组对应边上的高。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$x=60$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 430 161.88\"><polygon points=\"304.38,80.94 60.63,40.31 60.63,121.56\" fill=\"#f59e0b\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"304.38,80.94 365.31,70.78 365.31,91.09\" fill=\"#f59e0b\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"60.63\" y1=\"40.31\" x2=\"60.63\" y2=\"121.56\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"365.31\" y1=\"91.09\" x2=\"365.31\" y2=\"70.78\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"60.63\" y1=\"40.31\" x2=\"365.31\" y2=\"91.09\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"60.63\" y1=\"121.56\" x2=\"365.31\" y2=\"70.78\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"60.63\" y1=\"80.94\" x2=\"304.38\" y2=\"80.94\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"304.38\" y1=\"80.94\" x2=\"365.31\" y2=\"80.94\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"60.63,72.94 68.63,72.94 68.63,80.94\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"365.31,86.94 359.31,86.94 359.31,80.94\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"60.63\" cy=\"40.31\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"46.63\" y=\"34.31\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"60.63\" cy=\"121.56\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"46.63\" y=\"137.56\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"60.63\" cy=\"80.94\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"44.63\" y=\"85.94\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">E</text><circle cx=\"304.38\" cy=\"80.94\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"299.38\" y=\"68.94\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"365.31\" cy=\"70.78\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"371.31\" y=\"62.78\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"365.31\" cy=\"91.09\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"371.31\" y=\"107.09\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"365.31\" cy=\"80.94\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"376.31\" y=\"85.94\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">F</text><text x=\"178.5\" y=\"73.94\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\">x</text><text x=\"329.84\" y=\"103.94\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">15</text></svg>",
          "caption": "小孔成像几何示意图：蜡烛 $AB$、小孔 $O$、像 $CD$ 与对应高 $OE$、$OF$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "蜡烛到小孔的距离（高 $OE=x\\text{cm}$）"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "纸筒的长度（高 $OF=15\\text{cm}$）"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "相似三角形 $\\triangle OAB$ 与 $\\triangle OCD$"
            }
          ]
        }
      ],
      "pitfalls": [
        "把比例式左右两边的分子、分母顺序写反，列成 $\\dfrac{20}{5}=\\dfrac{15}{x}$，会错算出 $3.75$。蜡烛比像大，蜡烛离小孔的距离也一定比纸筒长。"
      ],
      "summary": "小孔成像问题：记住“物高比像高等于物距比像距”，列比例式前先对照谁大谁小检查顺序。"
    },
    "15": {
      "answer": "$1:2$",
      "knowledge": [
        {
          "name": "平行四边形的性质",
          "content": "平行四边形的对边平行且相等，对角线互相平分。题目出现平行四边形和对角线交点 $O$ 时，先写出 $OB=OD$ 和 $AB\\parallel CD$、$AB=CD$。"
        },
        {
          "name": "相似三角形的判定与性质",
          "content": "由平行线得到内错角相等，可证“8 字型”的两个三角形相似，从而把对角线上的线段比转化到对边上。"
        }
      ],
      "keys": [
        {
          "q": "平行四边形 $ABCD$",
          "m": "得到对角线互相平分 $OD=OB$，以及对边平行且相等 $CD\\parallel AB$、$CD=AB$。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是平行四边形"
            ],
            [
              2,
              "$\\because$ 四边形 $ABCD$ 是平行四边形，$\\therefore AB\\parallel CD$，$AB=CD$"
            ]
          ]
        },
        {
          "q": "$E$ 为 $OD$ 的中点",
          "m": "$DE=EO=\\dfrac{1}{2}OD$，结合 $OB=OD$ 可算出 $DE:BE=1:3$。",
          "at": [
            [
              1,
              "$\\because E$ 为 $OD$ 的中点"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$DF:FC$",
          "m": "先求出 $DF$ 占 $CD$ 的几分之几，再算 $DF:FC$。"
        }
      ],
      "idea": "先利用对角线互相平分和中点算出 $DE:BE=1:3$，再证 $\\triangle DEF\\sim\\triangle BEA$ 得到 $DF=\\dfrac{1}{3}AB=\\dfrac{1}{3}CD$，从而求出 $DF:FC$。",
      "steps": [
        {
          "title": "求 $DE$ 与 $BE$ 的比",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是平行四边形，$AC$ 与 $BD$ 交于点 $O$",
            "$\\therefore OB=OD$（平行四边形的对角线互相平分）",
            "$\\because E$ 为 $OD$ 的中点",
            "设 $DE=k$（$k>0$），则 $EO=DE=k$，$OD=2k$",
            "$\\therefore OB=OD=2k$",
            "$\\therefore BE=EO+OB=k+2k=3k$",
            "$\\therefore\\dfrac{DE}{BE}=\\dfrac{k}{3k}=\\dfrac{1}{3}$"
          ],
          "why": "$DE$ 和 $BE$ 正好是下面要证相似的两个三角形的对应边，先把 $DE$ 与 $BE$ 的比算出来。"
        },
        {
          "title": "证 $\\triangle DEF\\sim\\triangle BEA$，求 $DF:FC$",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是平行四边形，$\\therefore AB\\parallel CD$，$AB=CD$（平行四边形的对边平行且相等）",
            "$\\because$ 点 $F$ 在 $CD$ 上，$\\therefore DF\\parallel AB$",
            "$\\therefore\\angle FDE=\\angle ABE$，$\\angle DFE=\\angle BAE$（两直线平行，内错角相等）",
            "$\\therefore\\triangle DEF\\sim\\triangle BEA$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{DF}{BA}=\\dfrac{DE}{BE}=\\dfrac{1}{3}$（相似三角形的对应边成比例）",
            "$\\therefore DF=\\dfrac{1}{3}AB=\\dfrac{1}{3}CD$",
            "$\\therefore FC=CD-DF=CD-\\dfrac{1}{3}CD=\\dfrac{2}{3}CD$",
            "$\\therefore DF:FC=\\dfrac{1}{3}CD:\\dfrac{2}{3}CD=1:2$"
          ],
          "why": "$DF$ 和 $AB$ 平行，构成了标准的“8 字型”相似，可以把 $DE:BE$ 传到 $DF:AB$ 上。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$\\therefore DF:FC=\\dfrac{1}{3}CD:\\dfrac{2}{3}CD=1:2$"
      ],
      "pitfalls": [
        "把 $DF:CD=1:3$ 直接当成 $DF:FC$，错填 $1:3$。$CD$ 是整条边，$FC$ 要用 $CD$ 减 $DF$。",
        "算 $BE$ 时漏掉 $EO$，把 $DE:BE$ 错算成 $1:2$。"
      ],
      "summary": "平行四边形里斜线交对角线求对边线段比：先算对角线上两段之比，再用“8 字型”相似转到对边上，最后分清比的是整边还是另一段。"
    },
    "16": {
      "answer": "$\\frac{20\\sqrt{13}}{13}$",
      "knowledge": [
        {
          "name": "一线三垂直模型",
          "content": "直角顶点落在直线上时，直线同侧的两个直角三角形的锐角互余，从而推出锐角相等，得到全等或相似直角三角形。几何图形倾斜卡在矩形边上时常用。"
        },
        {
          "name": "勾股定理",
          "content": "知道直角三角形两条直角边的比值和斜边长时，设两条直角边为比例的倍数，用勾股定理列方程就能求出边长。"
        }
      ],
      "keys": [
        {
          "q": "直角顶点 $M$，$N$，$O$，$P$，$Q$ 都在矩形 $ABCD$ 的边上",
          "m": "在边 $AB$，$AD$，$BC$ 上分别形成“一线三垂直”，矩形四个角分出的四个直角三角形两两相似。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是矩形"
            ],
            [
              2,
              "$\\therefore\\triangle DNO\\sim\\triangle AMN$"
            ]
          ]
        },
        {
          "q": "$8$ 个小正方形的面积均为 $1$",
          "m": "每个小正方形的边长都是 $1$，数方格可得四个直角三角形的斜边长：$MN=4$，$MQ=4$，$NO=2$，$PQ=1$。",
          "at": [
            [
              1,
              "每个小正方形的面积为 $1$，故小正方形边长为 $1$"
            ]
          ]
        },
        {
          "q": "模板外侧边长沿小正方形网格数出为 $MN=4$，$MQ=4$，$NO=2$，$PQ=1$",
          "src": "题图",
          "m": "斜边长就是四个相似直角三角形的相似比依据。",
          "at": [
            [
              1,
              "数题图中模板外侧的小正方形边数，得 $MN=4$，$MQ=4$，$NO=2$，$PQ=1$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "边 $AB$ 的长",
          "m": "$AB=AM+BM$，用矩形对边 $AD=BC$ 求出 $AN:AM$，再用勾股定理算出来。"
        }
      ],
      "idea": "先数出模板四条外边的长度，利用矩形四个角和模板直角证 $\\triangle AMN\\cong\\triangle BQM$ 且与 $\\triangle DNO$、$\\triangle CPQ$ 相似，再由 $AD=BC$ 算出 $AN:AM=2:3$，最后在 $\\mathrm{Rt}\\triangle AMN$ 中用勾股定理求出 $AB$。",
      "steps": [
        {
          "title": "数出外边长，证明 $\\triangle AMN\\cong\\triangle BQM$",
          "work": [
            "每个小正方形的面积为 $1$，故小正方形边长为 $1$",
            "数题图中模板外侧的小正方形边数，得 $MN=4$，$MQ=4$，$NO=2$，$PQ=1$",
            "$\\because$ 四边形 $ABCD$ 是矩形",
            "$\\therefore\\angle A=\\angle B=\\angle C=\\angle D=90^\\circ$，$AD=BC$（矩形的四个角都是直角，对边相等）",
            "$\\because$ 模板在点 $M$ 处的内角 $\\angle NMQ=90^\\circ$",
            "$\\therefore\\angle AMN+\\angle BMQ=90^\\circ$（平角是 $180^\\circ$）",
            "$\\because\\angle B=90^\\circ$",
            "$\\therefore\\angle BQM+\\angle BMQ=90^\\circ$（直角三角形的两个锐角互余）",
            "$\\therefore\\angle AMN=\\angle BQM$（同角的余角相等，图中绿色角弧）",
            "在 $\\triangle AMN$ 和 $\\triangle BQM$（图中两个淡红色三角形）中，$\\angle A=\\angle B=90^\\circ$，$\\angle AMN=\\angle BQM$，$MN=QM=4$",
            "$\\therefore\\triangle AMN\\cong\\triangle BQM$（AAS）",
            "$\\therefore AM=BQ$，$AN=BM$（全等三角形的对应边相等）"
          ],
          "why": "$\\triangle AMN$ 和 $\\triangle BQM$ 不仅角相等，斜边又都是 $4$，直接全等，就能把 $BM$ 换成 $AN$、把 $BQ$ 换成 $AM$。"
        },
        {
          "title": "证另外两个角上的直角三角形与 $\\triangle AMN$ 相似",
          "work": [
            "$\\because\\angle MNO=90^\\circ$，$\\angle A=90^\\circ$",
            "$\\therefore\\angle ANM+\\angle DNO=90^\\circ$，$\\angle ANM+\\angle AMN=90^\\circ$（平角是 $180^\\circ$，直角三角形的两个锐角互余）",
            "$\\therefore\\angle DNO=\\angle AMN$（同角的余角相等）",
            "$\\because\\angle D=\\angle A=90^\\circ$",
            "$\\therefore\\triangle DNO\\sim\\triangle AMN$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{DN}{AM}=\\dfrac{NO}{MN}=\\dfrac{2}{4}=\\dfrac{1}{2}$（相似三角形的对应边成比例）",
            "$\\therefore DN=\\dfrac{1}{2}AM$（两边都乘 $AM$）",
            "$\\because\\angle MQP=90^\\circ$，$\\angle C=90^\\circ$",
            "$\\therefore\\angle BQM+\\angle CQP=90^\\circ$，$\\angle CPQ+\\angle CQP=90^\\circ$（平角是 $180^\\circ$，直角三角形的两个锐角互余）",
            "$\\therefore\\angle CPQ=\\angle BQM=\\angle AMN$（同角的余角相等）",
            "$\\because\\angle C=\\angle A=90^\\circ$",
            "$\\therefore\\triangle CPQ\\sim\\triangle AMN$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{CQ}{AN}=\\dfrac{PQ}{MN}=\\dfrac{1}{4}$（相似三角形的对应边成比例）",
            "$\\therefore CQ=\\dfrac{1}{4}AN$（两边都乘 $AN$）"
          ],
          "why": "右上角 $\\triangle DNO$ 和右下角 $\\triangle CPQ$（图中两个淡蓝色三角形）都和 $\\triangle AMN$ 相似，这样 $DN$ 和 $CQ$ 都能用 $AM$，$AN$ 表示出来。"
        },
        {
          "title": "用 $AD=BC$ 求 $AN:AM$，再用勾股定理求 $AB$",
          "work": [
            "$\\because AD=BC$",
            "$\\therefore AN+DN=BQ+CQ$",
            "把 $DN=\\dfrac{1}{2}AM$，$BQ=AM$，$CQ=\\dfrac{1}{4}AN$ 代入，得 $AN+\\dfrac{1}{2}AM=AM+\\dfrac{1}{4}AN$",
            "$AN-\\dfrac{1}{4}AN=AM-\\dfrac{1}{2}AM$（移项）",
            "$\\dfrac{3}{4}AN=\\dfrac{1}{2}AM$（合并同类项）",
            "$3AN=2AM$（两边都乘 $4$）",
            "设 $AN=2x$（$x>0$），则 $AM=3x$",
            "在 $\\mathrm{Rt}\\triangle AMN$ 中，$AN^2+AM^2=MN^2$（勾股定理）",
            "$(2x)^2+(3x)^2=4^2$（代入 $AN=2x$，$AM=3x$，$MN=4$）",
            "$4x^2+9x^2=16$",
            "$13x^2=16$（合并同类项）",
            "$x^2=\\dfrac{16}{13}$（两边都除以 $13$）",
            "$x=\\dfrac{4}{\\sqrt{13}}=\\dfrac{4\\sqrt{13}}{13}$（$x>0$，取算术平方根并分母有理化）",
            "$\\therefore AB=AM+BM=AM+AN=3x+2x=5x=5\\times\\dfrac{4\\sqrt{13}}{13}=\\dfrac{20\\sqrt{13}}{13}$"
          ],
          "why": "用矩形对边相等把 $AN$ 和 $AM$ 的关系定死为 $2:3$，再在斜边已知为 $4$ 的 $\\mathrm{Rt}\\triangle AMN$ 中套勾股定理，一次就能算出 $x$ 和 $AB$。"
        }
      ],
      "crux": 3,
      "end": [
        3,
        "$\\therefore AB=AM+BM=AM+AN=3x+2x=5x=5\\times\\dfrac{4\\sqrt{13}}{13}=\\dfrac{20\\sqrt{13}}{13}$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 454.39\"><polygon points=\"57.41,54.29 57.41,261.78 195.73,54.29\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"57.41,400.1 264.9,400.1 57.41,261.78\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"299.48,54.29 195.73,54.29 299.48,123.45\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"299.48,400.1 299.48,348.23 264.9,400.1\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"57.41,54.29 57.41,400.1 299.48,400.1 299.48,54.29\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"57.41,261.78 109.28,296.36 143.86,244.49 91.99,209.91\" stroke=\"#1f2937\" stroke-width=\"1.1\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"109.28,296.36 161.15,330.94 195.73,279.07 143.86,244.49\" stroke=\"#1f2937\" stroke-width=\"1.1\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"161.15,330.94 213.02,365.52 247.6,313.65 195.73,279.07\" stroke=\"#1f2937\" stroke-width=\"1.1\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"213.02,365.52 264.9,400.1 299.48,348.23 247.6,313.65\" stroke=\"#1f2937\" stroke-width=\"1.1\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"91.99,209.91 143.86,244.49 178.44,192.62 126.57,158.03\" stroke=\"#1f2937\" stroke-width=\"1.1\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"126.57,158.03 178.44,192.62 213.02,140.74 161.15,106.16\" stroke=\"#1f2937\" stroke-width=\"1.1\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"161.15,106.16 213.02,140.74 247.6,88.87 195.73,54.29\" stroke=\"#1f2937\" stroke-width=\"1.1\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"213.02,140.74 264.9,175.32 299.48,123.45 247.6,88.87\" stroke=\"#1f2937\" stroke-width=\"1.1\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"57.41,261.78 264.9,400.1 299.48,348.23 143.86,244.49 213.02,140.74 264.9,175.32 299.48,123.45 195.73,54.29\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"57.41,62.29 65.41,62.29 65.41,54.29\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"57.41,392.1 65.41,392.1 65.41,400.1\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"291.48,54.29 291.48,62.29 299.48,62.29\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"61.84,255.12 68.5,259.56 64.06,266.22\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"191.29,60.95 197.95,65.38 202.39,58.73\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M57.41,245.78 A16,16 0 0,1 66.28,248.47\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M248.9,400.1 A16,16 0 0,1 251.58,391.23\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M209.73,54.29 A14,14 0 0,1 207.38,62.05\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M299.48,361.23 A13,13 0 0,1 292.27,359.05\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"57.41\" cy=\"54.29\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"41.41\" y=\"50.29\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"57.41\" cy=\"400.1\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"41.41\" y=\"414.1\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"299.48\" cy=\"400.1\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"305.48\" y=\"414.1\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"299.48\" cy=\"54.29\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"305.48\" y=\"50.29\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"57.41\" cy=\"261.78\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"39.41\" y=\"266.78\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><circle cx=\"195.73\" cy=\"54.29\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"191.73\" y=\"44.29\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">N</text><circle cx=\"299.48\" cy=\"123.45\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"306.48\" y=\"128.45\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"299.48\" cy=\"348.23\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"306.48\" y=\"352.23\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text><circle cx=\"264.9\" cy=\"400.1\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"258.9\" y=\"418.1\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">Q</text></svg>",
          "caption": "矩形四角分出的四个相似直角三角形（$\\triangle AMN\\cong\\triangle BQM$）",
          "legend": [
            {
              "color": "#e11d48",
              "style": "fill",
              "label": "全等的直角三角形 $\\triangle AMN$ 与 $\\triangle BQM$（斜边均为 $4$）"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "与 $\\triangle AMN$ 相似的 $\\triangle DNO$（斜边 $2$）与 $\\triangle CPQ$（斜边 $1$）"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "四组相等的锐角 $\\angle AMN=\\angle BQM=\\angle DNO=\\angle CPQ$"
            }
          ]
        }
      ],
      "check": "用另一组对边 $AB=CD$ 验算：$DO=\\dfrac{1}{2}AN=x$，$CP=\\dfrac{1}{4}AM=\\dfrac{3}{4}x$；把模板的边 $NO$ 与 $QP$ 延长相交，围出两条直角边分别为 $4-2=2$ 和 $4-1=3$ 的直角三角形，故 $OP=\\sqrt{2^2+3^2}=\\sqrt{13}$。于是 $CD=x+\\dfrac{3}{4}x+\\sqrt{13}=\\dfrac{7}{4}\\times\\dfrac{4\\sqrt{13}}{13}+\\sqrt{13}=\\dfrac{7\\sqrt{13}}{13}+\\dfrac{13\\sqrt{13}}{13}=\\dfrac{20\\sqrt{13}}{13}=AB$，完全吻合。",
      "pitfalls": [
        "数小正方形边数时把拐角处数重或漏数，错把 $NO$ 数成 $1$ 或把 $MQ$ 数成 $3$。",
        "写出相似三角形时没有核对锐角对应关系，把 $\\dfrac{DN}{AM}=\\dfrac{1}{2}$ 错写成 $\\dfrac{DN}{AN}=\\dfrac{1}{2}$。"
      ],
      "summary": "图形斜卡在矩形内求矩形边长：先证四角的直角三角形彼此相似或全等，用同一组未知数表示对边，由对边相等求出比例，再用勾股定理求解。"
    },
    "17": {
      "answer": "$AO=\\dfrac{16}{3}$",
      "knowledge": [
        {
          "name": "两角分别相等的两个三角形相似",
          "content": "两条线段相交形成的两个三角形有一对相等的对顶角，题目再给一对相等的角，就能直接证相似，再用对应边成比例求边长。"
        }
      ],
      "keys": [
        {
          "q": "$AC$，$BD$ 相交于点 $O$",
          "m": "相交得到一对对顶角 $\\angle AOB=\\angle DOC$。",
          "at": [
            [
              1,
              "$\\angle AOB=\\angle DOC$（对顶角相等）"
            ]
          ]
        },
        {
          "q": "$\\angle ABO=\\angle C$",
          "m": "题目直接给出第二对相等的角，可证 $\\triangle ABO\\sim\\triangle DCO$。",
          "at": [
            [
              1,
              "$\\because\\angle ABO=\\angle DCO$（已知）"
            ]
          ]
        },
        {
          "q": "$BO=8$，$OD=2$，$CO=3$",
          "m": "三条边都已知，代入对应边的比例式就能求出 $AO$。",
          "at": [
            [
              2,
              "$\\dfrac{AO}{2}=\\dfrac{8}{3}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$AO$ 的长",
          "m": "按对应顶点顺序写出含 $AO$ 的比例式。"
        }
      ],
      "idea": "先用已知角和对顶角证明 $\\triangle ABO\\sim\\triangle DCO$，再按对应顶点顺序列比例式求 $AO$。",
      "steps": [
        {
          "title": "证明 $\\triangle ABO\\sim\\triangle DCO$",
          "work": [
            "在 $\\triangle ABO$ 和 $\\triangle DCO$ 中",
            "$\\because\\angle ABO=\\angle DCO$（已知）",
            "$\\angle AOB=\\angle DOC$（对顶角相等）",
            "$\\therefore\\triangle ABO\\sim\\triangle DCO$（两角分别相等的两个三角形相似）"
          ],
          "why": "点 $B$ 对应点 $C$，点 $O$ 对应点 $O$，所以点 $A$ 对应点 $D$，对应顺序写成 $\\triangle ABO\\sim\\triangle DCO$。"
        },
        {
          "title": "由对应边成比例求 $AO$",
          "work": [
            "$\\because\\triangle ABO\\sim\\triangle DCO$",
            "$\\therefore\\dfrac{AO}{DO}=\\dfrac{BO}{CO}$（相似三角形的对应边成比例）",
            "$\\dfrac{AO}{2}=\\dfrac{8}{3}$（代入 $DO=2$，$BO=8$，$CO=3$）",
            "$AO=\\dfrac{16}{3}$（两边都乘 $2$）"
          ],
          "why": "$A$ 对 $D$，$B$ 对 $C$，$O$ 对 $O$，所以 $AO$ 对应 $DO$，$BO$ 对应 $CO$。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$AO=\\dfrac{16}{3}$"
      ],
      "pitfalls": [
        "不看角的对应关系，把 $AO$ 和 $CO$ 当成对应边，列成 $\\dfrac{AO}{3}=\\dfrac{8}{2}$，会错算成 $AO=12$。"
      ],
      "summary": "蝴蝶型三角形求边长：先按相等的角排好对应顶点顺序，再写对应边的比例式。"
    },
    "18": {
      "answer": "（1）$EC=0.9\\text{cm}$；（2）$EC=\\dfrac{8}{5}\\text{cm}$（或 $1.6\\text{cm}$）",
      "knowledge": [
        {
          "name": "平行于三角形一边的直线的性质",
          "content": "平行于三角形一边的直线截其他两边，所得的对应线段成比例，如 $\\dfrac{AD}{DB}=\\dfrac{AE}{EC}$、$\\dfrac{DB}{AB}=\\dfrac{EC}{AC}$。已知平行线和三条线段求第四条线段时用。"
        }
      ],
      "keys": [
        {
          "q": "$DE\\parallel BC$",
          "m": "直接得到对应线段成比例，两小问都用这个条件。",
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
          "q": "$AD=3.2\\text{cm}$，$DB=1.2\\text{cm}$，$AE=2.4\\text{cm}$",
          "m": "第（1）问给的是“上段、下段”，用 $\\dfrac{AD}{DB}=\\dfrac{AE}{EC}$ 最直接。",
          "at": [
            [
              1,
              "$\\dfrac{3.2}{1.2}=\\dfrac{2.4}{EC}$"
            ]
          ]
        },
        {
          "q": "$AB=5\\text{cm}$，$AD=3\\text{cm}$，$AC=4\\text{cm}$",
          "m": "第（2）问给的是全长和上段，先用 $AB-AD$ 算出 $DB$，再用 $\\dfrac{DB}{AB}=\\dfrac{EC}{AC}$。",
          "at": [
            [
              2,
              "$DB=AB-AD=5-3=2\\text{cm}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$EC$ 的长是多少",
          "m": "两问分别列出含 $EC$ 的比例式求解。"
        }
      ],
      "idea": "两问都由 $DE\\parallel BC$ 列比例式：第（1）问直接用“上比下”，第（2）问先算出 $DB$ 再用“下比全”。",
      "steps": [
        {
          "title": "（1）由 $\\dfrac{AD}{DB}=\\dfrac{AE}{EC}$ 求 $EC$",
          "work": [
            "$\\because DE\\parallel BC$",
            "$\\therefore\\dfrac{AD}{DB}=\\dfrac{AE}{EC}$（平行于三角形一边的直线截其他两边，所得的对应线段成比例）",
            "$\\dfrac{3.2}{1.2}=\\dfrac{2.4}{EC}$（代入 $AD=3.2\\text{cm}$，$DB=1.2\\text{cm}$，$AE=2.4\\text{cm}$）",
            "$\\dfrac{8}{3}=\\dfrac{2.4}{EC}$（把左边分子、分母都除以 $0.4$ 化简）",
            "$8EC=7.2$（交叉相乘）",
            "$EC=0.9\\text{cm}$（两边都除以 $8$）"
          ],
          "why": "已知 $AD$，$DB$，$AE$，正好和 $EC$ 组成“左上比左下 $=$ 右上比右下”。"
        },
        {
          "title": "（2）先求 $DB$，再由 $\\dfrac{DB}{AB}=\\dfrac{EC}{AC}$ 求 $EC$",
          "work": [
            "$DB=AB-AD=5-3=2\\text{cm}$",
            "$\\because DE\\parallel BC$",
            "$\\therefore\\dfrac{DB}{AB}=\\dfrac{EC}{AC}$（平行于三角形一边的直线截其他两边，所得的对应线段成比例）",
            "$\\dfrac{2}{5}=\\dfrac{EC}{4}$（代入 $DB=2\\text{cm}$，$AB=5\\text{cm}$，$AC=4\\text{cm}$）",
            "$5EC=8$（交叉相乘）",
            "$EC=\\dfrac{8}{5}\\text{cm}$（即 $1.6\\text{cm}$，两边都除以 $5$）"
          ],
          "why": "要求的是下段 $EC$，已知全长 $AC$，所以左边也配“下段 $DB$ 比全长 $AB$”。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$EC=\\dfrac{8}{5}\\text{cm}$"
      ],
      "check": "第（2）问换一种比例式验算：由 $\\dfrac{AD}{AB}=\\dfrac{AE}{AC}$ 得 $\\dfrac{3}{5}=\\dfrac{AE}{4}$，算得 $AE=2.4\\text{cm}$，于是 $EC=4-2.4=1.6\\text{cm}=\\dfrac{8}{5}\\text{cm}$，一致。",
      "pitfalls": [
        "第（2）问直接写 $\\dfrac{AD}{AB}=\\dfrac{EC}{AC}$，把上段 $AD$ 错对应到了下段 $EC$，会错算成 $2.4\\text{cm}$。"
      ],
      "summary": "平行线截三角形列比例式：左右两边必须保持同样的位置对应（上比下对上比下，下比全对下比全）。"
    },
    "19": {
      "answer": "$\\triangle PCQ\\sim\\triangle QDA$",
      "knowledge": [
        {
          "name": "两边成比例且夹角相等的两个三角形相似",
          "content": "如果两个三角形的两组边对应成比例，并且这两组边的夹角相等，那么这两个三角形相似。正方形边上已知线段比、要证两个直角三角形相似时常用。"
        }
      ],
      "keys": [
        {
          "q": "正方形 $ABCD$",
          "m": "四条边相等 $BC=CD=DA$，四个角都是直角 $\\angle C=\\angle D=90^\\circ$。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是正方形"
            ]
          ]
        },
        {
          "q": "$BP=3PC$",
          "m": "设 $PC=a$，则 $BP=3a$，正方形边长就是 $4a$。",
          "at": [
            [
              1,
              "设 $PC=a$（$a>0$），$\\because BP=3PC$，$\\therefore BP=3a$"
            ]
          ]
        },
        {
          "q": "$Q$ 为 $CD$ 的中点",
          "m": "$CQ=QD=\\dfrac{1}{2}CD=2a$。",
          "at": [
            [
              1,
              "$\\because Q$ 为 $CD$ 的中点"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求证：$\\triangle PCQ\\sim\\triangle QDA$",
          "m": "算 $\\dfrac{PC}{QD}$ 和 $\\dfrac{CQ}{DA}$，证明两个比相等，再结合 $\\angle C=\\angle D=90^\\circ$。"
        }
      ],
      "idea": "设 $PC=a$，把正方形边长及两个直角三角形的四条直角边都用 $a$ 表示出来，算出对应直角边的比都是 $\\dfrac{1}{2}$，再结合夹角都是 $90^\\circ$ 证相似。",
      "steps": [
        {
          "title": "设 $PC=a$，用 $a$ 表示四条直角边",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是正方形",
            "$\\therefore BC=CD=DA$，$\\angle C=\\angle D=90^\\circ$（正方形的四条边相等，四个角都是直角）",
            "设 $PC=a$（$a>0$），$\\because BP=3PC$，$\\therefore BP=3a$",
            "$\\therefore BC=BP+PC=3a+a=4a$",
            "$\\therefore CD=DA=BC=4a$",
            "$\\because Q$ 为 $CD$ 的中点",
            "$\\therefore CQ=QD=\\dfrac{1}{2}CD=\\dfrac{1}{2}\\times4a=2a$（线段中点的定义）"
          ],
          "why": "题目没有给具体边长，只给了比例关系，设最小的一段 $PC=a$ 可以把所有边都表示成整数倍，计算最清楚。"
        },
        {
          "title": "验证两边成比例且夹角相等",
          "work": [
            "$\\dfrac{PC}{QD}=\\dfrac{a}{2a}=\\dfrac{1}{2}$，$\\dfrac{CQ}{DA}=\\dfrac{2a}{4a}=\\dfrac{1}{2}$",
            "$\\therefore\\dfrac{PC}{QD}=\\dfrac{CQ}{DA}$",
            "在 $\\triangle PCQ$ 和 $\\triangle QDA$ 中，$\\dfrac{PC}{QD}=\\dfrac{CQ}{DA}$，$\\angle C=\\angle D=90^\\circ$",
            "$\\therefore\\triangle PCQ\\sim\\triangle QDA$（两边成比例且夹角相等的两个三角形相似）"
          ],
          "why": "$PC$ 与 $CQ$ 夹着 $\\angle C$，$QD$ 与 $DA$ 夹着 $\\angle D$，两组直角边成比例且夹角都是 $90^\\circ$，正好符合判定定理。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore\\triangle PCQ\\sim\\triangle QDA$（两边成比例且夹角相等的两个三角形相似）"
      ],
      "pitfalls": [
        "写比例式时不看顶点顺序，拿短边 $PC$ 去比长边 $DA$，会发现比值不相等而证不出来。两个直角三角形要把短直角边对短直角边、长直角边对长直角边。"
      ],
      "summary": "正方形中无具体长度证相似：设最短线段为 $a$，用 $a$ 表示各边后按“短对短、长对长”检验比例，再配直角。"
    },
    "20": {
      "answer": "（1）作图见图解，$A_1(8,-6)$，$B_1(2,-2)$，$C_1(6,-2)$；（2）$\\dfrac{1}{2}$（或 $1:2$）；（3）$8$",
      "knowledge": [
        {
          "name": "以原点为位似中心的坐标变换",
          "content": "以原点 $O$ 为位似中心时，若一对对应点的坐标满足乘同一个非零常数 $m$，则图形上所有点的横、纵坐标都乘 $m$。作位似图形时先算顶点坐标，再描点连线。"
        },
        {
          "name": "网格中水平边的三角形面积算法",
          "content": "三角形有一条边平行于 $x$ 轴时，直接用这条边作底（右端点横坐标减左端点横坐标），第三个顶点到这条边所在直线的竖直距离作高（纵坐标差的绝对值）。"
        }
      ],
      "keys": [
        {
          "q": "点 $A$ 的坐标为 $(-4, 3)$",
          "m": "对照 $A_1(8,-6)$，看出横、纵坐标都乘了 $-2$。",
          "at": [
            [
              1,
              "$\\because A(-4,3)$ 对应 $A_1(8,-6)$"
            ]
          ]
        },
        {
          "q": "以点 $O$ 为位似中心",
          "m": "位似中心是原点 $O$，每个顶点的横、纵坐标都乘同一个数 $-2$。",
          "at": [
            [
              1,
              "每个对应点的横、纵坐标都是原坐标乘 $-2$"
            ]
          ]
        },
        {
          "q": "点 $A_1$ 的坐标为 $(8, -6)$",
          "m": "确定了新图形在原点的异侧，且乘的数是 $-2$。",
          "at": [
            [
              1,
              "$\\because A(-4,3)$ 对应 $A_1(8,-6)$"
            ]
          ]
        },
        {
          "q": "格点 $B(-1,1)$，$C(-3,1)$",
          "src": "题图",
          "m": "从题图网格数出点 $B$ 和点 $C$ 的坐标，再乘 $-2$ 求出 $B_1$，$C_1$。",
          "at": [
            [
              1,
              "由题图网格读出 $B(-1,1)$，$C(-3,1)$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\triangle ABC$ 与 $\\triangle A_1B_1C_1$ 的位似比",
          "m": "注意顺序是“$\\triangle ABC$ 在前，$\\triangle A_1B_1C_1$ 在后”，结果是 $\\dfrac{1}{2}$ 不是 $2$。"
        },
        {
          "goal": true,
          "q": "$\\triangle A_1B_1C_1$ 的面积",
          "m": "$B_1C_1$ 平行于 $x$ 轴，直接用 $B_1C_1$ 作底、$A_1H$ 作高。"
        }
      ],
      "idea": "先从 $A(-4,3)$ 到 $A_1(8,-6)$ 找出坐标乘 $-2$ 的规律，算出 $B_1$，$C_1$ 并画图；再按先后顺序写位似比；最后用水平边 $B_1C_1$ 作底求面积。",
      "steps": [
        {
          "title": "（1）算出 $B_1$，$C_1$ 的坐标并画图",
          "work": [
            "由题图网格读出 $B(-1,1)$，$C(-3,1)$",
            "$\\because A(-4,3)$ 对应 $A_1(8,-6)$，$8=(-4)\\times(-2)$，$-6=3\\times(-2)$，且位似中心是原点 $O$",
            "$\\therefore$ 每个对应点的横、纵坐标都是原坐标乘 $-2$",
            "由 $B(-1,1)$ 得 $B_1((-1)\\times(-2),\\ 1\\times(-2))$，即 $B_1(2,-2)$",
            "由 $C(-3,1)$ 得 $C_1((-3)\\times(-2),\\ 1\\times(-2))$，即 $C_1(6,-2)$",
            "在坐标系中描出 $A_1(8,-6)$，$B_1(2,-2)$，$C_1(6,-2)$，顺次连接得到 $\\triangle A_1B_1C_1$（图中红色虚线三角形，蓝色虚线 $AA_1$ 经过原点 $O$）"
          ],
          "why": "先定出坐标变换倍率 $-2$，就能准确算出所有新顶点的位置，不会画偏。"
        },
        {
          "title": "（2）写出 $\\triangle ABC$ 与 $\\triangle A_1B_1C_1$ 的位似比",
          "work": [
            "$BC=(-1)-(-3)=2$，$B_1C_1=6-2=4$",
            "$\\therefore\\triangle ABC$ 与 $\\triangle A_1B_1C_1$ 的位似比是 $\\dfrac{BC}{B_1C_1}=\\dfrac{2}{4}=\\dfrac{1}{2}$（或 $1:2$）"
          ],
          "why": "位似比就是对应边的比，题目把小三角形 $\\triangle ABC$ 写在前面，所以是小比大，即 $\\dfrac{1}{2}$。"
        },
        {
          "title": "（3）求 $\\triangle A_1B_1C_1$ 的面积",
          "work": [
            "$\\because B_1(2,-2)$，$C_1(6,-2)$ 的纵坐标都是 $-2$",
            "$\\therefore B_1C_1$ 平行于 $x$ 轴，且 $B_1C_1=6-2=4$",
            "过点 $A_1(8,-6)$ 作 $A_1H$ 垂直于直线 $B_1C_1$ 于点 $H(8,-2)$（图中绿色虚线）",
            "$\\therefore A_1H=(-2)-(-6)=4$",
            "$\\therefore S_{\\triangle A_1B_1C_1}=\\dfrac{1}{2}\\times B_1C_1\\times A_1H=\\dfrac{1}{2}\\times4\\times4=8$"
          ],
          "why": "$B_1C_1$ 是一条水平线段，用 $B_1C_1$ 作底，高 $A_1H$ 就是纵坐标之差，一步就能算出面积。"
        }
      ],
      "crux": 1,
      "end": [
        3,
        "$\\therefore S_{\\triangle A_1B_1C_1}=\\dfrac{1}{2}\\times B_1C_1\\times A_1H=\\dfrac{1}{2}\\times4\\times4=8$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 430 350.14\"><line x1=\"23.3\" y1=\"326.8\" x2=\"23.3\" y2=\"34.0\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"49.9\" y1=\"326.8\" x2=\"49.9\" y2=\"34.0\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"76.6\" y1=\"326.8\" x2=\"76.6\" y2=\"34.0\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"103.2\" y1=\"326.8\" x2=\"103.2\" y2=\"34.0\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"129.8\" y1=\"326.8\" x2=\"129.8\" y2=\"34.0\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"156.4\" y1=\"326.8\" x2=\"156.4\" y2=\"34.0\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"183.1\" y1=\"326.8\" x2=\"183.1\" y2=\"34.0\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"209.7\" y1=\"326.8\" x2=\"209.7\" y2=\"34.0\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"236.3\" y1=\"326.8\" x2=\"236.3\" y2=\"34.0\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"262.9\" y1=\"326.8\" x2=\"262.9\" y2=\"34.0\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"289.5\" y1=\"326.8\" x2=\"289.5\" y2=\"34.0\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"316.2\" y1=\"326.8\" x2=\"316.2\" y2=\"34.0\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"342.8\" y1=\"326.8\" x2=\"342.8\" y2=\"34.0\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"369.4\" y1=\"326.8\" x2=\"369.4\" y2=\"34.0\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"396.0\" y1=\"326.8\" x2=\"396.0\" y2=\"34.0\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"23.3\" y1=\"326.8\" x2=\"396.0\" y2=\"326.8\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"23.3\" y1=\"300.2\" x2=\"396.0\" y2=\"300.2\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"23.3\" y1=\"273.6\" x2=\"396.0\" y2=\"273.6\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"23.3\" y1=\"246.9\" x2=\"396.0\" y2=\"246.9\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"23.3\" y1=\"220.3\" x2=\"396.0\" y2=\"220.3\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"23.3\" y1=\"193.7\" x2=\"396.0\" y2=\"193.7\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"23.3\" y1=\"167.1\" x2=\"396.0\" y2=\"167.1\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"23.3\" y1=\"140.5\" x2=\"396.0\" y2=\"140.5\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"23.3\" y1=\"113.8\" x2=\"396.0\" y2=\"113.8\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"23.3\" y1=\"87.2\" x2=\"396.0\" y2=\"87.2\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"23.3\" y1=\"60.6\" x2=\"396.0\" y2=\"60.6\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><line x1=\"23.3\" y1=\"34.0\" x2=\"396.0\" y2=\"34.0\" stroke=\"#1f2937\" stroke-opacity=\"0.16\" stroke-width=\"0.8\"/><polygon points=\"369.41,300.19 209.68,193.7 316.16,193.7\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"18\" y1=\"140.46\" x2=\"412\" y2=\"140.46\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"156.43\" y1=\"332.14\" x2=\"156.43\" y2=\"18\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M412,140.46 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M156.43,18 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polygon points=\"49.95,60.59 129.81,113.84 76.57,113.84\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"49.95\" y1=\"60.59\" x2=\"369.41\" y2=\"300.19\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"316.16\" y1=\"193.7\" x2=\"369.41\" y2=\"193.7\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"369.41\" y1=\"300.19\" x2=\"369.41\" y2=\"193.7\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"369.41,300.19 209.68,193.7 316.16,193.7\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"49.95\" y1=\"137.46\" x2=\"49.95\" y2=\"143.46\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"209.68\" y1=\"137.46\" x2=\"209.68\" y2=\"143.46\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"316.16\" y1=\"137.46\" x2=\"316.16\" y2=\"143.46\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"369.41\" y1=\"137.46\" x2=\"369.41\" y2=\"143.46\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"153.43\" y1=\"60.59\" x2=\"159.43\" y2=\"60.59\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"153.43\" y1=\"193.7\" x2=\"159.43\" y2=\"193.7\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"153.43\" y1=\"300.19\" x2=\"159.43\" y2=\"300.19\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><text x=\"408\" y=\"158.46\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"164.43\" y=\"24\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"142.43\" y=\"156.46\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"361.41,193.7 361.41,201.7 369.41,201.7\" stroke=\"#16a34a\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"49.95\" cy=\"60.59\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"34.95\" y=\"56.59\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"129.81\" cy=\"113.84\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"134.81\" y=\"107.84\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"76.57\" cy=\"113.84\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"62.57\" y=\"127.84\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"369.41\" cy=\"300.19\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"375.41\" y=\"312.19\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">A<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"209.68\" cy=\"193.7\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"189.68\" y=\"205.7\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">B<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"316.16\" cy=\"193.7\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"311.16\" y=\"184.7\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">C<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"369.41\" cy=\"193.7\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"375.41\" y=\"188.7\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">H</text><text x=\"45.95\" y=\"156.46\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-4</text><text x=\"205.68\" y=\"156.46\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">2</text><text x=\"312.16\" y=\"156.46\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">6</text><text x=\"365.41\" y=\"156.46\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">8</text><text x=\"138.43\" y=\"64.59\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">3</text><text x=\"138.43\" y=\"197.7\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-2</text><text x=\"138.43\" y=\"304.19\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-6</text></svg>",
          "caption": "位似作图 $\\triangle A_1B_1C_1$ 及第（3）问求面积所用的高 $A_1H$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "第（1）问画出的 $\\triangle A_1B_1C_1$"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "对应点 $A$ 与 $A_1$ 的连线，经过位似中心 $O$"
            },
            {
              "color": "#16a34a",
              "style": "dash",
              "label": "底边 $B_1C_1$ 的延长线与高 $A_1H$（长 $4$），第（3）问求面积用"
            }
          ]
        }
      ],
      "check": "用面积比验算第（3）问：在 $\\triangle ABC$ 中，底 $BC=2$，点 $A(-4,3)$ 到直线 $y=1$ 的距离为 $3-1=2$，所以 $S_{\\triangle ABC}=\\dfrac{1}{2}\\times2\\times2=2$。因为相似比是 $\\dfrac{1}{2}$，面积比是 $\\dfrac{1}{4}$，故 $S_{\\triangle A_1B_1C_1}=2\\times4=8$，正确。",
      "pitfalls": [
        "第（2）问不看前后顺序，把位似比写成 $2$ 或 $2:1$。题目问的是“$\\triangle ABC$ 与 $\\triangle A_1B_1C_1$”，小图形在前，应写 $\\dfrac{1}{2}$ 或 $1:2$。",
        "第（2）问把位似比写成负数 $-\\dfrac{1}{2}$。位似比是线段长度之比，一定是正数。"
      ],
      "summary": "网格位似作图：先由一对已知对应点求出横纵坐标乘的常数，再算出其余顶点；写位似比必须看清先后顺序且取正数。"
    },
    "21": {
      "answer": "树 $AB$ 的高度为 $7.5\\text{m}$",
      "knowledge": [
        {
          "name": "两角分别相等的两个三角形相似",
          "content": "两个直角三角形如果共用同一个锐角，那么这两个直角三角形一定相似。注意核对两个直角分别在哪个顶点，不要写反对应边。"
        }
      ],
      "keys": [
        {
          "q": "两条直角边 $DE=8\\text{cm}$，$EF=6\\text{cm}$",
          "m": "直角在顶点 $E$ 处，即 $\\angle DEF=90^\\circ$；比例式里 $\\dfrac{EF}{DE}=\\dfrac{6}{8}$ 分子分母同单位，比值无单位。",
          "at": [
            [
              1,
              "$\\because DE$，$EF$ 是直角三角形纸板的两条直角边"
            ],
            [
              2,
              "$\\dfrac{6}{8}=\\dfrac{CB}{8}$"
            ]
          ]
        },
        {
          "q": "斜边 $DF$ 保持水平",
          "m": "水平线 $DC$ 与竖直的树 $AB$ 垂直，得到 $\\angle DCB=90^\\circ$。",
          "at": [
            [
              1,
              "$\\because$ 斜边 $DF$ 保持水平，树 $AB$ 竖直于地面"
            ]
          ]
        },
        {
          "q": "直角边 $DE$ 与点 $B$ 在同一条直线上",
          "m": "点 $E$ 在线段 $DB$ 上，点 $F$ 在线段 $DC$ 上，所以 $\\angle EDF=\\angle CDB$ 是公共角。",
          "at": [
            [
              1,
              "$\\therefore\\angle EDF=\\angle CDB$（公共角）"
            ]
          ]
        },
        {
          "q": "$AC=1.5\\text{m}$，$CD=8\\text{m}$",
          "m": "先用 $CD=8\\text{m}$ 算出树的上半段 $CB$，最后一定要加上下半段 $AC=1.5\\text{m}$。",
          "at": [
            [
              2,
              "$\\dfrac{6}{8}=\\dfrac{CB}{8}$"
            ],
            [
              3,
              "$AB=AC+CB=1.5+6=7.5\\text{m}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "树 $AB$ 的高度",
          "m": "把 $CB$ 和 $AC$ 加起来就是整棵树的高度 $AB$。"
        }
      ],
      "idea": "先由两个直角和公共角 $\\angle D$ 证明 $\\triangle DEF\\sim\\triangle DCB$，列出比例式求出 $CB$，最后加上 $AC$ 得到树高 $AB$。",
      "steps": [
        {
          "title": "证明 $\\triangle DEF\\sim\\triangle DCB$",
          "work": [
            "$\\because DE$，$EF$ 是直角三角形纸板的两条直角边",
            "$\\therefore\\angle DEF=90^\\circ$",
            "$\\because$ 斜边 $DF$ 保持水平，树 $AB$ 竖直于地面，且点 $F$ 在线段 $DC$ 上",
            "$\\therefore DC\\perp AB$，$\\angle DCB=90^\\circ$（垂直的定义）",
            "$\\therefore\\angle DEF=\\angle DCB$",
            "又 $\\because$ 点 $E$ 在线段 $DB$ 上，点 $F$ 在线段 $DC$ 上",
            "$\\therefore\\angle EDF=\\angle CDB$（公共角）",
            "$\\therefore\\triangle DEF\\sim\\triangle DCB$（两角分别相等的两个三角形相似）"
          ],
          "why": "小三角形的直角在斜线 $DB$ 的点 $E$ 处，大三角形的直角在水平线 $DC$ 的点 $C$ 处，所以点 $E$ 对应点 $C$。"
        },
        {
          "title": "列比例式求 $CB$",
          "work": [
            "$\\because\\triangle DEF\\sim\\triangle DCB$",
            "$\\therefore\\dfrac{EF}{DE}=\\dfrac{CB}{DC}$（相似三角形的对应边成比例）",
            "$\\because DE=8\\text{cm}=0.08\\text{m}$，$EF=6\\text{cm}=0.06\\text{m}$，故 $\\dfrac{EF}{DE}=\\dfrac{0.06}{0.08}=\\dfrac{6}{8}$",
            "$\\dfrac{6}{8}=\\dfrac{CB}{8}$（代入 $DC=8\\text{m}$）",
            "$CB=6\\text{m}$（两边都乘 $8$）"
          ],
          "why": "把比例写成“小三角形两边之比 $=$ 大三角形两边之比”，$EF$ 对应 $CB$，$DE$ 对应 $DC$，先统一单位再约分最不容易出错。"
        },
        {
          "title": "加上 $AC$ 求树高 $AB$",
          "work": [
            "$AB=AC+CB=1.5+6=7.5\\text{m}$",
            "答：树 $AB$ 的高度为 $7.5\\text{m}$"
          ],
          "why": "$CB$ 只是水平线 $DC$ 以上的树高，树干下面还有 $AC=1.5\\text{m}$ 这一段。"
        }
      ],
      "crux": 1,
      "end": [
        3,
        "$AB=AC+CB=1.5+6=7.5\\text{m}$"
      ],
      "pitfalls": [
        "没看清直角在点 $E$ 处，误把斜边 $DF=10\\text{cm}$ 当成 $DC$ 的对应边，列成 $\\dfrac{6}{10}=\\dfrac{CB}{8}$，会错算成 $CB=4.8\\text{m}$。",
        "算出 $CB=6\\text{m}$ 就直接作答，忘记加上地面到视线高度的 $AC=1.5\\text{m}$。"
      ],
      "summary": "用直角三角板测高：先标清两个直角顶点对齐对应边，注意统一长度单位，算完上半段别忘加下半段。"
    },
    "22": {
      "answer": "（1）$\\triangle ADF\\sim\\triangle DEC$；（2）$DE=12$",
      "knowledge": [
        {
          "name": "平行四边形的角与边性质",
          "content": "平行四边形的对边平行且相等，相邻的两个内角互补（和为 $180^\\circ$）。在平行四边形中证相似时，常用平行找内错角，用邻角互补配合邻补角找第二对相等的角。"
        },
        {
          "name": "两角分别相等的两个三角形相似",
          "content": "找到两对对应角相等即可证相似，再用对应边成比例求未知边长。"
        }
      ],
      "keys": [
        {
          "q": "平行四边形 $ABCD$",
          "m": "推出 $AD\\parallel BC$，$AB\\parallel CD$，以及 $CD=AB$。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是平行四边形"
            ],
            [
              3,
              "$\\because$ 四边形 $ABCD$ 是平行四边形，$\\therefore CD=AB=8$"
            ]
          ]
        },
        {
          "q": "$\\angle AFE=\\angle B$",
          "m": "结合 $\\angle AFE+\\angle AFD=180^\\circ$ 和 $\\angle B+\\angle C=180^\\circ$，得到 $\\angle AFD=\\angle C$。",
          "at": [
            [
              2,
              "$\\because\\angle AFE=\\angle B$（已知）"
            ]
          ]
        },
        {
          "q": "$AB=8$，$AD=6\\sqrt{3}$，$AF=4\\sqrt{3}$",
          "m": "由 $CD=AB=8$ 得到三条已知边，代入相似比例式即可求 $DE$。",
          "at": [
            [
              3,
              "$\\dfrac{6\\sqrt{3}}{DE}=\\dfrac{4\\sqrt{3}}{8}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求证：$\\triangle ADF\\sim\\triangle DEC$",
          "m": "找两对相等的角：$\\angle ADF=\\angle DEC$ 和 $\\angle AFD=\\angle C$。"
        },
        {
          "goal": true,
          "q": "求 $DE$ 的长",
          "m": "用第（1）问的相似写比例式求解。"
        }
      ],
      "idea": "第（1）问先由 $AD\\parallel BC$ 得内错角 $\\angle ADF=\\angle DEC$，再由同旁内角互补和邻补角得 $\\angle AFD=\\angle C$。第（2）问由 $CD=AB=8$ 代入比例式求 $DE$。",
      "steps": [
        {
          "title": "（1）由平行线找第一对相等的角",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是平行四边形",
            "$\\therefore AD\\parallel BC$，$AB\\parallel CD$（平行四边形的对边平行）",
            "$\\because AD\\parallel BC$，点 $E$ 在 $BC$ 上，点 $F$ 在 $DE$ 上",
            "$\\therefore\\angle ADF=\\angle DEC$（两直线平行，内错角相等）"
          ],
          "why": "$AD$ 和 $BC$ 平行，被线段 $DE$ 所截，正好截出两个目标三角形里的一对内错角。"
        },
        {
          "title": "（1）用补角关系找第二对相等的角，证相似",
          "work": [
            "$\\because AB\\parallel CD$",
            "$\\therefore\\angle B+\\angle C=180^\\circ$（两直线平行，同旁内角互补）",
            "$\\because$ 点 $F$ 在线段 $DE$ 上",
            "$\\therefore\\angle AFE+\\angle AFD=180^\\circ$（邻补角的定义）",
            "$\\because\\angle AFE=\\angle B$（已知）",
            "$\\therefore\\angle AFD=\\angle C$（等角的补角相等）",
            "在 $\\triangle ADF$ 和 $\\triangle DEC$ 中，$\\angle ADF=\\angle DEC$，$\\angle AFD=\\angle C$",
            "$\\therefore\\triangle ADF\\sim\\triangle DEC$（两角分别相等的两个三角形相似）"
          ],
          "why": "$\\angle AFE$ 不在 $\\triangle ADF$ 里面，$\\angle B$ 不在 $\\triangle DEC$ 里面，但这两个角的补角正好分别是 $\\angle AFD$ 和 $\\angle C$。"
        },
        {
          "title": "（2）用对应边成比例求 $DE$",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是平行四边形，$\\therefore CD=AB=8$（平行四边形的对边相等）",
            "$\\because\\triangle ADF\\sim\\triangle DEC$",
            "$\\therefore\\dfrac{AD}{DE}=\\dfrac{AF}{DC}$（相似三角形的对应边成比例）",
            "$\\dfrac{6\\sqrt{3}}{DE}=\\dfrac{4\\sqrt{3}}{8}$（代入 $AD=6\\sqrt{3}$，$AF=4\\sqrt{3}$，$DC=8$）",
            "$\\dfrac{6\\sqrt{3}}{DE}=\\dfrac{\\sqrt{3}}{2}$（把右边分子、分母都除以 $4$）",
            "$\\sqrt{3}\\cdot DE=12\\sqrt{3}$（交叉相乘）",
            "$DE=12$（两边都除以 $\\sqrt{3}$）"
          ],
          "why": "按 $\\triangle ADF\\sim\\triangle DEC$ 的字母顺序，$AD$ 对应 $DE$，$AF$ 对应 $DC$，代入后 $\\sqrt{3}$ 正好约掉。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "$DE=12$"
      ],
      "pitfalls": [
        "第（2）问直接用 $AB$ 写进比例式时没说明 $CD=AB=8$，导致扣步骤分。",
        "写比例式时把 $AD$ 和 $DC$ 对应在一起，没有按字母顺序 $A\\leftrightarrow D$、$D\\leftrightarrow E$、$F\\leftrightarrow C$ 对齐。"
      ],
      "summary": "平行四边形中已知一对“外角”与内角相等证相似：一组用平行内错角，另一组用“同旁内角互补 $+$ 邻补角”倒角。"
    },
    "23": {
      "answer": "（1）$\\triangle ADG\\sim\\triangle ABC$；（2）正方形 $DEFG$ 的边长为 $24\\text{cm}$",
      "knowledge": [
        {
          "name": "相似三角形对应高的比等于相似比",
          "content": "两个三角形相似时，对应边上的高之比等于对应边之比。三角形内接正方形求边长时，设正方形边长为 $x$，用大三角形的高减 $x$ 表示小三角形的高，再列比例式。"
        }
      ],
      "keys": [
        {
          "q": "四边形 $DEFG$ 是正方形",
          "m": "正方形的对边平行且四边相等、四角是直角，第（1）问用 $DG\\parallel EF$ 证相似，第（2）问用 $DG=DE=x$ 和矩形性质。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $DEFG$ 是正方形"
            ],
            [
              2,
              "$\\because$ 四边形 $DEFG$ 是正方形，$\\therefore DE=DG=x\\text{cm}$"
            ]
          ]
        },
        {
          "q": "$AP$ 是 $\\triangle ABC$ 的高",
          "m": "$AP\\perp BC$，记 $AP$ 与 $DG$ 交于点 $M$，则 $AM$ 就是 $\\triangle ADG$ 的高。",
          "at": [
            [
              2,
              "$\\because AP$ 是 $\\triangle ABC$ 的高"
            ]
          ]
        },
        {
          "q": "$AP=40\\text{cm}$，$BC=60\\text{cm}$",
          "m": "大三角形的高和底都已知，用来列关于正方形边长 $x$ 的方程。",
          "at": [
            [
              3,
              "$\\dfrac{x}{60}=\\dfrac{40-x}{40}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求证：$\\triangle ADG$ 与 $\\triangle ABC$ 相似",
          "m": "由 $DG\\parallel BC$ 得到两对同位角相等。"
        },
        {
          "goal": true,
          "q": "求正方形 $DEFG$ 的边长",
          "m": "设边长为 $x\\text{cm}$，用“对应高的比等于对应边的比”列方程求 $x$。"
        }
      ],
      "idea": "第（1）问由正方形对边平行得 $DG\\parallel BC$，用同位角相等证相似。第（2）问记 $AP$ 与 $DG$ 交于点 $M$，先说明 $AM$ 是 $\\triangle ADG$ 的高且 $MP=DE=x$，再用对应高的比等于相似比列方程。",
      "steps": [
        {
          "title": "（1）证明 $\\triangle ADG\\sim\\triangle ABC$",
          "work": [
            "$\\because$ 四边形 $DEFG$ 是正方形",
            "$\\therefore DG\\parallel EF$（正方形的对边平行）",
            "$\\because$ 点 $E$，$F$ 在边 $BC$ 上",
            "$\\therefore DG\\parallel BC$",
            "$\\therefore\\angle ADG=\\angle B$，$\\angle AGD=\\angle C$（两直线平行，同位角相等）",
            "$\\therefore\\triangle ADG\\sim\\triangle ABC$（两角分别相等的两个三角形相似）"
          ],
          "why": "正方形的上底 $DG$ 和下底 $EF$ 平行，而 $EF$ 在 $BC$ 上，直接给出 $DG\\parallel BC$。"
        },
        {
          "title": "（2）说明 $AM$ 是 $\\triangle ADG$ 的高，并用 $x$ 表示 $AM$",
          "work": [
            "设高 $AP$ 与 $DG$ 相交于点 $M$（图中红色标点），设正方形 $DEFG$ 的边长为 $x\\text{cm}$（$x>0$）",
            "$\\because$ 四边形 $DEFG$ 是正方形，$\\therefore DE=DG=x\\text{cm}$，$\\angle MDE=\\angle DEP=90^\\circ$（正方形的四条边相等，四个角都是直角）",
            "$\\because AP$ 是 $\\triangle ABC$ 的高",
            "$\\therefore AP\\perp BC$，$\\angle APC=\\angle EPM=90^\\circ$（垂直的定义）",
            "$\\because DG\\parallel BC$",
            "$\\therefore\\angle AMG=\\angle APC=90^\\circ$（两直线平行，同位角相等，图中红色直角）",
            "$\\therefore AM\\perp DG$，即 $AM$ 是 $\\triangle ADG$ 边 $DG$ 上的高",
            "在四边形 $DEPM$（图中淡蓝色区域）中，$\\angle MDE=\\angle DEP=\\angle EPM=90^\\circ$",
            "$\\therefore$ 四边形 $DEPM$ 是矩形（有三个角是直角的四边形是矩形）",
            "$\\therefore MP=DE=x\\text{cm}$（矩形的对边相等）",
            "$\\therefore AM=AP-MP=(40-x)\\text{cm}$"
          ],
          "why": "要把 $AM$ 当成 $\\triangle ADG$ 的高并算出 $AM=40-x$，必须先说明 $AM\\perp DG$ 和 $MP=DE$。"
        },
        {
          "title": "（2）列比例式求 $x$",
          "work": [
            "$\\because\\triangle ADG\\sim\\triangle ABC$，$AM$ 和 $AP$ 分别是对应边 $DG$，$BC$ 上的高",
            "$\\therefore\\dfrac{DG}{BC}=\\dfrac{AM}{AP}$（相似三角形对应高的比等于相似比）",
            "$\\dfrac{x}{60}=\\dfrac{40-x}{40}$（代入 $DG=x$，$BC=60$，$AM=40-x$，$AP=40$）",
            "$40x=60(40-x)$（交叉相乘）",
            "$40x=2400-60x$（去括号）",
            "$100x=2400$（移项、合并同类项）",
            "$x=24$（两边都除以 $100$）",
            "答：正方形 $DEFG$ 的边长为 $24\\text{cm}$"
          ],
          "why": "$\\triangle ADG$ 的底是 $x$、高是 $40-x$，$\\triangle ABC$ 的底是 $60$、高是 $40$，用“对应底的比等于对应高的比”就能解出 $x$。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "$x=24$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 303.94\"><polygon points=\"184.83,48.33 130.23,129.22 251.57,129.22\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"130.23,129.22 130.23,250.56 184.83,250.56 184.83,129.22\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"184.83,48.33 48.33,250.56 351.67,250.56\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"130.23,129.22 130.23,250.56 251.57,250.56 251.57,129.22\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"184.83\" y1=\"48.33\" x2=\"184.83\" y2=\"250.56\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"184.83,241.56 193.83,241.56 193.83,250.56\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"184.83,120.22 193.83,120.22 193.83,129.22\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"184.83\" cy=\"48.33\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"179.83\" y=\"39.33\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"48.33\" cy=\"250.56\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"32.33\" y=\"262.56\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"351.67\" cy=\"250.56\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"357.67\" y=\"262.56\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"130.23\" cy=\"129.22\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"114.23\" y=\"126.22\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"251.57\" cy=\"129.22\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"257.57\" y=\"126.22\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><circle cx=\"130.23\" cy=\"250.56\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"125.23\" y=\"268.56\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"184.83\" cy=\"250.56\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"179.83\" y=\"268.56\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text><circle cx=\"251.57\" cy=\"250.56\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"247.57\" y=\"268.56\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"184.83\" cy=\"129.22\" r=\"3\" fill=\"#e11d48\"/><text x=\"165.83\" y=\"120.22\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">M</text></svg>",
          "caption": "高 $AP$ 与 $DG$ 交于点 $M$，得到 $\\triangle ADG$ 的高 $AM$ 与矩形 $DEPM$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "mark",
              "label": "$AP$ 与 $DG$ 的交点 $M$ 及直角 $\\angle AMG=90^\\circ$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "与 $\\triangle ABC$ 相似的 $\\triangle ADG$（高为 $AM$）"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "矩形 $DEPM$，说明 $MP=DE=x$"
            }
          ]
        }
      ],
      "check": "把 $x=24$ 代回检验：小三角形底边比大三角形底边 $\\dfrac{24}{60}=\\dfrac{2}{5}$，小三角形的高 $AM=40-24=16\\text{cm}$，高的比 $\\dfrac{16}{40}=\\dfrac{2}{5}$，两比相等，正确。",
      "pitfalls": [
        "把比例式右边写成 $\\dfrac{x}{40}$，误把下面的 $MP=x$ 当成了 $\\triangle ADG$ 的高。$\\triangle ADG$ 的高是上面这一段 $AM=40-x$。"
      ],
      "summary": "三角形内接正方形求边长：设边长为 $x$，利用“边长除以底边等于（大高减 $x$）除以大高”列方程。"
    },
    "24": {
      "answer": "（1）$\\triangle ABD\\sim\\triangle DCE$；（2）$CE=2$",
      "knowledge": [
        {
          "name": "一线三等角模型",
          "content": "同一条直线上出现三个相等的角（本题为 $\\angle B=\\angle ADE=\\angle C=60^\\circ$）时，利用三角形外角或平角倒角，就能推出另外一对角相等，从而证出两个三角形相似。"
        }
      ],
      "keys": [
        {
          "q": "等边 $\\triangle ABC$",
          "m": "三条边都相等，三个内角都是 $60^\\circ$，即 $\\angle B=\\angle C=60^\\circ$。",
          "at": [
            [
              1,
              "$\\because\\triangle ABC$ 是等边三角形"
            ],
            [
              2,
              "$\\because$ 等边 $\\triangle ABC$ 的边长为 $9$"
            ]
          ]
        },
        {
          "q": "$\\angle ADE=60^\\circ$",
          "m": "和 $\\angle B=60^\\circ$、$\\angle C=60^\\circ$ 在边 $BC$ 上组成“一线三等角”，用外角 $\\angle ADC$ 就能倒出 $\\angle BAD=\\angle CDE$。",
          "at": [
            [
              1,
              "且 $\\angle ADE=60^\\circ$"
            ]
          ]
        },
        {
          "q": "边长为 $9$，$BD=3$",
          "m": "由 $BC=9$ 减去 $BD=3$ 得到 $DC=6$，加上 $AB=9$，比例式里已知三条边。",
          "at": [
            [
              2,
              "$\\therefore DC=BC-BD=9-3=6$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求证：$\\triangle ABD\\sim\\triangle DCE$",
          "m": "已有 $\\angle B=\\angle C=60^\\circ$，再证 $\\angle BAD=\\angle CDE$。"
        },
        {
          "goal": true,
          "q": "求 $CE$ 的长",
          "m": "用第（1）问的相似写比例式求 $CE$。"
        }
      ],
      "idea": "第（1）问用三角形外角 $\\angle ADC$ 既等于 $\\angle B+\\angle BAD$ 又等于 $\\angle ADE+\\angle CDE$，证出 $\\angle BAD=\\angle CDE$，从而证相似。第（2）问先求 $DC$，再列比例式求 $CE$。",
      "steps": [
        {
          "title": "（1）倒角证明 $\\triangle ABD\\sim\\triangle DCE$",
          "work": [
            "$\\because\\triangle ABC$ 是等边三角形",
            "$\\therefore\\angle B=\\angle C=60^\\circ$（等边三角形的三个内角都是 $60^\\circ$）",
            "在 $\\triangle ABD$ 中，$\\angle ADC=\\angle B+\\angle BAD=60^\\circ+\\angle BAD$（三角形的一个外角等于与它不相邻的两个内角的和）",
            "又 $\\because\\angle ADC=\\angle ADE+\\angle CDE$，且 $\\angle ADE=60^\\circ$",
            "$\\therefore\\angle ADC=60^\\circ+\\angle CDE$",
            "$\\therefore 60^\\circ+\\angle BAD=60^\\circ+\\angle CDE$（等量代换）",
            "$\\therefore\\angle BAD=\\angle CDE$（两边都减 $60^\\circ$）",
            "在 $\\triangle ABD$ 和 $\\triangle DCE$ 中，$\\angle B=\\angle C=60^\\circ$，$\\angle BAD=\\angle CDE$",
            "$\\therefore\\triangle ABD\\sim\\triangle DCE$（两角分别相等的两个三角形相似）"
          ],
          "why": "两个三角形已经有 $\\angle B=\\angle C=60^\\circ$，外角 $\\angle ADC$ 像一座桥，把 $\\angle BAD$ 和 $\\angle CDE$ 联系到一起。"
        },
        {
          "title": "（2）先算 $DC$，再由比例式求 $CE$",
          "work": [
            "$\\because$ 等边 $\\triangle ABC$ 的边长为 $9$",
            "$\\therefore AB=BC=9$（等边三角形的三条边相等）",
            "$\\because BD=3$，点 $D$ 在边 $BC$ 上",
            "$\\therefore DC=BC-BD=9-3=6$",
            "$\\because\\triangle ABD\\sim\\triangle DCE$",
            "$\\therefore\\dfrac{AB}{DC}=\\dfrac{BD}{CE}$（相似三角形的对应边成比例）",
            "$\\dfrac{9}{6}=\\dfrac{3}{CE}$（代入 $AB=9$，$DC=6$，$BD=3$）",
            "$9CE=18$（交叉相乘）",
            "$CE=2$（两边都除以 $9$）"
          ],
          "why": "按 $\\triangle ABD\\sim\\triangle DCE$ 的对应顺序，$AB$ 对 $DC$，$BD$ 对 $CE$，代入三条已知边就能解出 $CE$。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$CE=2$"
      ],
      "pitfalls": [
        "第（2）问把 $BD$ 和 $DC$ 当成对应边，列成 $\\dfrac{9}{CE}=\\dfrac{3}{6}$ 会算错。$BD$ 是 $\\triangle ABD$ 里 $\\angle BAD$ 的对边，在 $\\triangle DCE$ 里对应的是 $\\angle CDE$ 的对边 $CE$。"
      ],
      "summary": "看到一条边上有三个相等的角（一线三等角），立刻用外角倒出另一对相等的角，证出两边的三角形相似。"
    },
    "25": {
      "answer": "当 $t=4\\text{s}$ 或 $t=2\\text{s}$ 时，$\\triangle POQ$ 与 $\\triangle AOB$ 相似",
      "knowledge": [
        {
          "name": "动点相似问题的分类讨论",
          "content": "题目用文字说“$\\triangle POQ$ 与 $\\triangle AOB$ 相似”而没有用符号“$\\sim$”时，对应顶点顺序没有固定。已有直角 $\\angle POQ=\\angle AOB=90^\\circ$，点 $O$ 只能对应点 $O$，其余两对顶点有两种对应方式，必须分两种情况讨论。"
        }
      ],
      "keys": [
        {
          "q": "$OA=12\\text{cm}$，$OB=6\\text{cm}$",
          "m": "确定 $\\triangle AOB$ 两条直角边的长，以及点 $Q$ 到 $O$ 的距离要用 $6$ 减去走过的路程。",
          "at": [
            [
              1,
              "$\\therefore OQ=OB-BQ=(6-t)\\text{cm}$"
            ],
            [
              2,
              "$\\dfrac{t}{12}=\\dfrac{6-t}{6}$"
            ]
          ]
        },
        {
          "q": "点 $P$ 从点 $O$ 开始沿 $OA$ 边以 $1\\text{cm/s}$ 的速度向点 $A$ 移动",
          "m": "经过 $t\\text{s}$，点 $P$ 离开点 $O$ 的距离 $OP=t\\text{cm}$。",
          "at": [
            [
              1,
              "$OP=1\\times t=t\\text{cm}$"
            ]
          ]
        },
        {
          "q": "点 $Q$ 从点 $B$ 开始沿 $BO$ 边以 $1\\text{cm/s}$ 的速度向点 $O$ 移动",
          "m": "点 $Q$ 是从点 $B$ 往点 $O$ 走，所以 $BQ=t\\text{cm}$，剩下的 $OQ=(6-t)\\text{cm}$，不要把 $OQ$ 错写成 $t$。",
          "at": [
            [
              1,
              "$BQ=1\\times t=t\\text{cm}$"
            ]
          ]
        },
        {
          "q": "$0\\le t\\le 6$",
          "m": "构成三角形需要 $OP>0$ 且 $OQ>0$，算出的 $t$ 要检验是否在 $0<t<6$ 范围内。",
          "at": [
            [
              1,
              "要构成 $\\triangle POQ$，需 $OP>0$ 且 $OQ>0$，即 $0<t<6$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\triangle POQ$ 与 $\\triangle AOB$ 相似",
          "m": "题目没有用“$\\sim$”固定对应顺序，必须分 $\\triangle POQ\\sim\\triangle AOB$ 和 $\\triangle POQ\\sim\\triangle BOA$ 两种情况。"
        }
      ],
      "idea": "先用 $t$ 表示 $OP$ 和 $OQ$，再抓住共同的直角 $\\angle POQ=\\angle AOB=90^\\circ$，分“$OP$ 对 $OA$”和“$OP$ 对 $OB$”两种对应情况分别列方程求 $t$。",
      "steps": [
        {
          "title": "用 $t$ 表示 $OP$ 和 $OQ$",
          "work": [
            "经过 $t\\text{s}$，点 $P$ 从点 $O$ 沿 $OA$ 移动了 $OP=1\\times t=t\\text{cm}$",
            "点 $Q$ 从点 $B$ 沿 $BO$ 移动了 $BQ=1\\times t=t\\text{cm}$",
            "$\\because OB=6\\text{cm}$",
            "$\\therefore OQ=OB-BQ=(6-t)\\text{cm}$",
            "要构成 $\\triangle POQ$，需 $OP>0$ 且 $OQ>0$，即 $0<t<6$",
            "在直角坐标系中，$\\angle POQ=\\angle AOB=90^\\circ$，顶点 $O$ 只能与顶点 $O$ 对应，因此分两种情况讨论"
          ],
          "why": "先写清运动方向和 $t$ 的取值范围，避免把 $OQ$ 写成 $t$，也能在最后检验解是否合理。"
        },
        {
          "title": "情况一：$\\triangle POQ\\sim\\triangle AOB$（图中红色虚线）",
          "work": [
            "因为 $\\angle POQ=\\angle AOB=90^\\circ$，要使 $\\triangle POQ\\sim\\triangle AOB$，只需 $\\dfrac{OP}{OA}=\\dfrac{OQ}{OB}$（两边成比例且夹角相等的两个三角形相似）",
            "$\\dfrac{t}{12}=\\dfrac{6-t}{6}$（代入 $OP=t$，$OA=12$，$OQ=6-t$，$OB=6$）",
            "$t=2(6-t)$（两边都乘 $12$）",
            "$t=12-2t$（去括号）",
            "$3t=12$（移项、合并同类项）",
            "$t=4$（两边都除以 $3$），满足 $0<4<6$"
          ],
          "why": "情况一是 $OP$ 对应 $OA$、$OQ$ 对应 $OB$，此时 $P_1(4,0)$，$Q_1(0,2)$，$P_1Q_1\\parallel AB$。"
        },
        {
          "title": "情况二：$\\triangle POQ\\sim\\triangle BOA$（图中蓝色虚线）",
          "work": [
            "因为 $\\angle POQ=\\angle BOA=90^\\circ$，要使 $\\triangle POQ\\sim\\triangle BOA$，只需 $\\dfrac{OP}{OB}=\\dfrac{OQ}{OA}$（两边成比例且夹角相等的两个三角形相似）",
            "$\\dfrac{t}{6}=\\dfrac{6-t}{12}$（代入 $OP=t$，$OB=6$，$OQ=6-t$，$OA=12$）",
            "$2t=6-t$（两边都乘 $12$）",
            "$3t=6$（移项、合并同类项）",
            "$t=2$（两边都除以 $3$），满足 $0<2<6$",
            "综上，当 $t=4\\text{s}$ 或 $t=2\\text{s}$ 时，$\\triangle POQ$ 与 $\\triangle AOB$ 相似"
          ],
          "why": "把两条直角边的对应关系反过来，$OP$ 对应 $OB$、$OQ$ 对应 $OA$，得到第二种情况 $P_2(2,0)$，$Q_2(0,4)$。"
        }
      ],
      "crux": 1,
      "end": [
        3,
        "当 $t=4\\text{s}$ 或 $t=2\\text{s}$ 时，$\\triangle POQ$ 与 $\\triangle AOB$ 相似"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 430 259.69\"><polygon points=\"68.84,201.02 170.52,201.02 68.84,150.18\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"68.84,201.02 119.68,201.02 68.84,99.34\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"18\" y1=\"201.02\" x2=\"412\" y2=\"201.02\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"68.84\" y1=\"241.69\" x2=\"68.84\" y2=\"18\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M412,201.02 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M68.84,18 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"373.87\" y1=\"201.02\" x2=\"68.84\" y2=\"48.5\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"170.52\" y1=\"201.02\" x2=\"68.84\" y2=\"150.18\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"119.68\" y1=\"201.02\" x2=\"68.84\" y2=\"99.34\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"408\" y=\"219.02\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"76.84\" y=\"24\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"54.84\" y=\"217.02\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"76.84,201.02 76.84,193.02 68.84,193.02\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"373.87\" cy=\"201.02\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"379.87\" y=\"194.02\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><text x=\"366.87\" y=\"218.02\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">12</text><circle cx=\"68.84\" cy=\"48.5\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"50.84\" y=\"53.5\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"76.84\" y=\"44.5\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">6</text><circle cx=\"170.52\" cy=\"201.02\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"165.52\" y=\"219.02\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">P<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"68.84\" cy=\"150.18\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"44.84\" y=\"155.18\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">Q<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"119.68\" cy=\"201.02\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"113.68\" y=\"219.02\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">P<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"68.84\" cy=\"99.34\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"44.84\" y=\"104.34\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">Q<tspan font-size=\"11\" dy=\"4\">2</tspan></text></svg>",
          "caption": "$\\triangle POQ$ 与 $\\triangle AOB$ 相似时的两种位置（$t=4$ 与 $t=2$）",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "情况一（$t=4$）：$P_1(4,0)$，$Q_1(0,2)$，$\\triangle P_1OQ_1\\sim\\triangle AOB$"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "情况二（$t=2$）：$P_2(2,0)$，$Q_2(0,4)$，$\\triangle P_2OQ_2\\sim\\triangle BOA$"
            }
          ]
        }
      ],
      "check": "分别代入检验：$t=4$ 时，$OP=4$，$OQ=2$，直角边比 $OP:OQ=4:2=2:1=OA:OB$；$t=2$ 时，$OP=2$，$OQ=4$，直角边比 $OQ:OP=4:2=2:1=OA:OB$。两种情况直角边之比都是 $2:1$ 且夹角均为 $90^\\circ$，都相似。",
      "pitfalls": [
        "只写出“平行”这一种情况 $t=4$，漏掉对应边反过来的情况 $t=2$。",
        "没有注意点 $Q$ 是从点 $B$ 出发，把 $OQ$ 错写成 $t$。"
      ],
      "summary": "看到中文“与……相似”没有用“$\\sim$”号：先固定已经相等的角，把夹这个角的两组边正反各对应一次，分两种情况列方程并检验范围。"
    },
    "26": {
      "answer": "（1）$BD=CE$；（2）①$BE=AE+CE$；②$\\angle BAD=45^\\circ$",
      "knowledge": [
        {
          "name": "等边三角形“手拉手”全等与相似模型",
          "content": "共顶点的两个等边三角形，连接对应顶点得到一对全等三角形（SAS）；连接各自底边上的高（或中线）后，由两组 $30^\\circ$-$60^\\circ$-$90^\\circ$ 相似直角三角形，可再推出一组旋转相似三角形。"
        },
        {
          "name": "等边三角形的判定与“三线合一”",
          "content": "有一个角是 $60^\\circ$ 的等腰三角形是等边三角形；等边三角形底边上的中线、高和顶角平分线互相重合，把顶角平分成两个 $30^\\circ$ 的角。"
        }
      ],
      "keys": [
        {
          "q": "$\\triangle ABC$ 是等边三角形",
          "m": "$AB=AC$，$\\angle BAC=60^\\circ$；第（2）② 问中 $F$ 是 $BC$ 中点时，$AF\\perp BC$ 且 $\\angle BAF=30^\\circ$。",
          "at": [
            [
              1,
              "$\\because\\triangle ABC$ 是等边三角形"
            ],
            [
              3,
              "$\\because\\triangle ABC$ 是等边三角形，$F$ 为线段 $BC$ 的中点"
            ]
          ]
        },
        {
          "q": "绕点 $A$ 按逆时针方向旋转 $60^\\circ$",
          "m": "$AD=AE$，$\\angle DAE=60^\\circ$，因此 $\\triangle ADE$ 也是等边三角形，和 $\\triangle ABC$ 组成“手拉手”模型。",
          "at": [
            [
              1,
              "$\\because$ 线段 $AD$ 绕点 $A$ 按逆时针方向旋转 $60^\\circ$ 得到线段 $AE$"
            ],
            [
              2,
              "$\\because AD=AE$，$\\angle DAE=60^\\circ$"
            ]
          ]
        },
        {
          "q": "点 $F$ 与点 $B$ 重合",
          "m": "说明 $E$，$D$，$B$ 三点共线，于是 $BE=BD+DE$，再分别代换成 $CE$ 和 $AE$。",
          "at": [
            [
              2,
              "$\\because$ 延长 $ED$ 交直线 $BC$ 于点 $F$，且点 $F$ 与点 $B$ 重合"
            ]
          ]
        },
        {
          "q": "点 $F$ 为线段 $BC$ 中点",
          "m": "等边三角形底边中点提示我们连接 $AF$，得到 $AF\\perp BC$ 和 $\\angle BAF=30^\\circ$。",
          "at": [
            [
              3,
              "$\\because\\triangle ABC$ 是等边三角形，$F$ 为线段 $BC$ 的中点"
            ]
          ]
        },
        {
          "q": "$ED=EC$",
          "m": "结合 $BD=CE$ 和 $AD=ED$，得到 $AD=BD$，只要再证明 $\\angle ADB=90^\\circ$ 就得出 $\\angle BAD=45^\\circ$。",
          "at": [
            [
              5,
              "$\\because BD=CE$（第（1）问结论），$ED=EC$（已知），$AD=ED$（等边 $\\triangle ADE$ 的边相等）"
            ]
          ]
        },
        {
          "goal": true,
          "q": "猜想 $\\angle BAD$ 的度数",
          "m": "先通过旋转相似证出 $\\angle ADB=90^\\circ$，再结合 $AD=BD$ 算出 $\\angle BAD=45^\\circ$。"
        }
      ],
      "idea": "第（1）问用两个 $60^\\circ$ 角减去公共角 $\\angle DAC$ 证 $\\triangle ABD\\cong\\triangle ACE$。第（2）① 问利用等边 $\\triangle ADE$ 和 $BD=CE$ 把 $BE=BD+DE$ 改写。第（2）② 问连接 $AF$ 并作 $AG\\perp DE$，先证 $\\triangle ABF\\sim\\triangle ADG$，再证 $\\triangle ABD\\sim\\triangle AFG$ 推出 $\\angle ADB=\\angle AGF=90^\\circ$，最后由 $AD=BD$ 得等腰直角三角形。",
      "steps": [
        {
          "title": "（1）证 $\\triangle ABD\\cong\\triangle ACE$，得 $BD=CE$",
          "work": [
            "结论：$BD=CE$",
            "$\\because\\triangle ABC$ 是等边三角形",
            "$\\therefore AB=AC$，$\\angle BAC=60^\\circ$（等边三角形的三条边相等，三个内角都是 $60^\\circ$）",
            "$\\because$ 线段 $AD$ 绕点 $A$ 按逆时针方向旋转 $60^\\circ$ 得到线段 $AE$",
            "$\\therefore AD=AE$，$\\angle DAE=60^\\circ$（旋转前后的对应线段相等，旋转角等于 $60^\\circ$）",
            "$\\therefore\\angle BAC=\\angle DAE=60^\\circ$",
            "$\\therefore\\angle BAC-\\angle DAC=\\angle DAE-\\angle DAC$（等式的性质）",
            "即 $\\angle BAD=\\angle CAE$",
            "在 $\\triangle ABD$ 和 $\\triangle ACE$ 中，$AB=AC$，$\\angle BAD=\\angle CAE$，$AD=AE$",
            "$\\therefore\\triangle ABD\\cong\\triangle ACE$（SAS）",
            "$\\therefore BD=CE$（全等三角形的对应边相等）"
          ],
          "why": "$\\triangle ABC$ 和旋转得到的 $\\triangle ADE$ 共顶点 $A$ 且顶角都是 $60^\\circ$，减掉中间重叠的 $\\angle DAC$ 就能得到夹角相等。"
        },
        {
          "title": "（2）① 推出 $BE$，$AE$，$CE$ 的数量关系",
          "work": [
            "$\\because AD=AE$，$\\angle DAE=60^\\circ$",
            "$\\therefore\\triangle ADE$ 是等边三角形（有一个角是 $60^\\circ$ 的等腰三角形是等边三角形）",
            "$\\therefore DE=AE$（等边三角形的三条边相等）",
            "$\\because$ 延长 $ED$ 交直线 $BC$ 于点 $F$，且点 $F$ 与点 $B$ 重合",
            "$\\therefore$ 点 $E$，$D$，$B$ 在同一条直线上，且点 $D$ 在线段 $BE$ 上",
            "$\\therefore BE=DE+BD$",
            "把 $DE=AE$ 和第（1）问的 $BD=CE$ 代入，得 $BE=AE+CE$"
          ],
          "why": "点 $D$ 落在线段 $BE$ 上，把 $BE$ 分成 $DE$ 和 $BD$ 两段，而 $DE$ 等于 $AE$、$BD$ 等于 $CE$，直接替换就得到等式。"
        },
        {
          "title": "（2）② 作两条高，证明 $\\triangle ABF\\sim\\triangle ADG$",
          "work": [
            "猜想：$\\angle BAD=45^\\circ$",
            "连接 $AF$（图中蓝色虚线），过点 $A$ 作 $AG\\perp DE$，垂足为点 $G$（图中红色虚线）",
            "$\\because\\triangle ABC$ 是等边三角形，$F$ 为线段 $BC$ 的中点",
            "$\\therefore AF\\perp BC$，$\\angle BAF=\\dfrac{1}{2}\\angle BAC=30^\\circ$（等腰三角形三线合一），即 $\\angle AFB=90^\\circ$",
            "$\\because\\triangle ADE$ 是等边三角形，$AG\\perp DE$",
            "$\\therefore\\angle AGD=90^\\circ$，$\\angle DAG=\\dfrac{1}{2}\\angle DAE=30^\\circ$（等腰三角形三线合一），且点 $G$ 是线段 $DE$ 的中点",
            "在 $\\triangle ABF$ 和 $\\triangle ADG$ 中，$\\angle AFB=\\angle AGD=90^\\circ$，$\\angle BAF=\\angle DAG=30^\\circ$",
            "$\\therefore\\triangle ABF\\sim\\triangle ADG$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{AB}{AD}=\\dfrac{AF}{AG}$（相似三角形的对应边成比例）",
            "$\\therefore\\dfrac{AB}{AF}=\\dfrac{AD}{AG}$（比例的更比性质，两边同乘 $\\dfrac{AD}{AF}$）"
          ],
          "why": "看到等边三角形底边中点 $F$，立刻连 $AF$ 得 $30^\\circ$ 直角三角形；为了和 $\\triangle ADE$ 配成一对相似形，在等边 $\\triangle ADE$ 里也作出高 $AG$。"
        },
        {
          "title": "（2）② 证 $\\triangle ABD\\sim\\triangle AFG$，推出 $\\angle ADB=90^\\circ$",
          "work": [
            "$\\because\\angle BAF=\\angle DAG=30^\\circ$",
            "$\\therefore\\angle BAF+\\angle FAD=\\angle DAG+\\angle FAD$（等式的性质，图 3 中射线 $AF$ 在 $\\angle BAD$ 内部、射线 $AD$ 在 $\\angle FAG$ 内部）",
            "即 $\\angle BAD=\\angle FAG$",
            "在 $\\triangle ABD$（图中淡橙色区域）和 $\\triangle AFG$（图中淡绿色区域）中，$\\dfrac{AB}{AF}=\\dfrac{AD}{AG}$，$\\angle BAD=\\angle FAG$",
            "$\\therefore\\triangle ABD\\sim\\triangle AFG$（两边成比例且夹角相等的两个三角形相似）",
            "$\\therefore\\angle ADB=\\angle AGF$（相似三角形的对应角相等）",
            "$\\because$ 点 $G$ 在线段 $DE$ 上，点 $F$ 在 $ED$ 的延长线上",
            "$\\therefore$ 点 $G$，$D$，$F$ 在同一条直线上，$\\angle AGF=\\angle AGD=90^\\circ$",
            "$\\therefore\\angle ADB=90^\\circ$（等量代换）"
          ],
          "why": "把 $\\triangle ABF\\sim\\triangle ADG$ 得到的比例式改写成 $\\dfrac{AB}{AF}=\\dfrac{AD}{AG}$，再配旋转角 $\\angle BAD=\\angle FAG$，就把 $\\angle AGF=90^\\circ$ 传到了 $\\angle ADB$ 上。"
        },
        {
          "title": "（2）② 用 $AD=BD$ 求出 $\\angle BAD=45^\\circ$",
          "work": [
            "$\\because BD=CE$（第（1）问结论），$ED=EC$（已知），$AD=ED$（等边 $\\triangle ADE$ 的边相等）",
            "$\\therefore AD=BD$（等量代换）",
            "在 $\\triangle ABD$ 中，$\\angle ADB=90^\\circ$，$AD=BD$",
            "$\\therefore\\angle BAD=\\angle ABD$（等边对等角）",
            "$\\therefore\\angle BAD=\\dfrac{180^\\circ-90^\\circ}{2}=45^\\circ$（三角形内角和等于 $180^\\circ$）"
          ],
          "why": "已经证明 $\\angle ADB=90^\\circ$，再利用题目条件 $ED=EC$ 连成一串等量代换得出 $AD=BD$，等腰直角三角形的底角就是 $45^\\circ$。"
        }
      ],
      "crux": 3,
      "end": [
        5,
        "$\\therefore\\angle BAD=\\dfrac{180^\\circ-90^\\circ}{2}=45^\\circ$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 328.97\"><polygon points=\"186.3,51.4 61.63,267.33 231.93,221.7\" fill=\"#f59e0b\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"186.3,51.4 186.3,267.33 294.26,159.37\" fill=\"#16a34a\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"186.3,51.4 61.63,267.33 310.97,267.33\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"186.3\" y1=\"51.4\" x2=\"231.93\" y2=\"221.7\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"186.3\" y1=\"51.4\" x2=\"356.6\" y2=\"97.04\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"61.63\" y1=\"267.33\" x2=\"231.93\" y2=\"221.7\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"310.97\" y1=\"267.33\" x2=\"356.6\" y2=\"97.04\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"356.6\" y1=\"97.04\" x2=\"186.3\" y2=\"267.33\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"186.3\" y1=\"51.4\" x2=\"186.3\" y2=\"267.33\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"186.3\" y1=\"51.4\" x2=\"294.26\" y2=\"159.37\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"186.3,258.33 177.3,258.33 177.3,267.33\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"287.9,153 281.54,159.37 287.9,165.73\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"186.3\" cy=\"51.4\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"181.3\" y=\"42.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"61.63\" cy=\"267.33\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"45.63\" y=\"279.33\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"310.97\" cy=\"267.33\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"316.97\" y=\"279.33\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"186.3\" cy=\"267.33\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"181.3\" y=\"285.33\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"231.93\" cy=\"221.7\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"240.93\" y=\"235.7\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"356.6\" cy=\"97.04\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"363.6\" y=\"99.04\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"294.26\" cy=\"159.37\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"302.26\" y=\"171.37\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">G</text></svg>",
          "caption": "第（2）② 问辅助线：连接 $AF$，过点 $A$ 作 $AG\\perp DE$ 于点 $G$",
          "legend": [
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "辅助线 $AF$，$AF\\perp BC$ 且 $\\angle BAF=30^\\circ$"
            },
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助线 $AG\\perp DE$，$\\angle AGF=90^\\circ$ 且 $\\angle DAG=30^\\circ$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\triangle ABD$"
            },
            {
              "color": "#16a34a",
              "style": "fill",
              "label": "与 $\\triangle ABD$ 相似的 $\\triangle AFG$"
            }
          ]
        }
      ],
      "pitfalls": [
        "第（2）② 问看到 $F$ 是 $BC$ 中点却没想到作对应高 $AG\\perp DE$，导致无法把直角 $\\angle AGF=90^\\circ$ 转化成 $\\angle ADB=90^\\circ$。",
        "把比例式 $\\dfrac{AB}{AD}=\\dfrac{AF}{AG}$ 直接拿去证 $\\triangle ABD$ 与 $\\triangle AFG$ 相似，忘了说明更比化成 $\\dfrac{AB}{AF}=\\dfrac{AD}{AG}$。"
      ],
      "summary": "共顶点双等边三角形遇中点：连接一个等边三角形的中线（高），就在另一个等边三角形里也作高，先证两个含 $30^\\circ$ 角的直角三角形相似，再转证旋转相似三角形。"
    }
  }
};
