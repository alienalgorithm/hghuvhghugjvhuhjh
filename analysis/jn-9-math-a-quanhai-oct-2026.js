/* 2026年10月济南泉海学校九年级上学期月考数学真题卷 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-9-math-a-quanhai-oct-2026"] = {
  "q": {
    "1": {
      "answer": "C",
      "knowledge": [
        {
          "name": "成比例线段（比例线段）的判定",
          "content": "四条线段 $a$，$b$，$c$，$d$ 中，如果把长度从小到大排列后，最短线段与最长线段的乘积等于中间两条线段的乘积（即存在顺序使 $a:b=c:d$，等价于 $ad=bc$），就称这四条线段成比例。判断四条线段是否成比例时用。"
        }
      ],
      "keys": [
        {
          "q": "四条线段",
          "m": "每组给的四个数分别表示四条线段的长度，检验前要按从小到大排好顺序。",
          "at": [
            [
              1,
              "先把每组四条线段的长度按从小到大排好"
            ]
          ]
        },
        {
          "goal": true,
          "q": "成比例的是",
          "m": "找出“最短的乘最长的”等于“中间两条的乘积”的那一组。"
        }
      ],
      "idea": "把每组四个数从小到大排好，逐组比较“首尾两数的积”和“中间两数的积”是否相等。",
      "steps": [
        {
          "title": "逐组排序并检验乘积",
          "work": [
            "先把每组四条线段的长度按从小到大排好，再检验首尾之积是否等于中间两数之积",
            "A 组排好为 $1$，$2$，$3$，$4$：$1\\times4=4$，$2\\times3=6$，$4\\ne6$，不成比例",
            "B 组排好为 $4$，$5$，$6$，$10$：$4\\times10=40$，$5\\times6=30$，$40\\ne30$，不成比例",
            "C 组排好为 $2$，$3$，$4$，$6$：$2\\times6=12$，$3\\times4=12$，乘积相等，且 $\\dfrac{2}{4}=\\dfrac{3}{6}=\\dfrac{1}{2}$，成比例",
            "D 组排好为 $2$，$4$，$6$，$8$：$2\\times8=16$，$4\\times6=24$，$16\\ne24$，不成比例"
          ],
          "why": "只有先按大小排好，再用“最小乘最大”和“中间两个相乘”去比，才不会因为字母顺序打乱而漏判。"
        }
      ],
      "end": [
        1,
        "C 组排好为 $2$，$3$，$4$，$6$：$2\\times6=12$，$3\\times4=12$，乘积相等，且 $\\dfrac{2}{4}=\\dfrac{3}{6}=\\dfrac{1}{2}$，成比例"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "排好顺序是 $1$，$2$，$3$，$4$，首尾乘积 $1\\times4=4$，中间乘积 $2\\times3=6$，不相等。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "排好顺序是 $4$，$5$，$6$，$10$，首尾乘积 $4\\times10=40$，中间乘积 $5\\times6=30$，不相等。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "排好顺序是 $2$，$3$，$4$，$6$，首尾乘积 $2\\times6=12$ 等于中间乘积 $3\\times4=12$，且 $a:b=c:d=1:2$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "这四个数只是每次多 $2$（相邻的差相等），但比值不相等：$2\\times8=16$，而 $4\\times6=24$。"
        }
      ],
      "pitfalls": [
        "把“相邻两数的差相等”误当成“成比例”，容易错选 D（$2$，$4$，$6$，$8$ 相邻都差 $2$，但 $2:4\\ne6:8$）。"
      ],
      "summary": "判断四条线段是否成比例：先从小到大排好，再看“最小乘最大”是否等于“中间两数的积”。"
    },
    "2": {
      "answer": "C",
      "knowledge": [
        {
          "name": "相似三角形的对应边成比例",
          "content": "两个三角形相似时，对应边的比都相等。用“$\\sim$”写相似时，对应顶点写在相同的位置上，所以第 1、2 个字母组成的边对应第 1、2 个字母组成的边，第 1、3 个字母组成的边对应第 1、3 个字母组成的边。已知相似比和一条边求对应边时用。"
        }
      ],
      "keys": [
        {
          "q": "$\\triangle ABC \\sim \\triangle DEF$",
          "m": "对应顶点按顺序对齐：$A$ 对 $D$，$B$ 对 $E$，$C$ 对 $F$，所以 $AC$ 和 $DF$ 是对应边。",
          "at": [
            [
              1,
              "$\\because\\triangle ABC\\sim\\triangle DEF$"
            ]
          ]
        },
        {
          "q": "$AB : DE = 2 : 1$",
          "m": "$\\triangle ABC$ 与 $\\triangle DEF$ 的相似比是 $2:1$，每组对应边的比都是 $2:1$。",
          "at": [
            [
              1,
              "$AB:DE=2:1$"
            ]
          ]
        },
        {
          "q": "$DF = 2$",
          "m": "把 $DF=2$ 代入对应边的比例式就能算出 $AC$。",
          "at": [
            [
              1,
              "代入 $DF=2$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$AC$ 的长",
          "m": "列出 $AC$ 与 $DF$ 的比例式求解。"
        }
      ],
      "idea": "先按相似符号里的字母顺序找出 $AC$ 的对应边 $DF$，再用对应边的比等于 $2:1$ 求出 $AC$。",
      "steps": [
        {
          "title": "由相似比列比例式求 $AC$",
          "work": [
            "$\\because\\triangle ABC\\sim\\triangle DEF$，$AB:DE=2:1$",
            "$\\therefore\\dfrac{AC}{DF}=\\dfrac{AB}{DE}=\\dfrac{2}{1}$（相似三角形的对应边成比例）",
            "$\\dfrac{AC}{2}=\\dfrac{2}{1}$（代入 $DF=2$）",
            "$\\therefore AC=2\\times2=4$（两边都乘 $2$）"
          ],
          "why": "$A$ 和 $D$ 都在第一个位置，$C$ 和 $F$ 都在第三个位置，所以 $AC$ 对应 $DF$。"
        }
      ],
      "end": [
        1,
        "$\\therefore AC=2\\times2=4$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把比例写反了，错列成 $\\dfrac{AC}{2}=\\dfrac{1}{2}$ 才会得到 $1$。题中 $AB:DE=2:1$，说明 $\\triangle ABC$ 的边更大。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "误把相似三角形的对应边当成了相等，直接取 $AC=DF=2$。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "$\\triangle ABC$ 的边长是 $\\triangle DEF$ 对应边的 $2$ 倍，$DF=2$，所以 $AC=4$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "误把相似比的平方 $2^2=4$ 当成边的比，算成了 $2\\times4=8$。"
        }
      ],
      "pitfalls": [
        "比例式分子、分母对应的三角形不一致，把 $\\triangle ABC$ 的边和 $\\triangle DEF$ 的边写反，会错选 A。"
      ],
      "summary": "相似三角形求边长：先按字母顺序找对应边，分子写同一个三角形的边、分母写另一个三角形的边，再代入计算。"
    },
    "3": {
      "answer": "C",
      "knowledge": [
        {
          "name": "二次函数图象的平移规律",
          "content": "把抛物线 $y=ax^2$ 向左平移 $h$（$h>0$）个单位长度，解析式变为 $y=a(x+h)^2$；向右平移 $h$ 个单位长度变为 $y=a(x-h)^2$。再向上平移 $k$（$k>0$）个单位长度在末尾加 $k$，向下平移 $k$ 个单位长度在末尾减 $k$。左右平移改括号里的 $x$（左加右减），上下平移改括号外面的常数（上加下减）。"
        }
      ],
      "keys": [
        {
          "q": "$y = 3x^{2}$",
          "m": "平移不改变开口大小和方向，二次项系数 $3$ 保持不变，原顶点是 $(0,0)$。",
          "at": [
            [
              1,
              "将 $y=3x^2$ 的图象向左平移 $3$ 个单位"
            ]
          ]
        },
        {
          "q": "向左平移 $3$ 个单位",
          "m": "左右平移改括号里，向左加 $3$，把 $x$ 换成 $x+3$。",
          "at": [
            [
              1,
              "得到 $y=3(x+3)^2$"
            ]
          ]
        },
        {
          "q": "向下平移 $4$ 个单位",
          "m": "上下平移改括号外面，向下减 $4$，在式子末尾减 $4$。",
          "at": [
            [
              1,
              "再向下平移 $4$ 个单位"
            ]
          ]
        },
        {
          "goal": true,
          "q": "得到的解析式",
          "m": "按先后两步平移写出新表达式。"
        }
      ],
      "idea": "先做向左平移改括号里的数，再做向下平移改末尾的常数。",
      "steps": [
        {
          "title": "分两步写出平移后的解析式",
          "work": [
            "将 $y=3x^2$ 的图象向左平移 $3$ 个单位，把 $x$ 换成 $x+3$，得到 $y=3(x+3)^2$",
            "再向下平移 $4$ 个单位，在末尾减 $4$，得到 $y=3(x+3)^2-4$"
          ],
          "why": "记住“左加右减改 $x$，上加下减改末尾”，两步分开写就不容易出错。"
        }
      ],
      "end": [
        1,
        "$y=3(x+3)^2-4$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "括号里是 $x-3$，表示向右平移 $3$ 个单位，把向左平移的符号弄反了。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "末尾是 $+4$，表示向上平移 $4$ 个单位，把向下平移的符号弄反了。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "括号里 $x+3$ 表示向左平移 $3$ 个单位，末尾 $-4$ 表示向下平移 $4$ 个单位。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "左右平移和上下平移的符号都弄反了，这是向右平移 $3$ 个单位、向上平移 $4$ 个单位的结果。"
        }
      ],
      "check": "用顶点坐标验一遍：原抛物线 $y=3x^2$ 的顶点是 $(0,0)$，向左移 $3$ 个单位横坐标减 $3$ 得 $-3$，向下移 $4$ 个单位纵坐标减 $4$ 得 $-4$，新顶点是 $(-3,-4)$。$y=3(x+3)^2-4$ 的顶点正是 $(-3,-4)$，正确。",
      "pitfalls": [
        "看到“向左平移 $3$ 个单位”就把括号里写成 $x-3$，会错选 A。可以拿顶点坐标检验：令括号里等于 $0$，得 $x=-3$，正好在原顶点 $0$ 的左边。"
      ],
      "summary": "抛物线平移：左右平移改括号里（左加右减），上下平移改末尾（上加下减），算完用顶点坐标验一次。"
    },
    "4": {
      "answer": "D",
      "knowledge": [
        {
          "name": "相似三角形的判定定理",
          "content": "常用的两种判定方法：（1）两角分别相等的两个三角形相似；（2）两边成比例且夹角相等的两个三角形相似。注意第二条里，相等的角必须是成比例的两条边的夹角，如果不是夹角，就不能判定相似。"
        }
      ],
      "keys": [
        {
          "q": "$\\angle 1 = \\angle 2$",
          "m": "两个角分别加上中间的公共角 $\\angle BAE$，就能得到 $\\angle DAE=\\angle BAC$。",
          "at": [
            [
              1,
              "$\\because\\angle 1=\\angle 2$"
            ]
          ]
        },
        {
          "q": "不能说明",
          "m": "本题要选无法推出相似的那一项，千万不要选成能推出相似的选项。",
          "at": [
            [
              "D",
              "不能说明 $\\triangle ABC\\sim\\triangle ADE$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\triangle ABC \\sim \\triangle ADE$",
          "m": "在已有 $\\angle BAC=\\angle DAE$ 的前提下，逐项检查能否配齐相似判定条件。"
        }
      ],
      "idea": "先由 $\\angle 1=\\angle 2$ 推出 $\\triangle ABC$ 和 $\\triangle ADE$ 的一组对应角 $\\angle BAC=\\angle DAE$ 相等，再逐项对照相似判定定理。",
      "steps": [
        {
          "title": "推出 $\\angle BAC=\\angle DAE$",
          "work": [
            "$\\because\\angle 1=\\angle 2$（题图中 $\\angle 1$ 是 $\\angle DAB$，$\\angle 2$ 是 $\\angle EAC$）",
            "$\\therefore\\angle 1+\\angle BAE=\\angle 2+\\angle BAE$（等式两边同时加同一个角，结果仍相等）",
            "即 $\\angle DAE=\\angle BAC$"
          ],
          "why": "$\\angle 1$ 和 $\\angle 2$ 都不是 $\\triangle ABC$ 或 $\\triangle ADE$ 的内角，各自加上夹在中间的 $\\angle BAE$ 后，就正好变成两个三角形的一组对应内角。"
        },
        {
          "title": "逐项对照相似判定条件",
          "work": [
            "已有 $\\angle BAC=\\angle DAE$",
            "A 项加 $\\angle D=\\angle B$，B 项加 $\\angle E=\\angle C$，都满足“两角分别相等的两个三角形相似”，能推出 $\\triangle ABC\\sim\\triangle ADE$",
            "C 项 $\\dfrac{AD}{AB}=\\dfrac{AE}{AC}$ 中，$AD$ 和 $AE$ 的夹角是 $\\angle DAE$，$AB$ 和 $AC$ 的夹角是 $\\angle BAC$，满足“两边成比例且夹角相等的两个三角形相似”，能推出 $\\triangle ABC\\sim\\triangle ADE$",
            "D 项 $\\dfrac{AD}{AB}=\\dfrac{DE}{BC}$ 中，$\\angle DAE$ 是 $DE$ 的对角，不是 $AD$ 和 $DE$ 的夹角，$\\angle BAC$ 也不是 $AB$ 和 $BC$ 的夹角，不满足相似判定条件，不能推出 $\\triangle ABC\\sim\\triangle ADE$"
          ],
          "why": "两边成比例时，必须核对已知相等的角是不是这两条边的夹角。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "D 项 $\\dfrac{AD}{AB}=\\dfrac{DE}{BC}$ 中，$\\angle DAE$ 是 $DE$ 的对角，不是 $AD$ 和 $DE$ 的夹角，$\\angle BAC$ 也不是 $AB$ 和 $BC$ 的夹角，不满足相似判定条件，不能推出 $\\triangle ABC\\sim\\triangle ADE$"
      ],
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "与 $\\angle BAC=\\angle DAE$ 配合，满足“两角分别相等的两个三角形相似”，可以说明 $\\triangle ABC\\sim\\triangle ADE$。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "与 $\\angle BAC=\\angle DAE$ 配合，满足“两角分别相等的两个三角形相似”，可以说明 $\\triangle ABC\\sim\\triangle ADE$。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "$AD$，$AE$ 夹着 $\\angle DAE$，$AB$，$AC$ 夹着 $\\angle BAC$，满足“两边成比例且夹角相等的两个三角形相似”。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "$\\angle DAE$ 不是 $AD$ 与 $DE$ 的夹角，而是 $DE$ 的对角。例如取 $\\angle BAC=\\angle DAE=30^\\circ$，$AB=AD=4$，$BC=DE=2.5$，此时 $AC$ 和 $AE$ 可以一长一短，两个三角形不相似，不能说明 $\\triangle ABC\\sim\\triangle ADE$。"
        }
      ],
      "pitfalls": [
        "只看 D 项里“对应边写成比例”就以为对了，漏看了“夹角相等”的要求，错把“边边角”当成相似判定条件。"
      ],
      "summary": "用“两边成比例且夹角相等”证相似时，一定要检查相等的角是不是比例式里两条边的夹角。"
    },
    "5": {
      "answer": "C",
      "knowledge": [
        {
          "name": "相似三角形周长的比等于相似比",
          "content": "如果 $\\triangle ABC\\sim\\triangle DEF$，那么 $\\triangle ABC$ 的周长与 $\\triangle DEF$ 的周长之比等于对应边的比 $\\dfrac{AB}{DE}$。已知相似比和一个三角形的周长，求另一个三角形的周长时用。"
        }
      ],
      "keys": [
        {
          "q": "$\\triangle ABC \\sim \\triangle DEF$",
          "m": "对应顶点按顺序对齐，$AB$ 的对应边是 $DE$，周长比等于相似比。",
          "at": [
            [
              1,
              "$\\because\\triangle ABC\\sim\\triangle DEF$"
            ]
          ]
        },
        {
          "q": "$AB = 3$，$DE = 6$",
          "m": "相似比 $\\dfrac{AB}{DE}=\\dfrac{3}{6}=\\dfrac{1}{2}$。",
          "at": [
            [
              1,
              "$\\therefore\\dfrac{AB}{DE}=\\dfrac{3}{6}=\\dfrac{1}{2}$"
            ]
          ]
        },
        {
          "q": "$\\triangle ABC$ 的周长为 $20$",
          "m": "对应比例式中的分子 $1$ 份。",
          "at": [
            [
              1,
              "$\\because\\triangle ABC$ 的周长为 $20$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\triangle DEF$ 的周长",
          "m": "列出周长比等于相似比的方程求解。"
        }
      ],
      "idea": "先用 $AB$ 和 $DE$ 算出相似比，再由周长比等于相似比求出 $\\triangle DEF$ 的周长。",
      "steps": [
        {
          "title": "由周长比等于相似比求周长",
          "work": [
            "设 $\\triangle DEF$ 的周长为 $C_{\\triangle DEF}$",
            "$\\because\\triangle ABC\\sim\\triangle DEF$",
            "$AB=3$，$DE=6$，$\\therefore\\dfrac{AB}{DE}=\\dfrac{3}{6}=\\dfrac{1}{2}$",
            "$\\because\\triangle ABC$ 的周长为 $20$，$\\therefore\\dfrac{20}{C_{\\triangle DEF}}=\\dfrac{1}{2}$（相似三角形周长的比等于相似比）",
            "$\\therefore C_{\\triangle DEF}=20\\times2=40$（交叉相乘）"
          ],
          "why": "$\\triangle DEF$ 的每条边都是 $\\triangle ABC$ 对应边的 $2$ 倍，所以三条边加起来的周长也是原来的 $2$ 倍。"
        }
      ],
      "end": [
        1,
        "$\\therefore C_{\\triangle DEF}=20\\times2=40$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "既把相似比用反，又把周长比误算成了面积比（平方），算成了 $20\\div2^2=5$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "把相似比的顺序用反了，用 $20\\times\\dfrac{3}{6}=10$。$DE=6$ 比 $AB=3$ 大，$\\triangle DEF$ 的周长应该更大。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "相似比是 $3:6=1:2$，所以 $\\triangle DEF$ 的周长是 $20\\times2=40$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "把周长比当成了相似比的平方 $1:4$，错算成 $20\\times4=80$。相似比的平方是面积比，不是周长比。"
        }
      ],
      "pitfalls": [
        "把“周长比等于相似比”和“面积比等于相似比的平方”记混，多平方一次会错选 D。"
      ],
      "summary": "相似三角形中，周长比等于相似比，面积比等于相似比的平方，先看清题目问周长还是面积。"
    },
    "6": {
      "answer": "C",
      "knowledge": [
        {
          "name": "三边成比例的两个三角形相似",
          "content": "如果两个三角形的三条边分别对应成比例（把三边都从小到大排列，对应三组边的比值都相等），那么这两个三角形相似。网格里求格点三角形是否相似时最常用。"
        },
        {
          "name": "勾股定理与逆定理",
          "content": "网格中不在格子线上的斜边，可以看成直角三角形的斜边，用水平格数和竖直格数的平方和开方求出边长；若最短两边平方和等于最长边的平方，这个三角形就是直角三角形。"
        }
      ],
      "keys": [
        {
          "q": "小正方形的边长均为 $1$",
          "m": "每一小格的长度都是 $1$，数出水平和竖直格数就能用勾股定理求边长。",
          "at": [
            [
              1,
              "每小格边长为 $1$"
            ]
          ]
        },
        {
          "q": "顶点都在格点上",
          "m": "每条斜边都可以放进以格子线为直角边的直角三角形里算长度。",
          "at": [
            [
              1,
              "用勾股定理算 $\\triangle ABC$ 的三边长"
            ]
          ]
        },
        {
          "q": "网格中 $\\triangle ABC$ 的三个顶点位置",
          "src": "题图",
          "m": "$BC$ 横 $1$ 格竖 $1$ 格，$AC$ 横 $2$ 格竖 $2$ 格，$AB$ 横 $3$ 格竖 $1$ 格。",
          "at": [
            [
              1,
              "$BC=\\sqrt{1^2+1^2}=\\sqrt{2}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "与 $\\triangle ABC$ 相似的三角形",
          "m": "算出 $\\triangle ABC$ 的三边之比，再去四个选项里找三边之比相同的三角形。"
        }
      ],
      "idea": "用勾股定理算出 $\\triangle ABC$ 的三边长，发现 $\\triangle ABC$ 是两直角边之比为 $1:2$ 的直角三角形，再逐一算出四个选项三角形的三边之比对照。",
      "steps": [
        {
          "title": "算 $\\triangle ABC$ 的三边长与三边之比",
          "work": [
            "每小格边长为 $1$，用勾股定理算 $\\triangle ABC$ 的三边长",
            "$BC=\\sqrt{1^2+1^2}=\\sqrt{2}$（$B$ 与 $C$ 水平差 $1$ 格、竖直差 $1$ 格）",
            "$AC=\\sqrt{2^2+2^2}=\\sqrt{8}=2\\sqrt{2}$（$A$ 与 $C$ 水平差 $2$ 格、竖直差 $2$ 格）",
            "$AB=\\sqrt{3^2+1^2}=\\sqrt{10}$（$A$ 与 $B$ 水平差 $3$ 格、竖直差 $1$ 格）",
            "$\\because BC^2+AC^2=(\\sqrt{2})^2+(2\\sqrt{2})^2=2+8=10=AB^2$",
            "$\\therefore\\triangle ABC$ 是直角三角形（勾股定理的逆定理），三边从小到大之比为 $\\sqrt{2}:2\\sqrt{2}:\\sqrt{10}=1:2:\\sqrt{5}$"
          ],
          "why": "格点三角形的角不容易直接量，先把三条边长都算出来，就能确定形状和三边之比。"
        },
        {
          "title": "计算四个选项三角形的三边并对比",
          "work": [
            "A 项三边长为 $2$，$\\sqrt{1^2+3^2}=\\sqrt{10}$，$\\sqrt{3^2+3^2}=3\\sqrt{2}$，因为 $2^2+(\\sqrt{10})^2=14\\ne18=(3\\sqrt{2})^2$，不是直角三角形，与 $\\triangle ABC$ 不相似",
            "B 项是直角三角形，两直角边为 $2$ 和 $3$，斜边为 $\\sqrt{2^2+3^2}=\\sqrt{13}$，三边比为 $2:3:\\sqrt{13}\\ne1:2:\\sqrt{5}$，不相似",
            "C 项是直角三角形，两直角边为 $2$ 和 $4$，斜边为 $\\sqrt{2^2+4^2}=\\sqrt{20}=2\\sqrt{5}$，三边从小到大之比为 $2:4:2\\sqrt{5}=1:2:\\sqrt{5}$",
            "$\\therefore$ C 项三角形的三边与 $\\triangle ABC$ 的三边对应成比例，与 $\\triangle ABC$ 相似（三边成比例的两个三角形相似）",
            "D 项三边长为 $\\sqrt{1^2+2^2}=\\sqrt{5}$，$\\sqrt{3^2+2^2}=\\sqrt{13}$，$4$，三边比不是 $1:2:\\sqrt{5}$，不相似"
          ],
          "why": "两个直角三角形只要两条直角边的比都是 $1:2$，就一定相似；把四个选项的三边都算一遍最稳妥。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "C 项三角形的三边与 $\\triangle ABC$ 的三边对应成比例，与 $\\triangle ABC$ 相似"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "三边长为 $2$，$\\sqrt{10}$，$3\\sqrt{2}$，$2^2+(\\sqrt{10})^2=14<18=(3\\sqrt{2})^2$，是钝角三角形，不是直角三角形。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "虽然是直角三角形，但两条直角边分别是 $2$ 和 $3$，比值是 $2:3$，不是 $1:2$。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "是直角三角形，两条直角边分别是 $2$ 和 $4$，三边之比为 $2:4:2\\sqrt{5}=1:2:\\sqrt{5}$，与 $\\triangle ABC$ 相同。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "三边长为 $\\sqrt{5}$，$\\sqrt{13}$，$4$，$(\\sqrt{5})^2+(\\sqrt{13})^2=18\\ne16=4^2$，是锐角三角形，不与 $\\triangle ABC$ 相似。"
        }
      ],
      "pitfalls": [
        "只凭肉眼觉得 A 或 D 的样子“差不多”就盲选，没有用勾股定理算三边长和边之比。",
        "看到 B 是直角三角形就直接选 B，忘了检查两条直角边的比是不是 $1:2$。"
      ],
      "summary": "网格里找相似三角形：先用勾股定理算出原三角形三边长并化简三边之比，再在选项里找三边之比相同的那一个。"
    },
    "7": {
      "answer": "C",
      "knowledge": [
        {
          "name": "平行线分线段成比例定理",
          "content": "两条直线被一组平行线所截，所得的对应线段成比例。题图 2 中 $AB\\parallel CD\\parallel EF$，截左右两条支架得 $\\dfrac{AC}{CE}=\\dfrac{BD}{DF}$。题目出现多条平行线截两条斜线求线段长时用。"
        }
      ],
      "keys": [
        {
          "q": "$AB \\parallel CD \\parallel EF$",
          "m": "三条平行线截花架左右两条支架，分出的对应线段成比例，有 $\\dfrac{AC}{CE}=\\dfrac{BD}{DF}$。",
          "at": [
            [
              1,
              "$\\because AB\\parallel CD\\parallel EF$"
            ]
          ]
        },
        {
          "q": "$AC = 36\\text{cm}$",
          "m": "$AC$ 是左边支架上面那一段的长度。",
          "at": [
            [
              1,
              "代入 $AC=36$"
            ]
          ]
        },
        {
          "q": "$\\frac{BD}{DF} = \\frac{3}{5}$",
          "m": "右边支架上下两段的比是 $3:5$，左边支架上下两段 $AC$ 与 $CE$ 的比也是 $3:5$。",
          "at": [
            [
              1,
              "$\\because\\dfrac{BD}{DF}=\\dfrac{3}{5}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$AE$ 的长",
          "m": "$AE$ 是 $AC$ 和 $CE$ 两段合起来的总长，求出 $CE$ 后一定要加上 $AC$。"
        }
      ],
      "idea": "先用平行线分线段成比例求出 $CE$，再把 $AC$ 和 $CE$ 相加得到 $AE$。",
      "steps": [
        {
          "title": "先求 $CE$ 的长",
          "work": [
            "$\\because AB\\parallel CD\\parallel EF$",
            "$\\therefore\\dfrac{AC}{CE}=\\dfrac{BD}{DF}$（两条直线被一组平行线所截，所得的对应线段成比例）",
            "$\\because\\dfrac{BD}{DF}=\\dfrac{3}{5}$，$\\therefore\\dfrac{AC}{CE}=\\dfrac{3}{5}$",
            "$\\dfrac{36}{CE}=\\dfrac{3}{5}$（代入 $AC=36$）",
            "$3CE=180$（交叉相乘）",
            "$CE=60$（cm）（两边都除以 $3$）"
          ],
          "why": "$AC$ 和 $CE$ 分别对应右边支架上的 $BD$ 和 $DF$，所以先算出 $CE$。"
        },
        {
          "title": "求 $AE$ 的长",
          "work": [
            "$AE=AC+CE=36+60=96$（cm）（题图 2 中点 $C$ 在线段 $AE$ 上）"
          ],
          "why": "题目问的是整段 $AE$，不是下面那一段 $CE$。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$AE=AC+CE=36+60=96$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "若 $AE=48$ cm，则 $CE=48-36=12$ cm，$AC:CE=36:12=3:1$，不等于 $3:5$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "$60$ cm 只是下面那一段 $CE$ 的长，漏掉了把上面的 $AC=36$ cm 加回来。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "由 $AC:CE=3:5$ 算出 $CE=60$ cm，加上 $AC=36$ cm 得 $AE=96$ cm。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "若 $AE=120$ cm，则 $CE=120-36=84$ cm，$AC:CE=36:84=3:7$，不等于 $3:5$。"
        }
      ],
      "check": "直接用整段之比验一遍：$\\dfrac{BD}{BF}=\\dfrac{3}{3+5}=\\dfrac{3}{8}$，所以 $\\dfrac{AC}{AE}=\\dfrac{3}{8}$，即 $\\dfrac{36}{AE}=\\dfrac{3}{8}$，得 $AE=36\\times\\dfrac{8}{3}=96$ cm，一致。",
      "pitfalls": [
        "算出 $CE=60$ cm 就急着选 B，没有看清题目最后问的是整条线段 $AE$。"
      ],
      "summary": "用平行线分线段成比例求总长：先看清比例里是“上段比下段”还是“上段比全长”，算出下段别忘加上段。"
    },
    "8": {
      "answer": "C",
      "knowledge": [
        {
          "name": "平行四边形的性质",
          "content": "平行四边形的对边平行且相等，周长等于相邻两边之和的 $2$ 倍。题目出现平行四边形时，常用对边平行去证相似，用对边相等去算周长。"
        },
        {
          "name": "两角分别相等的两个三角形相似",
          "content": "两条平行线被第三条直线所截，内错角相等。出现一组平行线和两条相交直线构成的“8 字形”三角形时，直接由内错角相等证相似。"
        }
      ],
      "keys": [
        {
          "q": "点 $E$ 是 ▱$ABCD$ 的边 $AD$ 上的一点",
          "m": "点 $E$ 把 $AD$ 分成 $AE$ 和 $DE$ 两段，所以 $AD=AE+DE$；又因为 ▱$ABCD$ 对边平行且相等，有 $AB\\parallel CD$。",
          "at": [
            [
              1,
              "$\\therefore AD=AE+DE=6+3=9$"
            ],
            [
              2,
              "$\\because$ 四边形 $ABCD$ 是平行四边形"
            ]
          ]
        },
        {
          "q": "$DE : AE = 1 : 2$",
          "m": "$AE$ 是 $DE$ 的 $2$ 倍，同时 $DE:AE=1:2$ 也是 $\\triangle EDF$ 与 $\\triangle EAB$ 的相似比。",
          "at": [
            [
              1,
              "$\\because DE:AE=1:2$"
            ],
            [
              2,
              "$\\therefore\\dfrac{DF}{AB}=\\dfrac{DE}{AE}=\\dfrac{1}{2}$"
            ]
          ]
        },
        {
          "q": "$DE = 3$，$DF = 4$",
          "m": "代入 $DE=3$ 先求 $AE$ 和 $AD$，代入 $DF=4$ 再由相似求 $AB$。",
          "at": [
            [
              1,
              "$DE=3$"
            ],
            [
              2,
              "$\\dfrac{4}{AB}=\\dfrac{1}{2}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "▱$ABCD$ 的周长",
          "m": "求出相邻两边 $AD$ 和 $AB$ 的长，再算 $2(AD+AB)$。"
        }
      ],
      "idea": "先由 $DE:AE=1:2$ 和 $DE=3$ 算出 $AE$ 和 $AD$，再利用 $AB\\parallel DF$ 证 $\\triangle EDF\\sim\\triangle EAB$ 求出 $AB$，最后算周长。",
      "steps": [
        {
          "title": "先求 $AE$ 和 $AD$ 的长",
          "work": [
            "$\\because DE:AE=1:2$，$DE=3$",
            "$\\therefore AE=2DE=2\\times3=6$",
            "$\\therefore AD=AE+DE=6+3=9$（点 $E$ 在线段 $AD$ 上）"
          ],
          "why": "求 ▱$ABCD$ 的周长需要两条相邻的边，先用已知的比把边 $AD$ 算出来。"
        },
        {
          "title": "证 $\\triangle EDF\\sim\\triangle EAB$，求 $AB$ 的长",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是平行四边形",
            "$\\therefore AB\\parallel CD$，$BC=AD=9$，$CD=AB$（平行四边形的对边平行且相等）",
            "$\\because$ 点 $F$ 在 $CD$ 的延长线上，$\\therefore AB\\parallel DF$",
            "$\\therefore\\angle EDF=\\angle EAB$，$\\angle F=\\angle EBA$（两直线平行，内错角相等）",
            "$\\therefore\\triangle EDF\\sim\\triangle EAB$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{DF}{AB}=\\dfrac{DE}{AE}=\\dfrac{1}{2}$（相似三角形的对应边成比例）",
            "$\\dfrac{4}{AB}=\\dfrac{1}{2}$（代入 $DF=4$）",
            "$\\therefore AB=4\\times2=8$（交叉相乘）"
          ],
          "why": "$AB$ 和 $DF$ 平行，线段 $AD$ 和 $BF$ 相交于点 $E$，正好构成一对“8 字形”相似三角形。"
        },
        {
          "title": "计算 ▱$ABCD$ 的周长",
          "work": [
            "▱$ABCD$ 的周长为 $2\\times(AD+AB)=2\\times(9+8)=34$"
          ],
          "why": "平行四边形对边相等，两条邻边之和乘 $2$ 就是周长。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "▱$ABCD$ 的周长为 $2\\times(AD+AB)=2\\times(9+8)=34$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把 $AD=9$、$AB=8$、$DF=4$ 错加起来得到 $9+8+4=21$，没有按平行四边形的四条边去算周长。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "把 $AE=6$ 错当成了整条边 $AD$，算成了 $2\\times(6+8)=28$，漏掉了 $DE=3$。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "由 $AD=9$、$AB=8$，得平行四边形的周长为 $2\\times(9+8)=34$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "如果按 $2\\times(AD+AB)=48$ 反推，邻边之和应是 $24$，而本题 $AD+AB=9+8=17$。"
        }
      ],
      "pitfalls": [
        "求出 $AE=6$ 后忘记加上 $DE=3$，直接用 $6$ 当作边 $AD$ 的长，会错选 B。"
      ],
      "summary": "平行四边形里延长一边交出新三角形：先找平行线形成的“8 字形”或“A 字形”相似，求出未知边长，再算周长。"
    },
    "9": {
      "answer": "D",
      "knowledge": [
        {
          "name": "线段垂直平分线的尺规作图与性质",
          "content": "分别以线段两端点为圆心、大于线段一半的长为半径画弧，过两弧交点的直线是这条线段的垂直平分线。垂直平分线垂直且平分这条线段，并且垂直平分线上的点到线段两端点的距离相等。"
        },
        {
          "name": "三角形中位线定理",
          "content": "连接三角形两边中点的线段叫三角形的中位线，中位线平行于第三边，且等于第三边的一半。已知两条边上有中点，求线段两倍关系时用。"
        },
        {
          "name": "相似三角形面积的比与同高三角形面积的比",
          "content": "两个三角形相似时，面积的比等于相似比的平方；两个三角形底在同一直线上且共用第三个顶点（等高）时，面积的比等于底边的比。"
        }
      ],
      "keys": [
        {
          "q": "$\\angle BAC = 108^{\\circ}$，$\\angle B = 36^{\\circ}$",
          "m": "由三角形内角和得 $\\angle C=36^{\\circ}$，所以 $\\triangle ABC$ 是顶角为 $108^{\\circ}$、底角为 $36^{\\circ}$ 的等腰三角形，且 $AB=AC$。",
          "at": [
            [
              1,
              "$\\because\\angle BAC=108^\\circ$，$\\angle B=36^\\circ$"
            ]
          ]
        },
        {
          "q": "分别以点 $A$、$C$ 为圆心，以大于 $\\frac{1}{2}AC$ 长为半径画弧",
          "m": "该尺规作图作出的是线段 $AC$ 的垂直平分线 $DE$，所以 $F$ 是 $AC$ 中点，$DE\\perp AC$，且 $GA=GC$。",
          "at": [
            [
              1,
              "由作图可知直线 $DE$ 是线段 $AC$ 的垂直平分线"
            ]
          ]
        },
        {
          "q": "以 $G$ 为圆心，$GC$ 长为半径作弧，交 $BC$ 于点 $H$",
          "m": "说明 $GH=GC$，点 $G$ 是线段 $CH$ 的中点，同时 $GH=GA$。",
          "at": [
            [
              2,
              "$\\because$ 以 $G$ 为圆心、$GC$ 长为半径作弧交 $BC$ 于点 $H$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "下面结论错误的是",
          "m": "注意本题要选不成立的那一项，逐个检验 A、B、C、D 四个结论。"
        }
      ],
      "idea": "先算出图形里所有关键角和等腰关系：用中位线验证 A，用等腰三角形底角相减验证 B，用 $\\triangle GAC\\sim\\triangle ABC$ 验证 C 并求出黄金分割比，最后检验 D 中的面积比。",
      "steps": [
        {
          "title": "先求 $\\angle C$ 与垂直平分线带来的等边、等角",
          "work": [
            "$\\because\\angle BAC=108^\\circ$，$\\angle B=36^\\circ$",
            "$\\therefore\\angle C=180^\\circ-108^\\circ-36^\\circ=36^\\circ$（三角形内角和是 $180^\\circ$）",
            "$\\therefore\\angle B=\\angle C$，$AB=AC$（等角对等边）",
            "由作图可知直线 $DE$ 是线段 $AC$ 的垂直平分线，交 $AC$ 于点 $F$，交 $BC$ 于点 $G$",
            "$\\therefore AF=CF$，$GA=GC$（线段垂直平分线的定义与性质）",
            "$\\therefore\\angle GAC=\\angle C=36^\\circ$（等边对等角）",
            "$\\therefore\\angle BAG=\\angle BAC-\\angle GAC=108^\\circ-36^\\circ=72^\\circ$",
            "$\\angle AGB=\\angle GAC+\\angle C=36^\\circ+36^\\circ=72^\\circ$（三角形的一个外角等于与它不相邻的两个内角的和）",
            "$\\therefore\\angle BAG=\\angle AGB$，$BG=AB=AC$（等角对等边）"
          ],
          "why": "顶角 $108^\\circ$、底角 $36^\\circ$ 的等腰三角形被 $AG$ 分成两个新的等腰三角形，把每个角的度数算出来，后面四个选项就都能直接检验。"
        },
        {
          "title": "验证选项 A 和选项 B",
          "work": [
            "$\\because$ 以 $G$ 为圆心、$GC$ 长为半径作弧交 $BC$ 于点 $H$",
            "$\\therefore GH=GC$，即点 $G$ 是线段 $CH$ 的中点（图中红色短刻度标出 $GA=GC=GH$）",
            "又 $\\because$ 点 $F$ 是线段 $AC$ 的中点",
            "$\\therefore GF$ 是 $\\triangle ACH$ 的中位线（连接三角形两边中点的线段叫中位线）",
            "$\\therefore GF=\\dfrac{1}{2}AH$，即 $AH=2GF$（三角形中位线定理，图中蓝色加粗线段），选项 A 正确",
            "$\\because GA=GC$ 且 $GH=GC$，$\\therefore GA=GH$",
            "在 $\\triangle GAH$ 中，$\\angle AGH=\\angle AGB=72^\\circ$（题图中点 $H$ 在线段 $BG$ 上）",
            "$\\therefore\\angle GAH=\\dfrac{180^\\circ-72^\\circ}{2}=54^\\circ$（等腰三角形两底角相等，三角形内角和是 $180^\\circ$）",
            "$\\therefore\\angle BAH=\\angle BAG-\\angle GAH=72^\\circ-54^\\circ=18^\\circ$",
            "$\\because\\angle C=36^\\circ=2\\times18^\\circ$，$\\therefore\\angle C=2\\angle BAH$（图中绿色角弧标出），选项 B 正确"
          ],
          "why": "看见 $F$ 是 $AC$ 中点、$G$ 是 $CH$ 中点，就立刻联想到 $\\triangle ACH$ 的中位线 $GF$；看见 $GA=GH$，就用等腰三角形求 $\\angle GAH$。"
        },
        {
          "title": "验证选项 C 和选项 D",
          "work": [
            "在 $\\triangle GAC$ 和 $\\triangle ABC$ 中，$\\angle GAC=\\angle B=36^\\circ$，$\\angle C=\\angle C$（公共角）",
            "$\\therefore\\triangle GAC\\sim\\triangle ABC$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{AC}{BC}=\\dfrac{CG}{AC}$（相似三角形的对应边成比例）",
            "$\\therefore AC^2=BC\\cdot CG$（交叉相乘）",
            "$\\because BG=AC$，$\\therefore BG^2=BC\\cdot CG$，选项 C 正确",
            "设 $BC=1$，$BG=x$（$x>0$），则 $CG=BC-BG=1-x$",
            "代入 $BG^2=BC\\cdot CG$，得 $x^2=1\\cdot(1-x)$，即 $x^2+x-1=0$",
            "用求根公式解得 $x=\\dfrac{-1+\\sqrt{5}}{2}=\\dfrac{\\sqrt{5}-1}{2}$（负根 $\\dfrac{-1-\\sqrt{5}}{2}$ 舍去）",
            "$\\therefore\\dfrac{BG}{BC}=\\dfrac{\\sqrt{5}-1}{2}$，$\\dfrac{CG}{BC}=1-\\dfrac{\\sqrt{5}-1}{2}=\\dfrac{3-\\sqrt{5}}{2}$",
            "$\\because\\triangle AGC$（图中橙色区域）与 $\\triangle ABC$ 等高，底边分别为 $CG$ 和 $BC$",
            "$\\therefore\\dfrac{S_{\\triangle AGC}}{S_{\\triangle ABC}}=\\dfrac{CG}{BC}=\\dfrac{3-\\sqrt{5}}{2}\\ne\\dfrac{\\sqrt{5}-1}{2}$（等高的两个三角形，面积的比等于底边的比），选项 D 错误"
          ],
          "why": "$BG^2=BC\\cdot CG$ 说明点 $G$ 是 $BC$ 的黄金分割点，长段 $BG$ 占 $\\dfrac{\\sqrt{5}-1}{2}$，短段 $CG$ 占 $\\dfrac{3-\\sqrt{5}}{2}$，面积比对应的是短段 $CG$ 与全长 $BC$ 的比。"
        }
      ],
      "crux": 3,
      "end": [
        3,
        "$\\therefore\\dfrac{S_{\\triangle AGC}}{S_{\\triangle ABC}}=\\dfrac{CG}{BC}=\\dfrac{3-\\sqrt{5}}{2}\\ne\\dfrac{\\sqrt{5}-1}{2}$"
      ],
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "点 $F$ 是 $AC$ 中点、点 $G$ 是 $CH$ 中点，$GF$ 是 $\\triangle ACH$ 的中位线，所以 $AH=2GF$ 成立。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "$\\angle BAH=72^\\circ-54^\\circ=18^\\circ$，而 $\\angle C=36^\\circ$，所以 $\\angle C=2\\angle BAH$ 成立。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "由 $\\triangle GAC\\sim\\triangle ABC$ 得 $AC^2=BC\\cdot CG$，又 $BG=AB=AC$，所以 $BG^2=BC\\cdot CG$ 成立。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "错把 $\\triangle ABG$ 与 $\\triangle ABC$ 的面积比 $\\dfrac{BG}{BC}=\\dfrac{\\sqrt{5}-1}{2}$（也就是相似比本身）当成了 $\\triangle AGC$ 与 $\\triangle ABC$ 的面积比；实际 $\\dfrac{S_{\\triangle AGC}}{S_{\\triangle ABC}}=\\dfrac{CG}{BC}=\\left(\\dfrac{\\sqrt{5}-1}{2}\\right)^2=\\dfrac{3-\\sqrt{5}}{2}$。"
        }
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 289.44\"><polygon points=\"168.22,230.89 181.72,102.5 63.78,49.99\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"168.22,230.89 372.55,187.46 63.78,49.99\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"50.42\" y1=\"178.3\" x2=\"224.68\" y2=\"77.69\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"168.22\" y1=\"230.89\" x2=\"181.72\" y2=\"102.5\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"168.22\" y1=\"230.89\" x2=\"299.66\" y2=\"155.01\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"181.72\" y1=\"102.5\" x2=\"116\" y2=\"140.44\" stroke=\"#2563eb\" stroke-width=\"2.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"168.22\" y1=\"230.89\" x2=\"299.66\" y2=\"155.01\" stroke=\"#2563eb\" stroke-width=\"2.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"179.94\" y1=\"167.21\" x2=\"170\" y2=\"166.17\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"120.71\" y1=\"80.81\" x2=\"124.78\" y2=\"71.67\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"242.72\" y1=\"124.18\" x2=\"238.65\" y2=\"133.32\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><polyline points=\"111.5,132.64 119.29,128.14 123.79,135.94\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M83.88,58.93 A22,22 0 0,1 74.78,69.04\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M194.2,215.89 A30,30 0 0,1 197.57,224.65\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M197.67,213.89 A34,34 0 0,1 201.48,223.82\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"168.22\" cy=\"230.89\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"163.22\" y=\"248.89\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"372.55\" cy=\"187.46\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"380.55\" y=\"193.46\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"63.78\" cy=\"49.99\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"55.78\" y=\"39.99\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"50.42\" cy=\"178.3\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"34.42\" y=\"186.3\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"224.68\" cy=\"77.69\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"230.68\" y=\"71.69\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"116\" cy=\"140.44\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"92\" y=\"134\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"181.72\" cy=\"102.5\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"185.72\" y=\"91.5\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><circle cx=\"299.66\" cy=\"155.01\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"304.66\" y=\"146.01\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">H</text><text x=\"88\" y=\"79\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#16a34a\">36°</text><text x=\"224\" y=\"212\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#16a34a\">18°</text></svg>",
          "caption": "标出中位线 $GF$ 与 $AH$、相等线段 $GA=GC=GH$ 及关键角",
          "legend": [
            {
              "color": "#2563eb",
              "style": "solid",
              "label": "$GF$ 是 $\\triangle ACH$ 的中位线，$AH=2GF$"
            },
            {
              "color": "#e11d48",
              "style": "mark",
              "label": "相等线段：$GA=GC=GH$"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "关键角：$\\angle C=36^\\circ$，$\\angle BAH=18^\\circ$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\triangle AGC$，面积与 $\\triangle ABC$ 面积之比等于 $\\dfrac{CG}{BC}=\\dfrac{3-\\sqrt{5}}{2}$"
            }
          ]
        }
      ],
      "pitfalls": [
        "把相似比 $\\dfrac{AC}{BC}=\\dfrac{\\sqrt{5}-1}{2}$ 直接当成面积比，忘记面积比等于相似比的平方 $\\left(\\dfrac{\\sqrt{5}-1}{2}\\right)^2=\\dfrac{3-\\sqrt{5}}{2}$，会误以为 D 正确。"
      ],
      "summary": "顶角 $108^\\circ$、底角 $36^\\circ$ 的等腰三角形是黄金三角形：先算全图各角度数，再结合中位线与黄金分割比逐项核对。"
    },
    "10": {
      "answer": "C",
      "knowledge": [
        {
          "name": "折叠的性质",
          "content": "折叠前后的两个图形全等，对应边相等、对应角相等。本题把 $\\triangle EBC$ 沿 $EC$ 翻折到 $\\triangle EPC$，所以 $EB=EP$，$BC=PC$，$\\angle EPC=\\angle B=90^\\circ$，$\\angle BEC=\\angle PEC$。"
        },
        {
          "name": "直角三角形全等的判定（HL）与勾股定理",
          "content": "斜边和一条直角边分别相等的两个直角三角形全等（HL）。在正方形折叠问题中，连结折点与另一边交点常构造 HL 全等，再在直角三角形里设未知数列勾股方程求边长。"
        },
        {
          "name": "线段垂直平分线的判定与直角三角形面积法",
          "content": "到线段两端点距离相等的点在线段的垂直平分线上；直角三角形斜边上的高等于两条直角边的乘积除以斜边。"
        }
      ],
      "keys": [
        {
          "q": "正方形纸片 $ABCD$",
          "m": "四条边相等，四个角都是 $90^\\circ$，且 $AB\\parallel CD$。",
          "at": [
            [
              2,
              "$\\because$ 四边形 $ABCD$ 是正方形"
            ],
            [
              3,
              "设正方形边长为 $4a$"
            ]
          ]
        },
        {
          "q": "$E$ 是 $AB$ 边的中点",
          "m": "$AE=EB=\\dfrac{1}{2}AB$，与折叠后的 $EP$ 相等。",
          "at": [
            [
              1,
              "$\\because E$ 是 $AB$ 边的中点"
            ]
          ]
        },
        {
          "q": "沿 $EC$ 折叠，点 $B$ 落在点 $P$ 处",
          "m": "得到 $EP=EB$，$CP=CB$，$\\angle EPC=\\angle B=90^\\circ$，$\\angle PEC=\\angle BEC$。",
          "at": [
            [
              1,
              "由折叠性质得 $EP=EB$"
            ],
            [
              2,
              "由折叠得 $\\angle PEC=\\angle BEC$"
            ]
          ]
        },
        {
          "q": "延长 $CP$ 交 $AD$ 于点 $Q$",
          "m": "$C$，$P$，$Q$ 三点共线，所以 $\\angle EPQ=180^\\circ-90^\\circ=90^\\circ$，$CQ=CP+PQ$。",
          "at": [
            [
              3,
              "$\\because C$，$P$，$Q$ 共线且 $\\angle EPC=90^\\circ$"
            ]
          ]
        },
        {
          "q": "连结 $AP$ 并延长交 $CD$ 于点 $F$",
          "m": "射线 $AP$ 与 $CD$ 交于点 $F$，可通过平行四边形求 $CF$ 并算 $AP:PF$。",
          "at": [
            [
              2,
              "$\\therefore AF\\parallel EC$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "其中正确结论是",
          "m": "逐一验证①②③④四个结论，选出全部正确的组合。"
        }
      ],
      "idea": "先用中点和折叠直接验证①，再用外角和同位角证 $AF\\parallel EC$ 得到平行四边形 $AECF$ 验证②，接着连结辅助线 $EQ$ 证 HL 全等并列勾股方程验证④，最后利用 $EQ$ 垂直平分 $AP$ 算出 $AP$ 和 $PF$ 验证③。",
      "steps": [
        {
          "title": "判断结论①：证 $\\triangle AEP$ 为等腰三角形",
          "work": [
            "$\\because E$ 是 $AB$ 边的中点，$\\therefore AE=EB$",
            "由折叠性质得 $EP=EB$，$CP=CB$，$\\angle EPC=\\angle B=90^\\circ$",
            "$\\therefore AE=EP$（图中绿色短刻度标出 $AE=EB=EP$）",
            "$\\therefore\\triangle AEP$ 是等腰三角形，结论①正确"
          ],
          "why": "只要有两条边相等就能说明是等腰三角形，中点和折叠直接给出了 $AE=EB=EP$。"
        },
        {
          "title": "判断结论②：证 $F$ 为 $CD$ 的中点",
          "work": [
            "$\\because AE=EP$，$\\therefore\\angle EAP=\\angle EPA$（等边对等角）",
            "在 $\\triangle AEP$ 中，$\\angle BEP=\\angle EAP+\\angle EPA=2\\angle EAP$（三角形的一个外角等于与它不相邻的两个内角的和）",
            "由折叠得 $\\angle PEC=\\angle BEC$，$\\therefore\\angle BEP=2\\angle BEC$",
            "$\\therefore 2\\angle EAP=2\\angle BEC$，即 $\\angle EAP=\\angle BEC$",
            "$\\therefore AF\\parallel EC$（同位角相等，两直线平行）",
            "$\\because$ 四边形 $ABCD$ 是正方形，$\\therefore AE\\parallel CF$（正方形对边平行）",
            "$\\therefore$ 四边形 $AECF$ 是平行四边形（两组对边分别平行的四边形是平行四边形）",
            "$\\therefore CF=AE=\\dfrac{1}{2}AB=\\dfrac{1}{2}CD$（平行四边形的对边相等，且 $AB=CD$）",
            "$\\therefore F$ 为 $CD$ 的中点，结论②正确"
          ],
          "why": "要证 $F$ 是 $CD$ 中点，只要证 $CF=AE$；利用平行四边形 $AECF$ 就能把 $AE$ 的长度搬到 $CF$ 上。"
        },
        {
          "title": "判断结论④：连结 $EQ$，求 $\\dfrac{DQ}{CD}$",
          "work": [
            "连结 $EQ$（图中红色虚线）",
            "$\\because C$，$P$，$Q$ 共线且 $\\angle EPC=90^\\circ$，$\\therefore\\angle EPQ=180^\\circ-90^\\circ=90^\\circ=\\angle EAQ$",
            "在 $\\text{Rt}\\triangle EAQ$（图中蓝色区域）和 $\\text{Rt}\\triangle EPQ$（图中橙色区域）中，$EQ=EQ$（公共斜边），$EA=EP$",
            "$\\therefore\\text{Rt}\\triangle EAQ\\cong\\text{Rt}\\triangle EPQ$（HL）",
            "$\\therefore QA=QP$（全等三角形的对应边相等）",
            "设正方形边长为 $4a$（$a>0$），设 $AQ=x$，则 $QP=x$，$DQ=4a-x$，$CQ=CP+PQ=4a+x$",
            "在 $\\text{Rt}\\triangle CDQ$ 中，$\\angle D=90^\\circ$，$CD^2+DQ^2=CQ^2$（勾股定理）",
            "$(4a)^2+(4a-x)^2=(4a+x)^2$",
            "$16a^2+16a^2-8ax+x^2=16a^2+8ax+x^2$（展开完全平方式）",
            "$16a^2=16ax$（移项、合并同类项）",
            "$x=a$（两边都除以 $16a$）",
            "$\\therefore DQ=4a-a=3a$，$\\dfrac{DQ}{CD}=\\dfrac{3a}{4a}=\\dfrac{3}{4}$，结论④正确"
          ],
          "why": "连结 $EQ$ 后构造出一对全等直角三角形，把未知的 $PQ$ 换成 $AQ$，就能把 $\\text{Rt}\\triangle CDQ$ 的三条边都用 $x$ 和 $a$ 表示出来。"
        },
        {
          "title": "判断结论③：求 $AP:PF$",
          "work": [
            "设 $EQ$ 与 $AP$ 相交于点 $H$",
            "$\\because EA=EP$ 且 $QA=QP$，$\\therefore EQ$ 垂直平分 $AP$（到线段两端点距离相等的点在线段的垂直平分线上）",
            "$\\therefore AH=HP$，$EQ\\perp AP$（图中红色直角符号）",
            "在 $\\text{Rt}\\triangle EAQ$ 中，$EA=\\dfrac{1}{2}AB=2a$，$AQ=a$，$\\therefore EQ=\\sqrt{(2a)^2+a^2}=\\sqrt{5}a$（勾股定理）",
            "由 $\\text{Rt}\\triangle EAQ$ 的面积公式：$\\dfrac{1}{2}EA\\cdot AQ=\\dfrac{1}{2}EQ\\cdot AH$",
            "$\\therefore AH=\\dfrac{EA\\cdot AQ}{EQ}=\\dfrac{2a\\cdot a}{\\sqrt{5}a}=\\dfrac{2\\sqrt{5}}{5}a$",
            "$\\therefore AP=2AH=\\dfrac{4\\sqrt{5}}{5}a$",
            "在 $\\text{Rt}\\triangle ADF$ 中，$AD=4a$，$DF=\\dfrac{1}{2}CD=2a$（结论②已证 $F$ 为 $CD$ 中点），$\\therefore AF=\\sqrt{(4a)^2+(2a)^2}=2\\sqrt{5}a$（勾股定理）",
            "$\\therefore PF=AF-AP=2\\sqrt{5}a-\\dfrac{4\\sqrt{5}}{5}a=\\dfrac{6\\sqrt{5}}{5}a$",
            "$\\therefore AP:PF=\\dfrac{4\\sqrt{5}}{5}a:\\dfrac{6\\sqrt{5}}{5}a=4:6=2:3\\ne4:5$，结论③错误",
            "综上，正确结论是①②④"
          ],
          "why": "前面刚画出的红色虚线 $EQ$ 正好垂直平分 $AP$，在 $\\text{Rt}\\triangle EAQ$ 中用面积法一眼就能算出 $AP$ 的一半 $AH$，不用再画新辅助线。"
        }
      ],
      "crux": 3,
      "end": [
        4,
        "综上，正确结论是①②④"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "漏掉了正确的结论④，连结 $EQ$ 证 HL 全等并列勾股方程可求得 $\\dfrac{DQ}{CD}=\\dfrac{3}{4}$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "漏掉了正确的结论④，且误把③当成正确；实际 $AP:PF=2:3$，不是 $4:5$。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "①②④均成立，③中 $AP:PF=2:3\\ne4:5$，所以正确结论是①②④。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "误把③当成了正确。算出 $AP=\\dfrac{4\\sqrt{5}}{5}a$、$AF=2\\sqrt{5}a=\\dfrac{10\\sqrt{5}}{5}a$ 后，可见 $AP:AF=2:5$、$AP:PF=2:3$，不是 $4:5$。"
        }
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 373.54\"><polygon points=\"60.77,190 60.77,60.77 125.38,60.77\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"60.77,190 164.15,112.46 125.38,60.77\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"60.77,60.77 60.77,319.23 319.23,319.23 319.23,60.77\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"60.77\" y1=\"190\" x2=\"319.23\" y2=\"319.23\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"60.77\" y1=\"190\" x2=\"164.15\" y2=\"112.46\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"319.23\" y1=\"319.23\" x2=\"125.38\" y2=\"60.77\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"60.77\" y1=\"60.77\" x2=\"319.23\" y2=\"190\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"60.77\" y1=\"190\" x2=\"125.38\" y2=\"60.77\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"69.77,60.77 69.77,69.77 60.77,69.77\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"157.75,117.26 152.95,110.86 159.35,106.06\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"119.62,90.19 116.04,97.35 108.88,93.77\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><line x1=\"55.77\" y1=\"125.38\" x2=\"65.77\" y2=\"125.38\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><line x1=\"109.46\" y1=\"147.23\" x2=\"115.46\" y2=\"155.23\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><line x1=\"65.77\" y1=\"254.62\" x2=\"55.77\" y2=\"254.62\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><circle cx=\"60.77\" cy=\"60.77\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"44.77\" y=\"56.77\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"60.77\" cy=\"319.23\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"44.77\" y=\"331.23\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"319.23\" cy=\"319.23\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"326.23\" y=\"331.23\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"319.23\" cy=\"60.77\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"326.23\" y=\"56.77\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"60.77\" cy=\"190\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"43.77\" y=\"195\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"164.15\" cy=\"112.46\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"171.15\" y=\"105.46\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text><circle cx=\"125.38\" cy=\"60.77\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"121.38\" y=\"50.77\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">Q</text><circle cx=\"319.23\" cy=\"190\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"327.23\" y=\"195\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"112.46\" cy=\"86.62\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"91\" y=\"98\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">H</text></svg>",
          "caption": "连结 $EQ$ 构造全等直角三角形，并由 $EQ$ 垂直平分 $AP$ 求 $AP$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助线 $EQ$，交 $AP$ 于点 $H$，且 $EQ\\perp AP$"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "$\\text{Rt}\\triangle EAQ$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\text{Rt}\\triangle EPQ$，与 $\\text{Rt}\\triangle EAQ$ 全等（HL）"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "相等线段：$AE=EB=EP$"
            }
          ]
        }
      ],
      "pitfalls": [
        "算结论③时只看分子 $4$ 和分母 $5$，把 $AP=\\dfrac{4\\sqrt{5}}{5}a$ 里的系数 $\\dfrac{4}{5}$ 错当成 $AP:PF=4:5$，漏掉先用 $AF-AP$ 求 $PF$。"
      ],
      "summary": "正方形中点折叠题：先标出折叠后相等的边和直角，再连结折点与另一边交点构造 HL 全等，用勾股方程求出各段比例。"
    },
    "11": {
      "answer": "$2$",
      "knowledge": [
        {
          "name": "设参数法（设 $k$ 法）求分式的值",
          "content": "已知几个数的连比或比例式（如 $\\dfrac{a}{2}=\\dfrac{b}{3}$），可以令比值等于 $k$（$k\\ne0$），把每个字母都用 $k$ 表示出来，再代入所求分式约去 $k$。已知比值求分式的值时最稳妥。"
        }
      ],
      "keys": [
        {
          "q": "$\\frac{a}{2} = \\frac{b}{3}$",
          "m": "令这个公共比值等于 $k$（$k\\ne0$），得 $a=2k$，$b=3k$。",
          "at": [
            [
              1,
              "设 $\\dfrac{a}{2}=\\dfrac{b}{3}=k$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\frac{a}{b - a} =$",
          "m": "把 $a=2k$、$b=3k$ 代入分子和分母，约去 $k$。"
        }
      ],
      "idea": "设 $\\dfrac{a}{2}=\\dfrac{b}{3}=k$（$k\\ne0$），写出 $a=2k$、$b=3k$，再代入所求式子化简。",
      "steps": [
        {
          "title": "设 $k$ 表示 $a$ 和 $b$ 并代入化简",
          "work": [
            "设 $\\dfrac{a}{2}=\\dfrac{b}{3}=k$（$k\\ne0$）",
            "$\\therefore a=2k$，$b=3k$（两边分别乘 $2$ 和 $3$）",
            "$\\therefore\\dfrac{a}{b-a}=\\dfrac{2k}{3k-2k}=\\dfrac{2k}{k}=2$（分子分母约去 $k$）"
          ],
          "why": "$a$ 和 $b$ 具体是多少并不知道，但 $a$ 和 $b$ 都和同一个数 $k$ 成倍数关系，代入后 $k$ 刚好约掉。"
        }
      ],
      "end": [
        1,
        "$\\therefore\\dfrac{a}{b-a}=\\dfrac{2k}{3k-2k}=\\dfrac{2k}{k}=2$"
      ],
      "check": "取 $a=4$，$b=6$，满足 $\\dfrac{4}{2}=\\dfrac{6}{3}=2$，代入得 $\\dfrac{4}{6-4}=\\dfrac{4}{2}=2$，正确。",
      "pitfalls": [
        "把 $b-a$ 看成 $a-b$，算出 $\\dfrac{2k}{2k-3k}=-2$，写反了减数和被减数。"
      ],
      "summary": "已知 $\\dfrac{a}{m}=\\dfrac{b}{n}$ 求分式的值：直接设 $a=mk$，$b=nk$（$k\\ne0$），代入后约去 $k$。"
    },
    "12": {
      "answer": "$4$",
      "knowledge": [
        {
          "name": "相似三角形对应高的比等于相似比",
          "content": "两个三角形相似时，对应边上的高的比等于对应边的比（相似比）。小孔成像问题中，物体和像平行，构成对顶的相似三角形，物距与像距就是对应高。"
        }
      ],
      "keys": [
        {
          "q": "玻璃棒 $AB$ 与它的物像 $A'B'$ 平行",
          "m": "$AB\\parallel A'B'$，由内错角相等可证 $\\triangle AOB\\sim\\triangle A'OB'$。",
          "at": [
            [
              1,
              "$\\because AB\\parallel A'B'$"
            ]
          ]
        },
        {
          "q": "$AB = 12$ 厘米",
          "m": "$12$ 厘米是物体 $AB$ 的长度，代入比例式就能求出 $A'B'$。",
          "at": [
            [
              2,
              "代入 $AB=12$"
            ]
          ]
        },
        {
          "q": "玻璃棒 $AB$ 到小孔 $O$ 的距离为 $15$，物像 $A'B'$ 到小孔 $O$ 的距离为 $5$",
          "src": "题图",
          "m": "$15$ 是 $\\triangle AOB$ 中 $AB$ 边上的高，$5$ 是 $\\triangle A'OB'$ 中 $A'B'$ 边上的高。",
          "at": [
            [
              2,
              "$\\therefore\\dfrac{AB}{A'B'}=\\dfrac{15}{5}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "物像 $A'B'$ 的长",
          "m": "用对应高的比等于对应边的比列方程求 $A'B'$。"
        }
      ],
      "idea": "先由 $AB\\parallel A'B'$ 证明 $\\triangle AOB\\sim\\triangle A'OB'$，再用“对应边的比等于对应高的比”列式求 $A'B'$。",
      "steps": [
        {
          "title": "证明 $\\triangle AOB\\sim\\triangle A'OB'$",
          "work": [
            "$\\because AB\\parallel A'B'$",
            "$\\therefore\\angle A=\\angle A'$，$\\angle B=\\angle B'$（两直线平行，内错角相等）",
            "$\\therefore\\triangle AOB\\sim\\triangle A'OB'$（两角分别相等的两个三角形相似）"
          ],
          "why": "光线过小孔 $O$ 沿直线传播，形成 $AA'$ 与 $BB'$ 相交于点 $O$ 的图形，加上平行就能证相似。"
        },
        {
          "title": "利用对应高的比求 $A'B'$",
          "work": [
            "$\\because\\triangle AOB\\sim\\triangle A'OB'$，题图中 $AB$ 到小孔 $O$ 的距离为 $15$，$A'B'$ 到小孔 $O$ 的距离为 $5$",
            "$\\therefore\\dfrac{AB}{A'B'}=\\dfrac{15}{5}$（相似三角形对应高的比等于相似比）",
            "$\\dfrac{12}{A'B'}=3$（代入 $AB=12$，并计算 $\\dfrac{15}{5}=3$）",
            "$\\therefore A'B'=12\\div3=4$（厘米）"
          ],
          "why": "物距 $15$ 和像距 $5$ 正好是两个相似三角形中 $AB$ 边和 $A'B'$ 边上的对应高。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$\\therefore A'B'=12\\div3=4$"
      ],
      "pitfalls": [
        "把物距和像距对应的位置写反，算成 $12\\times3=36$ 厘米。像离小孔比玻璃棒近，像应该比 $12$ 厘米短。"
      ],
      "summary": "小孔成像问题：物长与像长之比等于物距与像距之比，列比例时上下两个三角形的顺序要一致。"
    },
    "13": {
      "answer": "$6\\sqrt{5}-6$",
      "knowledge": [
        {
          "name": "黄金分割",
          "content": "点 $P$ 把线段 $AB$ 分成较长段 $AP$ 和较短段 $BP$ 两部分，如果较长段与全长的比等于较短段与较长段的比，即 $\\dfrac{AP}{AB}=\\dfrac{BP}{AP}=\\dfrac{\\sqrt{5}-1}{2}$，就称点 $P$ 是线段 $AB$ 的黄金分割点。已知全长求较长段时直接用 $AP=\\dfrac{\\sqrt{5}-1}{2}AB$。"
        }
      ],
      "keys": [
        {
          "q": "$P$ 是 $AB$ 的黄金分割点（$AP > BP$）",
          "m": "$AP$ 是较长的那一段，所以 $AP=\\dfrac{\\sqrt{5}-1}{2}AB$。",
          "at": [
            [
              1,
              "$\\because P$ 是 $AB$ 的黄金分割点且 $AP>BP$"
            ]
          ]
        },
        {
          "q": "$AB = 12\\text{cm}$",
          "m": "把 $AB=12$ 代入公式计算。",
          "at": [
            [
              1,
              "代入 $AB=12$"
            ]
          ]
        },
        {
          "q": "结果保留根号",
          "m": "不要把 $\\sqrt{5}$ 换成小数 $2.236$，直接保留最简根式形式。",
          "at": [
            [
              1,
              "结果保留根号"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$AP$ 的长",
          "m": "把系数约分并展开括号即可。"
        }
      ],
      "idea": "先确认 $AP$ 是较长段，直接套用黄金分割公式 $AP=\\dfrac{\\sqrt{5}-1}{2}AB$ 计算。",
      "steps": [
        {
          "title": "代入黄金分割公式求 $AP$",
          "work": [
            "$\\because P$ 是 $AB$ 的黄金分割点且 $AP>BP$",
            "$\\therefore AP=\\dfrac{\\sqrt{5}-1}{2}AB$（黄金分割中较长段与全长的比为 $\\dfrac{\\sqrt{5}-1}{2}$）",
            "$=\\dfrac{\\sqrt{5}-1}{2}\\times12$（代入 $AB=12$）",
            "$=6(\\sqrt{5}-1)$（$12$ 与分母 $2$ 约分得 $6$）",
            "$=6\\sqrt{5}-6$（cm）（去括号，结果保留根号）"
          ],
          "why": "题目明确写着 $AP>BP$，说明 $AP$ 是较长段，直接乘黄金比 $\\dfrac{\\sqrt{5}-1}{2}$。"
        }
      ],
      "end": [
        1,
        "$=6\\sqrt{5}-6$"
      ],
      "check": "算较短段 $BP=12-(6\\sqrt{5}-6)=18-6\\sqrt{5}$，检验 $AP^2=(6\\sqrt{5}-6)^2=180-72\\sqrt{5}+36=216-72\\sqrt{5}$，而 $AB\\cdot BP=12(18-6\\sqrt{5})=216-72\\sqrt{5}$，满足 $AP^2=AB\\cdot BP$，正确。",
      "pitfalls": [
        "把黄金比记成 $\\dfrac{\\sqrt{5}+1}{2}$，算出来 $6\\sqrt{5}+6>12$，比整条线段 $AB$ 还长，肯定不对。较长段一定小于全长，分子是 $\\sqrt{5}-1$。",
        "去括号时漏乘 $-1$，错写成 $6\\sqrt{5}-1$。"
      ],
      "summary": "求黄金分割线段长：先看清要求较长段还是较短段，较长段等于全长乘 $\\dfrac{\\sqrt{5}-1}{2}$，较短段等于全长减较长段。"
    },
    "14": {
      "answer": "$51.7$",
      "knowledge": [
        {
          "name": "两角分别相等的两个三角形相似",
          "content": "一个三角形的两个角分别等于另一个三角形的两个角，这两个三角形相似。测高问题中，作水平线构出直角三角形后，常借助公共角和直角证相似。"
        },
        {
          "name": "矩形的判定与性质",
          "content": "有三个角是直角的四边形是矩形，矩形的对边相等。测高时眼睛离地面有一段高度，借助矩形可把这段高度平移到楼的下方。"
        }
      ],
      "keys": [
        {
          "q": "两条边呈直角的曲尺（即图中的 $ABC$）",
          "m": "题图中曲尺的两条边 $AB$ 和 $BC$ 在点 $B$ 处呈直角，即 $\\angle ABC=90^{\\circ}$。",
          "at": [
            [
              2,
              "$\\because$ 曲尺 $ABC$ 的两条边呈直角，$\\therefore\\angle ABC=90^\\circ$"
            ]
          ]
        },
        {
          "q": "使 $AC$ 保持水平，点 $A$，$B$，$D$ 在同一直线上",
          "m": "延长水平线 $AC$ 交 $DE$ 于点 $G$，则 $AG\\parallel FE$，且 $\\angle BAC$ 与 $\\angle DAG$ 是公共角。",
          "at": [
            [
              1,
              "延长水平线 $AC$ 交 $DE$ 于点 $G$"
            ],
            [
              2,
              "$\\because$ 点 $A$，$B$，$D$ 在同一直线上，点 $A$，$C$，$G$ 在同一直线上"
            ]
          ]
        },
        {
          "q": "$\\angle AFE = \\angle DEF = 90^{\\circ}$",
          "m": "人站立和超然楼都垂直于地面，加上 $AG\\parallel FE$，可证四边形 $AFEG$ 是矩形。",
          "at": [
            [
              1,
              "$\\because\\angle AFE=\\angle DEF=90^\\circ$"
            ]
          ]
        },
        {
          "q": "$AB = 0.15\\text{m}$，$BC = 0.2\\text{m}$",
          "m": "$AB$ 和 $BC$ 是 $\\text{Rt}\\triangle ABC$ 的两条直角边，其中 $AB$ 邻着 $\\angle A$，$BC$ 对着 $\\angle A$。",
          "at": [
            [
              2,
              "$\\dfrac{0.2}{DG}=\\dfrac{0.15}{37.5}$"
            ]
          ]
        },
        {
          "q": "$AF = 1.7\\text{m}$，$EF = 37.5\\text{m}$",
          "m": "由矩形得水平距离 $AG=EF=37.5\\text{m}$，人眼高度 $GE=AF=1.7\\text{m}$，最后求 $DE$ 时别忘加 $GE$。",
          "at": [
            [
              1,
              "$\\therefore AG=EF=37.5$ m，$GE=AF=1.7$ m"
            ],
            [
              3,
              "$GE=1.7$ m"
            ]
          ]
        },
        {
          "goal": true,
          "q": "超然楼的高度 $DE =$",
          "m": "先用相似求楼上部 $DG$，再加上下部 $GE$。"
        }
      ],
      "idea": "延长水平线 $AC$ 交 $DE$ 于点 $G$，构成矩形 $AFEG$ 和两个相似直角三角形 $\\triangle ABC\\sim\\triangle AGD$，先算出 $DG$，再加上 $GE=AF$ 就得到超然楼的高度 $DE$。",
      "steps": [
        {
          "title": "作辅助线构造矩形 $AFEG$",
          "work": [
            "延长水平线 $AC$ 交 $DE$ 于点 $G$（图中红色虚线 $CG$）",
            "$\\because AC$ 保持水平，$EF$ 在水平地面上，$\\therefore AG\\parallel EF$",
            "$\\because\\angle AFE=\\angle DEF=90^\\circ$",
            "$\\therefore\\angle AGD=\\angle DEF=90^\\circ$（两直线平行，同位角相等），$\\angle AGE=180^\\circ-90^\\circ=90^\\circ$",
            "$\\therefore$ 四边形 $AFEG$ 是矩形（有三个角是直角的四边形是矩形，图中绿色区域）",
            "$\\therefore AG=EF=37.5$ m，$GE=AF=1.7$ m（矩形的对边相等）"
          ],
          "why": "水平距离 $EF$ 和人眼高度 $AF$ 都在地面一侧，把水平线 $AC$ 延长到楼身 $DE$ 上，就能把 $EF$ 和 $AF$ 都搬进与 $\\triangle ABC$ 相连的图形里。"
        },
        {
          "title": "证 $\\triangle ABC\\sim\\triangle AGD$ 并求 $DG$",
          "work": [
            "$\\because$ 曲尺 $ABC$ 的两条边呈直角，$\\therefore\\angle ABC=90^\\circ$",
            "$\\therefore\\angle ABC=\\angle AGD=90^\\circ$",
            "$\\because$ 点 $A$，$B$，$D$ 在同一直线上，点 $A$，$C$，$G$ 在同一直线上",
            "$\\therefore\\angle BAC=\\angle DAG$（公共角）",
            "$\\therefore\\triangle ABC\\sim\\triangle AGD$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{BC}{DG}=\\dfrac{AB}{AG}$（相似三角形的对应边成比例）",
            "$\\dfrac{0.2}{DG}=\\dfrac{0.15}{37.5}$（代入 $BC=0.2$，$AB=0.15$，$AG=37.5$）",
            "$0.15DG=0.2\\times37.5=7.5$（交叉相乘）",
            "$DG=7.5\\div0.15=50$（m）（两边都除以 $0.15$）"
          ],
          "why": "一定要看准直角在哪：$\\triangle ABC$ 的直角在点 $B$，$\\triangle AGD$ 的直角在点 $G$，所以顶点 $B$ 对应顶点 $G$、顶点 $C$ 对应顶点 $D$。"
        },
        {
          "title": "加上人眼高度 $GE$ 得 $DE$",
          "work": [
            "把 $DG=50$ m 和 $GE=1.7$ m 相加",
            "$DE=DG+GE=50+1.7=51.7$（m）"
          ],
          "why": "$DG$ 是从眼睛水平线算起的高度，还要加上地面到眼睛的那一段 $GE=1.7$ m。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "$DE=DG+GE=50+1.7=51.7$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 442.64\"><polygon points=\"69.46,344.71 103.63,299.15 164.37,344.71\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"69.46,344.71 69.46,394.07 297.25,394.07 297.25,344.71\" fill=\"#16a34a\" fill-opacity=\"0.12\" stroke=\"none\"/><line x1=\"69.46\" y1=\"394.07\" x2=\"297.25\" y2=\"394.07\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"69.46\" y1=\"394.07\" x2=\"69.46\" y2=\"344.71\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"297.25\" y1=\"394.07\" x2=\"297.25\" y2=\"40.98\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"69.46\" y1=\"344.71\" x2=\"103.63\" y2=\"299.15\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"103.63\" y1=\"299.15\" x2=\"164.37\" y2=\"344.71\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"69.46\" y1=\"344.71\" x2=\"164.37\" y2=\"344.71\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"103.63\" y1=\"299.15\" x2=\"297.25\" y2=\"40.98\" stroke=\"#1f2937\" stroke-width=\"1.4\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"164.37\" y1=\"344.71\" x2=\"297.25\" y2=\"344.71\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"98.83,305.55 105.23,310.35 110.03,303.95\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"288.25,344.71 288.25,335.71 297.25,335.71\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"69.46,386.07 77.46,386.07 77.46,394.07\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"297.25,386.07 289.25,386.07 289.25,394.07\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"69.46\" cy=\"344.71\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"53.46\" y=\"349.71\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"103.63\" cy=\"299.15\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"89.63\" y=\"293.15\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"164.37\" cy=\"344.71\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"160.37\" y=\"360.71\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"297.25\" cy=\"40.98\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"305.25\" y=\"44.98\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"297.25\" cy=\"394.07\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"304.25\" y=\"408.07\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"69.46\" cy=\"394.07\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"55.46\" y=\"408.07\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"297.25\" cy=\"344.71\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"305.25\" y=\"349.71\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">G</text><text x=\"165.36\" y=\"412.07\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#1f2937\">37.5 m</text><text x=\"31.46\" y=\"373.39\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#1f2937\">1.7 m</text><text x=\"305.25\" y=\"373.39\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#16a34a\">1.7 m</text><text x=\"307.25\" y=\"196.85\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\">DG</text></svg>",
          "caption": "延长水平线 $AC$ 交 $DE$ 于点 $G$（示意比例，保持角度与垂直关系准确）",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助线 $CG$，与 $DE$ 垂直于点 $G$"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "$\\text{Rt}\\triangle ABC$（$\\angle ABC=90^\\circ$），与 $\\text{Rt}\\triangle AGD$ 相似"
            },
            {
              "color": "#16a34a",
              "style": "fill",
              "label": "矩形 $AFEG$，得 $AG=37.5$ m，$GE=1.7$ m"
            }
          ]
        }
      ],
      "pitfalls": [
        "没看清曲尺直角在点 $B$，误以为 $\\angle ACB=90^\\circ$，但若 $\\angle ACB=90^\\circ$ 则斜边 $AB=0.15$ 反倒比直角边 $BC=0.2$ 短，与斜边大于直角边矛盾。",
        "算出 $DG=50$ m 就直接填 $50$，漏掉了加上人眼离地面的高度 $AF=1.7$ m。"
      ],
      "summary": "用“矩”测高：先延长水平线构造矩形和相似直角三角形，认准直角顶点写对应边之比，算出上部高度后别忘加眼睛离地面的高度。"
    },
    "15": {
      "answer": "$2\\sqrt{3}$",
      "knowledge": [
        {
          "name": "一线三垂直全等模型",
          "content": "一条直线上出现三个直角（本题是边 $BC$ 上的 $\\angle B=90^\\circ$、$\\angle AEF=90^\\circ$、$\\angle C=90^\\circ$），由同角的余角相等可得两对锐角相等，再配上一组对应边相等就能证出两个直角三角形全等。"
        },
        {
          "name": "两角分别相等的两个三角形相似",
          "content": "如果一个三角形的两个角与另一个三角形的两个角分别相等，那么这两个三角形相似，对应边成比例。求平方乘积型线段长（如 $AE^2=AB\\cdot AH$）时常用。"
        }
      ],
      "keys": [
        {
          "q": "矩形 $ABCD$",
          "m": "四个角都是 $90^\\circ$，且对边 $AB=CD$。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是矩形"
            ]
          ]
        },
        {
          "q": "$DE$ 平分 $\\angle ADC$",
          "m": "把 $90^\\circ$ 平分成两个 $45^\\circ$，推出 $\\triangle DCE$ 是等腰直角三角形，$CD=CE$。",
          "at": [
            [
              1,
              "$\\because DE$ 平分 $\\angle ADC$"
            ]
          ]
        },
        {
          "q": "$EF \\perp AE$",
          "m": "得到 $\\angle AEF=90^\\circ$，构成边 $BC$ 上的“一线三垂直”，可证 $\\triangle ABE\\cong\\triangle ECF$。",
          "at": [
            [
              2,
              "$\\because EF\\perp AE$"
            ]
          ]
        },
        {
          "q": "作矩形 $AEFG$",
          "m": "得到 $AG=EF$ 且 $\\angle G=\\angle EAG=90^\\circ$，由 $AE=EF$ 可推 $AG=AE$。",
          "at": [
            [
              3,
              "$\\because$ 四边形 $AEFG$ 是矩形"
            ]
          ]
        },
        {
          "q": "$CE = 3$，$AH = 4$",
          "m": "由 $CE=3$ 先得 $AB=CD=3$，再把 $AB=3$、$AH=4$ 代入比例式求 $AE$。",
          "at": [
            [
              1,
              "$\\therefore AB=CD=CE=3$"
            ],
            [
              3,
              "$\\dfrac{AE}{3}=\\dfrac{4}{AE}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "则 $AE =$",
          "m": "证出 $\\triangle AGH\\sim\\triangle ABE$，用 $AE^2=AB\\cdot AH$ 求出 $AE$。"
        }
      ],
      "idea": "先由角平分线求出 $AB=CD=CE=3$，再用“一线三垂直”证 $\\triangle ABE\\cong\\triangle ECF$ 得到 $AE=EF=AG$，最后证 $\\triangle AGH\\sim\\triangle ABE$ 列出关于 $AE$ 的比例式。",
      "steps": [
        {
          "title": "由角平分线求 $AB$ 的长",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是矩形",
            "$\\therefore\\angle B=\\angle C=\\angle BAD=\\angle ADC=90^\\circ$，$AB=CD$（矩形的四个角都是直角，对边相等）",
            "$\\because DE$ 平分 $\\angle ADC$",
            "$\\therefore\\angle CDE=\\dfrac{1}{2}\\angle ADC=45^\\circ$（角平分线的定义）",
            "在 $\\text{Rt}\\triangle DCE$ 中，$\\angle CED=90^\\circ-45^\\circ=45^\\circ$（直角三角形的两个锐角互余）",
            "$\\therefore\\angle CDE=\\angle CED$，$\\therefore CD=CE$（等角对等边）",
            "$\\therefore AB=CD=CE=3$"
          ],
          "why": "看见“矩形”和“角平分线”，马上联想到 $45^\\circ$ 等腰直角三角形，这样就把 $CE=3$ 转化成了矩形的边 $AB=3$。"
        },
        {
          "title": "证 $\\triangle ABE\\cong\\triangle ECF$，得 $AE=EF$",
          "work": [
            "$\\because EF\\perp AE$，$\\therefore\\angle AEF=90^\\circ$",
            "$\\therefore\\angle AEB+\\angle FEC=180^\\circ-90^\\circ=90^\\circ$（平角是 $180^\\circ$）",
            "在 $\\text{Rt}\\triangle ABE$ 中，$\\angle BAE+\\angle AEB=90^\\circ$（直角三角形的两个锐角互余）",
            "$\\therefore\\angle BAE=\\angle FEC$（同角的余角相等，图中紫色角弧标出）",
            "在 $\\triangle ABE$（图中蓝色区域）和 $\\triangle ECF$（图中绿色区域）中：",
            "$\\angle B=\\angle C=90^\\circ$，$AB=EC=3$，$\\angle BAE=\\angle FEC$",
            "$\\therefore\\triangle ABE\\cong\\triangle ECF$（ASA）",
            "$\\therefore AE=EF$（全等三角形的对应边相等）"
          ],
          "why": "$AB$ 和 $EC$ 刚好都是 $3$，加上边 $BC$ 上的三个直角，直接推出全等，也就知道矩形 $AEFG$ 其实是正方形。"
        },
        {
          "title": "证 $\\triangle AGH\\sim\\triangle ABE$，求 $AE$ 的长",
          "work": [
            "$\\because$ 四边形 $AEFG$ 是矩形",
            "$\\therefore AG=EF$，$\\angle G=\\angle EAG=90^\\circ$（矩形的对边相等，四个角都是直角）",
            "$\\therefore AG=AE$（等量代换，图中红色短刻度标出 $AE=EF=AG$）",
            "$\\because\\angle GAH+\\angle HAE=\\angle EAG=90^\\circ$，$\\angle BAE+\\angle HAE=\\angle BAD=90^\\circ$",
            "$\\therefore\\angle GAH=\\angle BAE$（同角的余角相等，图中紫色角弧标出）",
            "又 $\\because\\angle G=\\angle B=90^\\circ$",
            "$\\therefore\\triangle AGH\\sim\\triangle ABE$（两角分别相等的两个三角形相似，图中橙色与蓝色区域）",
            "$\\therefore\\dfrac{AG}{AB}=\\dfrac{AH}{AE}$（相似三角形的对应边成比例）",
            "$\\dfrac{AE}{3}=\\dfrac{4}{AE}$（把 $AG$ 换成 $AE$，代入 $AB=3$，$AH=4$）",
            "$AE^2=12$（交叉相乘）",
            "$\\therefore AE=2\\sqrt{3}$（$AE>0$，负值舍去）"
          ],
          "why": "已知 $AB=3$、$AH=4$，而 $AB$ 在 $\\triangle ABE$ 中、$AH$ 在 $\\triangle AGH$ 中，证这两个直角三角形相似并把 $AG$ 换成 $AE$，恰好消去所有未知量直接求出 $AE$。"
        }
      ],
      "crux": 3,
      "end": [
        3,
        "$\\therefore AE=2\\sqrt{3}$"
      ],
      "check": "用 $AE=2\\sqrt{3}$ 算 $BE=\\sqrt{AE^2-AB^2}=\\sqrt{12-9}=\\sqrt{3}$，由 $\\triangle ABE\\cong\\triangle ECF$ 得 $CF=BE=\\sqrt{3}$，于是 $AD=BC=3+\\sqrt{3}$，$DH=AD-AH=\\sqrt{3}-1$，$DF=3-CF=3-\\sqrt{3}$。由 $FH\\parallel AE$、$AD\\parallel BC$ 得 $\\triangle FDH\\sim\\triangle ABE$，验边比：$\\dfrac{DF}{AB}=\\dfrac{3-\\sqrt{3}}{3}$，$\\dfrac{DH}{BE}=\\dfrac{\\sqrt{3}-1}{\\sqrt{3}}=\\dfrac{3-\\sqrt{3}}{3}$，完全相等。",
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 374.49\"><polygon points=\"148.69,319.44 313.93,319.44 313.93,224.04\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"313.93,224.04 313.93,58.79 218.53,58.79\" fill=\"#16a34a\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"148.69,319.44 53.28,154.2 148.69,99.11\" fill=\"#f59e0b\" fill-opacity=\"0.18\" stroke=\"none\"/><polygon points=\"148.69,319.44 313.93,319.44 313.93,58.79 148.69,58.79\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"148.69,319.44 313.93,224.04 218.53,58.79 53.28,154.2\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"148.69\" y1=\"58.79\" x2=\"313.93\" y2=\"224.04\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"305.93,319.44 305.93,311.44 313.93,311.44\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"305.93,58.79 305.93,66.79 313.93,66.79\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"57.28,161.12 64.21,157.12 60.21,150.2\" stroke=\"#f59e0b\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"307.01,228.04 303.01,221.11 309.93,217.11\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><line x1=\"228.81\" y1=\"267.41\" x2=\"233.81\" y2=\"276.07\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"261.9\" y1=\"143.91\" x2=\"270.56\" y2=\"138.91\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"96.66\" y1=\"239.32\" x2=\"105.32\" y2=\"234.32\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><path d=\"M167.74,308.44 A22,22 0 0,1 170.69,319.44\" stroke=\"#7c3aed\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M303.93,206.72 A20,20 0 0,1 313.93,204.04\" stroke=\"#7c3aed\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M137.69,300.39 A22,22 0 0,1 148.69,297.44\" stroke=\"#7c3aed\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"148.69\" cy=\"319.44\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"143.69\" y=\"337.44\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"313.93\" cy=\"319.44\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"319.93\" y=\"335.44\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"313.93\" cy=\"58.79\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"320.93\" y=\"54.79\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"148.69\" cy=\"58.79\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"142.69\" y=\"49.79\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"313.93\" cy=\"224.04\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"321.93\" y=\"229.04\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"218.53\" cy=\"58.79\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"214.53\" y=\"48.79\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"53.28\" cy=\"154.2\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"37.28\" y=\"159.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><circle cx=\"148.69\" cy=\"99.11\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"130.69\" y=\"95.11\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">H</text><text x=\"321.93\" y=\"145.41\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">3</text><text x=\"228.31\" y=\"335.44\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">3</text><text x=\"134.69\" y=\"211.28\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#f59e0b\">4</text></svg>",
          "caption": "标出全等三角形 $\\triangle ABE\\cong\\triangle ECF$ 与相似三角形 $\\triangle AGH\\sim\\triangle ABE$",
          "legend": [
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "$\\text{Rt}\\triangle ABE$"
            },
            {
              "color": "#16a34a",
              "style": "fill",
              "label": "$\\text{Rt}\\triangle ECF$，与 $\\text{Rt}\\triangle ABE$ 全等（ASA）"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\text{Rt}\\triangle AGH$，与 $\\text{Rt}\\triangle ABE$ 相似"
            },
            {
              "color": "#e11d48",
              "style": "mark",
              "label": "相等线段：$AE=EF=AG$"
            },
            {
              "color": "#7c3aed",
              "style": "mark",
              "label": "相等的角：$\\angle GAH=\\angle BAE=\\angle FEC$"
            }
          ]
        }
      ],
      "pitfalls": [
        "没注意到 $AB=EC=3$，只证出 $\\triangle ABE\\sim\\triangle ECF$ 而没有看出全等，导致找不到 $AG=AE$ 这一关键等量关系。",
        "写 $\\triangle AGH\\sim\\triangle ABE$ 的对应边时，把直角边 $AG$ 和斜边 $AE$ 混在一起，错写成 $\\dfrac{AG}{AE}=\\dfrac{AH}{AB}$。应牢记：直角对的斜边对应斜边（$AH$ 对 $AE$），角 $\\angle GAH$ 的邻边对应 $\\angle BAE$ 的邻边（$AG$ 对 $AB$）。"
      ],
      "summary": "矩形里出现角平分线和垂直构造新矩形：先用 $45^\\circ$ 找相等边，再用一线三垂直证全等得邻边相等，最后借直角互余证相似求边长。"
    },
    "16": {
      "answer": "$CD=2$",
      "knowledge": [
        {
          "name": "两角分别相等的两个三角形相似（共角型/母子型相似）",
          "content": "大三角形里分出一个小三角形，如果这两个三角形共用一个角，且小三角形里另一个角等于大三角形里的一个角，那么这两个三角形相似。共边平方等于两段乘积（$BC^2=CD\\cdot AC$）就是由这个相似推出的。"
        }
      ],
      "keys": [
        {
          "q": "$D$ 为 $AC$ 边上一点",
          "m": "$\\triangle BCD$ 和 $\\triangle ACB$ 共用顶点 $C$ 和 $\\angle C$。",
          "at": [
            [
              1,
              "$\\angle C=\\angle C$（公共角）"
            ]
          ]
        },
        {
          "q": "$\\angle DBC = \\angle A$",
          "m": "加上公共角 $\\angle C$，已有两对角分别相等，可直接证相似。",
          "at": [
            [
              1,
              "$\\angle DBC=\\angle A$"
            ]
          ]
        },
        {
          "q": "$BC = \\sqrt{6}$，$AC = 3$",
          "m": "代入对应边比例式，只剩未知数 $CD$。",
          "at": [
            [
              2,
              "$\\dfrac{CD}{\\sqrt{6}}=\\dfrac{\\sqrt{6}}{3}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求 $CD$ 的长",
          "m": "由相似写出含 $CD$、$BC$、$AC$ 的比例式求解。"
        }
      ],
      "idea": "先利用公共角 $\\angle C$ 和已知等角证 $\\triangle BCD\\sim\\triangle ACB$，再列对应边比例式求出 $CD$。",
      "steps": [
        {
          "title": "证明 $\\triangle BCD\\sim\\triangle ACB$",
          "work": [
            "在 $\\triangle BCD$ 和 $\\triangle ACB$ 中：",
            "$\\angle DBC=\\angle A$（已知）",
            "$\\angle C=\\angle C$（公共角）",
            "$\\therefore\\triangle BCD\\sim\\triangle ACB$（两角分别相等的两个三角形相似）"
          ],
          "why": "要求的 $CD$ 在 $\\triangle BCD$ 里，已知的 $AC$ 在 $\\triangle ACB$ 里，两个三角形正好共用 $\\angle C$，且已经给出另一对相等的角。"
        },
        {
          "title": "由对应边成比例求 $CD$",
          "work": [
            "$\\because\\triangle BCD\\sim\\triangle ACB$",
            "$\\therefore\\dfrac{CD}{CB}=\\dfrac{BC}{AC}$（相似三角形的对应边成比例）",
            "$\\dfrac{CD}{\\sqrt{6}}=\\dfrac{\\sqrt{6}}{3}$（代入 $BC=CB=\\sqrt{6}$，$AC=3$）",
            "$3CD=(\\sqrt{6})^2=6$（交叉相乘）",
            "$\\therefore CD=2$（两边都除以 $3$）"
          ],
          "why": "按 $\\triangle BCD\\sim\\triangle ACB$ 的顶点顺序对齐：$B$ 对 $A$，$C$ 对 $C$，$D$ 对 $B$，所以 $CD$ 对应 $CB$，$BC$ 对应 $AC$。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore CD=2$"
      ],
      "pitfalls": [
        "把对应顶点顺序写错，写成 $\\triangle BCD\\sim\\triangle ABC$，就会错列成 $\\dfrac{CD}{BC}=\\dfrac{BD}{AC}$ 或把对应边弄混。写相似时，相等的角对应的顶点必须排在相同的位置上。"
      ],
      "summary": "三角形内分出共角的小三角形：先按相等的角对齐顶点证相似，再写出含公共边的比例式。"
    },
    "17": {
      "answer": "树高为 $4$ 米",
      "knowledge": [
        {
          "name": "光的反射定律与等角的余角相等",
          "content": "光线照在平面镜上反射时，反射角等于入射角；因为法线垂直于地面，所以入射光线、反射光线与水平地面的夹角也相等。利用镜面测高时，用光的反射定律找到第二对相等的角。"
        },
        {
          "name": "相似三角形的判定与性质",
          "content": "两角分别相等的两个三角形相似，相似三角形的对应边成比例。测高问题中常构造两个相似直角三角形求解。"
        }
      ],
      "keys": [
        {
          "q": "镜面反射的原理",
          "m": "反射角等于入射角，由此可得光线与地面的两个夹角相等，即 $\\angle COA=\\angle DOB$。",
          "at": [
            [
              1,
              "$\\because\\angle COF=\\angle DOF$（反射角等于入射角）"
            ]
          ]
        },
        {
          "q": "眼睛与地面的高度为 $1.6$ 米",
          "m": "即人眼高度 $CA=1.6$ 米。",
          "at": [
            [
              2,
              "代入 $CA=1.6$"
            ]
          ]
        },
        {
          "q": "$OA = 2.4$ 米，$OB = 6$ 米",
          "m": "$OA$ 和 $OB$ 是两个直角三角形水平方向的对应直角边。",
          "at": [
            [
              2,
              "$OA=2.4$，$OB=6$"
            ]
          ]
        },
        {
          "q": "人眼为点 $C$，树顶为点 $D$，$CA \\perp AB$，$DB \\perp AB$，$OF$ 为法线",
          "src": "题图",
          "m": "人和树都垂直于地面，得到两个直角 $\\angle CAO=\\angle DBO=90^{\\circ}$。",
          "at": [
            [
              1,
              "$\\because CA\\perp AB$，$DB\\perp AB$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "树高为多少米",
          "m": "列出 $CA$、$DB$ 与 $OA$、$OB$ 的比例式求 $DB$。"
        }
      ],
      "idea": "先用垂直得到两个直角，再用镜面反射得到 $\\angle COA=\\angle DOB$，证出 $\\triangle CAO\\sim\\triangle DBO$，最后列对应边比例式求出树高 $DB$。",
      "steps": [
        {
          "title": "证明 $\\triangle CAO\\sim\\triangle DBO$",
          "work": [
            "题图中，点 $C$ 表示人眼，点 $D$ 表示树顶，$OF$ 是镜面在点 $O$ 处垂直于地面 $AB$ 的法线",
            "$\\because CA\\perp AB$，$DB\\perp AB$（人和树均垂直于水平地面）",
            "$\\therefore\\angle CAO=\\angle DBO=90^\\circ$（垂直的定义）",
            "$\\because\\angle COF=\\angle DOF$（反射角等于入射角）",
            "又 $\\because OF\\perp AB$，$\\therefore\\angle COA+\\angle COF=90^\\circ$，$\\angle DOB+\\angle DOF=90^\\circ$",
            "$\\therefore\\angle COA=\\angle DOB$（等角的余角相等）",
            "$\\therefore\\triangle CAO\\sim\\triangle DBO$（两角分别相等的两个三角形相似）"
          ],
          "why": "两个三角形都有直角，只需借助镜面反射再找出一对相等的锐角，就能证明相似。"
        },
        {
          "title": "列比例式求树高 $DB$",
          "work": [
            "$\\because\\triangle CAO\\sim\\triangle DBO$",
            "$\\therefore\\dfrac{CA}{DB}=\\dfrac{OA}{OB}$（相似三角形的对应边成比例）",
            "$\\dfrac{1.6}{DB}=\\dfrac{2.4}{6}$（代入 $CA=1.6$，$OA=2.4$，$OB=6$）",
            "$\\dfrac{1.6}{DB}=\\dfrac{2}{5}$（把 $\\dfrac{2.4}{6}$ 化简，分子分母同除以 $1.2$）",
            "$2DB=1.6\\times5=8$（交叉相乘）",
            "$DB=4$（米）（两边都除以 $2$）",
            "答：树高为 $4$ 米"
          ],
          "why": "竖直边 $CA$ 对应竖直边 $DB$，水平边 $OA$ 对应水平边 $OB$，代入已知数就能算出 $DB$。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "答：树高为 $4$ 米"
      ],
      "pitfalls": [
        "解实际应用题时漏写“答：树高为 $4$ 米”或漏写单位，容易扣步骤分。",
        "把比例式写反成 $\\dfrac{1.6}{DB}=\\dfrac{6}{2.4}$，算出树高 $0.64$ 米，比人还矮，算完要结合常识检查大小。"
      ],
      "summary": "镜面反射测高题：先由“垂直+反射”证两个直角三角形相似，再用“人眼高比树高等于人到镜距比树到镜距”列方程。"
    },
    "18": {
      "answer": "（1）证明见解析；（2）$EC=16$",
      "knowledge": [
        {
          "name": "两角分别相等的两个三角形相似",
          "content": "两个三角形有两个角分别相等时相似。当两个角有重叠的公共角时，在已知等角两边同时加上（或减去）公共角，就能得到三角形的内角相等。"
        },
        {
          "name": "相似三角形面积的比等于相似比的平方",
          "content": "如果 $\\triangle ABC\\sim\\triangle DEC$，那么 $\\dfrac{S_{\\triangle ABC}}{S_{\\triangle DEC}}=\\left(\\dfrac{BC}{EC}\\right)^2$。已知面积比求边长时，先对面积比开算术平方根得到相似比，再列比例式。"
        }
      ],
      "keys": [
        {
          "q": "$\\angle BCE = \\angle ACD$",
          "m": "两边同时加上夹在中间的公共角 $\\angle ACE$，可得 $\\angle ACB=\\angle DCE$。",
          "at": [
            [
              1,
              "$\\because\\angle BCE=\\angle ACD$"
            ]
          ]
        },
        {
          "q": "$\\angle B = \\angle CED$",
          "m": "$\\angle B=\\angle CED$ 是第二对相等的内角，与 $\\angle ACB=\\angle DCE$ 合起来即可证相似。",
          "at": [
            [
              1,
              "$\\angle B=\\angle CED$"
            ]
          ]
        },
        {
          "q": "$S_{\\triangle ABC} : S_{\\triangle DEC} = 9 : 16$",
          "m": "面积比是 $9:16=3^2:4^2$，开平方就得到相似比 $3:4$。",
          "at": [
            [
              2,
              "$\\therefore\\left(\\dfrac{BC}{EC}\\right)^2=\\dfrac{9}{16}$"
            ]
          ]
        },
        {
          "q": "$BC = 12$",
          "m": "把 $BC=12$ 代入 $\\dfrac{BC}{EC}=\\dfrac{3}{4}$ 求出 $EC$。",
          "at": [
            [
              2,
              "$\\dfrac{12}{EC}=\\dfrac{3}{4}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求证：$\\triangle ABC \\sim \\triangle DEC$",
          "m": "凑齐两对对应内角相等。"
        },
        {
          "goal": true,
          "q": "求 $EC$ 的长",
          "m": "由面积比先开平方得相似比，再求 $EC$。"
        }
      ],
      "idea": "第（1）问在 $\\angle BCE=\\angle ACD$ 两边同加 $\\angle ACE$ 得到 $\\angle ACB=\\angle DCE$，配 $\\angle B=\\angle CED$ 证相似；第（2）问由面积比 $9:16$ 开平方得相似比 $3:4$，再代入 $BC=12$ 求 $EC$。",
      "steps": [
        {
          "title": "（1）证明 $\\triangle ABC\\sim\\triangle DEC$",
          "work": [
            "证明：$\\because\\angle BCE=\\angle ACD$",
            "$\\therefore\\angle BCE+\\angle ACE=\\angle ACD+\\angle ACE$（等式两边同时加同一个角 $\\angle ACE$）",
            "即 $\\angle ACB=\\angle DCE$",
            "在 $\\triangle ABC$ 和 $\\triangle DEC$ 中：",
            "$\\angle ACB=\\angle DCE$，$\\angle B=\\angle CED$（已知）",
            "$\\therefore\\triangle ABC\\sim\\triangle DEC$（两角分别相等的两个三角形相似）"
          ],
          "why": "$\\angle BCE$ 和 $\\angle ACD$ 中间夹着同一个角 $\\angle ACE$，各自加上 $\\angle ACE$ 就正好拼成两个三角形的对应角。"
        },
        {
          "title": "（2）由面积比求 $EC$ 的长",
          "work": [
            "$\\because\\triangle ABC\\sim\\triangle DEC$（第（1）问已证）",
            "$\\therefore\\dfrac{S_{\\triangle ABC}}{S_{\\triangle DEC}}=\\left(\\dfrac{BC}{EC}\\right)^2$（相似三角形面积的比等于相似比的平方）",
            "$\\therefore\\left(\\dfrac{BC}{EC}\\right)^2=\\dfrac{9}{16}$（代入 $S_{\\triangle ABC}:S_{\\triangle DEC}=9:16$）",
            "$\\because BC>0$，$EC>0$",
            "$\\therefore\\dfrac{BC}{EC}=\\dfrac{3}{4}$（两边取算术平方根）",
            "$\\dfrac{12}{EC}=\\dfrac{3}{4}$（代入 $BC=12$）",
            "$3EC=48$（交叉相乘）",
            "$\\therefore EC=16$（两边都除以 $3$）"
          ],
          "why": "题目给的是面积比，不是周长比，必须先开算术平方根得到对应边的比，再代 $BC=12$。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$\\therefore EC=16$"
      ],
      "pitfalls": [
        "第（2）问忘记给面积比 $9:16$ 开平方，直接列成 $\\dfrac{12}{EC}=\\dfrac{9}{16}$，错算出 $EC=\\dfrac{64}{3}$。"
      ],
      "summary": "旋转重叠型三角形先加公共角证相似；由面积比求边长时，一定先对面积比开算术平方根。"
    },
    "19": {
      "answer": "（1）$y=-\\dfrac{1}{2}(x-4)^2$；（2）能，向左平移 $3$ 个单位长度或向左平移 $15$ 个单位长度",
      "knowledge": [
        {
          "name": "抛物线的左右平移",
          "content": "抛物线 $y=ax^2$ 向右平移 $h$（$h>0$）个单位长度得 $y=a(x-h)^2$，向左平移 $h$ 个单位长度得 $y=a(x+h)^2$；统一可设为 $y=a(x-h)^2$，求出 $h>0$ 表示向右平移 $|h|$ 个单位，求出 $h<0$ 表示向左平移 $|h|$ 个单位。"
        },
        {
          "name": "直接开平方法解一元二次方程",
          "content": "形如 $(x+m)^2=n$（$n>0$）的方程有两个解：$x+m=\\sqrt{n}$ 或 $x+m=-\\sqrt{n}$，千万不要漏掉负平方根。"
        }
      ],
      "keys": [
        {
          "q": "向左或向右平移",
          "m": "只做左右平移，不做上下平移，所以平移后的解析式一定是 $y=-\\dfrac{1}{2}(x-h)^2$ 的形式。",
          "at": [
            [
              2,
              "设左右平移后的抛物线表达式为 $y=-\\dfrac{1}{2}(x-h)^2$"
            ]
          ]
        },
        {
          "q": "$y = -\\frac{1}{2}x^{2}$",
          "m": "平移不改变系数 $-\\dfrac{1}{2}$。",
          "at": [
            [
              1,
              "将 $y=-\\dfrac{1}{2}x^2$ 的图象向右平移 $4$ 个单位长度"
            ]
          ]
        },
        {
          "q": "向右平移 $4$ 个单位长度",
          "m": "向右减 $4$，把 $x$ 换成 $x-4$。",
          "at": [
            [
              1,
              "得 $y=-\\dfrac{1}{2}(x-4)^2$"
            ]
          ]
        },
        {
          "q": "过点 $(-9, -18)$",
          "m": "把 $x=-9$、$y=-18$ 代入设好的表达式，得到关于 $h$ 的一元二次方程。",
          "at": [
            [
              2,
              "把点 $(-9,-18)$ 代入，得 $-18=-\\dfrac{1}{2}(-9-h)^2$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "平移后图象对应的函数表达式",
          "m": "写出第（1）问平移后的式子。"
        },
        {
          "goal": true,
          "q": "求出平移的方向和距离",
          "m": "根据求出的两个 $h$ 值的正负，分别写明向左还是向右、平移多少个单位长度。"
        }
      ],
      "idea": "第（1）问直接按“左加右减”写出表达式；第（2）问设左右平移后的表达式为 $y=-\\dfrac{1}{2}(x-h)^2$，代入 $(-9,-18)$ 解出两个 $h$ 值，再根据 $h$ 的正负判断平移方向和距离。",
      "steps": [
        {
          "title": "（1）写出向右平移 $4$ 个单位长度后的表达式",
          "work": [
            "将 $y=-\\dfrac{1}{2}x^2$ 的图象向右平移 $4$ 个单位长度，把 $x$ 换成 $x-4$，得 $y=-\\dfrac{1}{2}(x-4)^2$"
          ],
          "why": "左右平移只改变括号里的 $x$，向右平移 $4$ 个单位长度就是把 $x$ 改成 $x-4$。"
        },
        {
          "title": "（2）设平移后的表达式并代入 $(-9,-18)$ 解方程",
          "work": [
            "能。设左右平移后的抛物线表达式为 $y=-\\dfrac{1}{2}(x-h)^2$（$h>0$ 表示向右平移，$h<0$ 表示向左平移）",
            "把点 $(-9,-18)$ 代入，得 $-18=-\\dfrac{1}{2}(-9-h)^2$",
            "$36=(-9-h)^2$（两边都乘 $-2$）",
            "$(h+9)^2=36$（互为相反数的两个数平方相等，$(-9-h)^2=(h+9)^2$）",
            "$h+9=6$ 或 $h+9=-6$（$36$ 的平方根是 $6$ 和 $-6$）",
            "$h_1=-3$，$h_2=-15$（两边都减 $9$）"
          ],
          "why": "点在抛物线上，代入坐标后正好得到一个可直接开平方的方程，而且会有两个解。"
        },
        {
          "title": "（2）根据两个 $h$ 值写出平移方向和距离",
          "work": [
            "当 $h=-3$ 时，表达式为 $y=-\\dfrac{1}{2}(x+3)^2$（图中红色虚线），是由原图象向左平移 $3$ 个单位长度得到的",
            "当 $h=-15$ 时，表达式为 $y=-\\dfrac{1}{2}(x+15)^2$（图中蓝色虚线），是由原图象向左平移 $15$ 个单位长度得到的",
            "综上，能使平移后的图象过点 $(-9,-18)$，需向左平移 $3$ 个单位长度或向左平移 $15$ 个单位长度"
          ],
          "why": "点 $(-9,-18)$ 可以在新抛物线对称轴的左边，也可以在对称轴的右边，所以对应两条不同的抛物线。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "综上，能使平移后的图象过点 $(-9,-18)$，需向左平移 $3$ 个单位长度或向左平移 $15$ 个单位长度"
      ],
      "check": "分别把 $x=-9$ 代入两条新抛物线验算：$-\\dfrac{1}{2}(-9+3)^2=-\\dfrac{1}{2}\\times36=-18$；$-\\dfrac{1}{2}(-9+15)^2=-\\dfrac{1}{2}\\times36=-18$，两条都经过点 $(-9,-18)$。",
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 373.8\"><line x1=\"22\" y1=\"63.06\" x2=\"398\" y2=\"63.06\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"310.74\" y1=\"351.8\" x2=\"310.74\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M398,63.06 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M310.74,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"223.15,361.94 224.28,354.33 225.4,346.81 226.52,339.4 227.65,332.08 228.77,324.85 229.89,317.73 231.01,310.71 232.14,303.78 233.26,296.95 234.38,290.22 235.51,283.59 236.63,277.06 237.75,270.62 238.87,264.28 240,258.04 241.12,251.9 242.24,245.86 243.37,239.92 244.49,234.07 245.61,228.32 246.73,222.67 247.86,217.12 248.98,211.67 250.1,206.31 251.23,201.06 252.35,195.9 253.47,190.84 254.59,185.88 255.72,181.01 256.84,176.25 257.96,171.58 259.09,167.01 260.21,162.54 261.33,158.17 262.45,153.9 263.58,149.72 264.7,145.64 265.82,141.67 266.95,137.78 268.07,134 269.19,130.32 270.31,126.73 271.44,123.24 272.56,119.85 273.68,116.56 274.81,113.37 275.93,110.27 277.05,107.28 278.17,104.38 279.3,101.58 280.42,98.88 281.54,96.27 282.67,93.77 283.79,91.36 284.91,89.05 286.03,86.84 287.16,84.73 288.28,82.72 289.4,80.8 290.53,78.98 291.65,77.26 292.77,75.64 293.89,74.12 295.02,72.69 296.14,71.37 297.26,70.14 298.39,69.01 299.51,67.98 300.63,67.04 301.75,66.21 302.88,65.47 304,64.83 305.12,64.29 306.25,63.85 307.37,63.51 308.49,63.26 309.61,63.11 310.74,63.06 311.86,63.11 312.98,63.26 314.11,63.51 315.23,63.85 316.35,64.29 317.47,64.83 318.6,65.47 319.72,66.21 320.84,67.04 321.97,67.98 323.09,69.01 324.21,70.14 325.33,71.37 326.46,72.69 327.58,74.12 328.7,75.64 329.83,77.26 330.95,78.98 332.07,80.8 333.19,82.72 334.32,84.73 335.44,86.84 336.56,89.05 337.69,91.36 338.81,93.77 339.93,96.27 341.05,98.88 342.18,101.58 343.3,104.38 344.42,107.28 345.55,110.27 346.67,113.37 347.79,116.56 348.91,119.85 350.04,123.24 351.16,126.73 352.28,130.32 353.41,134 354.53,137.78 355.65,141.67 356.77,145.64 357.9,149.72 359.02,153.9 360.14,158.17 361.27,162.54 362.39,167.01 363.51,171.58 364.63,176.25 365.76,181.01 366.88,185.88 368,190.84 369.13,195.9 370.25,201.06 371.37,206.31 372.49,211.67 373.62,217.12 374.74,222.67 375.86,228.32 376.99,234.07 378.11,239.92 379.23,245.86 380.35,251.9 381.48,258.04 382.6,264.28 383.72,270.62 384.85,277.06 385.97,283.59 387.09,290.22 388.22,296.95 389.34,303.78 390.46,310.71 391.58,317.73 392.71,324.85 393.83,332.08 394.95,339.4 396.08,346.81 397.2,354.33 398.32,361.94\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"184.66,361.94 185.78,354.33 186.9,346.81 188.02,339.4 189.15,332.08 190.27,324.85 191.39,317.73 192.52,310.71 193.64,303.78 194.76,296.95 195.88,290.22 197.01,283.59 198.13,277.06 199.25,270.62 200.38,264.28 201.5,258.04 202.62,251.9 203.74,245.86 204.87,239.92 205.99,234.07 207.11,228.32 208.24,222.67 209.36,217.12 210.48,211.67 211.6,206.31 212.73,201.06 213.85,195.9 214.97,190.84 216.1,185.88 217.22,181.01 218.34,176.25 219.46,171.58 220.59,167.01 221.71,162.54 222.83,158.17 223.96,153.9 225.08,149.72 226.2,145.64 227.32,141.67 228.45,137.78 229.57,134 230.69,130.32 231.82,126.73 232.94,123.24 234.06,119.85 235.18,116.56 236.31,113.37 237.43,110.27 238.55,107.28 239.68,104.38 240.8,101.58 241.92,98.88 243.04,96.27 244.17,93.77 245.29,91.36 246.41,89.05 247.54,86.84 248.66,84.73 249.78,82.72 250.9,80.8 252.03,78.98 253.15,77.26 254.27,75.64 255.4,74.12 256.52,72.69 257.64,71.37 258.76,70.14 259.89,69.01 261.01,67.98 262.13,67.04 263.26,66.21 264.38,65.47 265.5,64.83 266.62,64.29 267.75,63.85 268.87,63.51 269.99,63.26 271.12,63.11 272.24,63.06 273.36,63.11 274.48,63.26 275.61,63.51 276.73,63.85 277.85,64.29 278.98,64.83 280.1,65.47 281.22,66.21 282.34,67.04 283.47,67.98 284.59,69.01 285.71,70.14 286.84,71.37 287.96,72.69 289.08,74.12 290.2,75.64 291.33,77.26 292.45,78.98 293.57,80.8 294.7,82.72 295.82,84.73 296.94,86.84 298.06,89.05 299.19,91.36 300.31,93.77 301.43,96.27 302.56,98.88 303.68,101.58 304.8,104.38 305.92,107.28 307.05,110.27 308.17,113.37 309.29,116.56 310.42,119.85 311.54,123.24 312.66,126.73 313.78,130.32 314.91,134 316.03,137.78 317.15,141.67 318.28,145.64 319.4,149.72 320.52,153.9 321.65,158.17 322.77,162.54 323.89,167.01 325.01,171.58 326.14,176.25 327.26,181.01 328.38,185.88 329.51,190.84 330.63,195.9 331.75,201.06 332.87,206.31 334,211.67 335.12,217.12 336.24,222.67 337.37,228.32 338.49,234.07 339.61,239.92 340.73,245.86 341.86,251.9 342.98,258.04 344.1,264.28 345.23,270.62 346.35,277.06 347.47,283.59 348.59,290.22 349.72,296.95 350.84,303.78 351.96,310.71 353.09,317.73 354.21,324.85 355.33,332.08 356.45,339.4 357.58,346.81 358.7,354.33 359.82,361.94\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"30.66,361.94 31.78,354.33 32.91,346.81 34.03,339.4 35.15,332.08 36.28,324.85 37.4,317.73 38.52,310.71 39.65,303.78 40.77,296.95 41.89,290.22 43.01,283.59 44.14,277.06 45.26,270.62 46.38,264.28 47.51,258.04 48.63,251.9 49.75,245.86 50.87,239.92 52,234.07 53.12,228.32 54.24,222.67 55.37,217.12 56.49,211.67 57.61,206.31 58.73,201.06 59.86,195.9 60.98,190.84 62.1,185.88 63.23,181.01 64.35,176.25 65.47,171.58 66.59,167.01 67.72,162.54 68.84,158.17 69.96,153.9 71.09,149.72 72.21,145.64 73.33,141.67 74.45,137.78 75.58,134 76.7,130.32 77.82,126.73 78.95,123.24 80.07,119.85 81.19,116.56 82.31,113.37 83.44,110.27 84.56,107.28 85.68,104.38 86.81,101.58 87.93,98.88 89.05,96.27 90.17,93.77 91.3,91.36 92.42,89.05 93.54,86.84 94.67,84.73 95.79,82.72 96.91,80.8 98.03,78.98 99.16,77.26 100.28,75.64 101.4,74.12 102.53,72.69 103.65,71.37 104.77,70.14 105.89,69.01 107.02,67.98 108.14,67.04 109.26,66.21 110.39,65.47 111.51,64.83 112.63,64.29 113.75,63.85 114.88,63.51 116,63.26 117.12,63.11 118.25,63.06 119.37,63.11 120.49,63.26 121.61,63.51 122.74,63.85 123.86,64.29 124.98,64.83 126.11,65.47 127.23,66.21 128.35,67.04 129.47,67.98 130.6,69.01 131.72,70.14 132.84,71.37 133.97,72.69 135.09,74.12 136.21,75.64 137.33,77.26 138.46,78.98 139.58,80.8 140.7,82.72 141.83,84.73 142.95,86.84 144.07,89.05 145.19,91.36 146.32,93.77 147.44,96.27 148.56,98.88 149.69,101.58 150.81,104.38 151.93,107.28 153.05,110.27 154.18,113.37 155.3,116.56 156.42,119.85 157.55,123.24 158.67,126.73 159.79,130.32 160.91,134 162.04,137.78 163.16,141.67 164.28,145.64 165.41,149.72 166.53,153.9 167.65,158.17 168.77,162.54 169.9,167.01 171.02,171.58 172.14,176.25 173.27,181.01 174.39,185.88 175.51,190.84 176.63,195.9 177.76,201.06 178.88,206.31 180,211.67 181.13,217.12 182.25,222.67 183.37,228.32 184.49,234.07 185.62,239.92 186.74,245.86 187.86,251.9 188.99,258.04 190.11,264.28 191.23,270.62 192.35,277.06 193.48,283.59 194.6,290.22 195.72,296.95 196.85,303.78 197.97,310.71 199.09,317.73 200.22,324.85 201.34,332.08 202.46,339.4 203.58,346.81 204.71,354.33 205.83,361.94\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"394\" y=\"81.06\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"318.74\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"315.74\" y=\"57.06\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">O</text><circle cx=\"272.24\" cy=\"63.06\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"254.24\" y=\"53.06\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#e11d48\">(-3, 0)</text><circle cx=\"118.25\" cy=\"63.06\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"94.25\" y=\"53.06\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#2563eb\">(-15, 0)</text><circle cx=\"195.24\" cy=\"294.05\" r=\"3.2\" fill=\"#16a34a\"/><text x=\"139.24\" y=\"298.05\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#16a34a\">(-9, -18)</text><text x=\"366.07\" y=\"159.31\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#1f2937\">原图象</text><text x=\"191.39\" y=\"124.66\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#e11d48\">左移3</text><text x=\"100.25\" y=\"159.31\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#2563eb\">左移15</text></svg>",
          "caption": "原抛物线向左平移 $3$ 个或 $15$ 个单位长度，都经过点 $(-9,-18)$",
          "legend": [
            {
              "color": "#1f2937",
              "style": "solid",
              "label": "原抛物线 $y=-\\dfrac{1}{2}x^2$"
            },
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "向左平移 $3$ 个单位：$y=-\\dfrac{1}{2}(x+3)^2$"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "向左平移 $15$ 个单位：$y=-\\dfrac{1}{2}(x+15)^2$"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "两平移抛物线共同经过的点 $(-9,-18)$"
            }
          ]
        }
      ],
      "pitfalls": [
        "解 $(h+9)^2=36$ 时只写 $h+9=6$，漏掉负平方根 $h+9=-6$，会少答“向左平移 $15$ 个单位长度”。",
        "题目明确限定“向左或向右平移”，若写成向下平移 $18$ 个单位长度再向左平移 $9$ 个单位长度，不符合题目要求。"
      ],
      "summary": "抛物线只做左右平移过定点：设 $y=a(x-h)^2$，代入定点解直接开平方方程，两个平方根通常对应两种平移方案。"
    },
    "20": {
      "answer": "（1）$BD=\\sqrt{2}CE$；（2）$\\angle BEC=45^\\circ$",
      "knowledge": [
        {
          "name": "等腰直角三角形的边角性质",
          "content": "等腰直角三角形的两个锐角都是 $45^\\circ$，斜边等于直角边的 $\\sqrt{2}$ 倍。当两个等腰直角三角形共用一个锐角顶点时，常构成“手拉手相似模型”。"
        },
        {
          "name": "两边成比例且夹角相等的两个三角形相似",
          "content": "两个三角形的两组对应边成比例且夹角相等，这两个三角形相似；相似后对应边成比例、对应角相等。用来同时求线段数量关系和角度。"
        }
      ],
      "keys": [
        {
          "q": "$\\triangle ABC$ 和 $\\triangle ADE$ 均为等腰直角三角形",
          "m": "两个三角形的锐角都是 $45^\\circ$，斜边与直角边的比都是 $\\sqrt{2}$。",
          "at": [
            [
              1,
              "$\\because\\triangle ABC$ 和 $\\triangle ADE$ 均为等腰直角三角形"
            ]
          ]
        },
        {
          "q": "$\\angle ACB = \\angle AED = 90^{\\circ}$，$AC = BC$，$AE = DE$",
          "m": "说明斜边分别是 $AB$ 和 $AD$，直角边有 $AC$ 和 $AE$，且 $\\angle BAC=\\angle DAE=45^\\circ$。",
          "at": [
            [
              1,
              "$\\angle ACB=\\angle AED=90^\\circ$，$AC=BC$，$AE=DE$"
            ],
            [
              2,
              "$\\therefore\\angle ADE=45^\\circ$"
            ]
          ]
        },
        {
          "q": "$B$、$D$、$E$ 三点共线",
          "m": "$\\angle ADB$ 与 $\\angle ADE$ 互为邻补角，可得 $\\angle ADB=180^\\circ-45^\\circ=135^\\circ$。",
          "at": [
            [
              2,
              "$\\because B$、$D$、$E$ 三点共线"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求线段 $BD$、$CE$ 之间的数量关系",
          "m": "连结 $CE$，证明 $\\triangle ABD\\sim\\triangle ACE$，用相似比得出 $BD$ 与 $CE$ 的倍数关系。"
        },
        {
          "goal": true,
          "q": "求 $\\angle BEC$ 的度数",
          "m": "由相似得 $\\angle AEC=\\angle ADB=135^\\circ$，再减去 $\\angle AED=90^\\circ$。"
        }
      ],
      "idea": "连结 $CE$，两个等腰直角三角形共用顶点 $A$，先证 $\\triangle ABD\\sim\\triangle ACE$ 得到 $BD=\\sqrt{2}CE$；再由相似对应角相等得 $\\angle AEC=\\angle ADB=135^\\circ$，减去 $\\angle AED=90^\\circ$ 就求出 $\\angle BEC$。",
      "steps": [
        {
          "title": "（1）连结 $CE$，证 $\\triangle ABD\\sim\\triangle ACE$，求数量关系",
          "work": [
            "连结 $CE$（图中红色虚线）",
            "$\\because\\triangle ABC$ 和 $\\triangle ADE$ 均为等腰直角三角形，$\\angle ACB=\\angle AED=90^\\circ$，$AC=BC$，$AE=DE$",
            "$\\therefore\\angle BAC=\\angle DAE=45^\\circ$（等腰直角三角形的两个锐角都是 $45^\\circ$）",
            "$AB=\\sqrt{AC^2+BC^2}=\\sqrt{2}AC$，$AD=\\sqrt{AE^2+DE^2}=\\sqrt{2}AE$（勾股定理）",
            "$\\therefore\\dfrac{AB}{AC}=\\dfrac{AD}{AE}=\\sqrt{2}$",
            "$\\because\\angle BAD=\\angle BAC-\\angle DAC=45^\\circ-\\angle DAC$，$\\angle CAE=\\angle DAE-\\angle DAC=45^\\circ-\\angle DAC$",
            "$\\therefore\\angle BAD=\\angle CAE$",
            "$\\therefore\\triangle ABD\\sim\\triangle ACE$（两边成比例且夹角相等的两个三角形相似，图中蓝色与橙色区域）",
            "$\\therefore\\dfrac{BD}{CE}=\\dfrac{AB}{AC}=\\sqrt{2}$（相似三角形的对应边成比例）",
            "$\\therefore BD=\\sqrt{2}CE$"
          ],
          "why": "原图没有画线段 $CE$，连结 $CE$ 后，$BD$ 所在的 $\\triangle ABD$ 与 $CE$ 所在的 $\\triangle ACE$ 正好共用顶点 $A$，形成手拉手相似。"
        },
        {
          "title": "（2）利用相似对应角相等求 $\\angle BEC$",
          "work": [
            "$\\because\\triangle ABD\\sim\\triangle ACE$（第（1）问已证）",
            "$\\therefore\\angle AEC=\\angle ADB$（相似三角形的对应角相等）",
            "$\\because\\triangle ADE$ 是等腰直角三角形，$\\angle AED=90^\\circ$，$AE=DE$",
            "$\\therefore\\angle ADE=45^\\circ$（等腰直角三角形的两个锐角都是 $45^\\circ$）",
            "$\\because B$、$D$、$E$ 三点共线",
            "$\\therefore\\angle ADB=180^\\circ-\\angle ADE=180^\\circ-45^\\circ=135^\\circ$（邻补角互补）",
            "$\\therefore\\angle AEC=135^\\circ$（等量代换）",
            "$\\because$ 射线 $ED$ 在 $\\angle AEC$ 内部（点 $A$ 与点 $C$ 分别在直线 $BE$ 的两侧）",
            "$\\therefore\\angle BEC=\\angle DEC=\\angle AEC-\\angle AED=135^\\circ-90^\\circ=45^\\circ$（图中绿色角弧标出）"
          ],
          "why": "要求 $\\angle BEC$，把点 $E$ 处的 $\\angle AEC$ 拆成 $\\angle AED$ 和 $\\angle DEC$，其中 $\\angle AED$ 是已知的 $90^\\circ$，$\\angle AEC$ 由上一步的相似转化成好算的 $\\angle ADB$。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore\\angle BEC=\\angle DEC=\\angle AEC-\\angle AED=135^\\circ-90^\\circ=45^\\circ$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 323.88\"><polygon points=\"269.59,54.29 54.29,269.59 192.68,219.22\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"269.59,54.29 269.59,269.59 313.6,175.21\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"269.59,54.29 54.29,269.59 269.59,269.59\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"269.59,54.29 192.68,219.22 313.6,175.21\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"54.29\" y1=\"269.59\" x2=\"192.68\" y2=\"219.22\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"269.59\" y1=\"269.59\" x2=\"313.6\" y2=\"175.21\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"260.59,269.59 260.59,260.59 269.59,260.59\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"310.52,166.75 302.06,169.83 305.14,178.29\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M303.45,196.96 A24,24 0 0,1 291.05,183.42\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"269.59\" cy=\"54.29\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"264.59\" y=\"45.29\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"54.29\" cy=\"269.59\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"39.29\" y=\"282.59\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"269.59\" cy=\"269.59\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"275.59\" y=\"283.59\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"192.68\" cy=\"219.22\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"182.68\" y=\"210.22\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"313.6\" cy=\"175.21\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"321.6\" y=\"179.21\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"269.59\" cy=\"191.23\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"253.5\" y=\"212\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><text x=\"276\" y=\"206\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#16a34a\">45°</text></svg>",
          "caption": "连结 $CE$ 构造手拉手相似 $\\triangle ABD\\sim\\triangle ACE$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助线 $CE$"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "$\\triangle ABD$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\triangle ACE$，与 $\\triangle ABD$ 相似（相似比 $\\sqrt{2}$）"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "所求角 $\\angle BEC=45^\\circ$"
            }
          ]
        }
      ],
      "pitfalls": [
        "把相似比方向弄反，写成 $CE=\\sqrt{2}BD$。斜边 $AB$、$AD$ 都在 $\\triangle ABD$ 里，所以 $\\triangle ABD$ 的边 $BD$ 更长，$BD=\\sqrt{2}CE$。",
        "证 $\\angle BAD=\\angle CAE$ 时没有说明两角都是 $45^\\circ$ 减去同一个 $\\angle DAC$，在解答题里容易被扣过程分。"
      ],
      "summary": "两个共顶点的等腰直角三角形，连结对应端点证手拉手相似，相似比为 $\\sqrt{2}$，对应角相等可直接转化角度。"
    },
    "21": {
      "answer": "（1）证明见解析；（2）$ED=6$",
      "knowledge": [
        {
          "name": "一线三等角相似模型",
          "content": "一条直线上出现三个相等的角（本题为 $\\angle A=\\angle CED=\\angle B$），利用三角形外角等于不相邻两内角之和，可推出另外两对角相等，从而证出左右两个三角形相似。"
        },
        {
          "name": "相似三角形的传递性与对应边成比例",
          "content": "如果两个三角形分别与同一个三角形相似，那么这两个三角形也互相相似；写出对应顶点顺序后，利用对应边成比例可列出线段长度方程。"
        }
      ],
      "keys": [
        {
          "q": "$E$ 为 $AB$ 上一点",
          "m": "$\\angle CEB$ 是 $\\triangle ACE$ 的外角，同时被射线 $ED$ 分成 $\\angle CED$ 和 $\\angle DEB$。",
          "at": [
            [
              1,
              "$\\because\\angle CEB$ 是 $\\triangle ACE$ 的外角"
            ]
          ]
        },
        {
          "q": "$\\angle A = \\angle CED = \\angle B$",
          "m": "“一线三等角”条件：用 $\\angle A=\\angle CED$ 推出 $\\angle ACE=\\angle DEB$，再配 $\\angle A=\\angle B$ 证相似。",
          "at": [
            [
              1,
              "$\\because\\angle A=\\angle CED$"
            ],
            [
              1,
              "$\\angle A=\\angle B$"
            ],
            [
              2,
              "$\\angle CED=\\angle B$"
            ]
          ]
        },
        {
          "q": "$CE$ 平分 $\\angle ACD$",
          "m": "得到 $\\angle DCE=\\angle ACE$，从而把第（1）问的 $\\angle ACE=\\angle DEB$ 传给 $\\angle DCE$。",
          "at": [
            [
              2,
              "$\\because CE$ 平分 $\\angle ACD$"
            ]
          ]
        },
        {
          "q": "$CD = 9$，$BD = 4$",
          "m": "这两条边分别在 $\\triangle CED$ 和 $\\triangle EBD$ 中，代入比例式就能求出 $ED$。",
          "at": [
            [
              2,
              "$ED^2=9\\times4=36$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求证：$\\triangle CAE \\sim \\triangle EBD$",
          "m": "用外角推出第二对等角，按“两角分别相等”证明。"
        },
        {
          "goal": true,
          "q": "求 $ED$ 的长",
          "m": "证出 $\\triangle CED\\sim\\triangle EBD$，用 $ED^2=CD\\cdot BD$ 计算。"
        }
      ],
      "idea": "第（1）问用三角形外角定理把 $\\angle CEB$ 写成两种和，消去等角得 $\\angle ACE=\\angle DEB$，再配 $\\angle A=\\angle B$ 证相似；第（2）问把角平分线得到的 $\\angle DCE=\\angle ACE$ 与第（1）问接起来，得 $\\angle DCE=\\angle DEB$，证 $\\triangle CED\\sim\\triangle EBD$ 求出 $ED$。",
      "steps": [
        {
          "title": "（1）证明 $\\triangle CAE\\sim\\triangle EBD$",
          "work": [
            "证明：$\\because\\angle CEB$ 是 $\\triangle ACE$ 的外角",
            "$\\therefore\\angle CEB=\\angle A+\\angle ACE$（三角形的一个外角等于与它不相邻的两个内角的和）",
            "又 $\\because\\angle CEB=\\angle CED+\\angle DEB$",
            "$\\therefore\\angle A+\\angle ACE=\\angle CED+\\angle DEB$（等量代换）",
            "$\\because\\angle A=\\angle CED$",
            "$\\therefore\\angle ACE=\\angle DEB$（等式两边同时减去相等的角）",
            "在 $\\triangle CAE$ 和 $\\triangle EBD$ 中：",
            "$\\angle ACE=\\angle DEB$，$\\angle A=\\angle B$（已知，图中红色单弧标出）",
            "$\\therefore\\triangle CAE\\sim\\triangle EBD$（两角分别相等的两个三角形相似）"
          ],
          "why": "看见一条边 $AB$ 上有三个相等的角，就用外角 $\\angle CEB$ 作桥梁，把左侧的 $\\angle ACE$ 和右侧的 $\\angle DEB$ 联系起来。"
        },
        {
          "title": "（2）证 $\\triangle CED\\sim\\triangle EBD$，求 $ED$ 的长",
          "work": [
            "$\\because CE$ 平分 $\\angle ACD$",
            "$\\therefore\\angle DCE=\\angle ACE$（角平分线的定义）",
            "又 $\\because\\angle ACE=\\angle DEB$（第（1）问已证）",
            "$\\therefore\\angle DCE=\\angle DEB$（等量代换，图中绿色双弧标出）",
            "在 $\\triangle CED$（图中橙色区域）和 $\\triangle EBD$（图中蓝色区域）中：",
            "$\\angle DCE=\\angle DEB$，$\\angle CED=\\angle B$（已知）",
            "$\\therefore\\triangle CED\\sim\\triangle EBD$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{CD}{ED}=\\dfrac{ED}{BD}$（相似三角形的对应边成比例）",
            "$ED^2=CD\\cdot BD$（交叉相乘）",
            "$ED^2=9\\times4=36$（代入 $CD=9$，$BD=4$）",
            "$\\therefore ED=6$（$ED>0$，负值舍去）"
          ],
          "why": "题目只给了 $CD=9$ 和 $BD=4$，要求 $ED$，而 $CD$、$ED$ 在 $\\triangle CED$ 中，$ED$、$BD$ 在 $\\triangle EBD$ 中，直接证这两个三角形相似最简洁。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$\\therefore ED=6$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 390 320.78\"><polygon points=\"192.97,48.42 192.97,268.29 294.44,200.64\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"192.97,268.29 339.54,268.29 294.44,200.64\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"46.39,268.29 339.54,268.29 192.97,48.42\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"192.97\" y1=\"48.42\" x2=\"192.97\" y2=\"268.29\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"192.97\" y1=\"268.29\" x2=\"294.44\" y2=\"200.64\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M58.6,249.98 A22,22 0 0,1 68.39,268.29\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M192.97,246.29 A22,22 0 0,1 211.27,256.08\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M317.54,268.29 A22,22 0 0,1 327.34,249.98\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M192.97,74.42 A26,26 0 0,1 178.55,70.06\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M192.97,78.42 A30,30 0 0,1 176.33,73.39\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M207.39,70.06 A26,26 0 0,1 192.97,74.42\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M209.61,73.39 A30,30 0 0,1 192.97,78.42\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M214.6,253.87 A26,26 0 0,1 218.97,268.29\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M217.93,251.65 A30,30 0 0,1 222.97,268.29\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"46.39\" cy=\"268.29\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"31.39\" y=\"280.29\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"339.54\" cy=\"268.29\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"346.54\" y=\"280.29\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"192.97\" cy=\"48.42\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"187.97\" y=\"39.42\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"192.97\" cy=\"268.29\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"187.97\" y=\"286.29\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"294.44\" cy=\"200.64\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"303.44\" y=\"197.64\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><text x=\"251.71\" y=\"120.53\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#f59e0b\">9</text><text x=\"324.99\" y=\"232.46\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">4</text></svg>",
          "caption": "标出三组相等角及第（2）问的相似三角形 $\\triangle CED\\sim\\triangle EBD$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "mark",
              "label": "已知相等角：$\\angle A=\\angle CED=\\angle B$"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "推导相等角：$\\angle ACE=\\angle DCE=\\angle DEB$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\triangle CED$（$CD=9$）"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "$\\triangle EBD$（$BD=4$），与 $\\triangle CED$ 相似"
            }
          ]
        }
      ],
      "pitfalls": [
        "写 $\\triangle CED\\sim\\triangle EBD$ 的对应边时把顶点顺序弄错，导致写不出 $ED^2=CD\\cdot BD$。核对方法：$C$ 对 $E$（绿色双弧）、$E$ 对 $B$（红色单弧）、$D$ 对 $D$（第三角），所以 $CD$ 对 $ED$、$ED$ 对 $BD$。"
      ],
      "summary": "一线三等角遇到角平分线，中间的三角形也会与两侧的三角形相似，找准对应顶点就能列出 $ED^2=CD\\cdot BD$。"
    },
    "22": {
      "answer": "（1）$(-5,-1)$；（2）$A_2(-4,-2)$、$B_2(-2,-6)$，顺次连接 $O$、$A_2$、$B_2$ 即得 $\\triangle OA_2B_2$；（3）$(2a,2b)$",
      "knowledge": [
        {
          "name": "位似中心的确定方法",
          "content": "位似图形的每组对应顶点所在的直线都相交于同一点，这个交点就是位似中心。在方格纸里找位似中心时，至少连接两组对应顶点并延长，看这些直线的交点在哪里，再用第三组验证。"
        },
        {
          "name": "以原点为位似中心的坐标变化规律",
          "content": "在平面直角坐标系中，以原点 $O$ 为位似中心、相似比为 $k$ 作位似图形：新图形与原图形在原点同侧时，对应点坐标为 $(kx,ky)$；在原点异侧时，对应点坐标为 $(-kx,-ky)$。"
        }
      ],
      "keys": [
        {
          "q": "$O(0, 0)$，$A(-2, -1)$，$B(-1, -3)$",
          "m": "原三角形三个顶点的坐标，第（1）问用来连对应点找交点，第（2）问把横、纵坐标都乘 $2$。",
          "at": [
            [
              1,
              "$O(0,0)$，$A(-2,-1)$，$B(-1,-3)$"
            ],
            [
              2,
              "由 $A(-2,-1)$"
            ]
          ]
        },
        {
          "q": "$\\triangle O_{1}A_{1}B_{1}$ 的顶点坐标为 $O_{1}(5, 1)$，$A_{1}(1, -1)$，$B_{1}(3, -5)$",
          "src": "题图",
          "m": "从方格纸数出对应顶点的坐标，再作直线 $O_1O$、$A_1A$、$B_1B$ 求交点。",
          "at": [
            [
              1,
              "从题图方格纸中读出 $O_1(5,1)$，$A_1(1,-1)$，$B_1(3,-5)$"
            ]
          ]
        },
        {
          "q": "关于点 $P$ 为位似中心",
          "m": "所有对应顶点的连线一定都经过点 $P$。",
          "at": [
            [
              1,
              "连接 $O_1O$、$A_1A$、$B_1B$ 并延长"
            ]
          ]
        },
        {
          "q": "以原点 $O$ 为位似中心，在位似中心的同侧",
          "m": "因为是“同侧”，坐标乘的是正数 $+2$，不是 $-2$。",
          "at": [
            [
              2,
              "在原点 $O$ 的同侧"
            ],
            [
              3,
              "同侧且位似比为 $2:1$"
            ]
          ]
        },
        {
          "q": "位似比为 $2 : 1$",
          "m": "新图形 $\\triangle OA_2B_2$ 是原图形 $\\triangle OAB$ 的 $2$ 倍，横、纵坐标都乘 $2$。",
          "at": [
            [
              2,
              "位似比为 $2:1$，横、纵坐标都乘 $2$"
            ]
          ]
        },
        {
          "q": "内部一点 $M$ 的坐标为 $(a, b)$",
          "m": "图形上及内部所有点都遵循相同的坐标变换规律，横、纵坐标同时乘 $2$。",
          "at": [
            [
              3,
              "已知点 $M$ 的坐标为 $(a,b)$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "写出点 $P$ 的坐标",
          "m": "找出对应顶点连线的公共交点并读出坐标。"
        },
        {
          "goal": true,
          "q": "对应点 $M_{2}$ 的坐标",
          "m": "把 $(a,b)$ 按同侧放大 $2$ 倍写出新坐标。"
        }
      ],
      "idea": "第（1）问连接对应顶点 $O_1O$、$A_1A$、$B_1B$ 并延长，交点就是位似中心 $P$；第（2）（3）问利用“原点为位似中心、同侧放大 $2$ 倍，横纵坐标都乘 $2$”直接写出各点坐标并画图。",
      "steps": [
        {
          "title": "（1）作对应点连线，确定位似中心 $P$ 的坐标",
          "work": [
            "已知 $O(0,0)$，$A(-2,-1)$，$B(-1,-3)$；从题图方格纸中读出 $O_1(5,1)$，$A_1(1,-1)$，$B_1(3,-5)$",
            "分别连接 $O_1O$、$A_1A$、$B_1B$ 并延长（图中红色虚线）",
            "看直线 $A_1A$：点 $A_1(1,-1)$ 和点 $A(-2,-1)$ 纵坐标都是 $-1$，直线 $A_1A$ 是水平直线 $y=-1$",
            "看直线 $O_1O$：从 $O_1(5,1)$ 到 $O(0,0)$ 向左 $5$ 格、向下 $1$ 格，再向左 $5$ 格、向下 $1$ 格到达 $(-5,-1)$",
            "验证直线 $B_1B$：从 $B_1(3,-5)$ 到 $B(-1,-3)$ 向左 $4$ 格、向上 $2$ 格，再向左 $4$ 格、向上 $2$ 格也恰好到达 $(-5,-1)$",
            "$\\therefore$ 三条直线交于一点，位似中心 $P$ 的坐标为 $(-5,-1)$"
          ],
          "why": "利用网格走格子的规律往回延长，不用列解析式也能精准找到交点 $(-5,-1)$，并且三条直线都经过点 $P(-5,-1)$，保证不会画偏。"
        },
        {
          "title": "（2）算对应顶点坐标并画出 $\\triangle OA_2B_2$",
          "work": [
            "以原点 $O$ 为位似中心，在原点 $O$ 的同侧作位似图形，位似比为 $2:1$，横、纵坐标都乘 $2$",
            "点 $O(0,0)$ 仍在原点 $(0,0)$",
            "由 $A(-2,-1)$ 得 $A_2(2\\times(-2),\\ 2\\times(-1))$，即 $A_2(-4,-2)$",
            "由 $B(-1,-3)$ 得 $B_2(2\\times(-1),\\ 2\\times(-3))$，即 $B_2(-2,-6)$",
            "在方格纸中描出点 $A_2(-4,-2)$ 和点 $B_2(-2,-6)$，顺次连接 $O$、$A_2$、$B_2$，得到 $\\triangle OA_2B_2$（图中蓝色虚线三角形）"
          ],
          "why": "同侧位似时，新图形和原图形都在第三象限，横、纵坐标符号都不变，只需数值翻倍。"
        },
        {
          "title": "（3）写出对应点 $M_2$ 的坐标",
          "work": [
            "已知点 $M$ 的坐标为 $(a,b)$",
            "$\\because$ 以原点 $O$ 为位似中心、同侧且位似比为 $2:1$",
            "$\\therefore$ 对应点 $M_2$ 的坐标为 $(2a,2b)$"
          ],
          "why": "位似变换对图形内部每个点的作用规律与对顶点完全相同。"
        }
      ],
      "crux": 1,
      "end": [
        3,
        "$\\therefore$ 对应点 $M_2$ 的坐标为 $(2a,2b)$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 430 352\"><polygon points=\"215,116 95,176 155,296\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><line x1=\"35\" y1=\"326\" x2=\"35\" y2=\"26\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"65\" y1=\"326\" x2=\"65\" y2=\"26\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"95\" y1=\"326\" x2=\"95\" y2=\"26\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"125\" y1=\"326\" x2=\"125\" y2=\"26\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"155\" y1=\"326\" x2=\"155\" y2=\"26\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"185\" y1=\"326\" x2=\"185\" y2=\"26\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"215\" y1=\"326\" x2=\"215\" y2=\"26\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"245\" y1=\"326\" x2=\"245\" y2=\"26\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"275\" y1=\"326\" x2=\"275\" y2=\"26\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"305\" y1=\"326\" x2=\"305\" y2=\"26\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"335\" y1=\"326\" x2=\"335\" y2=\"26\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"365\" y1=\"326\" x2=\"365\" y2=\"26\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"395\" y1=\"326\" x2=\"395\" y2=\"26\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"35\" y1=\"326\" x2=\"395\" y2=\"326\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"35\" y1=\"296\" x2=\"395\" y2=\"296\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"35\" y1=\"266\" x2=\"395\" y2=\"266\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"35\" y1=\"236\" x2=\"395\" y2=\"236\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"35\" y1=\"206\" x2=\"395\" y2=\"206\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"35\" y1=\"176\" x2=\"395\" y2=\"176\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"35\" y1=\"146\" x2=\"395\" y2=\"146\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"35\" y1=\"116\" x2=\"395\" y2=\"116\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"35\" y1=\"86\" x2=\"395\" y2=\"86\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"35\" y1=\"56\" x2=\"395\" y2=\"56\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"35\" y1=\"26\" x2=\"395\" y2=\"26\" stroke=\"#d1d5db\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"20\" y1=\"116\" x2=\"410\" y2=\"116\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"215\" y1=\"332\" x2=\"215\" y2=\"20\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M410,116 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M215,20 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polygon points=\"215,116 155,146 185,206\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"365,86 245,146 305,266\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"65\" y1=\"146\" x2=\"365\" y2=\"86\" stroke=\"#e11d48\" stroke-width=\"1.5\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"65\" y1=\"146\" x2=\"245\" y2=\"146\" stroke=\"#e11d48\" stroke-width=\"1.5\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"65\" y1=\"146\" x2=\"305\" y2=\"266\" stroke=\"#e11d48\" stroke-width=\"1.5\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"215,116 95,176 155,296\" stroke=\"#2563eb\" stroke-width=\"2\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"406\" y=\"134\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"223\" y=\"26\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><circle cx=\"215\" cy=\"116\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"201\" y=\"111\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"155\" cy=\"146\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"142\" y=\"169\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"185\" cy=\"206\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"160\" y=\"219\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"365\" cy=\"86\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"371\" y=\"80\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O<tspan font-size=\"11\" dy=\"4\">1</tspan><tspan dy=\"-4\"></tspan></text><circle cx=\"245\" cy=\"146\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"223\" y=\"162\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A<tspan font-size=\"11\" dy=\"4\">1</tspan><tspan dy=\"-4\"></tspan></text><circle cx=\"305\" cy=\"266\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"311\" y=\"278\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B<tspan font-size=\"11\" dy=\"4\">1</tspan><tspan dy=\"-4\"></tspan></text><circle cx=\"65\" cy=\"146\" r=\"3.2\" fill=\"#e11d48\"/><text x=\"36\" y=\"134\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"12\" fill=\"#e11d48\">P(-5, -1)</text><circle cx=\"95\" cy=\"176\" r=\"2.8\" fill=\"#2563eb\"/><text x=\"73\" y=\"182\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">A<tspan font-size=\"11\" dy=\"4\">2</tspan><tspan dy=\"-4\"></tspan></text><circle cx=\"155\" cy=\"296\" r=\"2.8\" fill=\"#2563eb\"/><text x=\"133\" y=\"308\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">B<tspan font-size=\"11\" dy=\"4\">2</tspan><tspan dy=\"-4\"></tspan></text></svg>",
          "caption": "第（1）问找位似中心 $P(-5,-1)$ 与第（2）问画 $\\triangle OA_2B_2$",
          "legend": [
            {
              "color": "#1f2937",
              "style": "solid",
              "label": "原图中的 $\\triangle OAB$ 与 $\\triangle O_1A_1B_1$"
            },
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "对应顶点连线 $O_1O$、$A_1A$、$B_1B$，交于位似中心 $P(-5,-1)$"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "新画的同侧位似三角形 $\\triangle OA_2B_2$（蓝色填充）"
            }
          ]
        }
      ],
      "pitfalls": [
        "第（2）问漏看“在位似中心的同侧”，把三角形画到了第一象限（坐标乘了 $-2$），不符合题目要求。",
        "第（1）问只画两条线就读坐标，容易看错半格；一定把第三条线 $B_1B$ 也连上去验交点。"
      ],
      "summary": "方格纸位似题：找位似中心就把对应顶点连线延长求交点；以原点为位似中心画图时，同侧坐标乘正比、异侧乘负比。"
    },
    "23": {
      "answer": "（1）① $y=x^2-2x-3$；② 最小值为 $-4$；（2）$k\\ge2$",
      "knowledge": [
        {
          "name": "二次函数的对称轴与最值",
          "content": "二次函数 $y=ax^2+bx+c$（$a\\ne0$）的对称轴是直线 $x=-\\dfrac{b}{2a}$。当 $a>0$ 时抛物线开口向上，在对称轴处取得最小值，配方成 $y=a(x-h)^2+m$ 后最小值就是 $m$。"
        },
        {
          "name": "二次函数的增减性与对称轴的位置",
          "content": "当 $a>0$ 时，在对称轴左侧（$x\\le -\\dfrac{b}{2a}$），$y$ 随 $x$ 的增大而减小；在对称轴右侧（$x\\ge -\\dfrac{b}{2a}$），$y$ 随 $x$ 的增大而增大。若要求在 $x\\le m$ 时 $y$ 随 $x$ 增大而减小，则必须让 $x\\le m$ 全部落在对称轴左侧，即 $-\\dfrac{b}{2a}\\ge m$。"
        }
      ],
      "keys": [
        {
          "q": "$y = x^{2} - kx + k - 5$",
          "m": "二次项系数 $a=1>0$（开口向上），一次项系数 $b=-k$，对称轴为直线 $x=\\dfrac{k}{2}$。",
          "at": [
            [
              1,
              "在 $y=x^2-kx+k-5$ 中，$a=1$，$b=-k$"
            ],
            [
              3,
              "$\\because a=1>0$，抛物线开口向上，对称轴为直线 $x=\\dfrac{k}{2}$"
            ]
          ]
        },
        {
          "q": "对称轴为直线 $x = 1$",
          "m": "令 $\\dfrac{k}{2}=1$ 就能求出 $k$。",
          "at": [
            [
              1,
              "$\\therefore\\dfrac{k}{2}=1$"
            ]
          ]
        },
        {
          "q": "当 $x \\le 1$ 时，$y$ 随 $x$ 增大而减小",
          "m": "开口向上时，$y$ 在对称轴左侧随 $x$ 增大而减小，所以直线 $x=1$ 必须在对称轴 $x=\\dfrac{k}{2}$ 的左侧或与之重合。",
          "at": [
            [
              3,
              "要使当 $x\\le1$ 时 $y$ 随 $x$ 的增大而减小"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求二次函数的表达式",
          "m": "求出 $k$ 后代回原式化简。"
        },
        {
          "goal": true,
          "q": "二次函数的最小值",
          "m": "把表达式配方成顶点式，读出顶点纵坐标。"
        },
        {
          "goal": true,
          "q": "求 $k$ 的取值范围",
          "m": "由对称轴位置列不等式 $\\dfrac{k}{2}\\ge1$ 求解。"
        }
      ],
      "idea": "先算出含 $k$ 的对称轴 $x=\\dfrac{k}{2}$；第（1）问由 $\\dfrac{k}{2}=1$ 求出 $k$ 并配方求最小值；第（2）问结合开口向上的抛物线图象，让 $x\\le1$ 落在对称轴左侧，列不等式 $\\dfrac{k}{2}\\ge1$ 解出 $k$。",
      "steps": [
        {
          "title": "（1）① 由对称轴求 $k$ 和函数表达式",
          "work": [
            "在 $y=x^2-kx+k-5$ 中，$a=1$，$b=-k$",
            "对称轴为直线 $x=-\\dfrac{b}{2a}=-\\dfrac{-k}{2\\times1}=\\dfrac{k}{2}$",
            "$\\because$ 对称轴为直线 $x=1$",
            "$\\therefore\\dfrac{k}{2}=1$",
            "$k=2$（两边都乘 $2$）",
            "把 $k=2$ 代入 $y=x^2-kx+k-5$，得 $y=x^2-2x+2-5=x^2-2x-3$"
          ],
          "why": "函数表达式里只有参数 $k$ 未知，用对称轴公式列一个一次方程就能解出 $k$。"
        },
        {
          "title": "（1）② 配方求最小值",
          "work": [
            "$y=x^2-2x-3=x^2-2x+1-1-3=(x-1)^2-4$（加 $1$ 再减 $1$ 配方）",
            "$\\because a=1>0$，抛物线开口向上",
            "$\\therefore$ 当 $x=1$ 时，二次函数取得最小值 $-4$"
          ],
          "why": "二次项系数是正数，抛物线开口向上，最低点就是顶点。"
        },
        {
          "title": "（2）由增减性确定对称轴的位置，求 $k$ 的取值范围",
          "work": [
            "$\\because a=1>0$，抛物线开口向上，对称轴为直线 $x=\\dfrac{k}{2}$（图中红色虚线）",
            "$\\therefore$ 当 $x\\le\\dfrac{k}{2}$ 时，$y$ 随 $x$ 的增大而减小",
            "要使当 $x\\le1$ 时 $y$ 随 $x$ 的增大而减小，直线 $x=1$（图中蓝色虚线）必须在对称轴的左侧或与对称轴重合（此时图中绿色部分全程下降）",
            "$\\therefore\\dfrac{k}{2}\\ge1$",
            "$\\therefore k\\ge2$（两边都乘 $2$）"
          ],
          "why": "画个草图就能看明白：只有对称轴在 $1$ 或 $1$ 的右边，整个 $x\\le1$ 的部分才都在对称轴左边，不会越过顶点开始上升。"
        }
      ],
      "crux": 3,
      "end": [
        3,
        "$\\therefore k\\ge2$"
      ],
      "check": "第（2）问取边界值 $k=2$ 检验：此时对称轴是 $x=1$，$x\\le1$ 时正好是整个左侧下降支，成立，所以必须带等号；再取 $k=0$（小于 $2$），对称轴是 $x=0$，在 $0\\le x\\le1$ 这一段 $y$ 随 $x$ 增大而增大，不满足题意，说明 $k\\ge2$ 方向和等号都正确。",
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 431.03\"><line x1=\"22\" y1=\"165.03\" x2=\"388\" y2=\"165.03\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"144\" y1=\"409.03\" x2=\"144\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M388,165.03 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M144,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"104.03,9.27 105.59,18.37 107.14,27.35 108.69,36.22 110.24,44.97 111.79,53.61 113.34,62.13 114.89,70.54 116.44,78.83 118,87.01 119.55,95.08 121.1,103.03 122.65,110.87 124.2,118.59 125.75,126.2 127.3,133.69 128.86,141.07 130.41,148.34 131.96,155.49 133.51,162.52 135.06,169.45 136.61,176.25 138.16,182.95 139.71,189.52 141.27,195.99 142.82,202.34 144.37,208.57 145.92,214.69 147.47,220.7 149.02,226.59 150.57,232.37 152.12,238.03 153.68,243.58 155.23,249.02 156.78,254.34 158.33,259.54 159.88,264.63 161.43,269.61 162.98,274.47 164.53,279.22 166.09,283.85 167.64,288.37 169.19,292.78 170.74,297.07 172.29,301.24 173.84,305.3 175.39,309.25 176.95,313.08 178.5,316.8 180.05,320.41 181.6,323.9 183.15,327.27 184.7,330.53 186.25,333.68 187.8,336.71 189.36,339.63 190.91,342.43 192.46,345.12 194.01,347.69 195.56,350.15 197.11,352.5 198.66,354.73 200.21,356.85 201.77,358.85 203.32,360.74 204.87,362.51 206.42,364.17 207.97,365.71 209.52,367.14 211.07,368.46 212.63,369.66 214.18,370.75 215.73,371.72 217.28,372.58 218.83,373.32 220.38,373.95 221.93,374.46 223.48,374.86 225.04,375.15 226.59,375.32 228.14,375.38 229.69,375.32 231.24,375.15 232.79,374.86 234.34,374.46 235.89,373.95 237.45,373.32 239,372.58 240.55,371.72 242.1,370.75 243.65,369.66 245.2,368.46 246.75,367.14 248.3,365.71 249.86,364.17 251.41,362.51 252.96,360.74 254.51,358.85 256.06,356.85 257.61,354.73 259.16,352.5 260.72,350.15 262.27,347.69 263.82,345.12 265.37,342.43 266.92,339.63 268.47,336.71 270.02,333.68 271.57,330.53 273.13,327.27 274.68,323.9 276.23,320.41 277.78,316.8 279.33,313.08 280.88,309.25 282.43,305.3 283.98,301.24 285.54,297.07 287.09,292.78 288.64,288.37 290.19,283.85 291.74,279.22 293.29,274.47 294.84,269.61 296.39,264.63 297.95,259.54 299.5,254.34 301.05,249.02 302.6,243.58 304.15,238.03 305.7,232.37 307.25,226.59 308.81,220.7 310.36,214.69 311.91,208.57 313.46,202.34 315.01,195.99 316.56,189.52 318.11,182.95 319.66,176.25 321.22,169.45 322.77,162.52 324.32,155.49 325.87,148.34 327.42,141.07 328.97,133.69 330.52,126.2 332.07,118.59 333.63,110.87 335.18,103.03 336.73,95.08 338.28,87.01 339.83,78.83 341.38,70.54 342.93,62.13 344.48,53.61 346.04,44.97 347.59,36.22 349.14,27.35 350.69,18.37 352.24,9.27\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"104.03,9.27 104.55,12.29 105.06,15.3 105.57,18.29 106.09,21.27 106.6,24.24 107.11,27.2 107.62,30.14 108.14,33.07 108.65,35.99 109.16,38.9 109.67,41.79 110.19,44.67 110.7,47.54 111.21,50.4 111.73,53.24 112.24,56.07 112.75,58.89 113.26,61.7 113.78,64.49 114.29,67.28 114.8,70.04 115.31,72.8 115.83,75.54 116.34,78.28 116.85,80.99 117.37,83.7 117.88,86.39 118.39,89.08 118.9,91.74 119.42,94.4 119.93,97.04 120.44,99.68 120.95,102.29 121.47,104.9 121.98,107.5 122.49,110.08 123,112.65 123.52,115.2 124.03,117.75 124.54,120.28 125.06,122.8 125.57,125.3 126.08,127.8 126.59,130.28 127.11,132.75 127.62,135.2 128.13,137.65 128.64,140.08 129.16,142.5 129.67,144.9 130.18,147.3 130.7,149.68 131.21,152.05 131.72,154.4 132.23,156.75 132.75,159.08 133.26,161.4 133.77,163.7 134.28,166 134.8,168.28 135.31,170.55 135.82,172.81 136.34,175.05 136.85,177.28 137.36,179.5 137.87,181.71 138.39,183.9 138.9,186.08 139.41,188.25 139.92,190.41 140.44,192.55 140.95,194.68 141.46,196.8 141.98,198.91 142.49,201 143,203.08 143.51,205.15 144.03,207.21 144.54,209.25 145.05,211.28 145.56,213.3 146.08,215.31 146.59,217.3 147.1,219.28 147.62,221.25 148.13,223.21 148.64,225.15 149.15,227.09 149.67,229 150.18,230.91 150.69,232.81 151.2,234.69 151.72,236.56 152.23,238.41 152.74,240.26 153.26,242.09 153.77,243.91 154.28,245.71 154.79,247.51 155.31,249.29 155.82,251.06 156.33,252.81 156.84,254.56 157.36,256.29 157.87,258.01 158.38,259.72 158.9,261.41 159.41,263.09 159.92,264.76 160.43,266.42 160.95,268.06 161.46,269.69 161.97,271.31 162.48,272.92 163,274.51 163.51,276.09 164.02,277.66 164.53,279.22 165.05,280.76 165.56,282.3 166.07,283.81 166.59,285.32 167.1,286.81 167.61,288.3 168.12,289.77 168.64,291.22 169.15,292.67 169.66,294.1 170.17,295.52 170.69,296.92 171.2,298.32 171.71,299.7 172.23,301.07 172.74,302.43 173.25,303.77 173.76,305.1 174.28,306.42 174.79,307.73 175.3,309.02 175.81,310.3 176.33,311.57 176.84,312.83 177.35,314.07 177.87,315.3 178.38,316.52 178.89,317.73 179.4,318.92 179.92,320.11 180.43,321.27 180.94,322.43 181.45,323.58 181.97,324.71 182.48,325.83 182.99,326.93 183.51,328.03 184.02,329.11 184.53,330.18 185.04,331.23 185.56,332.28 186.07,333.31\" stroke=\"#16a34a\" stroke-width=\"2.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"186.07\" y1=\"396.41\" x2=\"186.07\" y2=\"34.62\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"228.14\" y1=\"396.41\" x2=\"228.14\" y2=\"34.62\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"186.07\" y1=\"162.03\" x2=\"186.07\" y2=\"168.03\" stroke=\"#2563eb\" stroke-width=\"1.2\"/><text x=\"384\" y=\"183.03\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"152\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><circle cx=\"228.14\" cy=\"375.38\" r=\"3\" fill=\"#e11d48\"/><circle cx=\"186.07\" cy=\"333.31\" r=\"3\" fill=\"#2563eb\"/><text x=\"150\" y=\"181.03\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">O</text><text x=\"174\" y=\"181.03\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">1</text><text x=\"234.14\" y=\"59.86\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#e11d48\">对称轴 x = k/2</text><text x=\"154\" y=\"59.86\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#2563eb\">x=1</text><text x=\"30.41\" y=\"97.72\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#16a34a\">y 随 x 增大</text><text x=\"42.41\" y=\"127.17\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#16a34a\">而减小</text></svg>",
          "caption": "开口向上时，要使 $x\\le1$ 这一支下降，对称轴 $x=\\dfrac{k}{2}$ 须在直线 $x=1$ 右侧或重合",
          "legend": [
            {
              "color": "#1f2937",
              "style": "solid",
              "label": "开口向上的抛物线 $y=x^2-kx+k-5$（以 $k=4$ 为例）"
            },
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "对称轴直线 $x=\\dfrac{k}{2}$"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "分界线 $x=1$"
            },
            {
              "color": "#16a34a",
              "style": "solid",
              "label": "$x\\le1$ 对应的图象部分，$y$ 随 $x$ 增大而减小"
            }
          ]
        }
      ],
      "pitfalls": [
        "第（2）问漏掉等号，错写成 $k>2$。当 $k=2$ 时，对称轴正好是直线 $x=1$，此时 $x\\le1$ 恰好完全落在对称轴左侧，依然满足 $y$ 随 $x$ 增大而减小。",
        "算对称轴公式时漏掉 $b=-k$ 里的负号，错把对称轴算成 $x=-\\dfrac{k}{2}$。"
      ],
      "summary": "已知二次函数在 $x\\le m$（或 $x\\ge m$）上的增减性求参数范围：先看开口方向确定哪一侧下降，再画草图比对称轴与 $m$ 的左右位置，最后单独检验等号能否取到。"
    },
    "24": {
      "answer": "（1）$(5-t)\\text{cm}$，$t\\text{cm}$；（2）$t=\\dfrac{20}{9}$；（3）存在，$t=\\dfrac{20}{13}$",
      "knowledge": [
        {
          "name": "相似三角形的对应关系（“$\\sim$”号固定顺序）",
          "content": "题目写成 $\\triangle APQ\\sim\\triangle ABC$ 时，对应顶点顺序已经固定（$A$ 对 $A$，$P$ 对 $B$，$Q$ 对 $C$），直接写 $\\dfrac{AP}{AB}=\\dfrac{AQ}{AC}$ 即可，不用分类讨论。"
        },
        {
          "name": "等腰三角形的“三线合一”与作高造相似",
          "content": "在等腰三角形中，底边上的高同时平分底边。遇到动点满足两条线段相等（如 $PC=PQ$）时，常过等腰三角形的顶点向底边作垂线，既能利用垂足是底边中点，又能把垂线放进相似直角三角形里表示出各段长度。"
        }
      ],
      "keys": [
        {
          "q": "$\\angle ACB = 90^{\\circ}$，$AC = 4\\text{cm}$，$BC = 3\\text{cm}$",
          "m": "由勾股定理得斜边 $AB=5\\text{cm}$，求出 $AB$ 是表示 $AP$ 和列比例的基础。",
          "at": [
            [
              1,
              "$\\because\\angle ACB=90^\\circ$，$AC=4$ cm，$BC=3$ cm"
            ]
          ]
        },
        {
          "q": "点 $P$ 由点 $B$ 出发沿 $BA$ 方向向点 $A$ 匀速运动，速度为 $1\\text{cm/s}$",
          "m": "经过 $t$ 秒后路程 $BP=t$ cm，所以剩余段 $AP=AB-BP=(5-t)$ cm。",
          "at": [
            [
              1,
              "$BP=1\\times t=t$"
            ]
          ]
        },
        {
          "q": "点 $Q$ 由 $A$ 出发沿 $AC$ 方向向点 $C$ 匀速运动，速度为 $1\\text{cm/s}$",
          "m": "经过 $t$ 秒后 $AQ=t$ cm，剩余段 $CQ=(4-t)$ cm。",
          "at": [
            [
              1,
              "$AQ=1\\times t=t$"
            ]
          ]
        },
        {
          "q": "$0 < t < 4$",
          "m": "求出的时间 $t$ 必须检验是否满足 $0<t<4$，保证点 $P$、$Q$ 都在各自线段上。",
          "at": [
            [
              2,
              "满足 $0<t<4$"
            ],
            [
              3,
              "满足 $0<t<4$"
            ]
          ]
        },
        {
          "q": "$\\triangle APQ \\sim \\triangle ABC$",
          "m": "相似符号固定了对应顶点，直接列出 $\\dfrac{AP}{AB}=\\dfrac{AQ}{AC}$。",
          "at": [
            [
              2,
              "$\\because\\triangle APQ\\sim\\triangle ABC$"
            ]
          ]
        },
        {
          "q": "$PC = PQ$",
          "m": "$\\triangle PQC$ 是等腰三角形，过点 $P$ 作底边 $CQ$ 上的高 $PH$，由三线合一得 $CH=\\dfrac{1}{2}CQ$。",
          "at": [
            [
              3,
              "$\\because PC=PQ$，$PH\\perp CQ$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求出此时 $t$ 的值",
          "m": "用含 $t$ 的式子表示 $CH$ 和 $\\dfrac{1}{2}CQ$，列方程求 $t$ 并检验范围。"
        }
      ],
      "idea": "第（1）问先用勾股定理算出 $AB=5$ cm，再用“路程等于速度乘时间”表示 $AP$ 和 $AQ$；第（2）问按固定对应顶点列比例式求 $t$；第（3）问过点 $P$ 作 $PH\\perp AC$ 于点 $H$，用相似求出 $CH=\\dfrac{4}{5}t$，再由等腰三角形三线合一列 $CH=\\dfrac{1}{2}CQ$ 求解。",
      "steps": [
        {
          "title": "（1）求斜边 $AB$，并用含 $t$ 的式子表示 $AP$、$AQ$",
          "work": [
            "在 $\\text{Rt}\\triangle ABC$ 中，$\\because\\angle ACB=90^\\circ$，$AC=4$ cm，$BC=3$ cm",
            "$\\therefore AB=\\sqrt{AC^2+BC^2}=\\sqrt{4^2+3^2}=5$（cm）（勾股定理）",
            "经过 $t$ 秒，点 $P$ 走过的路程 $BP=1\\times t=t$（cm），点 $Q$ 走过的路程 $AQ=1\\times t=t$（cm）",
            "$\\therefore AP=AB-BP=(5-t)$ cm，$AQ=t$ cm"
          ],
          "why": "点 $P$ 是从点 $B$ 往点 $A$ 走，所以走过的路程是 $BP$，要求的 $AP$ 要用整条斜边 $AB$ 去减 $BP$。"
        },
        {
          "title": "（2）由 $\\triangle APQ\\sim\\triangle ABC$ 列方程求 $t$",
          "work": [
            "$\\because\\triangle APQ\\sim\\triangle ABC$",
            "$\\therefore\\dfrac{AP}{AB}=\\dfrac{AQ}{AC}$（相似三角形的对应边成比例）",
            "$\\dfrac{5-t}{5}=\\dfrac{t}{4}$（代入 $AP=5-t$，$AB=5$，$AQ=t$，$AC=4$）",
            "$4(5-t)=5t$（交叉相乘）",
            "$20-4t=5t$（去括号）",
            "$9t=20$（移项、合并同类项）",
            "$t=\\dfrac{20}{9}$（两边都除以 $9$）",
            "经检验，$0<\\dfrac{20}{9}<4$，满足 $0<t<4$",
            "$\\therefore$ 当 $t=\\dfrac{20}{9}$ 时，$\\triangle APQ\\sim\\triangle ABC$"
          ],
          "why": "两个三角形已经共用 $\\angle A$，并且符号“$\\sim$”固定了 $P$ 对 $B$、$Q$ 对 $C$，只要满足夹角两边成比例就成立。"
        },
        {
          "title": "（3）作高 $PH\\perp AC$，利用三线合一列方程求 $t$",
          "work": [
            "存在。连结 $PC$（图中蓝色虚线），过点 $P$ 作 $PH\\perp AC$ 于点 $H$（图中红色虚线）",
            "$\\because\\angle AHP=\\angle ACB=90^\\circ$，$\\angle A=\\angle A$（公共角）",
            "$\\therefore\\triangle AHP\\sim\\triangle ACB$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{AH}{AC}=\\dfrac{AP}{AB}$（相似三角形的对应边成比例）",
            "$\\dfrac{AH}{4}=\\dfrac{5-t}{5}$（代入 $AC=4$，$AP=5-t$，$AB=5$）",
            "$AH=\\dfrac{4}{5}(5-t)=4-\\dfrac{4}{5}t$（两边都乘 $4$ 并去括号）",
            "$\\therefore CH=AC-AH=4-\\left(4-\\dfrac{4}{5}t\\right)=\\dfrac{4}{5}t$",
            "又 $CQ=AC-AQ=4-t$",
            "$\\because PC=PQ$，$PH\\perp CQ$（图中橙色区域为等腰 $\\triangle PQC$）",
            "$\\therefore CH=QH=\\dfrac{1}{2}CQ$（等腰三角形底边上的高平分底边，图中绿色双刻度标出）",
            "$\\therefore\\dfrac{4}{5}t=\\dfrac{1}{2}(4-t)$",
            "$8t=5(4-t)$（两边都乘 $10$ 去分母）",
            "$8t=20-5t$（去括号）",
            "$13t=20$（移项、合并同类项）",
            "$t=\\dfrac{20}{13}$（两边都除以 $13$）",
            "经检验，$0<\\dfrac{20}{13}<4$，满足 $0<t<4$（且此时 $CH=\\dfrac{16}{13}<\\dfrac{32}{13}=CQ$，点 $H$ 在线段 $CQ$ 上）",
            "$\\therefore$ 存在某一时刻使 $PC=PQ$，此时 $t=\\dfrac{20}{13}$"
          ],
          "why": "如果硬用勾股定理同时展开 $PC^2$ 和 $PQ^2$ 也能算，但计算量大；作高 $PH\\perp AC$ 后，利用等腰三角形“三线合一”把 $PC=PQ$ 转化成 $CH=\\dfrac{1}{2}CQ$，直接得到一次方程。"
        }
      ],
      "crux": 3,
      "end": [
        3,
        "$\\therefore$ 存在某一时刻使 $PC=PQ$，此时 $t=\\dfrac{20}{13}$"
      ],
      "check": "当 $t=\\dfrac{20}{13}$ 时，$CH=\\dfrac{4}{5}\\times\\dfrac{20}{13}=\\dfrac{16}{13}$，$CQ=4-\\dfrac{20}{13}=\\dfrac{32}{13}$，所以 $QH=\\dfrac{32}{13}-\\dfrac{16}{13}=\\dfrac{16}{13}=CH$；又 $PH\\perp CQ$，故 $PH$ 垂直平分 $CQ$，必有 $PC=PQ$。",
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 339.62\"><polygon points=\"150.86,122.16 64.23,268.35 237.49,268.35\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"345.77,268.35 64.23,57.19 64.23,268.35\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"150.86\" y1=\"122.16\" x2=\"237.49\" y2=\"268.35\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"150.86\" y1=\"122.16\" x2=\"150.86\" y2=\"268.35\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"150.86\" y1=\"122.16\" x2=\"64.23\" y2=\"268.35\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"73.23,268.35 73.23,259.35 64.23,259.35\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"159.86,268.35 159.86,259.35 150.86,259.35\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><line x1=\"111.85\" y1=\"197.8\" x2=\"103.24\" y2=\"192.71\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><line x1=\"198.47\" y1=\"192.71\" x2=\"189.87\" y2=\"197.8\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><line x1=\"105.54\" y1=\"263.35\" x2=\"105.54\" y2=\"273.35\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><line x1=\"109.54\" y1=\"263.35\" x2=\"109.54\" y2=\"273.35\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><line x1=\"192.17\" y1=\"263.35\" x2=\"192.17\" y2=\"273.35\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><line x1=\"196.17\" y1=\"263.35\" x2=\"196.17\" y2=\"273.35\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><circle cx=\"345.77\" cy=\"268.35\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"352.77\" y=\"280.35\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"64.23\" cy=\"57.19\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"49.23\" y=\"53.19\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"64.23\" cy=\"268.35\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"49.23\" y=\"280.35\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"150.86\" cy=\"122.16\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"156.86\" y=\"114.16\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text><circle cx=\"237.49\" cy=\"268.35\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"233.49\" y=\"286.35\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">Q</text><circle cx=\"150.86\" cy=\"268.35\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"145.86\" y=\"286.35\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">H</text></svg>",
          "caption": "第（3）问：当 $t=\\dfrac{20}{13}$ 时，作 $PH\\perp AC$ 得 $CH=QH$，从而 $PC=PQ$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助线 $PH\\perp AC$，构成 $\\triangle AHP\\sim\\triangle ACB$"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "连结 $PC$，与 $PQ$ 相等（蓝色单刻度）"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "三线合一：$CH=QH=\\dfrac{1}{2}CQ$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "等腰 $\\triangle PQC$（$PC=PQ$）"
            }
          ]
        }
      ],
      "pitfalls": [
        "第（1）问把 $AP$ 错写成 $t$ cm，没看清点 $P$ 是从点 $B$ 出发、点 $Q$ 才是从点 $A$ 出发。",
        "第（2）问注意本题用的是符号“$\\triangle APQ\\sim\\triangle ABC$”，对应顶点已经固定，只有一个解 $t=\\dfrac{20}{9}$；只有文字写“$\\triangle APQ$ 与 $\\triangle ABC$ 相似”时才需要分两种对应情况讨论。"
      ],
      "summary": "直角三角形双动点问题：先标清各点起点与方向写出线段代数式；遇到等腰条件就过顶点向底边作高，把“两边相等”转化成“垂足平分底边”。"
    },
    "25": {
      "answer": "（1）$DE=CF$；（2）$\\dfrac{3}{4}$；（3）$\\dfrac{12}{25}$；（4）$3\\sqrt{73}$",
      "knowledge": [
        {
          "name": "四边形内垂直线段的全等与相似转化",
          "content": "正方形或矩形中两条线段互相垂直时，过其中一条线段的端点向对边作垂线，再利用“同角的余角相等”证出两个直角三角形全等（正方形）或相似（矩形），两垂直线段之比就等于所在矩形的邻边之比。"
        },
        {
          "name": "轴对称求两条线段和的最小值（将军饮马模型）",
          "content": "求直线同侧两定点 $A$、$B$ 到直线上动点 $G$ 的距离之和 $AG+BG$ 的最小值时，作其中一个定点关于该直线的对称点 $B'$，连结 $AB'$，则 $AG+BG=AG+B'G\\ge AB'$，当 $A$、$G$、$B'$ 三点共线时取得最小值 $AB'$。"
        }
      ],
      "keys": [
        {
          "q": "$DE \\perp CF$",
          "m": "在正方形 $ABCD$ 中，垂直能推出 $\\angle ADE=\\angle DCF$，配合正方形边等角直，可证 $\\triangle DAE\\cong\\triangle CDF$。",
          "at": [
            [
              1,
              "$\\because DE\\perp CF$"
            ]
          ]
        },
        {
          "q": "$AD = 4$，$CD = 3$",
          "m": "第（2）问矩形的邻边长为 $4$ 和 $3$，作垂线 $EM\\perp BC$ 后 $EM=CD=3$，就能算出 $\\dfrac{EF}{DG}$。",
          "at": [
            [
              2,
              "$EM=CD=3$，$AD=4$"
            ]
          ]
        },
        {
          "q": "$EF \\perp DG$",
          "m": "与 $EM\\perp BC$ 配合，由同角的余角相等得 $\\angle MEF=\\angle ADG$，证出 $\\triangle EMF\\sim\\triangle DAG$。",
          "at": [
            [
              2,
              "$\\because EF\\perp DG$"
            ]
          ]
        },
        {
          "q": "$\\angle ACB = 90^{\\circ}$，$AC = 3$，$BC = 4$",
          "m": "由勾股定理得斜边 $AB=5$，再用直角三角形面积法求出 $AB$ 边上的高 $CM=\\dfrac{12}{5}$。",
          "at": [
            [
              3,
              "$\\because\\angle ACB=90^\\circ$，$AC=3$，$BC=4$"
            ]
          ]
        },
        {
          "q": "$CE \\perp BF$",
          "m": "与 $\\angle DAB=90^\\circ$ 和高 $CM\\perp AB$ 配合，证出 $\\triangle CME\\sim\\triangle BAF$，从而 $\\dfrac{CE}{BF}=\\dfrac{CM}{AB}$。",
          "at": [
            [
              3,
              "$\\because CE\\perp BF$"
            ]
          ]
        },
        {
          "q": "将四边形 $ABFE$ 沿 $EF$ 翻折，点 $B$ 的对应点 $G$ 恰好落在 $CD$ 上，点 $A$ 的对应点是点 $H$",
          "m": "折痕 $EF$ 垂直平分 $BG$，由 $EF\\perp BG$ 借第（2）问思路得 $4EF=3BG$，再由翻折性质证 $\\triangle ABG\\cong\\triangle HGB$ 得 $BH=AG$，把 $3BH+4EF$ 化成 $3(AG+BG)$。",
          "at": [
            [
              4,
              "由翻折的对称性可知，折痕所在直线 $EF$ 垂直平分 $BG$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求 $\\frac{EF}{DG}$ 的值",
          "m": "过点 $E$ 作 $BC$ 的垂线，把 $\\dfrac{EF}{DG}$ 转化为已知邻边之比。"
        },
        {
          "goal": true,
          "q": "求 $\\frac{CE}{BF}$ 的值",
          "m": "过点 $C$ 作 $AB$ 的垂线，把 $\\dfrac{CE}{BF}$ 转化为 $CM$ 与 $AB$ 之比。"
        },
        {
          "goal": true,
          "q": "$3BH + 4EF$ 的最小值",
          "m": "把 $3BH+4EF$ 转化成 $3(AG+BG)$，再用轴对称求 $AG+BG$ 的最小值。"
        }
      ],
      "idea": "四问层层递进：第（1）问证全等得 $DE=CF$；第（2）（3）问都用同一个办法，过端点向对边作垂线构造相似直角三角形求比值；第（4）问利用翻折把 $4EF$ 换成 $3BG$、把 $BH$ 换成 $AG$，化为 $3(AG+BG)$，最后作点 $B$ 关于 $CD$ 的对称点 $B'$ 用勾股定理求最小值。",
      "steps": [
        {
          "title": "（1）证 $\\triangle DAE\\cong\\triangle CDF$，得 $DE=CF$",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是正方形",
            "$\\therefore AD=CD$，$\\angle DAE=\\angle CDF=90^\\circ$（正方形的四条边相等，四个角都是直角）",
            "设 $DE$ 与 $CF$ 相交于点 $O$",
            "$\\because DE\\perp CF$，$\\therefore\\angle FOD=90^\\circ$",
            "在 $\\text{Rt}\\triangle FOD$ 中，$\\angle ADE+\\angle DFC=90^\\circ$（直角三角形的两个锐角互余）",
            "在 $\\text{Rt}\\triangle CDF$ 中，$\\angle DCF+\\angle DFC=90^\\circ$（直角三角形的两个锐角互余）",
            "$\\therefore\\angle ADE=\\angle DCF$（同角的余角相等）",
            "在 $\\triangle DAE$ 和 $\\triangle CDF$ 中：$\\angle DAE=\\angle CDF=90^\\circ$，$AD=CD$，$\\angle ADE=\\angle DCF$",
            "$\\therefore\\triangle DAE\\cong\\triangle CDF$（ASA）",
            "$\\therefore DE=CF$（全等三角形的对应边相等）"
          ],
          "why": "正方形里有直角和等边，两条线段垂直又给出同角的余角相等，直接构成全等条件。"
        },
        {
          "title": "（2）过点 $E$ 作 $EM\\perp BC$，证相似求 $\\dfrac{EF}{DG}$",
          "work": [
            "过点 $E$ 作 $EM\\perp BC$ 于点 $M$（第一幅图左图中红色虚线），设 $EF$ 与 $DG$ 相交于点 $K$",
            "$\\because$ 四边形 $ABCD$ 是矩形，$\\therefore\\angle A=\\angle C=\\angle D=90^\\circ$，$AD\\parallel BC$",
            "$\\because EM\\perp BC$，$\\therefore\\angle EMC=\\angle EMF=90^\\circ$，且 $EM\\perp AD$，即 $\\angle DEM=90^\\circ$",
            "$\\therefore$ 四边形 $EMCD$ 是矩形（有三个角是直角的四边形是矩形），$\\therefore EM=CD=3$",
            "$\\because EF\\perp DG$，$\\therefore\\angle DKE=90^\\circ$",
            "在 $\\text{Rt}\\triangle DKE$ 中，$\\angle ADG+\\angle DEF=90^\\circ$（直角三角形的两个锐角互余）",
            "又 $\\because\\angle DEM=90^\\circ$，$\\therefore\\angle MEF+\\angle DEF=90^\\circ$",
            "$\\therefore\\angle MEF=\\angle ADG$（同角的余角相等，第一幅图左图中绿色角弧标出）",
            "在 $\\triangle EMF$（第一幅图左图中橙色区域）和 $\\triangle DAG$（蓝色区域）中：",
            "$\\angle EMF=\\angle DAG=90^\\circ$，$\\angle MEF=\\angle ADG$",
            "$\\therefore\\triangle EMF\\sim\\triangle DAG$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{EF}{DG}=\\dfrac{EM}{AD}=\\dfrac{3}{4}$（相似三角形的对应边成比例，代入 $EM=CD=3$，$AD=4$）"
          ],
          "why": "$EF$ 的两个端点都在边上，不在顶点处，作垂线 $EM\\perp BC$ 就能给 $EF$ 配出一个直角边长度已知的直角三角形 $\\triangle EMF$，与 $\\triangle DAG$ 相似。"
        },
        {
          "title": "（3）过点 $C$ 作 $CM\\perp AB$，证相似求 $\\dfrac{CE}{BF}$",
          "work": [
            "过点 $C$ 作 $CM\\perp AB$ 于点 $M$（第一幅图右图中红色虚线），设 $CE$ 与 $BF$ 相交于点 $K$",
            "在 $\\text{Rt}\\triangle ACB$ 中，$\\because\\angle ACB=90^\\circ$，$AC=3$，$BC=4$",
            "$\\therefore AB=\\sqrt{AC^2+BC^2}=\\sqrt{3^2+4^2}=5$（勾股定理）",
            "由 $\\text{Rt}\\triangle ACB$ 的面积公式：$\\dfrac{1}{2}AC\\cdot BC=\\dfrac{1}{2}AB\\cdot CM$",
            "$\\therefore CM=\\dfrac{AC\\cdot BC}{AB}=\\dfrac{3\\times4}{5}=\\dfrac{12}{5}$",
            "$\\because CE\\perp BF$，$\\therefore\\angle BKE=90^\\circ$",
            "在 $\\text{Rt}\\triangle BKE$ 中，$\\angle ABF+\\angle CEM=90^\\circ$（直角三角形的两个锐角互余）",
            "在 $\\text{Rt}\\triangle CME$ 中，$\\angle MCE+\\angle CEM=90^\\circ$（直角三角形的两个锐角互余）",
            "$\\therefore\\angle MCE=\\angle ABF$（同角的余角相等，第一幅图右图中绿色角弧标出）",
            "在 $\\triangle CME$（第一幅图右图中橙色区域）和 $\\triangle BAF$（蓝色区域）中：",
            "$\\angle CME=\\angle BAF=90^\\circ$，$\\angle MCE=\\angle ABF$",
            "$\\therefore\\triangle CME\\sim\\triangle BAF$（两角分别相等的两个三角形相似）",
            "$\\therefore\\dfrac{CE}{BF}=\\dfrac{CM}{AB}=\\dfrac{\\dfrac{12}{5}}{5}=\\dfrac{12}{25}$（相似三角形的对应边成比例）"
          ],
          "why": "和第（2）问完全同样的思路：$BF$ 已经在直角三角形 $BAF$ 里了，过点 $C$ 向 $AB$ 作垂线 $CM$，就给 $CE$ 也配出直角三角形 $CME$，且 $CM$ 正好能用 $\\text{Rt}\\triangle ACB$ 的面积法算出来。"
        },
        {
          "title": "（4）利用翻折性质转化 $3BH+4EF$ 为 $3(AG+BG)$",
          "work": [
            "连结 $BG$、$BH$、$AG$（第二幅图画出了取最小值时的位置：红色虚线为 $BG$、$BH$，此时 $AG$ 恰好落在蓝色虚线 $AB'$ 上）",
            "由翻折的对称性可知，折痕所在直线 $EF$ 垂直平分 $BG$（即 $EF\\perp BG$），且 $AB=HG$，$FB=FG$，$\\angle HGF=\\angle ABF=90^\\circ$",
            "$\\because EF\\perp BG$，点 $E$、$F$ 分别在 $AD$、$BC$ 上，点 $G$ 在 $CD$ 上，且矩形 $ABCD$ 中 $AB=3$，$BC=4$",
            "$\\therefore$ 过点 $E$ 作 $EM\\perp BC$ 于点 $M$，同第（2）问可证 $\\triangle EMF\\sim\\triangle BCG$，得 $\\dfrac{EF}{BG}=\\dfrac{EM}{BC}=\\dfrac{AB}{BC}=\\dfrac{3}{4}$",
            "$\\therefore 4EF=3BG$（交叉相乘）",
            "再证 $BH=AG$：$\\because FB=FG$，$\\therefore\\angle FBG=\\angle FGB$（等边对等角）",
            "$\\because\\angle ABF=\\angle HGF=90^\\circ$，$\\therefore\\angle ABG=\\angle ABF-\\angle FBG=90^\\circ-\\angle FBG$，$\\angle HGB=\\angle HGF-\\angle FGB=90^\\circ-\\angle FGB$",
            "$\\therefore\\angle ABG=\\angle HGB$（等量代换）",
            "在 $\\triangle ABG$ 和 $\\triangle HGB$ 中：$AB=HG$，$\\angle ABG=\\angle HGB$，$BG=GB$（公共边）",
            "$\\therefore\\triangle ABG\\cong\\triangle HGB$（SAS），$\\therefore AG=HB$，即 $BH=AG$（全等三角形的对应边相等）",
            "$\\therefore 3BH+4EF=3AG+3BG=3(AG+BG)$"
          ],
          "why": "题目特意给出系数 $3$ 和 $4$，正好与矩形的边长 $AB=3$、$BC=4$ 对应；用第（2）问的方法把 $4EF$ 换成 $3BG$，再用翻折证 $\\triangle ABG\\cong\\triangle HGB$ 把 $BH$ 换成 $AG$，两个动线段立刻变成同一个动点 $G$ 到两定点 $A$、$B$ 的距离之和。"
        },
        {
          "title": "（4）作点 $B$ 关于直线 $CD$ 的对称点 $B'$，求最小值",
          "work": [
            "延长 $BC$ 至点 $B'$，使 $CB'=CB=4$（第二幅图中蓝色虚线 $CB'$，绿色单刻度标出 $BC=CB'=4$），则点 $B'$ 与点 $B$ 关于直线 $CD$ 对称",
            "$\\therefore BG=B'G$（线段垂直平分线的性质）",
            "$\\therefore AG+BG=AG+B'G\\ge AB'$（两点之间线段最短），当点 $G$ 落在线段 $AB'$（图中蓝色虚线）与 $CD$ 的交点处时取等号",
            "在 $\\text{Rt}\\triangle ABB'$（图中橙色区域）中，$\\angle ABB'=90^\\circ$，$AB=3$，$BB'=BC+CB'=4+4=8$",
            "$\\therefore AB'=\\sqrt{AB^2+BB'^2}=\\sqrt{3^2+8^2}=\\sqrt{9+64}=\\sqrt{73}$（勾股定理）",
            "验证取等号时点 $E$、$F$ 的位置：此时 $C$ 是 $BB'$ 的中点且 $CG\\parallel AB$，故 $CG$ 是 $\\triangle ABB'$ 的中位线，$CG=\\dfrac{1}{2}AB=\\dfrac{3}{2}$（即 $G$ 为 $CD$ 中点）",
            "设 $BF=x$，由翻折得 $FG=BF=x$，$CF=4-x$；在 $\\text{Rt}\\triangle FCG$ 中，$(4-x)^2+\\left(\\dfrac{3}{2}\\right)^2=x^2$，展开整理得 $16-8x+\\dfrac{9}{4}=0$，解得 $BF=\\dfrac{73}{32}<4$",
            "过点 $E$ 作 $EM\\perp BC$ 于点 $M$，四边形 $ABME$ 是矩形，故 $AE=BM$；由 $\\triangle EMF\\sim\\triangle BCG$ 得 $\\dfrac{MF}{CG}=\\dfrac{EM}{BC}=\\dfrac{3}{4}$，故 $MF=\\dfrac{3}{4}\\times\\dfrac{3}{2}=\\dfrac{9}{8}=\\dfrac{36}{32}$，从而 $AE=BM=BF-MF=\\dfrac{73}{32}-\\dfrac{36}{32}=\\dfrac{37}{32}$，满足 $0<AE<4$，所以点 $E$、$F$ 均在线段 $AD$、$BC$ 上，最小值可以取到",
            "$\\therefore 3BH+4EF=3(AG+BG)$ 的最小值为 $3\\sqrt{73}$"
          ],
          "why": "点 $A$ 和点 $B$ 在直线 $CD$ 的同一侧，动点 $G$ 在 $CD$ 上，作点 $B$ 关于 $CD$ 的对称点 $B'$，就把折线 $AG+BG$ 拉直成了线段 $AB'$。"
        }
      ],
      "crux": 4,
      "end": [
        5,
        "$\\therefore 3BH+4EF=3(AG+BG)$ 的最小值为 $3\\sqrt{73}$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 456 204\"><polygon points=\"83.74,43.57 83.74,153.13 124.83,153.13\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"186,43.57 39.91,43.57 39.91,98.35\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"299.22,65.48 299.22,153.13 267.66,153.13\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"416.09,153.13 233.48,153.13 233.48,87.39\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"39.91,43.57 39.91,153.13 186,153.13 186,43.57\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"186\" y1=\"43.57\" x2=\"39.91\" y2=\"98.35\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"83.74\" y1=\"43.57\" x2=\"124.83\" y2=\"153.13\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"83.74\" y1=\"43.57\" x2=\"83.74\" y2=\"153.13\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"233.48,153.13 416.09,153.13 299.22,65.48 233.48,67.3\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"233.48\" y1=\"153.13\" x2=\"299.22\" y2=\"65.48\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"416.09\" y1=\"153.13\" x2=\"233.48\" y2=\"87.39\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"299.22\" y1=\"65.48\" x2=\"267.66\" y2=\"153.13\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"299.22\" y1=\"65.48\" x2=\"299.22\" y2=\"153.13\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"46.91,43.57 46.91,50.57 39.91,50.57\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"90.74,153.13 90.74,146.13 83.74,146.13\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"102.9,74.73 105.36,81.28 98.8,83.74\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M171.02,49.18 A16,16 0 0,1 170,43.57\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M89.36,58.55 A16,16 0 0,1 83.74,59.57\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"39.91\" cy=\"43.57\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"25.91\" y=\"41.57\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">A</text><circle cx=\"39.91\" cy=\"153.13\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"25.91\" y=\"165.13\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">B</text><circle cx=\"186\" cy=\"153.13\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"191\" y=\"165.13\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">C</text><circle cx=\"186\" cy=\"43.57\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"191\" y=\"41.57\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">D</text><circle cx=\"83.74\" cy=\"43.57\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"79.74\" y=\"35.57\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">E</text><circle cx=\"124.83\" cy=\"153.13\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"121.83\" y=\"168.13\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">F</text><circle cx=\"39.91\" cy=\"98.35\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"24.91\" y=\"102.35\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">G</text><circle cx=\"83.74\" cy=\"153.13\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"77.74\" y=\"168.13\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\">M</text><text x=\"90.96\" y=\"184.52\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#1f2937\">第(2)问</text><polyline points=\"240.48,153.13 240.48,146.13 233.48,146.13\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"292.22,153.13 292.22,146.13 299.22,146.13\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"287.06,99.24 293.65,101.61 291.28,108.2\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M299.22,81.48 A16,16 0 0,1 293.8,80.53\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M398.09,153.13 A18,18 0 0,1 399.15,147.03\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"233.48\" cy=\"153.13\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"219.48\" y=\"168.13\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">A</text><circle cx=\"416.09\" cy=\"153.13\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"421.09\" y=\"165.13\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">B</text><circle cx=\"299.22\" cy=\"65.48\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"297.22\" y=\"57.48\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">C</text><circle cx=\"233.48\" cy=\"67.3\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"219.48\" y=\"65.3\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">D</text><circle cx=\"233.48\" cy=\"87.39\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"219.48\" y=\"91.39\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">F</text><circle cx=\"267.66\" cy=\"153.13\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"262.66\" y=\"168.13\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">E</text><circle cx=\"299.22\" cy=\"153.13\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"294.22\" y=\"168.13\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\">M</text><text x=\"302.78\" y=\"184.52\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#1f2937\">第(3)问</text></svg>",
          "caption": "第（2）问与第（3）问：分别作垂线 $EM\\perp BC$、$CM\\perp AB$ 构造相似直角三角形",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助垂线：左图 $EM\\perp BC$，右图 $CM\\perp AB$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "新构成的直角三角形（左图 $\\triangle EMF$，右图 $\\triangle CME$）"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "与之相似的直角三角形（左图 $\\triangle DAG$，右图 $\\triangle BAF$）"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "由同角的余角相等得到的对应锐角"
            }
          ]
        },
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 252.77\"><polygon points=\"49.79,75.32 49.79,202.98 390.21,202.98\" fill=\"#f59e0b\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"49.79,75.32 49.79,202.98 220,202.98 220,75.32\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"98.99\" y1=\"75.32\" x2=\"146.86\" y2=\"202.98\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"98.99,75.32 136.06,42.97 220,139.15 146.86,202.98\" stroke=\"#9ca3af\" stroke-width=\"1.5\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"49.79\" y1=\"202.98\" x2=\"220\" y2=\"139.15\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"49.79\" y1=\"202.98\" x2=\"136.06\" y2=\"42.97\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"220\" y1=\"202.98\" x2=\"390.21\" y2=\"202.98\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"49.79\" y1=\"75.32\" x2=\"390.21\" y2=\"202.98\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"132.44,164.51 138.99,162.05 141.45,168.61\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"49.79,194.98 57.79,194.98 57.79,202.98\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><line x1=\"134.89\" y1=\"197.98\" x2=\"134.89\" y2=\"207.98\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><line x1=\"305.11\" y1=\"197.98\" x2=\"305.11\" y2=\"207.98\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><circle cx=\"49.79\" cy=\"75.32\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"33.79\" y=\"73.32\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"49.79\" cy=\"202.98\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"33.79\" y=\"216.98\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"220\" cy=\"202.98\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"215\" y=\"220.98\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"220\" cy=\"75.32\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"226\" y=\"69.32\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"98.99\" cy=\"75.32\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"86.99\" y=\"66.32\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"146.86\" cy=\"202.98\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"149.86\" y=\"220.98\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"220\" cy=\"139.15\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"227\" y=\"134.15\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><circle cx=\"136.06\" cy=\"42.97\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"132.06\" y=\"33.97\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">H</text><circle cx=\"390.21\" cy=\"202.98\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"396.21\" y=\"214.98\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">B'</text><text x=\"33.79\" y=\"143.15\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">3</text><text x=\"84\" y=\"220\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#16a34a\">BC=4</text><text x=\"286\" y=\"220\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#16a34a\">CB'=4</text></svg>",
          "caption": "第（4）问：转化 $3BH+4EF=3(AG+BG)$，作点 $B$ 关于 $CD$ 的对称点 $B'$",
          "legend": [
            {
              "color": "#9ca3af",
              "style": "dash",
              "label": "原题中翻折后的边 $EH$、$HG$、$GF$"
            },
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助线 $BG$、$BH$（$EF\\perp BG$ 得 $4EF=3BG$，且 $BH=AG$）"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "对称延长线 $CB'$ 及最短路径 $AB'$（交 $CD$ 于中点 $G$）"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "对称相等：$BC=CB'=4$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\text{Rt}\\triangle ABB'$，斜边 $AB'=\\sqrt{3^2+8^2}=\\sqrt{73}$"
            }
          ]
        }
      ],
      "pitfalls": [
        "第（3）问把 $CM=\\dfrac{12}{5}$ 直接当成答案，忘记再除以 $AB=5$，导致结果放大了 $5$ 倍。",
        "第（4）问算出 $AB'=\\sqrt{73}$ 后忘记乘前面的系数 $3$，错填 $\\sqrt{73}$。"
      ],
      "summary": "探究压轴题要把前一问的结论直接用到后一问：矩形内垂直线段的比等于邻边比，翻折对称可把不同线段化到同一动点上，再用轴对称求最短路径。"
    }
  }
};
