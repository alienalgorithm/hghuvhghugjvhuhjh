/* 2026 年 10 月济南外国语学校九年级（上）期中模拟数学 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-9-math-a-waiguoyu-oct-2026"] = {
  "q": {
    "1": {
      "answer": "D",
      "knowledge": [
        {
          "name": "成比例线段",
          "content": "四条线段 $a$，$b$，$c$，$d$ 按从小到大的顺序排列后，如果 $\\dfrac{a}{b}=\\dfrac{c}{d}$，也就是最小线段与最大线段的乘积等于中间两条线段的乘积（$ad=bc$），这四条线段就是成比例线段。判断四条线段是否成比例时用。"
        }
      ],
      "keys": [
        {
          "q": "四条线段",
          "m": "四条线段的单位都是 $\\text{cm}$，先把每组的四个数按从小到大排好，再算最小乘最大、中间两个相乘。",
          "at": [
            [
              1,
              "每组四个数已经按从小到大排好"
            ]
          ]
        },
        {
          "goal": true,
          "q": "成比例线段",
          "m": "找最小与最大的积等于中间两数之积的那一组。"
        }
      ],
      "idea": "把每组的四个数按从小到大排好，比较“最小数乘最大数”和“中间两数相乘”是否相等。",
      "steps": [
        {
          "title": "逐组检验乘积是否相等",
          "work": [
            "每组四个数已经按从小到大排好，分别计算最小数与最大数的积、中间两数的积",
            "A 组：$1\\times4=4$，$2\\times3=6$，$4\\ne6$，不成比例",
            "B 组：$2\\times8=16$，$4\\times6=24$，$16\\ne24$，不成比例",
            "C 组：$1\\times2=2=\\sqrt{4}$，$\\sqrt{2}\\times\\sqrt{3}=\\sqrt{6}$，$\\sqrt{4}\\ne\\sqrt{6}$，不成比例",
            "D 组：$2\\times6=12$，$3\\times4=12$，$2\\times6=3\\times4$，即 $\\dfrac{2}{3}=\\dfrac{4}{6}$，成比例"
          ],
          "why": "比较两个乘积是否相等，比把分数约分更不容易算错，尤其是带根号的时候。"
        }
      ],
      "end": [
        1,
        "$\\dfrac{2}{3}=\\dfrac{4}{6}$，成比例"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "相邻两个数都相差 $1$，这是差相等，不是比相等，$1\\times4=4$ 不等于 $2\\times3=6$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "相邻两个数都相差 $2$，容易误当成等比，实际 $2\\times8=16$ 不等于 $4\\times6=24$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "四个数的平方分别是 $1$，$2$，$3$，$4$，但线段长本身满足 $1\\times2=2$，而 $\\sqrt{2}\\times\\sqrt{3}=\\sqrt{6}\\approx2.45$，不相等。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "最小与最大的积 $2\\times6=12$，中间两数的积 $3\\times4=12$，满足 $2:3=4:6$。"
        }
      ],
      "pitfalls": [
        "把相邻两数相差相同的数（如 A 组的 $1,2,3,4$ 或 B 组的 $2,4,6,8$）误当成成比例线段。成比例要求比相等，不是差相等。"
      ],
      "summary": "判断四条线段是否成比例：先统一单位并从小到大排列，再看“最小乘最大”是否等于“中间两个相乘”。"
    },
    "2": {
      "answer": "A",
      "knowledge": [
        {
          "name": "三角形内角和定理",
          "content": "三角形的三个内角之和等于 $180^\\circ$。已知三角形的两个角，求第三个角时用。"
        },
        {
          "name": "两角分别相等的两个三角形相似",
          "content": "一个三角形的两个角分别等于另一个三角形的两个角，这两个三角形相似。已知角的度数判断相似时用。"
        }
      ],
      "keys": [
        {
          "q": "①的两个内角是 $71^\\circ$ 和 $65^\\circ$，②的是 $71^\\circ$ 和 $44^\\circ$，③的是 $71^\\circ$ 和 $67^\\circ$",
          "src": "题图",
          "m": "三个三角形都有一个 $71^\\circ$ 的角，只要算出各自的第三个角，就能看出哪两个的角完全一样。",
          "at": [
            [
              1,
              "①的第三个角：$180^\\circ-71^\\circ-65^\\circ=44^\\circ$"
            ],
            [
              1,
              "②的第三个角：$180^\\circ-71^\\circ-44^\\circ=65^\\circ$"
            ],
            [
              1,
              "③的第三个角：$180^\\circ-71^\\circ-67^\\circ=42^\\circ$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "相似的是",
          "m": "找出三个内角分别相等的三角形。"
        }
      ],
      "idea": "用三角形内角和 $180^\\circ$ 算出每个三角形的第三个角，再比较哪两个三角形有两对角相等。",
      "steps": [
        {
          "title": "求出三个三角形的第三个角",
          "work": [
            "①的第三个角：$180^\\circ-71^\\circ-65^\\circ=44^\\circ$（三角形内角和为 $180^\\circ$），三个内角是 $71^\\circ$，$65^\\circ$，$44^\\circ$",
            "②的第三个角：$180^\\circ-71^\\circ-44^\\circ=65^\\circ$（三角形内角和为 $180^\\circ$），三个内角是 $71^\\circ$，$44^\\circ$，$65^\\circ$",
            "③的第三个角：$180^\\circ-71^\\circ-67^\\circ=42^\\circ$（三角形内角和为 $180^\\circ$），三个内角是 $71^\\circ$，$67^\\circ$，$42^\\circ$"
          ],
          "why": "只看题图标出来的两个角，三个三角形里除了 $71^\\circ$ 以外的角都不同，必须算出第三个角才能比。"
        },
        {
          "title": "比较内角判断相似",
          "work": [
            "$\\because$ ①和②的三个内角都是 $71^\\circ$，$65^\\circ$，$44^\\circ$",
            "$\\therefore$ ①和②相似（两角分别相等的两个三角形相似）",
            "③的另外两个角是 $67^\\circ$ 和 $42^\\circ$，与①和②都不相等，不相似"
          ],
          "why": "两对角相等就可以判定相似，不需要三个三角形的摆放方向相同。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore$ ①和②相似"
      ],
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "①和②的三个内角都是 $71^\\circ$，$65^\\circ$，$44^\\circ$，两角分别相等，相似。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "②的内角是 $71^\\circ$，$44^\\circ$，$65^\\circ$，③的内角是 $71^\\circ$，$67^\\circ$，$42^\\circ$，只有 $71^\\circ$ 相等。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "①的内角是 $71^\\circ$，$65^\\circ$，$44^\\circ$，③的另外两个角是 $67^\\circ$ 和 $42^\\circ$，不相等。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "三个三角形虽然都有 $71^\\circ$，但③的另两个角与①②不同，不能全选。"
        }
      ],
      "pitfalls": [
        "没有算第三个角，只看题图标出的角，以为只有一个角相等，或者把 $180^\\circ-71^\\circ-65^\\circ$ 错算成 $42^\\circ$ 而错选 C。"
      ],
      "summary": "已知两个角判断三角形相似：先用 $180^\\circ$ 减两个已知角算出第三个角，再比角是不是分别相等。"
    },
    "3": {
      "answer": "B",
      "knowledge": [
        {
          "name": "比例的基本性质",
          "content": "如果 $\\dfrac{a}{b}=\\dfrac{c}{d}$（$b\\ne0$，$d\\ne0$），那么交叉相乘相等，即 $ad=bc$；反过来，只要分母不为 $0$，$ad=bc$ 也能写成 $\\dfrac{a}{b}=\\dfrac{c}{d}$。等积式和比例式互相转化时用。"
        }
      ],
      "keys": [
        {
          "q": "$x$、$y$ 都不为零",
          "m": "$x$ 和 $y$ 都可以做分母，变形时不用担心分母是 $0$。",
          "at": [
            [
              2,
              "$\\because x$、$y$ 都不为零"
            ]
          ]
        },
        {
          "q": "$5x = 6y$",
          "m": "$5$ 乘 $x$ 等于 $6$ 乘 $y$，写成分数时 $5$ 和 $x$ 必须在对角位置，$6$ 和 $y$ 必须在对角位置。",
          "at": [
            [
              1,
              "由 $5x=6y$"
            ],
            [
              2,
              "与 $5x=6y$ 不一致"
            ]
          ]
        },
        {
          "goal": true,
          "q": "下列比例中正确的是",
          "m": "把四个选项逐个交叉相乘，看哪一个能变回 $5x=6y$。"
        }
      ],
      "idea": "利用比例的基本性质，把每个选项交叉相乘，找出能还原成 $5x=6y$ 的那一项。",
      "steps": [
        {
          "title": "把已知等式变形",
          "work": [
            "由 $5x=6y$，两边都除以 $30$（因为 $5\\times6=30$）",
            "得 $\\dfrac{5x}{30}=\\dfrac{6y}{30}$",
            "约分得 $\\dfrac{x}{6}=\\dfrac{y}{5}$"
          ],
          "why": "两边同时除以 $5$ 和 $6$ 的公倍数 $30$，可以直接把系数消掉变成比例式。"
        },
        {
          "title": "用交叉相乘核对各选项",
          "work": [
            "$\\because x$、$y$ 都不为零，各选项的分母都不为 $0$，可以用比例的基本性质交叉相乘核对",
            "A 项交叉相乘得 $6x=5y$，与 $5x=6y$ 不一致",
            "B 项交叉相乘得 $5x=6y$，与已知一致",
            "C 项交叉相乘得 $xy=30$，与 $5x=6y$ 不一致",
            "D 项交叉相乘得 $xy=30$，与 $5x=6y$ 不一致",
            "$\\therefore$ 正确的比例是 B 项 $\\dfrac{x}{6}=\\dfrac{y}{5}$"
          ],
          "why": "直接对四个选项交叉相乘，能一眼看出哪一项和已知等式完全等价。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$\\therefore$ 正确的比例是 B 项 $\\dfrac{x}{6}=\\dfrac{y}{5}$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把数字的顺序直接照抄成 $5:6$，交叉相乘得到 $6x=5y$，和 $5x=6y$ 正好反了。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "交叉相乘得 $5x=6y$，与题目给出的等式一致。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "把 $x$ 和 $y$ 放到了对角位置，交叉相乘得到 $xy=30$，不是 $5x=6y$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "同样把 $x$ 和 $y$ 放到了对角位置，交叉相乘得到 $xy=30$，不是 $5x=6y$。"
        }
      ],
      "check": "取满足 $5x=6y$ 的一组数 $x=12$，$y=10$ 代入检验：A 得 $\\dfrac{12}{10}=\\dfrac{6}{5}\\ne\\dfrac{5}{6}$；B 得 $\\dfrac{12}{6}=2$ 且 $\\dfrac{10}{5}=2$，成立；C 得 $\\dfrac{12}{5}\\ne\\dfrac{6}{10}$；D 得 $\\dfrac{12}{6}=2\\ne\\dfrac{5}{10}$。注意不能只代 $x=6,y=5$，因为 $6\\times5=30$ 会让 C、D 碰巧相等。",
      "pitfalls": [
        "看到 $5x=6y$ 就顺手写成 $\\dfrac{x}{y}=\\dfrac{5}{6}$，错选 A。$x$ 和 $5$ 必须是对角相乘的关系，写成分数应是 $\\dfrac{x}{y}=\\dfrac{6}{5}$。"
      ],
      "summary": "等积式选比例式：把四个选项逐个交叉相乘，哪一项乘出来等于原等式就选哪一项。"
    },
    "4": {
      "answer": "C",
      "knowledge": [
        {
          "name": "勾股定理",
          "content": "直角三角形的两条直角边长分别为 $a$，$b$，斜边长为 $c$，则 $a^2+b^2=c^2$。在正方形网格中求斜着放的线段长度时用。"
        },
        {
          "name": "三边成比例的两个三角形相似",
          "content": "两个三角形的三条边从小到大排列后，对应边的比都相等，这两个三角形相似。网格里没有标出角的度数、但能算出三边长时用。"
        }
      ],
      "keys": [
        {
          "q": "小正方形的边长均为 $1$",
          "m": "每一小格横着或竖着的长度都是 $1$，数格子就能用勾股定理算出每条边长。",
          "at": [
            [
              1,
              "由网格数出各边对应的水平和竖直格数"
            ]
          ]
        },
        {
          "q": "顶点都在格点上",
          "m": "任意一条斜边都能看成某个格点直角三角形的斜边。",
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
          "m": "算出 $\\triangle ABC$ 和四个选项三角形的三边长，找出三边比相同的那一个。"
        }
      ],
      "idea": "用勾股定理算出 $\\triangle ABC$ 的三边长并化简出三边之比，再算出四个选项中三角形的三边长，找出三边之比相同的图形。",
      "steps": [
        {
          "title": "求 $\\triangle ABC$ 的三边长及三边之比",
          "work": [
            "由网格数出各边对应的水平和竖直格数，用勾股定理算三边长",
            "$BC=\\sqrt{1^2+1^2}=\\sqrt{2}$（横 $1$ 格、竖 $1$ 格）",
            "$AC=\\sqrt{2^2+2^2}=\\sqrt{8}=2\\sqrt{2}$（横 $2$ 格、竖 $2$ 格）",
            "$AB=\\sqrt{3^2+1^2}=\\sqrt{10}$（横 $3$ 格、竖 $1$ 格）",
            "$\\because BC^2+AC^2=(\\sqrt{2})^2+(2\\sqrt{2})^2=2+8=10=AB^2$",
            "$\\therefore \\triangle ABC$ 是直角三角形（勾股定理的逆定理）",
            "$\\triangle ABC$ 的三边从小到大之比为 $\\sqrt{2}:2\\sqrt{2}:\\sqrt{10}=1:2:\\sqrt{5}$（三项同除以 $\\sqrt{2}$）"
          ],
          "why": "先算出 $\\triangle ABC$ 的三边比，后面只要找三边比是 $1:2:\\sqrt{5}$（即两直角边之比为 $1:2$ 的直角三角形）就行。"
        },
        {
          "title": "逐个计算选项中三角形的三边长并比较",
          "work": [
            "图 A：底边长 $2$，右边长 $\\sqrt{1^2+3^2}=\\sqrt{10}$，左边长 $\\sqrt{3^2+3^2}=3\\sqrt{2}$，$2^2+(\\sqrt{10})^2=4+10=14$，而 $(3\\sqrt{2})^2=18$，$14\\ne18$，不是直角三角形，不相似",
            "图 B：两条直角边长分别为 $2$ 和 $3$，斜边长 $\\sqrt{2^2+3^2}=\\sqrt{13}$，三边之比为 $2:3:\\sqrt{13}$，与 $1:2:\\sqrt{5}$ 不相等，不相似",
            "图 C：两条直角边长分别为 $2$（右侧竖直边，占 $2$ 格）和 $4$（下方水平边，占 $4$ 格），斜边长 $\\sqrt{2^2+4^2}=\\sqrt{20}=2\\sqrt{5}$",
            "图 C 的三边从小到大之比为 $2:4:2\\sqrt{5}=1:2:\\sqrt{5}$（三项同除以 $2$）",
            "$\\therefore$ 图 C 中的三角形与 $\\triangle ABC$ 相似（三边成比例的两个三角形相似）",
            "图 D：上边长 $4$，左边长 $\\sqrt{1^2+2^2}=\\sqrt{5}$，右边长 $\\sqrt{3^2+2^2}=\\sqrt{13}$，$(\\sqrt{5})^2+(\\sqrt{13})^2=5+13=18$，而 $4^2=16$，$18\\ne16$，不是直角三角形，不相似"
          ],
          "why": "把三边从小到大排好后约去公因数，就能准确判断是否成比例。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore$ 图 C 中的三角形与 $\\triangle ABC$ 相似"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "三边长是 $2$，$\\sqrt{10}$，$3\\sqrt{2}$，右下角是钝角，不是直角三角形，与 $\\triangle ABC$ 不相似。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "虽然是直角三角形，但两条直角边长是 $2$ 和 $3$，比值是 $2:3$，不是 $1:2$。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "是两条直角边分别为 $2$ 和 $4$、斜边为 $2\\sqrt{5}$ 的直角三角形，三边比为 $1:2:\\sqrt{5}$，与 $\\triangle ABC$ 相似。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "三边长是 $\\sqrt{5}$，$\\sqrt{13}$，$4$，三边比不是 $1:2:\\sqrt{5}$，也不是直角三角形。"
        }
      ],
      "pitfalls": [
        "没有发现 $\\triangle ABC$ 是直角三角形，只凭形状大致像直角三角形就错选 B。格点三角形判断相似必须算出三边长再比。"
      ],
      "summary": "网格里找相似三角形：用勾股定理算出三边长，按从小到大排好再化简三边之比，比相同的就相似。"
    },
    "5": {
      "answer": "C",
      "knowledge": [
        {
          "name": "相似三角形的判定定理（AA、SAS）",
          "content": "两角分别相等的两个三角形相似（AA）；两边成比例且夹角相等的两个三角形相似（SAS）。注意：两边成比例但相等的角不是这两边的夹角时，不能判定相似。"
        }
      ],
      "keys": [
        {
          "q": "$\\angle DAB = \\angle CAE$",
          "m": "两个角两边同时加上中间的公共部分 $\\angle BAE$，就得到 $\\angle DAE=\\angle BAC$。",
          "at": [
            [
              1,
              "$\\because \\angle DAB=\\angle CAE$"
            ]
          ]
        },
        {
          "q": "不能判断",
          "m": "本题要选出“不能”证明相似的那一项，能证明相似的三项不要选。",
          "at": [
            [
              2,
              "不是夹角，不能判定相似"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\triangle DAE \\sim \\triangle BAC$",
          "m": "已经有了一对角 $\\angle DAE=\\angle BAC$，再看每个选项能不能补齐 AA 或 SAS 的条件。"
        }
      ],
      "idea": "先由 $\\angle DAB=\\angle CAE$ 推出 $\\angle DAE=\\angle BAC$，再逐项检查加上该选项后是 AA、SAS 还是无法判定的“边边角”。",
      "steps": [
        {
          "title": "推出一对相等的角",
          "work": [
            "$\\because \\angle DAB=\\angle CAE$",
            "$\\therefore \\angle DAB+\\angle BAE=\\angle CAE+\\angle BAE$（等式两边同时加同一个角，结果仍相等）",
            "$\\therefore \\angle DAE=\\angle BAC$"
          ],
          "why": "$\\angle DAB$ 和 $\\angle CAE$ 都不是要证的两个三角形的内角，加上中间夹着的 $\\angle BAE$ 就变成了两个三角形的内角。"
        },
        {
          "title": "逐项检查判定条件",
          "work": [
            "已有条件：$\\angle DAE=\\angle BAC$",
            "A 项给 $\\angle D=\\angle B$，结合 $\\angle DAE=\\angle BAC$，可得 $\\triangle DAE\\sim\\triangle BAC$（两角分别相等的两个三角形相似）",
            "B 项给 $\\angle E=\\angle C$，结合 $\\angle DAE=\\angle BAC$，可得 $\\triangle DAE\\sim\\triangle BAC$（两角分别相等的两个三角形相似）",
            "C 项给 $\\dfrac{AD}{AB}=\\dfrac{DE}{BC}$，其中 $AD$ 与 $DE$ 的夹角是 $\\angle D$，$AB$ 与 $BC$ 的夹角是 $\\angle B$，已知相等的角 $\\angle DAE$ 与 $\\angle BAC$ 是 $DE$ 与 $BC$ 的对角，不是夹角，不能判定相似",
            "D 项给 $\\dfrac{AD}{AB}=\\dfrac{AE}{AC}$，其中 $\\angle DAE$ 正是 $AD$ 与 $AE$ 的夹角，$\\angle BAC$ 正是 $AB$ 与 $AC$ 的夹角，可得 $\\triangle DAE\\sim\\triangle BAC$（两边成比例且夹角相等的两个三角形相似）",
            "$\\therefore$ 不能判断 $\\triangle DAE\\sim\\triangle BAC$ 的条件是 C 项"
          ],
          "why": "用 SAS 判定相似时，必须核对相等的角是不是成比例那两条边的夹角。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$\\therefore$ 不能判断 $\\triangle DAE\\sim\\triangle BAC$ 的条件是 C 项"
      ],
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "已有 $\\angle DAE=\\angle BAC$，加上 $\\angle D=\\angle B$，满足两角分别相等，能判定相似。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "已有 $\\angle DAE=\\angle BAC$，加上 $\\angle E=\\angle C$，满足两角分别相等，能判定相似。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "成比例的边是 $AD,DE$ 与 $AB,BC$，它们的夹角分别是 $\\angle D$ 与 $\\angle B$，而已知相等的是 $\\angle DAE$ 与 $\\angle BAC$，属于“两边成比例且一边的对角相等”，不能判定相似。"
        },
        {
          "key": "D",
          "correct": true,
          "reason": "成比例的边是 $AD,AE$ 与 $AB,AC$，夹角正是已知相等的 $\\angle DAE$ 与 $\\angle BAC$，满足两边成比例且夹角相等，能判定相似。"
        }
      ],
      "check": "给 C 项举一个反例：取 $\\angle DAE=\\angle BAC=30^\\circ$，$AD=AB=2$，$DE=BC=1.5$。以点 $B$ 为圆心、$1.5$ 为半径画圆，会与 $\\angle BAC$ 的另一边相交于两个不同的点（因为点 $B$ 到另一边的距离是 $2\\times\\dfrac{1}{2}=1<1.5<2$），得到两个形状不同的三角形，其中一个三角形的 $\\angle C$ 是钝角、另一个三角形的 $\\angle C$ 是锐角，满足 $\\dfrac{AD}{AB}=\\dfrac{DE}{BC}=1$ 且 $\\angle DAE=\\angle BAC=30^\\circ$，但对应角 $\\angle E$ 与 $\\angle C$ 不相等，两个三角形不相似。",
      "pitfalls": [
        "没有看清题干里的“不能判断”，直接选了能判断相似的 A、B 或 D。",
        "只看 C 项里的比例式 $\\dfrac{AD}{AB}=\\dfrac{DE}{BC}$ 对应字母顺序是对的，就误以为能用 SAS 判定，忘了检查夹角必须是 $\\angle D$ 和 $\\angle B$。"
      ],
      "summary": "已知一对角判断相似条件：看选项补的是另一对角（AA），还是夹这个角的两条边成比例（SAS）；不是夹角就不成立。"
    },
    "6": {
      "answer": "C",
      "knowledge": [
        {
          "name": "平行线分线段成比例定理",
          "content": "两条直线被一组平行线所截，所得的对应线段成比例。特别地，平行于三角形一边的直线截其他两边（或两边的延长线），所得的对应线段成比例。看到多条平行线截两条直线时用。"
        }
      ],
      "keys": [
        {
          "q": "虚线均为平行线",
          "m": "每幅图里的虚线都互相平行，可以直接用平行线分线段成比例定理列比例式。",
          "at": [
            [
              1,
              "由平行线分线段成比例定理分别列式"
            ]
          ]
        },
        {
          "goal": true,
          "q": "数量关系为 $ab = cd$",
          "m": "把每幅图得到的比例式交叉相乘，找出乘积式为 $ab=cd$ 的那一幅。"
        }
      ],
      "idea": "分别对四幅图用平行线分线段成比例定理写出对应线段的比，再交叉相乘化成等积式，看哪一幅得到 $ab=cd$。",
      "steps": [
        {
          "title": "逐幅图列比例式并交叉相乘",
          "work": [
            "由平行线分线段成比例定理分别列式",
            "图 A：两条相交直线被两条平行虚线所截，左上边分得 $a$ 和 $c$，下边对应分得 $b$ 和 $d$，得 $\\dfrac{a}{c}=\\dfrac{b}{d}$，交叉相乘得 $ad=bc$",
            "图 B：三条平行虚线截两条直线，左边两段是 $a$ 和 $b$，右边对应两段是 $c$ 和 $d$，得 $\\dfrac{a}{b}=\\dfrac{c}{d}$，交叉相乘得 $ad=bc$",
            "图 C：两条平行虚线截两条相交直线（交点在两虚线之间），一条直线上两段是 $a$ 和 $c$，另一条直线上对应两段是 $d$ 和 $b$，得 $\\dfrac{a}{c}=\\dfrac{d}{b}$，交叉相乘得 $ab=cd$",
            "图 D：两条平行虚线截两条相交直线，左边整段是 $a$、两虚线间是 $b$，右边整段是 $d$、两虚线间是 $c$，得 $\\dfrac{a}{b}=\\dfrac{d}{c}$，交叉相乘得 $ac=bd$"
          ],
          "why": "列比例式时，一定要先分清哪两条线段在同一条直线上，再按“上比下等于上比下”或“整段比部分等于整段比部分”对应写。"
        }
      ],
      "end": [
        1,
        "交叉相乘得 $ab=cd$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "对应比例是 $\\dfrac{a}{c}=\\dfrac{b}{d}$，交叉相乘得到 $ad=bc$，不是 $ab=cd$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "对应比例是 $\\dfrac{a}{b}=\\dfrac{c}{d}$，交叉相乘得到 $ad=bc$，不是 $ab=cd$。"
        },
        {
          "key": "C",
          "correct": true,
          "reason": "同一条直线上的两段分别是 $a,c$ 与 $d,b$，按上段比下段得 $\\dfrac{a}{c}=\\dfrac{d}{b}$，交叉相乘正是 $ab=cd$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "整段与下段的对应比例是 $\\dfrac{a}{b}=\\dfrac{d}{c}$，交叉相乘得到 $ac=bd$，不是 $ab=cd$。"
        }
      ],
      "pitfalls": [
        "在图 C 中没有看清哪两段在同一条直线上，把左边两段 $a,b$ 误当成同一条直线上的线段，列成 $\\dfrac{a}{b}=\\dfrac{d}{c}$ 而错过正确答案。"
      ],
      "summary": "平行线分线段成比例：先找同一条直线上的两段，再把另一条直线上对应的两段按相同顺序写进比例式，最后交叉相乘。"
    },
    "7": {
      "answer": "B",
      "knowledge": [
        {
          "name": "黄金分割",
          "content": "点 $B$ 把线段 $AC$ 分成 $AB$ 和 $BC$ 两段（$AB>BC$），如果 $\\dfrac{AB}{AC}=\\dfrac{BC}{AB}=\\dfrac{\\sqrt{5}-1}{2}\\approx0.618$，点 $B$ 就是线段 $AC$ 的黄金分割点。其中较长段 $AB\\approx0.618\\times AC$，较短段 $BC=AC-AB$。"
        }
      ],
      "keys": [
        {
          "q": "黄金分割比约为 $0.618$",
          "m": "较长段与整条线段的比约为 $0.618$。",
          "at": [
            [
              1,
              "$\\therefore AB\\approx0.618\\times AC$"
            ]
          ]
        },
        {
          "q": "$AB > BC$",
          "m": "$AB$ 是较长段，$BC$ 是较短段，所以 $0.618$ 乘 $AC$ 算出来的是 $AB$，不是 $BC$。",
          "at": [
            [
              1,
              "$\\because$ 点 $B$ 为 $AC$ 的黄金分割点，且 $AB>BC$"
            ]
          ]
        },
        {
          "q": "$AC = 100\\text{ cm}$",
          "m": "整条线段的长是 $100\\text{ cm}$，代入就能算出 $AB$。",
          "at": [
            [
              1,
              "$=0.618\\times100=61.8$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$BC$ 约为",
          "m": "题目问的是较短段 $BC$，算出 $AB$ 后还要用 $AC$ 减去 $AB$。"
        }
      ],
      "idea": "先用 $AC$ 乘 $0.618$ 算出较长段 $AB$，再用整条线段 $AC$ 减去 $AB$ 得到较短段 $BC$。",
      "steps": [
        {
          "title": "先求较长段 $AB$",
          "work": [
            "$\\because$ 点 $B$ 为 $AC$ 的黄金分割点，且 $AB>BC$",
            "$\\therefore AB\\approx0.618\\times AC$（黄金分割的定义）",
            "$=0.618\\times100=61.8$（$\\text{cm}$）"
          ],
          "why": "黄金分割比 $0.618$ 是较长段与整条线段的比，先把 $AB$ 算出来。"
        },
        {
          "title": "再求较短段 $BC$",
          "work": [
            "$BC=AC-AB$",
            "$\\approx100-61.8=38.2$（$\\text{cm}$）",
            "$38.2\\text{ cm}$ 约为 $38\\text{ cm}$"
          ],
          "why": "题目要求的是较短段 $BC$，不能把 $AB$ 直接当答案。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "$38.2\\text{ cm}$ 约为 $38\\text{ cm}$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "计算 $100-61.8$ 时借位出错，把 $100-62$ 错算成了 $42$。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "$BC\\approx100-61.8=38.2\\text{ cm}$，四舍五入后约为 $38\\text{ cm}$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "$62\\text{ cm}$ 是较长段 $AB\\approx61.8\\text{ cm}$ 的近似值，题目问的是较短段 $BC$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "$70\\text{ cm}$ 既不是 $AB$ 也不是 $BC$，和 $38.2\\text{ cm}$ 相差很远。"
        }
      ],
      "pitfalls": [
        "算出 $100\\times0.618=61.8\\approx62$ 就直接选 C，没有看清题目问的是较短的那一段 $BC$。"
      ],
      "summary": "黄金分割计算：先分清哪一段较长，较长段等于全长乘 $0.618$，较短段等于全长减较长段。"
    },
    "8": {
      "answer": "A",
      "knowledge": [
        {
          "name": "平移的性质",
          "content": "平移前后的图形全等，对应线段平行且相等，每个点移动的距离都相等（叫做平移距离）。在平移图形里找平行线和相等的线段时用。"
        },
        {
          "name": "相似三角形面积的比等于相似比的平方",
          "content": "两个三角形相似，面积的比是 $m^2:n^2$ 时，对应边的比（相似比）就是 $m:n$。已知面积比求线段比时用。"
        }
      ],
      "keys": [
        {
          "q": "沿 $BC$ 方向平移得到 $\\triangle A_1B_1C_1$",
          "m": "对应边平行且相等，即 $A_1B_1\\parallel AB$，$BC=B_1C_1$；平移距离就是 $BB_1$，也等于 $CC_1$。",
          "at": [
            [
              1,
              "$\\because \\triangle A_1B_1C_1$ 是由 $\\triangle ABC$ 沿 $BC$ 方向平移得到的"
            ],
            [
              3,
              "$\\therefore BB_1=CC_1=x$"
            ]
          ]
        },
        {
          "q": "$BC_1 = 12$",
          "m": "$BC_1$ 是从 $B$ 到 $C_1$ 的总长，由 $BB_1$、$B_1C$、$CC_1$ 三段拼成，不是 $BC$ 的长。",
          "at": [
            [
              3,
              "$\\because BC_1=12$"
            ]
          ]
        },
        {
          "q": "阴影面积与 $\\triangle ABC$ 的面积比为 $\\dfrac{4}{9}$",
          "m": "阴影三角形与 $\\triangle ABC$ 相似，把 $\\dfrac{4}{9}$ 开平方就得到底边之比 $\\dfrac{B_1C}{BC}=\\dfrac{2}{3}$。",
          "at": [
            [
              2,
              "$\\because \\dfrac{S_{\\triangle DB_1C}}{S_{\\triangle ABC}}=\\dfrac{4}{9}=\\left(\\dfrac{2}{3}\\right)^2$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "平移距离",
          "m": "要求的是 $BB_1$（也就是 $CC_1$）的长度。"
        }
      ],
      "idea": "先由平移得到平行线，证明阴影三角形与 $\\triangle ABC$ 相似，把面积比开平方求出 $B_1C:BC=2:3$，再设一份为 $x$，把 $BC_1$ 写成关于 $x$ 的式子求解。",
      "steps": [
        {
          "title": "证明阴影三角形与 $\\triangle ABC$ 相似",
          "work": [
            "设 $AC$ 与 $A_1B_1$ 相交于点 $D$（图中红色点 $D$），阴影部分是 $\\triangle DB_1C$（图中橙色区域）",
            "$\\because \\triangle A_1B_1C_1$ 是由 $\\triangle ABC$ 沿 $BC$ 方向平移得到的",
            "$\\therefore A_1B_1\\parallel AB$（平移前后对应线段平行）",
            "$\\therefore \\angle DB_1C=\\angle ABC$（两直线平行，同位角相等）",
            "又 $\\because \\angle C=\\angle C$（公共角）",
            "$\\therefore \\triangle DB_1C\\sim\\triangle ABC$（两角分别相等的两个三角形相似）"
          ],
          "why": "题目给的是阴影与 $\\triangle ABC$ 的面积比，要先证明这两个三角形相似，才能把面积比转化成边的比。"
        },
        {
          "title": "由面积比求底边 $B_1C$ 与 $BC$ 的比",
          "work": [
            "$\\because \\triangle DB_1C\\sim\\triangle ABC$",
            "$\\therefore \\dfrac{S_{\\triangle DB_1C}}{S_{\\triangle ABC}}=\\left(\\dfrac{B_1C}{BC}\\right)^2$（相似三角形面积的比等于相似比的平方）",
            "$\\because \\dfrac{S_{\\triangle DB_1C}}{S_{\\triangle ABC}}=\\dfrac{4}{9}=\\left(\\dfrac{2}{3}\\right)^2$",
            "$\\therefore \\dfrac{B_1C}{BC}=\\dfrac{2}{3}$（线段长度为正数，两边取算术平方根）"
          ],
          "why": "相似三角形面积的比是相似比的平方，所以开平方就得到底边 $B_1C$ 与 $BC$ 的比。"
        },
        {
          "title": "用 $BC_1=12$ 求平移距离",
          "work": [
            "设 $B_1C=2x$（$x>0$，图中蓝色线段），则 $BC=3x$",
            "$\\therefore BB_1=BC-B_1C=3x-2x=x$（点 $B_1$ 在线段 $BC$ 上）",
            "$\\because$ 平移时每个点移动的距离相等",
            "$\\therefore BB_1=CC_1=x$（图中两段红色线段）",
            "$\\therefore BC_1=BB_1+B_1C+CC_1=x+2x+x=4x$",
            "$\\because BC_1=12$",
            "$\\therefore 4x=12$",
            "$x=3$（两边都除以 $4$）",
            "$\\therefore$ 平移距离 $BB_1=3$"
          ],
          "why": "$BC_1$ 包含了左边的 $BB_1$、中间重叠的 $B_1C$ 和右边的 $CC_1$，把三段都用 $x$ 表示就能直接列方程。"
        }
      ],
      "crux": 3,
      "end": [
        3,
        "$\\therefore$ 平移距离 $BB_1=3$"
      ],
      "options": [
        {
          "key": "A",
          "correct": true,
          "reason": "$BB_1=x$，$B_1C=2x$，$CC_1=x$，总长 $BC_1=4x=12$，解得平移距离 $x=3$。"
        },
        {
          "key": "B",
          "correct": false,
          "reason": "把 $BC_1=12$ 误当成了 $BC=12$，按 $3x=12$ 算出了 $x=4$，漏掉了右边的 $CC_1$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "若平移距离是 $5$，则 $BC_1=4\\times5=20$，不是题目给的 $12$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "$6$ 是中间重叠段 $B_1C=2x=6$ 的长，不是平移距离 $BB_1$。"
        }
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 300.6\"><polygon points=\"236.83,105.54 125.43,216.93 284.57,216.93\" fill=\"#f59e0b\" fill-opacity=\"0.18\" stroke=\"none\"/><polygon points=\"212.96,49.85 45.87,216.93 284.57,216.93\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"292.52,49.85 125.43,216.93 364.13,216.93\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"45.87\" y1=\"247.97\" x2=\"125.43\" y2=\"247.97\" stroke=\"#e11d48\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"125.43\" y1=\"247.97\" x2=\"284.57\" y2=\"247.97\" stroke=\"#2563eb\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"284.57\" y1=\"247.97\" x2=\"364.13\" y2=\"247.97\" stroke=\"#e11d48\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"45.87\" y1=\"242.4\" x2=\"45.87\" y2=\"253.53\" stroke=\"#1f2937\" stroke-width=\"1.1\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"125.43\" y1=\"242.4\" x2=\"125.43\" y2=\"253.53\" stroke=\"#1f2937\" stroke-width=\"1.1\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"284.57\" y1=\"242.4\" x2=\"284.57\" y2=\"253.53\" stroke=\"#1f2937\" stroke-width=\"1.1\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"364.13\" y1=\"242.4\" x2=\"364.13\" y2=\"253.53\" stroke=\"#1f2937\" stroke-width=\"1.1\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"81.65\" y=\"264.97\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#e11d48\">x</text><text x=\"197\" y=\"264.97\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#2563eb\">2x</text><text x=\"320.35\" y=\"264.97\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#e11d48\">x</text><circle cx=\"212.96\" cy=\"49.85\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"207.96\" y=\"41.85\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"292.52\" cy=\"49.85\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"288.52\" y=\"41.85\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A<tspan font-size=\"11\" dy=\"4\">1</tspan><tspan dy=\"-4\"></tspan></text><circle cx=\"45.87\" cy=\"216.93\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"30.87\" y=\"222.93\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"125.43\" cy=\"216.93\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"116.43\" y=\"232.93\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B<tspan font-size=\"11\" dy=\"4\">1</tspan><tspan dy=\"-4\"></tspan></text><circle cx=\"284.57\" cy=\"216.93\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"279.57\" y=\"232.93\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"364.13\" cy=\"216.93\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"369.13\" y=\"222.93\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C<tspan font-size=\"11\" dy=\"4\">1</tspan><tspan dy=\"-4\"></tspan></text><circle cx=\"236.83\" cy=\"105.54\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"231.83\" y=\"92.54\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">D</text></svg>",
          "caption": "标出交点 $D$ 及 $BC_1$ 上的三段长度 $BB_1=x$，$B_1C=2x$，$CC_1=x$",
          "legend": [
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "阴影三角形 $\\triangle DB_1C$，与 $\\triangle ABC$ 相似"
            },
            {
              "color": "#e11d48",
              "style": "solid",
              "label": "交点 $D$ 及平移距离 $BB_1$、$CC_1$（长都是 $x$）"
            },
            {
              "color": "#2563eb",
              "style": "solid",
              "label": "重叠的底边 $B_1C$，长是 $2x$"
            }
          ]
        }
      ],
      "pitfalls": [
        "把总长 $BC_1=12$ 当成 $BC=12$，列成 $3x=12$ 错选 B。$BC_1=BC+CC_1=3x+x=4x$。",
        "算出 $B_1C=6$ 就以为是平移距离，错选 D。平移距离是点 $B$ 到对应点 $B_1$ 的距离 $BB_1$。"
      ],
      "summary": "平移与相似结合：由平移得平行和相等的平移距离，面积比开平方得底边比，再把总长度拆成各段份数之和列方程。"
    },
    "9": {
      "answer": "B",
      "knowledge": [
        {
          "name": "平行四边形的性质",
          "content": "平行四边形的对边平行且相等。当两个平行四边形共有一条边时，能推出多组线段平行或相等。"
        },
        {
          "name": "等高的两个三角形面积的比等于底边的比",
          "content": "两个三角形共用一个顶点，并且它们的底边在同一条直线上时，这两个三角形的高相等，面积的比就等于这两条底边的比。求共线底边的三角形面积比时用。"
        },
        {
          "name": "相似三角形的判定与性质",
          "content": "平行线能得到相等的同位角或内错角，用来证明三角形相似；相似三角形的对应边成比例。"
        }
      ],
      "keys": [
        {
          "q": "四边形 $ABCD$ 和 $ACED$ 都是平行四边形",
          "m": "由这两个平行四边形可得 $AB\\parallel CD$、$AB=CD$，$AC\\parallel DE$，以及 $BC=AD=CE$（点 $C$ 是 $BE$ 的中点）。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 和 $ACED$ 都是平行四边形"
            ],
            [
              3,
              "$\\because$ 四边形 $ACED$ 是平行四边形"
            ]
          ]
        },
        {
          "q": "$AB = 4AF$",
          "m": "设 $AF=a$，就能把 $AB$、$BF$、$CD$ 都用 $a$ 表示出来。",
          "at": [
            [
              2,
              "设 $AF=a$（$a>0$），由 $AB=4AF$ 得 $AB=4a$"
            ]
          ]
        },
        {
          "q": "分别交 $AC$，$DC$ 于点 $G$，$H$",
          "m": "点 $G$、$H$、$E$ 在同一条直线 $EF$ 上，$\\triangle GCH$ 和 $\\triangle CEH$ 共用顶点 $C$，高相等。",
          "at": [
            [
              4,
              "$\\because$ 点 $G$，$H$，$E$ 在同一条直线 $EF$ 上"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$k$ 的值",
          "m": "$\\triangle GCH$ 与 $\\triangle CEH$ 高相等，求面积比 $k$ 就是求底边比 $\\dfrac{GH}{EH}$。"
        }
      ],
      "idea": "先利用两个平行四边形得到 $C$ 是 $BE$ 中点及两组平行线，再用 $\\triangle ECH\\sim\\triangle EBF$ 求出 $CH$ 和 $DH$，接着用 $\\triangle GHC\\sim\\triangle EHD$ 求出 $GH:EH$，最后用等高三角形的面积比等于底边比得出 $k$。",
      "steps": [
        {
          "title": "从两个平行四边形找出平行和相等的边",
          "work": [
            "$\\because$ 四边形 $ABCD$ 和 $ACED$ 都是平行四边形",
            "$\\therefore AB\\parallel CD$，$AB=CD$，$AD\\parallel BC$，$AD=BC$，$AD\\parallel CE$，$AD=CE$，$AC\\parallel DE$（平行四边形的对边平行且相等）",
            "$\\therefore$ 点 $B$，$C$，$E$ 在同一条直线上（过直线外一点 $C$ 有且只有一条直线与 $AD$ 平行），且 $BC=CE$",
            "$\\therefore EB=BC+CE=2CE$，即 $\\dfrac{EC}{EB}=\\dfrac{1}{2}$"
          ],
          "why": "两个平行四边形共用边 $AD$，把 $BC$ 和 $CE$ 都和 $AD$ 比较，立刻知道点 $C$ 是 $BE$ 的中点。"
        },
        {
          "title": "证 $\\triangle ECH\\sim\\triangle EBF$，求 $CH$ 和 $DH$",
          "work": [
            "设 $AF=a$（$a>0$），由 $AB=4AF$ 得 $AB=4a$",
            "$\\therefore BF=AB-AF=4a-a=3a$，$CD=AB=4a$",
            "$\\because CD\\parallel AB$，点 $H$ 在 $CD$ 上，点 $F$ 在 $AB$ 上",
            "$\\therefore CH\\parallel BF$",
            "$\\therefore \\angle ECH=\\angle EBF$（两直线平行，同位角相等）",
            "又 $\\because \\angle E=\\angle E$（公共角）",
            "$\\therefore \\triangle ECH\\sim\\triangle EBF$（两角分别相等的两个三角形相似）",
            "$\\therefore \\dfrac{CH}{BF}=\\dfrac{EC}{EB}=\\dfrac{1}{2}$（相似三角形的对应边成比例）",
            "$\\therefore CH=\\dfrac{1}{2}BF=\\dfrac{1}{2}\\times3a=\\dfrac{3}{2}a$",
            "$\\therefore DH=CD-CH=4a-\\dfrac{3}{2}a=\\dfrac{5}{2}a$"
          ],
          "why": "知道 $CH$ 和 $DH$ 的比，后面就可以用另一组平行线 $AC\\parallel DE$ 把比值转到 $EF$ 上。"
        },
        {
          "title": "证 $\\triangle GHC\\sim\\triangle EHD$，求 $\\dfrac{GH}{EH}$",
          "work": [
            "$\\because$ 四边形 $ACED$ 是平行四边形，点 $G$ 在 $AC$ 上",
            "$\\therefore GC\\parallel DE$",
            "$\\therefore \\angle GCH=\\angle EDH$（两直线平行，内错角相等）",
            "又 $\\because \\angle GHC=\\angle EHD$（对顶角相等）",
            "$\\therefore \\triangle GHC\\sim\\triangle EHD$（两角分别相等的两个三角形相似）",
            "$\\therefore \\dfrac{GH}{EH}=\\dfrac{CH}{DH}$（相似三角形的对应边成比例）",
            "$=\\dfrac{\\frac{3}{2}a}{\\frac{5}{2}a}=\\dfrac{3}{5}$"
          ],
          "why": "$G$、$H$、$E$ 在一条直线上，$C$、$H$、$D$ 在另一条直线上，加上 $GC\\parallel DE$，正好构成一对对顶的相似三角形。"
        },
        {
          "title": "用等高求面积比 $k$",
          "work": [
            "过点 $C$ 作 $CP\\perp EF$ 于点 $P$（图中红色虚线）",
            "$\\because$ 点 $G$，$H$，$E$ 在同一条直线 $EF$ 上",
            "$\\therefore CP$ 同时是 $\\triangle GCH$（图中橙色区域）的边 $GH$ 上的高和 $\\triangle CEH$（图中蓝色区域）的边 $EH$ 上的高",
            "$\\therefore k=\\dfrac{S_{\\triangle GCH}}{S_{\\triangle CEH}}=\\dfrac{\\frac{1}{2}\\cdot GH\\cdot CP}{\\frac{1}{2}\\cdot EH\\cdot CP}=\\dfrac{GH}{EH}=\\dfrac{3}{5}$"
          ],
          "why": "作高 $CP$ 可以清楚看出两个三角形高相同，面积比直接等于底边比，不是底边比的平方。"
        }
      ],
      "crux": 4,
      "end": [
        4,
        "$\\therefore k=\\dfrac{S_{\\triangle GCH}}{S_{\\triangle CEH}}=\\dfrac{\\frac{1}{2}\\cdot GH\\cdot CP}{\\frac{1}{2}\\cdot EH\\cdot CP}=\\dfrac{GH}{EH}=\\dfrac{3}{5}$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把 $\\triangle GCH$ 和 $\\triangle CEH$ 误当成相似三角形，把底边比 $\\dfrac{3}{5}$ 平方算成了 $\\dfrac{9}{25}$。这两个三角形是等高，不是相似。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "$\\triangle GCH$ 与 $\\triangle CEH$ 共用高 $CP$，面积比等于底边比 $\\dfrac{GH}{EH}=\\dfrac{CH}{DH}=\\dfrac{3}{5}$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "用 $\\triangle AFG\\sim\\triangle CHG$ 算出 $\\dfrac{FG}{GH}=\\dfrac{a}{\\frac{3}{2}a}=\\dfrac{2}{3}$ 后，把 $\\dfrac{FG}{GH}$ 误当成了 $\\dfrac{GH}{EH}$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "算出 $\\dfrac{FG}{GH}=\\dfrac{2}{3}$ 后又取了平方，得到 $\\dfrac{4}{9}$。"
        }
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 315.56\"><polygon points=\"147.33,136.89 210,262.22 229.58,183.89\" fill=\"#f59e0b\" fill-opacity=\"0.18\" stroke=\"none\"/><polygon points=\"210,262.22 366.67,262.22 229.58,183.89\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><line x1=\"105.56\" y1=\"53.33\" x2=\"53.33\" y2=\"262.22\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"53.33\" y1=\"262.22\" x2=\"366.67\" y2=\"262.22\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"105.56\" y1=\"53.33\" x2=\"262.22\" y2=\"53.33\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"262.22\" y1=\"53.33\" x2=\"210\" y2=\"262.22\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"105.56\" y1=\"53.33\" x2=\"210\" y2=\"262.22\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"262.22\" y1=\"53.33\" x2=\"366.67\" y2=\"262.22\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"366.67\" y1=\"262.22\" x2=\"92.5\" y2=\"105.56\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"210\" y1=\"262.22\" x2=\"248.56\" y2=\"194.74\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"244.59,201.68 251.54,205.65 255.51,198.7\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"105.56\" cy=\"53.33\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"91.56\" y=\"49.33\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"53.33\" cy=\"262.22\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"39.33\" y=\"274.22\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"210\" cy=\"262.22\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"205\" y=\"279.22\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"262.22\" cy=\"53.33\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"266.22\" y=\"49.33\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"366.67\" cy=\"262.22\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"372.67\" y=\"274.22\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"92.5\" cy=\"105.56\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"76.5\" y=\"107.56\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"147.33\" cy=\"136.89\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"152.33\" y=\"128.89\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><circle cx=\"229.58\" cy=\"183.89\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"213.58\" y=\"176.89\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">H</text><circle cx=\"248.56\" cy=\"194.74\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"253.56\" y=\"188.74\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">P</text></svg>",
          "caption": "过点 $C$ 作 $CP\\perp EF$，看出 $\\triangle GCH$ 与 $\\triangle CEH$ 等高",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "公共高 $CP$（$CP\\perp EF$）"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\triangle GCH$，底边是 $GH$"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "$\\triangle CEH$，底边是 $EH$"
            }
          ]
        }
      ],
      "pitfalls": [
        "看到“面积的比”就习惯性把线段比平方，算出 $\\dfrac{3}{5}$ 后平方错选 A。只有相似三角形的面积比才等于相似比的平方；等高的两个三角形面积比直接等于底边比。"
      ],
      "summary": "平行四边形里求相邻三角形的面积比：共线底边加公共顶点说明等高，把面积比化成底边比，再用平行线构造相似求底边比。"
    },
    "10": {
      "answer": "B",
      "knowledge": [
        {
          "name": "尺规作角平分线",
          "content": "以角的顶点为圆心画弧交两边于两点，再分别以这两点为圆心、相等且大于两点间距离一半的长为半径画弧交于一点，过顶点和该交点的射线就是这个角的平分线。识别作图痕迹对应的性质时用。"
        },
        {
          "name": "全等三角形的判定（ASA）",
          "content": "两角和它们的夹边分别相等的两个三角形全等。角平分线和它的垂线组合在一起时，常能证出全等和等腰三角形。"
        },
        {
          "name": "相似三角形的判定与性质",
          "content": "平行线截出的对顶三角形相似，对应边成比例。矩形的对边平行，常用来找相似三角形求线段长。"
        }
      ],
      "keys": [
        {
          "q": "矩形 $ABCD$ 中，$AB = 4$，$BC = 3$",
          "m": "矩形的四个角是直角，$AD\\parallel BC$，$CD=AB=4$，由勾股定理能立刻算出对角线 $BD=5$。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是矩形，$AB=4$，$BC=3$"
            ],
            [
              3,
              "$\\because AD\\parallel BC$"
            ]
          ]
        },
        {
          "q": "以点 $B$ 为圆心，适当长为半径画弧",
          "m": "这段尺规作图步骤作的是 $\\angle CBD$ 的平分线，所以 $\\angle MBO=\\angle CBO$。",
          "at": [
            [
              2,
              "$\\because$ 由尺规作图可知，射线 $BP$ 平分 $\\angle CBD$"
            ]
          ]
        },
        {
          "q": "过点 $C$ 作 $BP$ 的垂线",
          "m": "$CN\\perp BP$，得到 $\\angle BOM=\\angle BOC=90^\\circ$，和角平分线一起可以证 $\\triangle BMO\\cong\\triangle BCO$。",
          "at": [
            [
              2,
              "$\\because CN\\perp BP$，垂足为 $O$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$MN$ 的长",
          "m": "$MN$ 在线段 $CN$ 上，先求出 $CN$ 的长和 $MN:MC$ 的比，就能算出 $MN$。"
        }
      ],
      "idea": "先由尺规作图认出 $BP$ 是角平分线，结合垂直证全等得 $BM=BC=3$，算出 $DM=2$；再由 $AD\\parallel BC$ 证 $\\triangle DMN\\sim\\triangle BMC$ 求出 $DN=2$ 和 $MN:MC=2:3$，最后在直角三角形 $CDN$ 里用勾股定理求 $CN$ 并按比例算出 $MN$。",
      "steps": [
        {
          "title": "用勾股定理求对角线 $BD$",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是矩形，$AB=4$，$BC=3$",
            "$\\therefore \\angle BCD=\\angle ADC=90^\\circ$，$CD=AB=4$，$AD\\parallel BC$（矩形的四个角都是直角，对边平行且相等）",
            "在 $\\text{Rt}\\triangle BCD$ 中，$BD=\\sqrt{BC^2+CD^2}=\\sqrt{3^2+4^2}=\\sqrt{25}=5$（勾股定理）"
          ],
          "why": "矩形相邻两边是 $3$ 和 $4$，先把对角线 $BD$ 算出来，后面分线段要用。"
        },
        {
          "title": "认出角平分线，证全等求 $BM$ 和 $DM$",
          "work": [
            "$\\because$ 由尺规作图可知，射线 $BP$ 平分 $\\angle CBD$",
            "$\\therefore \\angle MBO=\\angle CBO$（图中绿色弧标出的两个角相等）",
            "$\\because CN\\perp BP$，垂足为 $O$",
            "$\\therefore \\angle BOM=\\angle BOC=90^\\circ$（垂直的定义）",
            "在 $\\triangle BMO$ 和 $\\triangle BCO$ 中，$\\angle MBO=\\angle CBO$，$BO=BO$（公共边），$\\angle BOM=\\angle BOC$",
            "$\\therefore \\triangle BMO\\cong\\triangle BCO$（ASA）",
            "$\\therefore BM=BC=3$（全等三角形的对应边相等，图中绿色短线标出）",
            "$\\therefore DM=BD-BM=5-3=2$"
          ],
          "why": "角平分线遇到垂线，必出全等三角形，把已知的 $BC=3$ 转移到对角线 $BD$ 上得到 $BM=3$。"
        },
        {
          "title": "证 $\\triangle DMN\\sim\\triangle BMC$，求 $DN$ 与 $MN:CN$",
          "work": [
            "$\\because AD\\parallel BC$，点 $N$ 在 $AD$ 上",
            "$\\therefore ND\\parallel BC$",
            "$\\therefore \\angle MDN=\\angle MBC$，$\\angle MND=\\angle MCB$（两直线平行，内错角相等）",
            "$\\therefore \\triangle DMN\\sim\\triangle BMC$（图中橙色与蓝色区域，两角分别相等的两个三角形相似）",
            "$\\therefore \\dfrac{DN}{BC}=\\dfrac{MN}{MC}=\\dfrac{DM}{BM}$（相似三角形的对应边成比例）",
            "$\\because DM=2$，$BM=3$，$BC=3$",
            "$\\therefore \\dfrac{DN}{3}=\\dfrac{2}{3}$，解得 $DN=2$",
            "$\\because \\dfrac{MN}{MC}=\\dfrac{2}{3}$",
            "$\\therefore \\dfrac{MN}{CN}=\\dfrac{MN}{MN+MC}=\\dfrac{2}{2+3}=\\dfrac{2}{5}$"
          ],
          "why": "$\\triangle DMN$ 与 $\\triangle BMC$ 相似，不仅直接算出 $DN=2$，还给出了 $MN$ 占 $CN$ 的几分之几。"
        },
        {
          "title": "求 $CN$，再按比例求 $MN$",
          "work": [
            "在 $\\text{Rt}\\triangle CDN$ 中，$\\angle ADC=90^\\circ$，$CD=4$，$DN=2$",
            "$CN=\\sqrt{CD^2+DN^2}=\\sqrt{4^2+2^2}=\\sqrt{20}=2\\sqrt{5}$（勾股定理）",
            "$\\therefore MN=\\dfrac{2}{5}\\times CN=\\dfrac{2}{5}\\times2\\sqrt{5}=\\dfrac{4\\sqrt{5}}{5}$（图中红色线段）"
          ],
          "why": "$CN$ 是直角三角形 $CDN$ 的斜边，求出 $CN$ 乘 $\\dfrac{2}{5}$ 就得到 $MN$。"
        }
      ],
      "crux": 2,
      "end": [
        4,
        "$\\therefore MN=\\dfrac{2}{5}\\times CN=\\dfrac{2}{5}\\times2\\sqrt{5}=\\dfrac{4\\sqrt{5}}{5}$"
      ],
      "options": [
        {
          "key": "A",
          "correct": false,
          "reason": "把 $\\sqrt{20}$ 错化简成 $\\sqrt{5}$ 而不是 $2\\sqrt{5}$，乘 $\\dfrac{2}{5}$ 就会错算出 $\\dfrac{2\\sqrt{5}}{5}$。"
        },
        {
          "key": "B",
          "correct": true,
          "reason": "$CN=2\\sqrt{5}$，$MN$ 占 $CN$ 的 $\\dfrac{2}{5}$，所以 $MN=\\dfrac{4\\sqrt{5}}{5}$。"
        },
        {
          "key": "C",
          "correct": false,
          "reason": "误把点 $M$ 当成 $CN$ 的中点，用 $\\dfrac{1}{2}\\times2\\sqrt{5}$ 算成了 $\\sqrt{5}$。"
        },
        {
          "key": "D",
          "correct": false,
          "reason": "$2$ 是 $DM$ 和 $DN$ 的长，不是所求的 $MN$ 的长。"
        }
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 417.45\"><polygon points=\"280.55,65.09 194.36,180 136.91,65.09\" fill=\"#f59e0b\" fill-opacity=\"0.18\" stroke=\"none\"/><polygon points=\"65.09,352.36 194.36,180 280.55,352.36\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"65.09,65.09 65.09,352.36 280.55,352.36 280.55,65.09\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"65.09\" y1=\"352.36\" x2=\"280.55\" y2=\"65.09\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"280.55\" y1=\"352.36\" x2=\"136.91\" y2=\"65.09\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"65.09\" y1=\"352.36\" x2=\"256.13\" y2=\"256.85\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"194.36\" y1=\"180\" x2=\"136.91\" y2=\"65.09\" stroke=\"#e11d48\" stroke-width=\"2.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M84.77,342.52 A22,22 0 0,1 87.09,352.36\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M80.69,331.56 A26,26 0 0,1 88.35,340.74\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><polyline points=\"230.3,269.76 233.88,276.91 241.03,273.34\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"271.55,65.09 271.55,74.09 280.55,74.09\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><line x1=\"125.73\" y1=\"263.18\" x2=\"133.73\" y2=\"269.18\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><line x1=\"172.82\" y1=\"347.36\" x2=\"172.82\" y2=\"357.36\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><circle cx=\"65.09\" cy=\"65.09\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"50.09\" y=\"61.09\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"65.09\" cy=\"352.36\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"50.09\" y=\"366.36\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"280.55\" cy=\"352.36\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"286.55\" y=\"366.36\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"280.55\" cy=\"65.09\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"286.55\" y=\"61.09\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"136.91\" cy=\"65.09\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"130.91\" y=\"57.09\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">N</text><circle cx=\"194.36\" cy=\"180\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"174.36\" y=\"184\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><circle cx=\"237.45\" cy=\"266.18\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"237.45\" y=\"256.18\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"256.13\" cy=\"256.85\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"260.13\" y=\"250.85\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text><text x=\"287.55\" y=\"213.73\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">4</text><text x=\"168.82\" y=\"368.36\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">3</text></svg>",
          "caption": "角平分线与垂线得 $BM=BC=3$，平行线得 $\\triangle DMN\\sim\\triangle BMC$",
          "legend": [
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "相等的角 $\\angle MBO=\\angle CBO$ 与相等的边 $BM=BC=3$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\triangle DMN$，与蓝色 $\\triangle BMC$ 相似"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "$\\triangle BMC$（含直角 $\\angle BOC=90^\\circ$）"
            },
            {
              "color": "#e11d48",
              "style": "solid",
              "label": "所求线段 $MN$"
            }
          ]
        }
      ],
      "pitfalls": [
        "算出 $\\dfrac{MN}{MC}=\\dfrac{2}{3}$ 后，误把 $MN$ 当成 $\\dfrac{2}{3}CN$。$CN=MN+MC$，所以 $MN$ 占 $CN$ 的 $\\dfrac{2}{2+3}=\\dfrac{2}{5}$。"
      ],
      "summary": "看到角平分线作图加垂线，先证全等得等腰三角形，再用矩形的对边平行找相似三角形，结合勾股定理求线段长。"
    },
    "11": {
      "answer": "$\\dfrac{3}{4}$",
      "knowledge": [
        {
          "name": "比例的等比性质",
          "content": "如果 $\\dfrac{a}{b}=\\dfrac{c}{d}=\\dfrac{e}{f}=k$，且分母的和 $b+d+f\\ne0$，那么 $\\dfrac{a+c+e}{b+d+f}=k$。已知几个相等的比，求分子之和与分母之和的比时用。"
        }
      ],
      "keys": [
        {
          "q": "$\\dfrac{a}{b} = \\dfrac{c}{d} = \\dfrac{e}{f} = \\dfrac{3}{4}$",
          "m": "每个分子都是对应分母的 $\\dfrac{3}{4}$ 倍。",
          "at": [
            [
              1,
              "$\\therefore a=\\dfrac{3}{4}b$"
            ]
          ]
        },
        {
          "q": "$b + d + f \\neq 0$",
          "m": "分母不为 $0$，保证分式有意义，可以直接把 $b+d+f$ 约掉。",
          "at": [
            [
              1,
              "$\\because b+d+f\\ne0$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\dfrac{a + c + e}{b + d + f} =$",
          "m": "把 $a$，$c$，$e$ 都换成 $\\dfrac{3}{4}$ 乘对应分母，提公因式后约分。"
        }
      ],
      "idea": "把 $a$，$c$，$e$ 都用 $\\dfrac{3}{4}$ 乘各自的分母表示，代入分子提公因式约分即可。",
      "steps": [
        {
          "title": "用分母表示分子并约分",
          "work": [
            "$\\because \\dfrac{a}{b}=\\dfrac{c}{d}=\\dfrac{e}{f}=\\dfrac{3}{4}$",
            "$\\therefore a=\\dfrac{3}{4}b$，$c=\\dfrac{3}{4}d$，$e=\\dfrac{3}{4}f$（等式两边同乘各自的分母）",
            "$\\therefore \\dfrac{a+c+e}{b+d+f}=\\dfrac{\\frac{3}{4}b+\\frac{3}{4}d+\\frac{3}{4}f}{b+d+f}$",
            "$=\\dfrac{\\frac{3}{4}(b+d+f)}{b+d+f}$（分子提取公因式 $\\dfrac{3}{4}$）",
            "$\\because b+d+f\\ne0$",
            "$\\therefore \\dfrac{a+c+e}{b+d+f}=\\dfrac{3}{4}$（分子与分母同除以 $b+d+f$）"
          ],
          "why": "用代入提公因式的方法，即使忘了等比性质的结论，也能一步推出正确答案。"
        }
      ],
      "end": [
        1,
        "$\\therefore \\dfrac{a+c+e}{b+d+f}=\\dfrac{3}{4}$"
      ],
      "check": "取 $a=3,b=4,c=6,d=8,e=9,f=12$，三个比都是 $\\dfrac{3}{4}$，此时 $\\dfrac{3+6+9}{4+8+12}=\\dfrac{18}{24}=\\dfrac{3}{4}$，正确。",
      "pitfalls": [
        "把三个 $\\dfrac{3}{4}$ 相加写成 $\\dfrac{9}{4}$。分子、分母同时扩大了相同的倍数，比值保持不变。"
      ],
      "summary": "连等比例求分子和与分母和的比：只要分母和不为 $0$，结果就等于原来的比值。"
    },
    "12": {
      "answer": "$\\dfrac{1}{3}$",
      "knowledge": [
        {
          "name": "设参数法（设 $k$ 法）",
          "content": "已知 $\\dfrac{a}{b}=\\dfrac{m}{n}$ 时，可以设 $a=mk$，$b=nk$（$k\\ne0$），代入要求的分式后约去 $k$。已知两个数的比求分式的值时用。"
        }
      ],
      "keys": [
        {
          "q": "$\\dfrac{a}{b} = \\dfrac{3}{4}$",
          "m": "可以设 $a=3k$，$b=4k$（$k\\ne0$）。",
          "at": [
            [
              1,
              "设 $a=3k$，$b=4k$（$k\\ne0$）"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$\\dfrac{b - a}{a}$ 的值",
          "m": "把 $a=3k$，$b=4k$ 代入算出来，再约去 $k$。"
        }
      ],
      "idea": "由 $\\dfrac{a}{b}=\\dfrac{3}{4}$ 设 $a=3k$，$b=4k$，代入所求分式约去 $k$。",
      "steps": [
        {
          "title": "设 $k$ 代入计算",
          "work": [
            "$\\because \\dfrac{a}{b}=\\dfrac{3}{4}$",
            "设 $a=3k$，$b=4k$（$k\\ne0$）",
            "$\\therefore \\dfrac{b-a}{a}=\\dfrac{4k-3k}{3k}$",
            "$=\\dfrac{k}{3k}$",
            "$=\\dfrac{1}{3}$（分子与分母同除以 $k$）"
          ],
          "why": "设成 $3k$ 和 $4k$ 可以避免分数套分数的运算，代入后 $k$ 一定能约掉。"
        }
      ],
      "end": [
        1,
        "$=\\dfrac{1}{3}$"
      ],
      "check": "拆分子验一遍：$\\dfrac{b-a}{a}=\\dfrac{b}{a}-\\dfrac{a}{a}=\\dfrac{4}{3}-1=\\dfrac{1}{3}$，结果一致。",
      "pitfalls": [
        "把分母看成 $b$，算成 $\\dfrac{4-3}{4}=\\dfrac{1}{4}$。看清本题分母是 $a$，对应 $3k$。"
      ],
      "summary": "已知比值求分式的值：按比设 $a=3k$，$b=4k$，代入合并后约去 $k$。"
    },
    "13": {
      "answer": "$8$",
      "knowledge": [
        {
          "name": "位似图形的性质",
          "content": "两个位似图形一定是相似图形，对应点到位似中心的距离之比等于它们的相似比，面积之比等于相似比的平方。已知位似中心上一段的比和面积求另一面积时用。"
        }
      ],
      "keys": [
        {
          "q": "$\\triangle ABC$ 与 $\\triangle DEF$ 是位似图形，点 $O$ 是位似中心",
          "m": "$\\triangle ABC\\sim\\triangle DEF$，相似比等于对应点到中心 $O$ 的距离之比 $\\dfrac{OB}{OE}$。",
          "at": [
            [
              1,
              "$\\because \\triangle ABC$ 与 $\\triangle DEF$ 是位似图形，点 $O$ 是位似中心"
            ]
          ]
        },
        {
          "q": "$OB : BE = 1$",
          "m": "$OB:BE=1$ 就是 $\\dfrac{OB}{BE}=1$，即 $OB=BE$；注意 $BE$ 不是点 $E$ 到位似中心 $O$ 的距离，要先算 $OE=OB+BE$。",
          "at": [
            [
              1,
              "$\\because OB:BE=1$"
            ]
          ]
        },
        {
          "q": "点 $B$ 在线段 $OE$ 上",
          "src": "题图",
          "m": "$O$、$B$、$E$ 在同一条射线上且 $B$ 在中间，所以 $OE=OB+BE$。",
          "at": [
            [
              1,
              "$\\therefore OE=OB+BE=OB+OB=2OB$"
            ]
          ]
        },
        {
          "q": "$S_{\\triangle ABC} = 2$",
          "m": "代入面积比的关系式就能算出 $S_{\\triangle DEF}$。",
          "at": [
            [
              2,
              "代入 $S_{\\triangle ABC}=2$，得 $\\dfrac{2}{S_{\\triangle DEF}}=\\dfrac{1}{4}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$S_{\\triangle DEF} =$",
          "m": "用相似比的平方求出面积比，再算 $S_{\\triangle DEF}$。"
        }
      ],
      "idea": "先由 $OB:BE=1$ 推出 $OB=BE$，算出位似比 $\\dfrac{OB}{OE}=\\dfrac{1}{2}$，再把位似比平方得到面积比 $\\dfrac{1}{4}$，从而算出 $S_{\\triangle DEF}$。",
      "steps": [
        {
          "title": "求出位似比 $\\dfrac{OB}{OE}$",
          "work": [
            "$\\because OB:BE=1$",
            "$\\therefore OB=BE$",
            "$\\because$ 题图中点 $B$ 在线段 $OE$ 上",
            "$\\therefore OE=OB+BE=OB+OB=2OB$",
            "$\\therefore \\dfrac{OB}{OE}=\\dfrac{OB}{2OB}=\\dfrac{1}{2}$",
            "$\\because \\triangle ABC$ 与 $\\triangle DEF$ 是位似图形，点 $O$ 是位似中心",
            "$\\therefore \\triangle ABC\\sim\\triangle DEF$，且相似比等于 $\\dfrac{OB}{OE}=\\dfrac{1}{2}$（位似图形的相似比等于对应点到位似中心的距离之比）"
          ],
          "why": "相似比必须是对应点到位似中心 $O$ 的距离之比，也就是 $OB$ 比 $OE$，不能直接拿 $OB$ 比 $BE$。"
        },
        {
          "title": "用相似比的平方求 $S_{\\triangle DEF}$",
          "work": [
            "$\\because \\triangle ABC\\sim\\triangle DEF$，相似比为 $\\dfrac{1}{2}$",
            "$\\therefore \\dfrac{S_{\\triangle ABC}}{S_{\\triangle DEF}}=\\left(\\dfrac{1}{2}\\right)^2=\\dfrac{1}{4}$（相似三角形面积的比等于相似比的平方）",
            "代入 $S_{\\triangle ABC}=2$，得 $\\dfrac{2}{S_{\\triangle DEF}}=\\dfrac{1}{4}$",
            "$S_{\\triangle DEF}=2\\times4=8$（交叉相乘）"
          ],
          "why": "面积的比是相似比的平方，先平方再代入已知面积。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$S_{\\triangle DEF}=2\\times4=8$"
      ],
      "pitfalls": [
        "直接拿 $OB:BE=1$ 当成相似比，算出 $S_{\\triangle DEF}=2$。位似比要从位似中心 $O$ 量起，是 $OB:OE=1:2$。",
        "求出相似比 $\\dfrac{1}{2}$ 后忘记平方，把 $S_{\\triangle DEF}$ 错算成 $2\\times2=4$。"
      ],
      "summary": "位似求面积：先把两段拼成“点到位似中心的距离”求出相似比，再把相似比平方得到面积比。"
    },
    "14": {
      "answer": "$14$",
      "knowledge": [
        {
          "name": "两边成比例且夹角相等的两个三角形相似（SAS）",
          "content": "两个三角形有两组对应边的比相等，并且这两组边的夹角相等，这两个三角形相似。旋转后线段长度不变且共顶点时常用。"
        },
        {
          "name": "相似三角形的对应边成比例",
          "content": "两个三角形相似时，对应边的比都等于相似比。证明相似后用来求未知线段的长。"
        }
      ],
      "keys": [
        {
          "q": "夹臂 $AC$，$BD$ 可分别绕点 $M$，$N$ 旋转",
          "m": "旋转不改变每根夹臂上的长度，所以张开后 $AM$、$CM$、$BN$、$DN$ 和 $MN$ 的长都和原来一样。",
          "at": [
            [
              1,
              "$\\because$ 旋转不改变夹臂上各段及转轴间的长度"
            ]
          ]
        },
        {
          "q": "$AM = BN = 20\\text{ mm}$，$CM = DN = 15\\text{ mm}$",
          "m": "两条夹臂的总长都是 $20+15=35\\text{ mm}$，所以 $\\dfrac{AM}{AC}=\\dfrac{AN}{AD}=\\dfrac{20}{35}$。",
          "at": [
            [
              1,
              "$\\therefore AC=AM+CM=20+15=35$"
            ],
            [
              1,
              "$AD=AN+DN=20+15=35$"
            ]
          ]
        },
        {
          "q": "$MN = 8\\text{ mm}$",
          "m": "$MN$ 与所求的 $CD$ 是相似三角形的一组对应边。",
          "at": [
            [
              2,
              "代入 $MN=8$，得 $\\dfrac{8}{CD}=\\dfrac{4}{7}$"
            ]
          ]
        },
        {
          "q": "$A$，$B$ 两点重合",
          "m": "点 $B$ 落到点 $A$ 处，于是 $AN=BN=20\\text{ mm}$，$AD=BD=35\\text{ mm}$，$\\triangle AMN$ 和 $\\triangle ACD$ 共用顶角 $\\angle A$。",
          "at": [
            [
              1,
              "$\\because$ 图（c）中 $A$，$B$ 两点重合"
            ]
          ]
        },
        {
          "goal": true,
          "q": "夹嘴间的距离 $CD$ 的长",
          "m": "连接 $CD$，通过 $\\triangle AMN\\sim\\triangle ACD$ 列出比例式求出 $CD$。"
        }
      ],
      "idea": "在图（c）中连接 $CD$，因为 $A$、$B$ 重合且每段长度不变，算出 $AC=AD=35\\text{ mm}$，用两边成比例且夹角相等证明 $\\triangle AMN\\sim\\triangle ACD$，再列比例式求 $CD$。",
      "steps": [
        {
          "title": "连接 $CD$，证明 $\\triangle AMN\\sim\\triangle ACD$",
          "work": [
            "在图（c）中连接 $CD$（图中红色虚线）",
            "$\\because$ 旋转不改变夹臂上各段及转轴间的长度",
            "$\\because$ 图（c）中 $A$，$B$ 两点重合",
            "$\\therefore AN=BN=20\\text{ mm}$，$AM=20\\text{ mm}$，$CM=DN=15\\text{ mm}$，$MN=8\\text{ mm}$",
            "$\\therefore AC=AM+CM=20+15=35$（$\\text{mm}$），$AD=AN+DN=20+15=35$（$\\text{mm}$）",
            "$\\therefore \\dfrac{AM}{AC}=\\dfrac{20}{35}=\\dfrac{4}{7}$，$\\dfrac{AN}{AD}=\\dfrac{20}{35}=\\dfrac{4}{7}$",
            "$\\therefore \\dfrac{AM}{AC}=\\dfrac{AN}{AD}$",
            "又 $\\because \\angle MAN=\\angle CAD$（公共角）",
            "$\\therefore \\triangle AMN\\sim\\triangle ACD$（图中蓝色与橙色区域，两边成比例且夹角相等的两个三角形相似）"
          ],
          "why": "燕尾夹张开后 $M$ 在 $AC$ 上、$N$ 在 $AD$ 上，两边的比都是 $20:35$，正好构成共顶角的相似三角形。"
        },
        {
          "title": "列比例式求 $CD$",
          "work": [
            "$\\because \\triangle AMN\\sim\\triangle ACD$",
            "$\\therefore \\dfrac{MN}{CD}=\\dfrac{AM}{AC}=\\dfrac{4}{7}$（相似三角形的对应边成比例）",
            "代入 $MN=8$，得 $\\dfrac{8}{CD}=\\dfrac{4}{7}$",
            "$4CD=56$（交叉相乘）",
            "$CD=14$（$\\text{mm}$，两边都除以 $4$）"
          ],
          "why": "$MN$ 和 $CD$ 分别是 $\\triangle AMN$ 与 $\\triangle ACD$ 中公共角 $\\angle A$ 的对边，是对应边。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$CD=14$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 235.55\"><polygon points=\"351.46,51.62 55.85,69.5 86.51,183.93\" fill=\"#f59e0b\" fill-opacity=\"0.12\" stroke=\"none\"/><polygon points=\"351.46,51.62 182.54,61.84 200.06,127.22\" fill=\"#2563eb\" fill-opacity=\"0.18\" stroke=\"none\"/><line x1=\"351.46\" y1=\"51.62\" x2=\"55.85\" y2=\"69.5\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"351.46\" y1=\"51.62\" x2=\"86.51\" y2=\"183.93\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"182.54\" y1=\"61.84\" x2=\"200.06\" y2=\"127.22\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"55.85\" y1=\"69.5\" x2=\"86.51\" y2=\"183.93\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"351.46\" cy=\"51.62\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"357.46\" y=\"56.62\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A(B)</text><circle cx=\"182.54\" cy=\"61.84\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"174.54\" y=\"53.84\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><circle cx=\"200.06\" cy=\"127.22\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"204.06\" y=\"143.22\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">N</text><circle cx=\"55.85\" cy=\"69.5\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"39.85\" y=\"71.5\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"86.51\" cy=\"183.93\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"70.51\" y=\"195.93\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><text x=\"259\" y=\"48.73\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">20</text><text x=\"111.19\" y=\"57.67\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">15</text><text x=\"197.3\" y=\"98.53\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">8</text></svg>",
          "caption": "图（c）中连接 $CD$，得到共顶角 $\\angle A$ 的相似三角形 $\\triangle AMN\\sim\\triangle ACD$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助线 $CD$，即要求的夹嘴间距离"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "$\\triangle AMN$，底边 $MN=8\\text{ mm}$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\triangle ACD$，与 $\\triangle AMN$ 相似"
            }
          ]
        }
      ],
      "pitfalls": [
        "把比例写成了 $\\dfrac{AM}{CM}=\\dfrac{MN}{CD}$，也就是 $\\dfrac{20}{15}=\\dfrac{8}{CD}$，错算成 $CD=6$。$MN$ 和 $CD$ 是两个三角形的底边，必须用整条边 $AC=AM+CM=35$ 来比，不能用下段 $CM=15$。"
      ],
      "summary": "实际生活里的剪刀、夹子张开问题：找准不变的线段长度，连接两端的距离构造相似三角形，注意要用“小边比整边”。"
    },
    "15": {
      "answer": "$\\dfrac{4\\sqrt{5}}{15}$",
      "knowledge": [
        {
          "name": "三角形的中位线定理",
          "content": "连接三角形两边中点的线段叫做三角形的中位线，中位线平行于第三边，并且等于第三边的一半。看到两条边的中点时，常连中位线和第三边。"
        },
        {
          "name": "全等三角形与相似三角形的综合运用",
          "content": "在正方形里，两条直角边分别相等的直角三角形全等，由此能推出对应角相等，进而推出两条线段互相垂直，再用相似求高或线段长。"
        }
      ],
      "keys": [
        {
          "q": "正方形 $ABCD$ 中，$AB = 2$",
          "m": "四条边都是 $2$，四个角都是 $90^\\circ$。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是正方形，$AB=2$"
            ]
          ]
        },
        {
          "q": "$E$，$F$ 分别为边 $AB$，$AD$ 的中点",
          "m": "$AE=BE=AF=DF=1$，并且连接 $EF$、$BD$ 后，$EF$ 是 $\\triangle ABD$ 的中位线。",
          "at": [
            [
              1,
              "$\\because E$，$F$ 分别为 $AB$，$AD$ 的中点"
            ],
            [
              2,
              "$\\because E$，$F$ 分别为 $AB$，$AD$ 的中点"
            ]
          ]
        },
        {
          "q": "$BF$ 与 $ED$，$EC$ 分别交于点 $M$，$N$",
          "m": "点 $N$ 和点 $M$ 都在 $BF$ 上，只要分别算出 $BM$ 和 $BN$，相减就是 $MN$。",
          "at": [
            [
              4,
              "$\\therefore MN=BM-BN$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$MN$ 的长",
          "m": "先求 $BF$，再用中位线加相似求 $BM$，用全等证垂直加相似求 $BN$，最后相减。"
        }
      ],
      "idea": "先用勾股定理求 $BF=\\sqrt{5}$；再连接 $EF$ 和 $BD$，用中位线和 $\\triangle MEF\\sim\\triangle MDB$ 求出 $BM=\\dfrac{2}{3}BF$；接着证 $\\triangle BAF\\cong\\triangle CBE$ 推出 $BF\\perp EC$，用 $\\triangle BNE\\sim\\triangle BAF$ 求出 $BN=\\dfrac{2\\sqrt{5}}{5}$；最后用 $BM-BN$ 算出 $MN$。",
      "steps": [
        {
          "title": "用勾股定理求 $BF$",
          "work": [
            "$\\because$ 四边形 $ABCD$ 是正方形，$AB=2$",
            "$\\therefore AB=BC=AD=2$，$\\angle A=\\angle ABC=90^\\circ$（正方形的四条边相等，四个角都是直角）",
            "$\\because E$，$F$ 分别为 $AB$，$AD$ 的中点",
            "$\\therefore AE=BE=\\dfrac{1}{2}AB=1$，$AF=DF=\\dfrac{1}{2}AD=1$",
            "在 $\\text{Rt}\\triangle BAF$ 中，$BF=\\sqrt{AB^2+AF^2}=\\sqrt{2^2+1^2}=\\sqrt{5}$（勾股定理）"
          ],
          "why": "$M$ 和 $N$ 都在 $BF$ 上，先把整条线段 $BF$ 的长度算出来。"
        },
        {
          "title": "连 $EF$ 和 $BD$，用相似求 $BM$",
          "work": [
            "连接 $EF$，$BD$（图中两条红色虚线）",
            "$\\because E$，$F$ 分别为 $AB$，$AD$ 的中点",
            "$\\therefore EF$ 是 $\\triangle ABD$ 的中位线，$EF\\parallel BD$ 且 $EF=\\dfrac{1}{2}BD$（三角形的中位线定理）",
            "$\\therefore \\angle MEF=\\angle MDB$，$\\angle MFE=\\angle MBD$（两直线平行，内错角相等）",
            "$\\therefore \\triangle MEF\\sim\\triangle MDB$（图中两个橙色区域，两角分别相等的两个三角形相似）",
            "$\\therefore \\dfrac{MF}{MB}=\\dfrac{EF}{DB}=\\dfrac{1}{2}$（相似三角形的对应边成比例）",
            "$\\therefore MB=2MF$",
            "$\\because MB+MF=BF=\\sqrt{5}$",
            "$\\therefore 3MF=\\sqrt{5}$，得 $MF=\\dfrac{\\sqrt{5}}{3}$，$BM=2MF=\\dfrac{2\\sqrt{5}}{3}$"
          ],
          "why": "看到两个中点 $E$、$F$ 就想到连中位线 $EF$ 和对角线 $BD$，立刻得到相似比为 $1:2$ 的一对相似三角形。"
        },
        {
          "title": "证 $BF\\perp EC$，再用相似求 $BN$",
          "work": [
            "在 $\\triangle BAF$ 和 $\\triangle CBE$ 中，$BA=CB=2$，$\\angle BAF=\\angle CBE=90^\\circ$，$AF=BE=1$",
            "$\\therefore \\triangle BAF\\cong\\triangle CBE$（SAS）",
            "$\\therefore \\angle ABF=\\angle BCE$（全等三角形的对应角相等）",
            "$\\because \\angle CBE=90^\\circ$",
            "$\\therefore \\angle BCE+\\angle BEC=90^\\circ$（直角三角形的两个锐角互余）",
            "$\\therefore \\angle ABF+\\angle BEC=90^\\circ$（等量代换）",
            "$\\therefore \\angle BNE=180^\\circ-(\\angle ABF+\\angle BEC)=180^\\circ-90^\\circ=90^\\circ$（三角形内角和为 $180^\\circ$，图中蓝色直角符号）",
            "在 $\\triangle BNE$ 和 $\\triangle BAF$ 中，$\\angle BNE=\\angle BAF=90^\\circ$，$\\angle EBN=\\angle FBA$（公共角）",
            "$\\therefore \\triangle BNE\\sim\\triangle BAF$（两角分别相等的两个三角形相似）",
            "$\\therefore \\dfrac{BN}{BA}=\\dfrac{BE}{BF}$（相似三角形的对应边成比例）",
            "代入 $BA=2$，$BE=1$，$BF=\\sqrt{5}$，得 $\\dfrac{BN}{2}=\\dfrac{1}{\\sqrt{5}}$",
            "$\\therefore BN=\\dfrac{2}{\\sqrt{5}}=\\dfrac{2\\sqrt{5}}{5}$（分子与分母同乘 $\\sqrt{5}$ 化简）"
          ],
          "why": "$\\triangle BAF$ 和 $\\triangle CBE$ 的两条直角边都是 $2$ 和 $1$，先证全等就能推出垂直，再由直角和公共角证相似算出 $BN$。"
        },
        {
          "title": "作差求 $MN$",
          "work": [
            "$\\because$ 点 $N$，$M$ 均在线段 $BF$ 上，且 $BN=\\dfrac{2\\sqrt{5}}{5}<\\dfrac{2\\sqrt{5}}{3}=BM$，点 $B$，$N$，$M$，$F$ 顺次排列",
            "$\\therefore MN=BM-BN$",
            "$=\\dfrac{2\\sqrt{5}}{3}-\\dfrac{2\\sqrt{5}}{5}$",
            "$=\\dfrac{10\\sqrt{5}}{15}-\\dfrac{6\\sqrt{5}}{15}$（通分，分母化成 $15$）",
            "$=\\dfrac{4\\sqrt{5}}{15}$（图中蓝色线段）"
          ],
          "why": "$BM$ 和 $BN$ 都以点 $B$ 为端点且都在 $BF$ 上，相减即得 $MN$。"
        }
      ],
      "crux": 2,
      "end": [
        4,
        "$=\\dfrac{4\\sqrt{5}}{15}$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 370 370\"><polygon points=\"144.75,144.75 64.26,185 185,64.26\" fill=\"#f59e0b\" fill-opacity=\"0.18\" stroke=\"none\"/><polygon points=\"144.75,144.75 305.74,64.26 64.26,305.74\" fill=\"#f59e0b\" fill-opacity=\"0.12\" stroke=\"none\"/><polygon points=\"64.26,64.26 64.26,305.74 305.74,305.74 305.74,64.26\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"64.26\" y1=\"305.74\" x2=\"185\" y2=\"64.26\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"64.26\" y1=\"185\" x2=\"305.74\" y2=\"64.26\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"64.26\" y1=\"185\" x2=\"305.74\" y2=\"305.74\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"64.26\" y1=\"185\" x2=\"185\" y2=\"64.26\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"64.26\" y1=\"305.74\" x2=\"305.74\" y2=\"64.26\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"144.75\" y1=\"144.75\" x2=\"112.56\" y2=\"209.15\" stroke=\"#2563eb\" stroke-width=\"2.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"105.4,205.57 101.82,212.73 108.98,216.3\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"64.26\" cy=\"64.26\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"49.26\" y=\"60.26\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"64.26\" cy=\"305.74\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"49.26\" y=\"319.74\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"305.74\" cy=\"305.74\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"311.74\" y=\"319.74\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"305.74\" cy=\"64.26\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"311.74\" y=\"60.26\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"64.26\" cy=\"185\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"48.26\" y=\"190\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"185\" cy=\"64.26\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"180\" y=\"55.26\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"144.75\" cy=\"144.75\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"125.75\" y=\"140.75\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><circle cx=\"112.56\" cy=\"209.15\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"120.56\" y=\"208.15\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">N</text></svg>",
          "caption": "连接中位线 $EF$ 与对角线 $BD$ 求 $BM$，利用 $BF\\perp EC$ 求 $BN$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助线 $EF$ 和 $BD$（$EF\\parallel BD$ 且 $EF=\\dfrac{1}{2}BD$）"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "相似三角形 $\\triangle MEF$ 与 $\\triangle MDB$"
            },
            {
              "color": "#2563eb",
              "style": "solid",
              "label": "所求线段 $MN$ 与直角符号 $\\angle BNE=90^\\circ$"
            }
          ]
        }
      ],
      "check": "用等面积法复核 $BN$：在 $\\text{Rt}\\triangle CBE$ 中，$CE=\\sqrt{2^2+1^2}=\\sqrt{5}$，$BN$ 是斜边 $CE$ 上的高，$\\dfrac{1}{2}BN\\cdot CE=\\dfrac{1}{2}BE\\cdot BC$，得 $BN=\\dfrac{1\\times2}{\\sqrt{5}}=\\dfrac{2\\sqrt{5}}{5}$，与第 3 步结果一致。",
      "pitfalls": [
        "把 $\\triangle BNE\\sim\\triangle BAF$ 的对应边写错，列成 $\\dfrac{BN}{AF}=\\dfrac{BE}{BF}$，会错算出 $BN=\\dfrac{\\sqrt{5}}{5}$。$BN$ 是 $\\angle EBN$ 的邻边，对应的是 $BA$，不是 $AF$。"
      ],
      "summary": "正方形中点交点求线段差：把所求线段写成同端点两段之差，分别用中位线构造相似和全等证垂直来求。"
    },
    "16": {
      "answer": "$EF=6$",
      "knowledge": [
        {
          "name": "平行线分线段成比例定理",
          "content": "两条直线被一组平行线所截，所得的对应线段成比例。已知一条截线上的两段和另一条截线的总长时，常用“下段比总长等于下段比总长”。"
        }
      ],
      "keys": [
        {
          "q": "$AD \\parallel BE \\parallel CF$",
          "m": "三条平行线截两条直线 $l_1$、$l_2$，可以用平行线分线段成比例定理列比例式。",
          "at": [
            [
              1,
              "$\\because AD\\parallel BE\\parallel CF$"
            ]
          ]
        },
        {
          "q": "$AB = 4$，$BC = 8$",
          "m": "先相加算出整条线段 $AC=4+8=12$，才能和已知的总长 $DF$ 对应。",
          "at": [
            [
              1,
              "$\\because AB=4$，$BC=8$"
            ]
          ]
        },
        {
          "q": "$DF = 9$",
          "m": "$DF$ 是右侧整条线段，和左侧整条线段 $AC$ 对应。",
          "at": [
            [
              1,
              "代入 $BC=8$，$AC=12$，$DF=9$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求 $EF$ 的长",
          "m": "用 $\\dfrac{EF}{DF}=\\dfrac{BC}{AC}$ 直接求出 $EF$。"
        }
      ],
      "idea": "先算出 $AC=AB+BC=12$，再用平行线分线段成比例定理列 $\\dfrac{EF}{DF}=\\dfrac{BC}{AC}$ 求解。",
      "steps": [
        {
          "title": "算总长 $AC$，列比例式求 $EF$",
          "work": [
            "$\\because AB=4$，$BC=8$，点 $B$ 在线段 $AC$ 上",
            "$\\therefore AC=AB+BC=4+8=12$",
            "$\\because AD\\parallel BE\\parallel CF$",
            "$\\therefore \\dfrac{EF}{DF}=\\dfrac{BC}{AC}$（平行线分线段成比例定理）",
            "代入 $BC=8$，$AC=12$，$DF=9$，得 $\\dfrac{EF}{9}=\\dfrac{8}{12}$",
            "$\\dfrac{EF}{9}=\\dfrac{2}{3}$（把 $\\dfrac{8}{12}$ 约分）",
            "$3EF=18$（交叉相乘）",
            "$EF=6$（两边都除以 $3$）"
          ],
          "why": "题目给的是整条 $DF$，要求的 $EF$ 是下面一段，所以在直线 $l_1$ 上也要取下面一段 $BC$ 比整条 $AC$。"
        }
      ],
      "end": [
        1,
        "$EF=6$"
      ],
      "check": "算出 $DE=DF-EF=9-6=3$，验证 $\\dfrac{DE}{EF}=\\dfrac{3}{6}=\\dfrac{1}{2}$，而 $\\dfrac{AB}{BC}=\\dfrac{4}{8}=\\dfrac{1}{2}$，两边的比相等，正确。",
      "pitfalls": [
        "把 $DF=9$ 误当成 $DE=9$，列成 $\\dfrac{EF}{9}=\\dfrac{8}{4}$ 而错算出 $EF=18$。读题时一定分清 $DF$ 是整条线段。"
      ],
      "summary": "平行线分线段成比例：左右两边取线段的位置要完全对应，给了整段就用“部分比整段”。"
    },
    "17": {
      "answer": "$E(-4,-6)$",
      "knowledge": [
        {
          "name": "相似多边形的性质",
          "content": "两个多边形相似时，对应边的比等于相似比。写“矩形 $OABC\\sim$ 矩形 $ODEF$”时，对应顶点按相同顺序排列，确定对应边必须看字母的先后顺序。"
        },
        {
          "name": "第三象限点的坐标特征",
          "content": "第三象限内点的横坐标和纵坐标都是负数；横坐标的绝对值是点到 $y$ 轴的距离，纵坐标的绝对值是点到 $x$ 轴的距离。"
        }
      ],
      "keys": [
        {
          "q": "矩形 $OABC \\sim$ 矩形 $ODEF$",
          "m": "按字母顺序，$O$ 对 $O$，$A$ 对 $D$，$B$ 对 $E$，$C$ 对 $F$，所以 $OA$ 的对应边是 $OD$，$OC$ 的对应边是 $OF$。",
          "at": [
            [
              2,
              "$\\because$ 矩形 $OABC\\sim$ 矩形 $ODEF$，相似比为 $3:2$"
            ]
          ]
        },
        {
          "q": "相似比为 $3 : 2$",
          "m": "前一个矩形 $OABC$ 的边与后一个矩形 $ODEF$ 的对应边之比是 $3:2$。",
          "at": [
            [
              2,
              "$\\therefore \\dfrac{OA}{OD}=\\dfrac{OC}{OF}=\\dfrac{3}{2}$"
            ]
          ]
        },
        {
          "q": "点 $B$ 的坐标为 $(9, 6)$",
          "m": "点 $B$ 在第一象限，所以水平边 $OA=9$，竖直边 $OC=6$。",
          "at": [
            [
              1,
              "$\\because$ 点 $B$ 的坐标为 $(9,6)$，四边形 $OABC$ 是矩形"
            ]
          ]
        },
        {
          "q": "点 $F$ 在 $x$ 轴负半轴，点 $D$ 在 $y$ 轴负半轴，点 $E$ 在第三象限",
          "src": "题图",
          "m": "点 $E$ 的横坐标是 $-OF$，纵坐标是 $-OD$，千万不要把横、纵坐标写反。",
          "at": [
            [
              3,
              "$\\because$ 题图中点 $F$ 在 $x$ 轴负半轴，点 $D$ 在 $y$ 轴负半轴"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求点 $E$ 的坐标",
          "m": "先求 $OD$ 和 $OF$ 的长，再结合点 $E$ 所在象限和坐标轴上的位置写出横、纵坐标。"
        }
      ],
      "idea": "先由点 $B(9,6)$ 读出 $OA$ 和 $OC$ 的长，再按相似符号的字母顺序写出对应边求出 $OD$ 和 $OF$，最后看题图确定 $OF$ 决定横坐标、$OD$ 决定纵坐标并加上负号。",
      "steps": [
        {
          "title": "由点 $B$ 的坐标求 $OA$ 和 $OC$",
          "work": [
            "$\\because$ 点 $B$ 的坐标为 $(9,6)$，四边形 $OABC$ 是矩形，点 $A$ 在 $x$ 轴正半轴，点 $C$ 在 $y$ 轴正半轴",
            "$\\therefore OA=9$，$OC=6$"
          ],
          "why": "在坐标系中，矩形顶点 $B$ 的横坐标就是 $OA$ 的长，纵坐标就是 $OC$ 的长。"
        },
        {
          "title": "按对应边顺序求 $OD$ 和 $OF$",
          "work": [
            "$\\because$ 矩形 $OABC\\sim$ 矩形 $ODEF$，相似比为 $3:2$",
            "$\\therefore \\dfrac{OA}{OD}=\\dfrac{OC}{OF}=\\dfrac{3}{2}$（相似多边形的对应边成比例）",
            "代入 $OA=9$，得 $\\dfrac{9}{OD}=\\dfrac{3}{2}$，交叉相乘得 $3OD=18$，解得 $OD=6$",
            "代入 $OC=6$，得 $\\dfrac{6}{OF}=\\dfrac{3}{2}$，交叉相乘得 $3OF=12$，解得 $OF=4$"
          ],
          "why": "$A$ 和 $D$ 都在第二个位置，$C$ 和 $F$ 都在第四个位置，所以 $OA$ 对应 $OD$，$OC$ 对应 $OF$。"
        },
        {
          "title": "结合图形位置写出点 $E$ 的坐标",
          "work": [
            "$\\because$ 题图中点 $F$ 在 $x$ 轴负半轴，点 $D$ 在 $y$ 轴负半轴，四边形 $ODEF$ 是矩形",
            "$\\therefore$ 点 $F$ 的坐标是 $(-4,0)$，点 $D$ 的坐标是 $(0,-6)$",
            "$\\therefore$ 点 $E$ 在第三象限，横坐标与点 $F$ 相同为 $-4$，纵坐标与点 $D$ 相同为 $-6$",
            "$\\therefore$ 点 $E$ 的坐标为 $(-4,-6)$"
          ],
          "why": "两个矩形不是位似位置，矩形 $ODEF$ 的长边 $OD$ 在 $y$ 轴上、短边 $OF$ 在 $x$ 轴上，必须看清坐标轴对应关系再写坐标。"
        }
      ],
      "crux": 2,
      "end": [
        3,
        "$\\therefore$ 点 $E$ 的坐标为 $(-4,-6)$"
      ],
      "pitfalls": [
        "把两个矩形误当成以原点为中心的位似图形，直接把 $(9,6)$ 乘 $-\\dfrac{2}{3}$ 错写成 $E(-6,-4)$。题图中 $D$ 在 $y$ 轴上、$F$ 在 $x$ 轴上，长边和短边的方向已经转过 $90^\\circ$。",
        "忘记点 $E$ 在第三象限，漏写负号错写成 $(4,6)$。"
      ],
      "summary": "坐标系里的相似多边形求坐标：先按相似字母顺序算对应边长，再看每条边落在哪条坐标轴的哪一半轴来定横纵坐标和符号。"
    },
    "18": {
      "answer": "$AC=\\dfrac{16}{3}$",
      "knowledge": [
        {
          "name": "平行线分线段成比例定理的推论",
          "content": "平行于三角形一边的直线截其他两边（或两边的延长线），所得的对应线段成比例。看到三角形里有一条边平行于底边时用。"
        }
      ],
      "keys": [
        {
          "q": "$DE \\parallel BC$",
          "m": "平行于 $\\triangle ABC$ 的边 $BC$，可以直接用对应线段成比例列方程。",
          "at": [
            [
              1,
              "$\\because DE\\parallel BC$"
            ]
          ]
        },
        {
          "q": "$AD = 3$，$DB = 5$",
          "m": "相加得整条边 $AB=3+5=8$，与所求整条边 $AC$ 对应。",
          "at": [
            [
              1,
              "$\\because AD=3$，$DB=5$"
            ]
          ]
        },
        {
          "q": "$AE = 2$",
          "m": "$AE$ 与 $AD$ 是对应段。",
          "at": [
            [
              1,
              "代入 $AD=3$，$AB=8$，$AE=2$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求 $AC$ 的长",
          "m": "列 $\\dfrac{AD}{AB}=\\dfrac{AE}{AC}$ 求出 $AC$。"
        }
      ],
      "idea": "先算出 $AB=AD+DB=8$，再由 $DE\\parallel BC$ 列出 $\\dfrac{AD}{AB}=\\dfrac{AE}{AC}$ 求解。",
      "steps": [
        {
          "title": "求 $AB$ 并列比例式求 $AC$",
          "work": [
            "$\\because AD=3$，$DB=5$，点 $D$ 在线段 $AB$ 上",
            "$\\therefore AB=AD+DB=3+5=8$",
            "$\\because DE\\parallel BC$",
            "$\\therefore \\dfrac{AD}{AB}=\\dfrac{AE}{AC}$（平行于三角形一边的直线截其他两边，所得的对应线段成比例）",
            "代入 $AD=3$，$AB=8$，$AE=2$，得 $\\dfrac{3}{8}=\\dfrac{2}{AC}$",
            "$3AC=16$（交叉相乘）",
            "$AC=\\dfrac{16}{3}$（两边都除以 $3$）"
          ],
          "why": "要求的是整条边 $AC$，用“上段比整边”一次就能直接算出 $AC$。"
        }
      ],
      "end": [
        1,
        "$AC=\\dfrac{16}{3}$"
      ],
      "check": "先求 $EC$ 验一遍：由 $\\dfrac{AD}{DB}=\\dfrac{AE}{EC}$ 得 $\\dfrac{3}{5}=\\dfrac{2}{EC}$，解得 $EC=\\dfrac{10}{3}$，所以 $AC=AE+EC=2+\\dfrac{10}{3}=\\dfrac{16}{3}$，正确。",
      "pitfalls": [
        "把 $DB=5$ 直接代进分母，列成 $\\dfrac{3}{5}=\\dfrac{2}{AC}$ 错算出 $\\dfrac{10}{3}$。$\\dfrac{10}{3}$ 是 $EC$ 的长，不是 $AC$ 的长。"
      ],
      "summary": "三角形内平行线求整条边长：先把已知两段加起来得到整条边，再列“部分比整边等于部分比整边”。"
    },
    "19": {
      "answer": "$\\triangle BAC\\sim\\triangle BDA$",
      "knowledge": [
        {
          "name": "两边成比例且夹角相等的两个三角形相似（SAS）",
          "content": "两个三角形有两组对应边的比相等，并且这两组边的夹角相等，这两个三角形相似。题目只给边长、又有一个公共角时用。"
        }
      ],
      "keys": [
        {
          "q": "$AB = 4$，$BD = 2$，$BC = 8$",
          "m": "算出两对对应边的比 $\\dfrac{BA}{BD}=\\dfrac{4}{2}=2$ 和 $\\dfrac{BC}{BA}=\\dfrac{8}{4}=2$，比值相等。",
          "at": [
            [
              1,
              "$\\because AB=4$，$BD=2$，$BC=8$"
            ]
          ]
        },
        {
          "q": "$\\angle B$ 同时是 $\\triangle BAC$ 和 $\\triangle BDA$ 的内角",
          "src": "题图",
          "m": "$\\angle B$ 是公共角，而且正好夹在 $BA,BC$ 与 $BD,BA$ 之间。",
          "at": [
            [
              2,
              "又 $\\because \\angle B=\\angle B$（公共角）"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求证：$\\triangle BAC \\sim \\triangle BDA$",
          "m": "按字母对应顺序检查夹 $\\angle B$ 的两边是否成比例。"
        }
      ],
      "idea": "先按要证的相似顺序找出夹公共角 $\\angle B$ 的两组对应边，算出它们的比都等于 $2$，再结合公共角 $\\angle B=\\angle B$ 用 SAS 证明相似。",
      "steps": [
        {
          "title": "计算夹 $\\angle B$ 的两组对应边的比",
          "work": [
            "$\\because AB=4$，$BD=2$，$BC=8$",
            "$\\therefore \\dfrac{BA}{BD}=\\dfrac{4}{2}=2$",
            "$\\dfrac{BC}{BA}=\\dfrac{8}{4}=2$",
            "$\\therefore \\dfrac{BA}{BD}=\\dfrac{BC}{BA}$"
          ],
          "why": "按 $\\triangle BAC\\sim\\triangle BDA$ 的字母顺序，夹 $\\angle B$ 的两边 $BA,BC$ 分别对应 $BD,BA$，所以分别算这两组的比。"
        },
        {
          "title": "结合公共角证明相似",
          "work": [
            "又 $\\because \\angle B=\\angle B$（公共角）",
            "$\\therefore \\triangle BAC\\sim\\triangle BDA$（两边成比例且夹角相等的两个三角形相似）"
          ],
          "why": "$\\angle B$ 正是 $BA,BC$ 的夹角，也是 $BD,BA$ 的夹角，完全符合 SAS 判定定理。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore \\triangle BAC\\sim\\triangle BDA$"
      ],
      "pitfalls": [
        "把分子分母写颠倒，写成 $\\dfrac{BA}{BD}=\\dfrac{BA}{BC}$，算出来一边是 $2$ 一边是 $\\dfrac{1}{2}$ 就以为不相似。分子都要取同一个三角形 $\\triangle BAC$ 的边，分母都要取 $\\triangle BDA$ 的边。"
      ],
      "summary": "已知三边长和公共角证相似：先按要证的相似顺序找夹公共角的两组对应边，算比值相等后再加公共角用 SAS。"
    },
    "20": {
      "answer": "$24$",
      "knowledge": [
        {
          "name": "连比设参数法（设 $k$ 法）",
          "content": "已知 $a:b:c=m:n:p$ 时，可设 $a=mk$，$b=nk$，$c=pk$（$k\\ne0$），把三个未知数统一成一个未知数 $k$，代入已知方程求出 $k$，再求各未知数或代数式的值。"
        }
      ],
      "keys": [
        {
          "q": "$a : b : c = 1 : 3 : 2$",
          "m": "设 $a=k$，$b=3k$，$c=2k$，把三个字母变成一个字母 $k$。",
          "at": [
            [
              1,
              "设 $a=k$，$b=3k$，$c=2k$（$k\\ne0$）"
            ]
          ]
        },
        {
          "q": "$a + b + c = 24$",
          "m": "代入 $k$、$3k$、$2k$ 得到关于 $k$ 的一元一次方程，能求出 $k$。",
          "at": [
            [
              1,
              "代入 $a+b+c=24$，得 $k+3k+2k=24$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求 $a + 3b - 2c$ 的值",
          "m": "算出 $a$、$b$、$c$ 后再代入计算。"
        }
      ],
      "idea": "由连比设 $a=k$，$b=3k$，$c=2k$，代入 $a+b+c=24$ 求出 $k$ 及 $a,b,c$，再代入 $a+3b-2c$ 计算。",
      "steps": [
        {
          "title": "设 $k$ 求出 $a$，$b$，$c$",
          "work": [
            "$\\because a:b:c=1:3:2$",
            "设 $a=k$，$b=3k$，$c=2k$（$k\\ne0$）",
            "代入 $a+b+c=24$，得 $k+3k+2k=24$",
            "$6k=24$（合并同类项）",
            "$k=4$（两边都除以 $6$）",
            "$\\therefore a=4$，$b=3\\times4=12$，$c=2\\times4=8$"
          ],
          "why": "三个未知数只有一个方程，设 $k$ 可以马上变成只含一个未知数 $k$ 的简单方程。"
        },
        {
          "title": "代入求 $a+3b-2c$ 的值",
          "work": [
            "$a+3b-2c=4+3\\times12-2\\times8$",
            "$=4+36-16$",
            "$=24$"
          ],
          "why": "把求出的 $a=4$，$b=12$，$c=8$ 按顺序代入即可，注意先算乘法再算加减。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$=24$"
      ],
      "check": "直接用 $k$ 化简验一遍：$a+3b-2c=k+3(3k)-2(2k)=k+9k-4k=6k$，而已知 $a+b+c=6k=24$，所以结果正是 $24$，正确。",
      "pitfalls": [
        "把 $b=3k$ 和 $c=2k$ 写反，代成 $b=8$，$c=12$，会错算出 $4+24-24=4$。"
      ],
      "summary": "看到连比加等式：设出一份为 $k$，把每个字母用 $k$ 表示，解出 $k$ 后再代入求值。"
    },
    "21": {
      "answer": "（1）$\\triangle A'B'C'$ 见图解，顶点坐标为 $A'(1,-1)$，$B'(2,0)$，$C'(2,2)$；（2）$1:2$；（3）$\\left(-\\dfrac{1}{2}a,-\\dfrac{1}{2}b\\right)$",
      "knowledge": [
        {
          "name": "以原点为位似中心的坐标变化规律",
          "content": "以原点 $O$ 为位似中心，新图形与原图形的位似比为 $k$ 时：若两个图形在原点同侧，对应点坐标乘 $k$；若在原点异侧，对应点坐标乘 $-k$。画位似图形和写对应点坐标时用。"
        },
        {
          "name": "相似三角形周长的比等于相似比",
          "content": "位似三角形是相似三角形，它们的周长之比等于位似比（相似比）。"
        }
      ],
      "keys": [
        {
          "q": "$A(-2, 2)$，$B(-4, 0)$，$C(-4, -4)$",
          "m": "三个顶点都在 $y$ 轴左侧，把它们的横、纵坐标都乘 $-\\dfrac{1}{2}$ 就得到新三角形的顶点坐标。",
          "at": [
            [
              1,
              "由 $A(-2,2)$ 得"
            ],
            [
              1,
              "由 $B(-4,0)$ 得"
            ],
            [
              1,
              "由 $C(-4,-4)$ 得"
            ]
          ]
        },
        {
          "q": "在 $y$ 轴右侧",
          "m": "$\\triangle ABC$ 在 $y$ 轴左侧，新图形在 $y$ 轴右侧，说明两个三角形在原点 $O$ 的异侧，坐标要乘负数 $-\\dfrac{1}{2}$。",
          "at": [
            [
              1,
              "$\\triangle A'B'C'$ 在 $y$ 轴右侧，与 $\\triangle ABC$ 位于原点 $O$ 的异侧"
            ]
          ]
        },
        {
          "q": "位似比是 $1 : 2$",
          "m": "$\\triangle A'B'C'$ 与 $\\triangle ABC$ 的相似比是 $\\dfrac{1}{2}$，是缩小为原来的一半。",
          "at": [
            [
              1,
              "横坐标和纵坐标都乘 $-\\dfrac{1}{2}$"
            ],
            [
              2,
              "$\\because \\triangle A'B'C'$ 与 $\\triangle ABC$ 位似，位似比是 $1:2$"
            ]
          ]
        },
        {
          "q": "点 $M$ 的坐标为 $(a, b)$",
          "m": "三角形内部任意一点的坐标变化规律和顶点完全一样。",
          "at": [
            [
              3,
              "将点 $M(a,b)$ 的横坐标和纵坐标都乘 $-\\dfrac{1}{2}$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "请画出 $\\triangle A'B'C'$",
          "m": "先算出 $A'$、$B'$、$C'$ 的坐标，再在网格中描点并顺次连线。"
        }
      ],
      "idea": "先由“$y$ 轴右侧”和“位似比 $1:2$”确定异侧位似系数为 $-\\dfrac{1}{2}$，算出三个新顶点坐标画图；第（2）问直接用周长比等于相似比；第（3）问把 $(a,b)$ 同乘 $-\\dfrac{1}{2}$。",
      "steps": [
        {
          "title": "（1）算出新顶点坐标并画图",
          "work": [
            "$\\because \\triangle ABC$ 在 $y$ 轴左侧，$\\triangle A'B'C'$ 在 $y$ 轴右侧，与 $\\triangle ABC$ 位于原点 $O$ 的异侧，且位似比是 $1:2$",
            "$\\therefore$ 把 $\\triangle ABC$ 各顶点的横坐标和纵坐标都乘 $-\\dfrac{1}{2}$",
            "由 $A(-2,2)$ 得 $A'\\left(-2\\times\\left(-\\dfrac{1}{2}\\right),\\ 2\\times\\left(-\\dfrac{1}{2}\\right)\\right)$，即 $A'(1,-1)$",
            "由 $B(-4,0)$ 得 $B'\\left(-4\\times\\left(-\\dfrac{1}{2}\\right),\\ 0\\times\\left(-\\dfrac{1}{2}\\right)\\right)$，即 $B'(2,0)$",
            "由 $C(-4,-4)$ 得 $C'\\left(-4\\times\\left(-\\dfrac{1}{2}\\right),\\ -4\\times\\left(-\\dfrac{1}{2}\\right)\\right)$，即 $C'(2,2)$",
            "在坐标系中描出点 $A'(1,-1)$，$B'(2,0)$，$C'(2,2)$，顺次连接三个点，得到 $\\triangle A'B'C'$（图中红色三角形）"
          ],
          "why": "先算准三个顶点的坐标再描点，比直接用尺子量距离连线准确得多，且对应点连线（图中蓝色虚线）都经过原点 $O$。"
        },
        {
          "title": "（2）写出周长之比",
          "work": [
            "$\\because \\triangle A'B'C'$ 与 $\\triangle ABC$ 位似，位似比是 $1:2$",
            "$\\therefore \\triangle A'B'C'\\sim\\triangle ABC$，相似比为 $1:2$（位似图形一定是相似图形，位似比等于相似比）",
            "$\\therefore \\triangle A'B'C'$ 与 $\\triangle ABC$ 的周长之比为 $1:2$（相似三角形周长的比等于相似比）"
          ],
          "why": "周长的比等于相似比，不要错当成面积比去平方。"
        },
        {
          "title": "（3）写出对应点 $M'$ 的坐标",
          "work": [
            "将点 $M(a,b)$ 的横坐标和纵坐标都乘 $-\\dfrac{1}{2}$",
            "$\\therefore$ 点 $M'$ 的坐标为 $\\left(-\\dfrac{1}{2}a,-\\dfrac{1}{2}b\\right)$"
          ],
          "why": "图形上及其内部的每一个点都按同样的异侧位似规律变化。"
        }
      ],
      "crux": 1,
      "end": [
        3,
        "$\\therefore$ 点 $M'$ 的坐标为 $\\left(-\\dfrac{1}{2}a,-\\dfrac{1}{2}b\\right)$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 364.69\"><polygon points=\"254.08,201.22 291.84,163.47 291.84,87.96\" fill=\"#e11d48\" fill-opacity=\"0.16\" stroke=\"none\"/><line x1=\"27.55\" y1=\"333.37\" x2=\"27.55\" y2=\"31.33\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"65.31\" y1=\"333.37\" x2=\"65.31\" y2=\"31.33\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"103.06\" y1=\"333.37\" x2=\"103.06\" y2=\"31.33\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"140.82\" y1=\"333.37\" x2=\"140.82\" y2=\"31.33\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"178.57\" y1=\"333.37\" x2=\"178.57\" y2=\"31.33\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"254.08\" y1=\"333.37\" x2=\"254.08\" y2=\"31.33\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"291.84\" y1=\"333.37\" x2=\"291.84\" y2=\"31.33\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"329.59\" y1=\"333.37\" x2=\"329.59\" y2=\"31.33\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"367.35\" y1=\"333.37\" x2=\"367.35\" y2=\"31.33\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"27.55\" y1=\"314.49\" x2=\"367.35\" y2=\"314.49\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"27.55\" y1=\"276.73\" x2=\"367.35\" y2=\"276.73\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"27.55\" y1=\"238.98\" x2=\"367.35\" y2=\"238.98\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"27.55\" y1=\"201.22\" x2=\"367.35\" y2=\"201.22\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"27.55\" y1=\"125.71\" x2=\"367.35\" y2=\"125.71\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"27.55\" y1=\"87.96\" x2=\"367.35\" y2=\"87.96\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"27.55\" y1=\"50.2\" x2=\"367.35\" y2=\"50.2\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"20\" y1=\"163.47\" x2=\"390\" y2=\"163.47\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"216.33\" y1=\"344.69\" x2=\"216.33\" y2=\"20\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M390,163.47 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M216.33,20 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"65.31\" y1=\"160.47\" x2=\"65.31\" y2=\"166.47\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"140.82\" y1=\"160.47\" x2=\"140.82\" y2=\"166.47\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"291.84\" y1=\"160.47\" x2=\"291.84\" y2=\"166.47\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"367.35\" y1=\"160.47\" x2=\"367.35\" y2=\"166.47\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"213.33\" y1=\"314.49\" x2=\"219.33\" y2=\"314.49\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"213.33\" y1=\"238.98\" x2=\"219.33\" y2=\"238.98\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"213.33\" y1=\"87.96\" x2=\"219.33\" y2=\"87.96\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><polygon points=\"140.82,87.96 65.31,163.47 65.31,314.49\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"254.08,201.22 291.84,163.47 291.84,87.96\" stroke=\"#e11d48\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"140.82\" y1=\"87.96\" x2=\"254.08\" y2=\"201.22\" stroke=\"#2563eb\" stroke-width=\"1.5\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"65.31\" y1=\"314.49\" x2=\"291.84\" y2=\"87.96\" stroke=\"#2563eb\" stroke-width=\"1.5\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"386\" y=\"181.47\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"224.33\" y=\"26\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"202.33\" y=\"189.47\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><text x=\"136.82\" y=\"179.47\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-2</text><text x=\"363.35\" y=\"179.47\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">4</text><text x=\"198.33\" y=\"318.49\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-4</text><text x=\"198.33\" y=\"242.98\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-2</text><text x=\"198.33\" y=\"91.96\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">2</text><circle cx=\"140.82\" cy=\"87.96\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"126.82\" y=\"81.96\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"65.31\" cy=\"163.47\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"50.31\" y=\"156.47\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"65.31\" cy=\"314.49\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"49.31\" y=\"320.49\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"254.08\" cy=\"201.22\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"258.08\" y=\"216.22\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">A'</text><circle cx=\"291.84\" cy=\"163.47\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"297.84\" y=\"177.47\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">B'</text><circle cx=\"291.84\" cy=\"87.96\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"297.84\" y=\"82.96\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">C'</text></svg>",
          "caption": "在 $y$ 轴右侧画出与 $\\triangle ABC$ 位似比为 $1:2$ 的 $\\triangle A'B'C'$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "solid",
              "label": "所求 $\\triangle A'B'C'$，顶点为 $A'(1,-1)$，$B'(2,0)$，$C'(2,2)$"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "对应点连线 $AA'$ 与 $CC'$，均经过位似中心 $O$"
            }
          ]
        }
      ],
      "check": "检验 $C(-4,-4)$ 到 $O$ 的距离是 $4\\sqrt{2}$，$C'(2,2)$ 到 $O$ 的距离是 $2\\sqrt{2}$，比值正好是 $1:2$，且点 $C'$ 在直线 $OC$ 的另一侧，正确。",
      "pitfalls": [
        "漏看“在 $y$ 轴右侧”，把坐标乘正数 $\\dfrac{1}{2}$ 画在了 $y$ 轴左侧，且第（3）问错写成 $\\left(\\dfrac{1}{2}a,\\dfrac{1}{2}b\\right)$。",
        "把位似比 $1:2$ 当成放大 $2$ 倍，错把坐标乘 $-2$。顺序是“$\\triangle A'B'C'$ 与 $\\triangle ABC$ 位似比是 $1:2$”，新图形是原图形的一半。"
      ],
      "summary": "原点为中心的位似作图：先定同侧（乘正）还是异侧（乘负），再看新图比原图定倍数，把每个顶点坐标同乘这个数后描点连线。"
    },
    "22": {
      "answer": "矩形花坛的两条邻边的长分别为 $6$ 米和 $12$ 米",
      "knowledge": [
        {
          "name": "相似三角形对应高的比等于相似比",
          "content": "两个三角形相似时，对应边上的高之比等于对应边之比。三角形内接矩形求边长时，作大三角形底边上的高，利用小三角形与大三角形对应高的比等于底边之比列方程。"
        }
      ],
      "keys": [
        {
          "q": "小道 $m$、$n$ 之间的距离为 $9$ 米",
          "m": "过点 $A$ 作 $BC$ 的垂线 $AF$，平行线间的距离处处相等，所以高 $AF=9$ 米。",
          "at": [
            [
              1,
              "则 $AF=9$ 米"
            ]
          ]
        },
        {
          "q": "$BC = 36$ 米",
          "m": "$BC$ 是大三角形 $\\triangle ABC$ 的底边，与小三角形的底边 $DE$ 对应。",
          "at": [
            [
              2,
              "代入 $AK=9-x$，$AF=9$，$DE=2x$，$BC=36$"
            ]
          ]
        },
        {
          "q": "矩形 $DGHE$",
          "m": "矩形的对边平行且四个角是直角，所以 $DE\\parallel BC$，且小三角形的高 $AK=AF-DG$。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $DGHE$ 是矩形"
            ]
          ]
        },
        {
          "q": "$DG : DE = 1 : 2$",
          "m": "设较短边 $DG=x$ 米，则 $DE=2x$ 米，把两条邻边用一个未知数表示出来。",
          "at": [
            [
              1,
              "设 $DG=x$ 米（$x>0$），由 $DG:DE=1:2$ 得 $DE=2x$ 米"
            ]
          ]
        },
        {
          "goal": true,
          "q": "矩形花坛的两条邻边的长",
          "m": "解出 $x$ 后，要把 $DG$ 和 $DE$ 两条边的长度都写出来并作答。"
        }
      ],
      "idea": "设 $DG=x$ 米、$DE=2x$ 米，过点 $A$ 作 $AF\\perp BC$ 交 $DE$ 于点 $K$，先用矩形性质得到 $AK=9-x$，再证 $\\triangle ADE\\sim\\triangle ABC$，利用对应高的比等于相似比列方程求 $x$。",
      "steps": [
        {
          "title": "设未知数，作高 $AF$ 并表示出 $AK$",
          "work": [
            "设 $DG=x$ 米（$x>0$），由 $DG:DE=1:2$ 得 $DE=2x$ 米",
            "过点 $A$ 作 $AF\\perp BC$ 于点 $F$，交 $DE$ 于点 $K$（图中红色虚线），则 $AF=9$ 米（两条平行线 $m$、$n$ 间的距离为 $9$ 米）",
            "$\\because$ 四边形 $DGHE$ 是矩形",
            "$\\therefore DE\\parallel GH$（即 $DE\\parallel BC$），$\\angle DGH=90^\\circ$（矩形的对边平行，四个角都是直角）",
            "$\\because AF\\perp BC$",
            "$\\therefore \\angle AFC=90^\\circ$，$\\angle KFG=90^\\circ$（垂直的定义）",
            "$\\therefore \\angle AKE=\\angle AFC=90^\\circ$（两直线平行，同位角相等），即 $AK\\perp DE$",
            "$\\therefore \\angle DKF=\\angle AKE=90^\\circ$（对顶角相等）",
            "$\\therefore$ 四边形 $DKFG$ 是矩形（有三个角是直角的四边形是矩形）",
            "$\\therefore KF=DG=x$ 米（矩形的对边相等）",
            "$\\therefore AK=AF-KF=(9-x)$ 米"
          ],
          "why": "把矩形的宽 $DG$ 转化到高 $AF$ 上的线段 $KF$，就能算出上面小三角形 $\\triangle ADE$ 的高 $AK$。"
        },
        {
          "title": "证 $\\triangle ADE\\sim\\triangle ABC$，列方程求解",
          "work": [
            "$\\because DE\\parallel BC$",
            "$\\therefore \\angle ADE=\\angle B$，$\\angle AED=\\angle C$（两直线平行，同位角相等）",
            "$\\therefore \\triangle ADE\\sim\\triangle ABC$（两角分别相等的两个三角形相似，图中橙色区域为 $\\triangle ADE$）",
            "$\\therefore \\dfrac{AK}{AF}=\\dfrac{DE}{BC}$（相似三角形对应高的比等于相似比）",
            "代入 $AK=9-x$，$AF=9$，$DE=2x$，$BC=36$，得 $\\dfrac{9-x}{9}=\\dfrac{2x}{36}$",
            "$\\dfrac{9-x}{9}=\\dfrac{x}{18}$（右边约分）",
            "$2(9-x)=x$（两边都乘 $18$ 去分母）",
            "$18-2x=x$（去括号）",
            "$3x=18$（移项、合并同类项）",
            "$x=6$（两边都除以 $3$）",
            "经检验，$x=6$ 满足 $0<x<9$，符合题意",
            "$\\therefore DG=6$ 米，$DE=2x=12$ 米",
            "答：矩形花坛的两条邻边的长分别为 $6$ 米和 $12$ 米。"
          ],
          "why": "把高之比和底边之比列成一元一次方程，解出 $x$ 就同时知道了矩形的两条邻边。"
        }
      ],
      "crux": 1,
      "end": [
        2,
        "$\\therefore DG=6$ 米，$DE=2x=12$ 米"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 173.33\"><polygon points=\"200.95,43.81 150.16,72.38 264.44,72.38\" fill=\"#f59e0b\" fill-opacity=\"0.18\" stroke=\"none\"/><line x1=\"24.76\" y1=\"43.81\" x2=\"415.24\" y2=\"43.81\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"24.76\" y1=\"129.52\" x2=\"415.24\" y2=\"129.52\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"200.95,43.81 48.57,129.52 391.43,129.52\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"150.16,72.38 150.16,129.52 264.44,129.52 264.44,72.38\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"200.95\" y1=\"43.81\" x2=\"200.95\" y2=\"129.52\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"200.95,121.52 208.95,121.52 208.95,129.52\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"200.95,65.38 207.95,65.38 207.95,72.38\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"200.95\" cy=\"43.81\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"195.95\" y=\"35.81\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"48.57\" cy=\"129.52\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"44.57\" y=\"146.52\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"391.43\" cy=\"129.52\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"387.43\" y=\"146.52\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"150.16\" cy=\"72.38\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"134.16\" y=\"70.38\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"264.44\" cy=\"72.38\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"270.44\" y=\"70.38\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"150.16\" cy=\"129.52\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"145.16\" y=\"146.52\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><circle cx=\"264.44\" cy=\"129.52\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"259.44\" y=\"146.52\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">H</text><circle cx=\"200.95\" cy=\"72.38\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"206.95\" y=\"87.38\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">K</text><circle cx=\"200.95\" cy=\"129.52\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"195.95\" y=\"146.52\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">F</text><text x=\"27.62\" y=\"58.81\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">m</text><text x=\"27.62\" y=\"146.52\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">n</text></svg>",
          "caption": "过点 $A$ 作 $AF\\perp BC$ 交 $DE$ 于点 $K$，利用 $\\triangle ADE\\sim\\triangle ABC$ 的对应高列方程",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助高 $AF$（$AF=9$ 米，$KF=DG=x$ 米，$AK=9-x$ 米）"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\triangle ADE$，与 $\\triangle ABC$ 相似"
            }
          ]
        }
      ],
      "check": "代入检验：$DG=6$，$DE=12$ 时，$AK=9-6=3$，高之比 $\\dfrac{AK}{AF}=\\dfrac{3}{9}=\\dfrac{1}{3}$，底边之比 $\\dfrac{DE}{BC}=\\dfrac{12}{36}=\\dfrac{1}{3}$，高之比与底边之比相等，且 $6<9$，正确。",
      "pitfalls": [
        "把比例式误列成 $\\dfrac{x}{9}=\\dfrac{2x}{36}$，忘了 $\\triangle ADE$ 的高是上面的 $AK=9-x$，不是下面的 $KF=x$。",
        "算出 $x=6$ 就停止，忘记再算另一条邻边 $DE=2x=12$ 米。"
      ],
      "summary": "三角形内接矩形问题：过顶点作底边的高，用“小高比大高等于小底比大底”列出关于矩形边长的方程。"
    },
    "23": {
      "answer": "（1）$10$；$13$；（2）$EP=2.3\\text{ m}$",
      "knowledge": [
        {
          "name": "光的反射与相似三角形",
          "content": "光线照到水平平面镜上反射时，反射角等于入射角，所以两条光线与水平地面的夹角也相等。结合人和物体垂直于地面，可以得到一对相似直角三角形。"
        },
        {
          "name": "矩形的判定与性质",
          "content": "有三个角是直角的四边形是矩形，矩形的对边相等。把悬空水平线段 $EP$ 平移到地面 $QN$ 上时用。"
        }
      ],
      "keys": [
        {
          "q": "镜子在 $C$ 点时，小明能在镜中看到灯 $EP$ 的 $E$ 点",
          "m": "在镜子 $C$ 处满足反射规律，视线与地面夹角相等，即 $\\angle ACB=\\angle ECQ$。",
          "at": [
            [
              3,
              "$\\because \\angle ACB=\\angle ECQ$"
            ]
          ]
        },
        {
          "q": "镜子在 $D$ 点时，小明能在镜中看到灯 $MF$ 的 $F$ 点",
          "m": "在镜子 $D$ 处满足反射规律，即 $\\angle ADB=\\angle PDN$。",
          "at": [
            [
              1,
              "$\\because \\angle ADB=\\angle PDN$"
            ]
          ]
        },
        {
          "q": "$D$，$P$，$F$ 三点共线，且 $EP \\perp MN$，$FM \\perp MN$",
          "m": "三点共线说明 $\\angle MPF=\\angle NPD$ 是对顶角，加上垂直关系能证 $\\triangle PMF\\sim\\triangle PND$，还能在作 $EQ\\perp BN$ 后围出矩形 $EPNQ$。",
          "at": [
            [
              2,
              "$\\because D$，$P$，$F$ 三点共线"
            ],
            [
              3,
              "$\\because EP\\perp MN$，$MN\\perp BN$，$EQ\\perp BN$"
            ]
          ]
        },
        {
          "q": "$AB = 1.5\\text{ m}$，$BC = 1.2\\text{ m}$，$CD = 0.3\\text{ m}$，$DN = 10\\text{ m}$，$MF = 3\\text{ m}$",
          "m": "先拼出 $BD=BC+CD=1.5\\text{ m}$ 和 $CN=CD+DN=10.3\\text{ m}$，再分别代入各比例式。",
          "at": [
            [
              1,
              "$BD=BC+CD=1.2+0.3=1.5$"
            ],
            [
              4,
              "$CN=CD+DN=0.3+10=10.3$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求 $EP$ 长",
          "m": "过点 $E$ 向地面作垂线 $EQ$，把 $EP$ 转化为地面上的线段 $QN=CN-CQ$。"
        }
      ],
      "idea": "第（1）问先由镜子在 $D$ 处的反射证 $\\triangle ABD\\sim\\triangle PND$ 求出 $NP=10\\text{ m}$，再由三点共线证 $\\triangle PMF\\sim\\triangle PND$ 求出 $PM=3\\text{ m}$，相加得 $MN=13\\text{ m}$。第（2）问过点 $E$ 作 $EQ\\perp BN$ 于 $Q$，围出矩形 $EPNQ$，再由镜子在 $C$ 处的反射证 $\\triangle ABC\\sim\\triangle EQC$ 求出 $CQ=8\\text{ m}$，用 $CN-CQ$ 得 $EP$。",
      "steps": [
        {
          "title": "（1）证 $\\triangle ABD\\sim\\triangle PND$，求 $NP$",
          "work": [
            "$\\because AB\\perp BN$，$MN\\perp BN$（人直立、灯杆垂直于地面）",
            "$\\therefore \\angle ABD=\\angle PND=90^\\circ$（垂直的定义）",
            "$\\because \\angle ADB=\\angle PDN$（反射角等于入射角，等角的余角相等，图中绿色虚线为视线）",
            "$\\therefore \\triangle ABD\\sim\\triangle PND$（两角分别相等的两个三角形相似）",
            "$\\therefore \\dfrac{AB}{PN}=\\dfrac{BD}{ND}$（相似三角形的对应边成比例）",
            "$BD=BC+CD=1.2+0.3=1.5$（$\\text{m}$）",
            "代入 $AB=1.5$，$BD=1.5$，$ND=10$，得 $\\dfrac{1.5}{PN}=\\dfrac{1.5}{10}$",
            "$\\therefore NP=10$（$\\text{m}$）"
          ],
          "why": "$D$、$P$、$F$ 共线，所以从点 $D$ 看向点 $F$ 的视线正好经过灯杆上的点 $P$，直接构成直角三角形 $PND$。"
        },
        {
          "title": "（1）证 $\\triangle PMF\\sim\\triangle PND$，求 $MN$",
          "work": [
            "$\\because FM\\perp MN$",
            "$\\therefore \\angle PMF=90^\\circ=\\angle PND$（垂直的定义）",
            "$\\because D$，$P$，$F$ 三点共线",
            "$\\therefore \\angle MPF=\\angle NPD$（对顶角相等）",
            "$\\therefore \\triangle PMF\\sim\\triangle PND$（两角分别相等的两个三角形相似）",
            "$\\therefore \\dfrac{PM}{PN}=\\dfrac{MF}{ND}$（相似三角形的对应边成比例）",
            "代入 $PN=10$，$MF=3$，$ND=10$，得 $\\dfrac{PM}{10}=\\dfrac{3}{10}$",
            "$\\therefore PM=3$（$\\text{m}$）",
            "$\\therefore MN=NP+PM=10+3=13$（$\\text{m}$）"
          ],
          "why": "灯杆被点 $P$ 分成 $NP$ 和 $PM$ 两段，利用上面对顶的小直角三角形 $PMF$ 就能算出 $PM$。"
        },
        {
          "title": "（2）作 $EQ\\perp BN$，证 $\\triangle ABC\\sim\\triangle EQC$ 并求 $CQ$",
          "work": [
            "过点 $E$ 作 $EQ\\perp BN$ 于点 $Q$（图中红色虚线）",
            "$\\because EP\\perp MN$，$MN\\perp BN$，$EQ\\perp BN$",
            "$\\therefore \\angle EPN=\\angle PNQ=\\angle EQN=90^\\circ$（垂直的定义）",
            "$\\therefore$ 四边形 $EPNQ$ 是矩形（有三个角是直角的四边形是矩形，图中橙色区域）",
            "$\\therefore EQ=NP=10\\text{ m}$，$EP=QN$（矩形的对边相等）",
            "$\\because \\angle ABC=\\angle EQC=90^\\circ$",
            "$\\because \\angle ACB=\\angle ECQ$（反射角等于入射角，等角的余角相等，图中蓝色虚线为视线）",
            "$\\therefore \\triangle ABC\\sim\\triangle EQC$（两角分别相等的两个三角形相似）",
            "$\\therefore \\dfrac{AB}{EQ}=\\dfrac{BC}{CQ}$（相似三角形的对应边成比例）",
            "代入 $AB=1.5$，$EQ=10$，$BC=1.2$，得 $\\dfrac{1.5}{10}=\\dfrac{1.2}{CQ}$",
            "$1.5CQ=12$（交叉相乘）",
            "$CQ=8$（$\\text{m}$，两边都除以 $1.5$）"
          ],
          "why": "点 $E$ 悬在空中，向地面作垂线 $EQ$，就把求悬空水平段 $EP$ 转化成了求地面上的线段 $QN$，同时造出了直角三角形 $EQC$。"
        },
        {
          "title": "（2）求 $EP$ 的长",
          "work": [
            "$CN=CD+DN=0.3+10=10.3$（$\\text{m}$）",
            "$\\because$ 点 $Q$ 在线段 $CN$ 上（$CQ=8<10.3=CN$）",
            "$\\therefore QN=CN-CQ=10.3-8=2.3$（$\\text{m}$）",
            "$\\therefore EP=QN=2.3\\text{ m}$"
          ],
          "why": "线段 $CN$ 等于 $CQ$ 加 $QN$，用总长 $CN$ 减去刚求出的 $CQ$ 就是 $QN$，也就是 $EP$。"
        }
      ],
      "crux": 3,
      "end": [
        4,
        "$\\therefore EP=QN=2.3\\text{ m}$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 430 406.79\"><polygon points=\"263.75,117.5 317.14,117.5 317.14,349.64 263.75,349.64\" fill=\"#f59e0b\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"26.96\" y1=\"349.64\" x2=\"391.43\" y2=\"349.64\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"50.18\" y1=\"314.82\" x2=\"50.18\" y2=\"349.64\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"317.14\" y1=\"47.86\" x2=\"317.14\" y2=\"349.64\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"263.75\" y1=\"117.5\" x2=\"317.14\" y2=\"117.5\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"317.14\" y1=\"47.86\" x2=\"386.79\" y2=\"47.86\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"50.18\" y1=\"314.82\" x2=\"78.04\" y2=\"349.64\" stroke=\"#2563eb\" stroke-width=\"1.3\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"78.04\" y1=\"349.64\" x2=\"263.75\" y2=\"117.5\" stroke=\"#2563eb\" stroke-width=\"1.3\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"50.18\" y1=\"314.82\" x2=\"85\" y2=\"349.64\" stroke=\"#16a34a\" stroke-width=\"1.3\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"85\" y1=\"349.64\" x2=\"386.79\" y2=\"47.86\" stroke=\"#16a34a\" stroke-width=\"1.3\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"263.75\" y1=\"117.5\" x2=\"263.75\" y2=\"349.64\" stroke=\"#e11d48\" stroke-width=\"1.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"50.18,342.64 57.18,342.64 57.18,349.64\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"317.14,341.64 309.14,341.64 309.14,349.64\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"263.75,341.64 255.75,341.64 255.75,349.64\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"50.18\" cy=\"314.82\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"38.18\" y=\"308.82\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"50.18\" cy=\"349.64\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"37.18\" y=\"365.64\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"78.04\" cy=\"349.64\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"68.04\" y=\"365.64\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"85\" cy=\"349.64\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"88\" y=\"365.64\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"263.75\" cy=\"349.64\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"258.75\" y=\"365.64\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">Q</text><circle cx=\"317.14\" cy=\"349.64\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"313.14\" y=\"365.64\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">N</text><circle cx=\"317.14\" cy=\"117.5\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"324.14\" y=\"129.5\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text><circle cx=\"317.14\" cy=\"47.86\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"302.14\" y=\"43.86\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><circle cx=\"386.79\" cy=\"47.86\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"391.79\" y=\"51.86\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"263.75\" cy=\"117.5\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"246.75\" y=\"119.5\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text></svg>",
          "caption": "过点 $E$ 作 $EQ\\perp BN$，构造矩形 $EPNQ$ 与直角三角形 $EQC$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助线 $EQ$（$EQ\\perp BN$，$EQ=NP=10\\text{ m}$）"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "矩形 $EPNQ$，把 $EP$ 转化为地面线段 $QN$"
            },
            {
              "color": "#16a34a",
              "style": "dash",
              "label": "镜子在 $D$ 处的反射视线 $AD$、$DF$（第（1）问）"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "镜子在 $C$ 处的反射视线 $AC$、$CE$（第（2）问）"
            }
          ]
        }
      ],
      "check": "验算两组对应直角边的比：在 $D$ 处，$\\dfrac{AB}{BD}=\\dfrac{1.5}{1.5}=1$，$\\dfrac{PN}{ND}=\\dfrac{10}{10}=1$；在 $C$ 处，$\\dfrac{AB}{BC}=\\dfrac{1.5}{1.2}=1.25$，$\\dfrac{EQ}{CQ}=\\dfrac{10}{8}=1.25$，两组比完全相等，正确。",
      "pitfalls": [
        "第（1）问把 $BD$ 错用成 $BC=1.2$ 或 $CD=0.3$，漏掉了把 $BC$ 和 $CD$ 相加得 $BD=1.5$。",
        "第（2）问算 $QN$ 时拿 $DN=10$ 减 $CQ=8$ 错算出 $2\\text{ m}$。点 $C$ 在点 $D$ 的左边，到灯杆底部 $N$ 的距离是 $CN=CD+DN=10.3\\text{ m}$。"
      ],
      "summary": "镜面反射测高与测距：由反射得等角证相似；遇到悬空水平段时，向地面作垂线围出矩形，把悬空线段搬到地面上算。"
    },
    "24": {
      "answer": "（1）$DE=CF$；（2）$\\dfrac{3}{4}$；（3）$3\\sqrt{73}$",
      "knowledge": [
        {
          "name": "矩形内的垂直线段相似模型（十字架模型）",
          "content": "在矩形中，两条互相垂直的线段分别连接一组对边和另一组对边（或顶点到对边）时，过端点向对边作垂线，用“同角的余角相等”可证两个直角三角形相似，两条垂直线段的长度之比等于矩形对应边之比。"
        },
        {
          "name": "翻折（轴对称）的性质",
          "content": "图形沿折痕翻折后，对应线段相等、对应角相等，折痕垂直平分任意一对对应点的连线。翻折问题中先连对应点找垂直关系和等长线段。"
        },
        {
          "name": "轴对称求两条线段和的最小值",
          "content": "点 $A$、$B$ 在直线 $l$ 同侧，点 $G$ 在直线 $l$ 上运动，求 $AG+BG$ 的最小值时，作点 $B$ 关于直线 $l$ 的对称点 $B'$，连接 $AB'$，由“两点之间线段最短”得 $AG+BG=AG+B'G\\ge AB'$。"
        }
      ],
      "keys": [
        {
          "q": "正方形 $ABCD$ 中，点 $E$、$F$ 分别是 $AB$、$AD$ 上的点",
          "m": "正方形中 $DA=CD$ 且 $\\angle DAE=\\angle CDF=90^\\circ$，再由垂直得等角就能证全等。",
          "at": [
            [
              1,
              "$\\because$ 四边形 $ABCD$ 是正方形"
            ]
          ]
        },
        {
          "q": "$AD = 4$，$CD = 3$",
          "m": "矩形的长是 $4$、宽是 $3$，过点 $E$ 作 $BC$ 的垂线 $EM$ 后，$EM=CD=3$，$DA=4$。",
          "at": [
            [
              2,
              "$\\because$ 四边形 $ABCD$ 是矩形，$AD=4$，$CD=3$"
            ]
          ]
        },
        {
          "q": "$EF \\perp DG$",
          "m": "两条线段互相垂直，通过直角三角形两锐角互余可推得 $\\angle MEF=\\angle ADG$。",
          "at": [
            [
              2,
              "$\\because EF\\perp DG$"
            ]
          ]
        },
        {
          "q": "将四边形 $ABFE$ 沿 $EF$ 翻折，点 $B$ 的对应点 $G$ 恰好落在 $CD$ 上",
          "m": "翻折后折痕 $EF\\perp BG$，立刻可以套用第（2）问的结论把 $4EF$ 换成 $3BG$；同时点 $A$ 对点 $H$、点 $B$ 对点 $G$，可证 $BH=AG$。",
          "at": [
            [
              3,
              "$\\because$ 将四边形 $ABFE$ 沿 $EF$ 翻折，点 $B$ 的对应点是点 $G$，点 $A$ 的对应点是点 $H$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "$3BH + 4EF$ 的最小值",
          "m": "先把 $4EF$ 换成 $3BG$，再把 $BH$ 换成 $AG$，问题就变成了求 $3(AG+BG)$ 的最小值。"
        }
      ],
      "idea": "第（1）问用同角的余角相等证 $\\triangle DAE\\cong\\triangle CDF$ 得 $DE=CF$。第（2）问过点 $E$ 作 $EM\\perp BC$ 于 $M$，证 $\\triangle EMF\\sim\\triangle DAG$ 得 $\\dfrac{EF}{DG}=\\dfrac{EM}{DA}=\\dfrac{3}{4}$。第（3）问连接 $BG$、$AG$，由翻折得 $EF\\perp BG$，用第（2）问的结论把 $4EF$ 化成 $3BG$，再证 $\\triangle AOG\\cong\\triangle HOB$ 把 $BH$ 化成 $AG$，最后作点 $B$ 关于 $CD$ 的对称点 $B'$，用“两点之间线段最短”求出 $AG+BG$ 的最小值 $AB'$。",
      "steps": [
        {
          "title": "（1）证 $\\triangle DAE\\cong\\triangle CDF$，得 $DE=CF$",
          "work": [
            "设 $DE$ 与 $CF$ 交于点 $O$",
            "$\\because$ 四边形 $ABCD$ 是正方形",
            "$\\therefore DA=CD$，$\\angle DAE=\\angle CDF=90^\\circ$（正方形的四条边相等，四个角都是直角）",
            "$\\because DE\\perp CF$",
            "$\\therefore \\angle DOF=90^\\circ$（垂直的定义）",
            "在 $\\text{Rt}\\triangle DOF$ 中，$\\angle ADE+\\angle DFC=90^\\circ$（直角三角形的两个锐角互余）",
            "又 $\\because \\angle CDF=90^\\circ$",
            "在 $\\text{Rt}\\triangle CDF$ 中，$\\angle DCF+\\angle DFC=90^\\circ$（直角三角形的两个锐角互余）",
            "$\\therefore \\angle ADE=\\angle DCF$（同角的余角相等）",
            "在 $\\triangle DAE$ 和 $\\triangle CDF$ 中，$\\angle DAE=\\angle CDF$，$DA=CD$，$\\angle ADE=\\angle DCF$",
            "$\\therefore \\triangle DAE\\cong\\triangle CDF$（ASA）",
            "$\\therefore DE=CF$（全等三角形的对应边相等）"
          ],
          "why": "垂直关系加上直角，最常用“同角的余角相等”找到相等的锐角，再结合正方形边长相等证全等。"
        },
        {
          "title": "（2）作 $EM\\perp BC$，证 $\\triangle EMF\\sim\\triangle DAG$ 求 $\\dfrac{EF}{DG}$",
          "work": [
            "过点 $E$ 作 $EM\\perp BC$ 于点 $M$（第一幅图中红色虚线），设 $EF$ 与 $DG$ 交于点 $P$",
            "$\\because$ 四边形 $ABCD$ 是矩形，$AD=4$，$CD=3$",
            "$\\therefore \\angle A=\\angle B=90^\\circ$，$AB=CD=3$，$AD\\parallel BC$（矩形的四个角都是直角，对边平行且相等）",
            "$\\because EM\\perp BC$",
            "$\\therefore \\angle EMB=\\angle EMF=90^\\circ$（垂直的定义）",
            "$\\therefore$ 四边形 $ABME$ 是矩形（有三个角是直角的四边形是矩形）",
            "$\\therefore EM=AB=3$，$\\angle AEM=90^\\circ$，$\\angle MED=180^\\circ-90^\\circ=90^\\circ$（矩形的对边相等，四个角都是直角）",
            "$\\because EF\\perp DG$",
            "$\\therefore \\angle EPD=90^\\circ$（垂直的定义）",
            "在 $\\text{Rt}\\triangle EPD$ 中，$\\angle ADG+\\angle FED=90^\\circ$（直角三角形的两个锐角互余）",
            "又 $\\because \\angle MEF+\\angle FED=\\angle MED=90^\\circ$",
            "$\\therefore \\angle MEF=\\angle ADG$（同角的余角相等，第一幅图中绿色弧标出）",
            "在 $\\triangle EMF$ 和 $\\triangle DAG$ 中，$\\angle EMF=\\angle DAG=90^\\circ$，$\\angle MEF=\\angle ADG$",
            "$\\therefore \\triangle EMF\\sim\\triangle DAG$（两角分别相等的两个三角形相似，第一幅图中橙色与蓝色区域）",
            "$\\therefore \\dfrac{EF}{DG}=\\dfrac{EM}{DA}=\\dfrac{3}{4}$（相似三角形的对应边成比例）"
          ],
          "why": "$EF$ 不经过矩形顶点，不能直接进直角三角形；过点 $E$ 作 $BC$ 的垂线 $EM$，就给 $EF$ 造出了直角边长已知为 $3$ 的直角三角形 $EMF$。"
        },
        {
          "title": "（3）转化 $4EF=3BG$ 与 $BH=AG$",
          "work": [
            "连接 $BG$，$AG$（第二幅图中蓝色虚线），设 $EF$ 与 $BG$ 交于点 $O$",
            "$\\because$ 将四边形 $ABFE$ 沿 $EF$ 翻折，点 $B$ 的对应点是点 $G$，点 $A$ 的对应点是点 $H$",
            "$\\therefore EF\\perp BG$，$OB=OG$，$OA=OH$，$\\angle EOB=\\angle EOG=90^\\circ$，$\\angle EOA=\\angle EOH$（翻折后折痕垂直平分对应点连线，折痕上一点到对应点的距离和连线夹角均相等）",
            "$\\because$ 在矩形 $ABCD$ 中，$AB=3$，$BC=4$，点 $E$、$F$ 在长边 $AD$、$BC$ 上，点 $G$ 在短边 $CD$ 上，且 $EF\\perp BG$",
            "$\\therefore$ 与第（2）问中两条互相垂直的线段位置结构完全一致（只是把顶点 $D$ 换成了相对的顶点 $B$），由第（2）问的结论得 $\\dfrac{EF}{BG}=\\dfrac{AB}{BC}=\\dfrac{3}{4}$",
            "$\\therefore 4EF=3BG$（交叉相乘）",
            "$\\because$ 射线 $OE$ 在 $\\angle AOG$ 与 $\\angle HOB$ 的内部，$\\angle EOA=\\angle EOH$，$\\angle EOG=\\angle EOB=90^\\circ$",
            "$\\therefore \\angle EOA+\\angle EOG=\\angle EOH+\\angle EOB$，即 $\\angle AOG=\\angle HOB$",
            "在 $\\triangle AOG$ 和 $\\triangle HOB$ 中，$OA=OH$，$\\angle AOG=\\angle HOB$，$OG=OB$",
            "$\\therefore \\triangle AOG\\cong\\triangle HOB$（SAS）",
            "$\\therefore AG=HB$，即 $BH=AG$（全等三角形的对应边相等）",
            "$\\therefore 3BH+4EF=3AG+3BG=3(AG+BG)$"
          ],
          "why": "看到系数 $3$ 和 $4$，正好是矩形边长 $AB=3$ 和 $BC=4$，提醒我们用第（2）问的结论把 $4EF$ 换成 $3BG$；再用全等把动点 $H$ 决定的 $BH$ 换成只含动点 $G$ 的 $AG$，就只剩一个动点 $G$ 了。"
        },
        {
          "title": "（3）作对称点 $B'$，求 $3(AG+BG)$ 的最小值",
          "work": [
            "延长 $BC$ 到点 $B'$，使 $CB'=BC=4$，连接 $B'G$（第二幅图中两条绿色虚线），连接 $AB'$（第二幅图中红色虚线）",
            "$\\because$ 四边形 $ABCD$ 是矩形",
            "$\\therefore \\angle BCD=90^\\circ$（矩形的四个角都是直角），即 $CD\\perp BB'$",
            "又 $\\because CB'=BC=4$",
            "$\\therefore CD$ 垂直平分 $BB'$（线段垂直平分线的定义），点 $B'$ 与点 $B$ 关于直线 $CD$ 对称",
            "$\\therefore BG=B'G$（线段垂直平分线上的点到线段两端的距离相等）",
            "$\\therefore AG+BG=AG+B'G\\ge AB'$（两点之间线段最短，当且仅当点 $A$，$G$，$B'$ 三点共线时取等号）",
            "在 $\\text{Rt}\\triangle ABB'$ 中，$\\angle ABB'=90^\\circ$，$AB=3$，$BB'=BC+CB'=4+4=8$",
            "$AB'=\\sqrt{AB^2+BB'^2}=\\sqrt{3^2+8^2}=\\sqrt{9+64}=\\sqrt{73}$（勾股定理）",
            "当 $A$，$G$，$B'$ 三点共线时，$\\because CG\\parallel AB$，$\\therefore \\angle B'CG=\\angle B'BA=90^\\circ$，$\\angle B'GC=\\angle B'AB$，得 $\\triangle B'CG\\sim\\triangle B'BA$（两角分别相等的两个三角形相似），又 $C$ 是 $BB'$ 中点，相似比为 $\\dfrac{B'C}{B'B}=\\dfrac{1}{2}$，故 $CG=\\dfrac{1}{2}AB=1.5<3=CD$，点 $G$ 恰好是边 $CD$ 的中点，可以取到这个最小值",
            "$\\therefore AG+BG$ 的最小值为 $\\sqrt{73}$",
            "$\\therefore 3BH+4EF=3(AG+BG)$ 的最小值为 $3\\sqrt{73}$"
          ],
          "why": "点 $A$ 和点 $B$ 是定点，点 $G$ 在线段 $CD$ 上移动，求 $AG+BG$ 的最小值就作点 $B$ 关于 $CD$ 的对称点 $B'$，把折线拉直成线段 $AB'$。"
        }
      ],
      "crux": 3,
      "end": [
        4,
        "$\\therefore 3BH+4EF=3(AG+BG)$ 的最小值为 $3\\sqrt{73}$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 390 323.46\"><polygon points=\"324.75,61.92 58.6,61.92 58.6,168.38\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"125.13,61.92 125.13,261.54 204.98,261.54\" fill=\"#f59e0b\" fill-opacity=\"0.18\" stroke=\"none\"/><polygon points=\"58.6,61.92 58.6,261.54 324.75,261.54 324.75,61.92\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"324.75\" y1=\"61.92\" x2=\"58.6\" y2=\"168.38\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"125.13\" y1=\"61.92\" x2=\"204.98\" y2=\"261.54\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"125.13\" y1=\"61.92\" x2=\"125.13\" y2=\"261.54\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"149.7,123.33 142.27,126.3 145.24,133.73\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"125.13,253.54 133.13,253.54 133.13,261.54\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"66.6,61.92 66.6,69.92 58.6,69.92\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M133.31,82.35 A22,22 0 0,1 125.13,83.92\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M302.47,70.84 A24,24 0 0,1 300.75,61.92\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"58.6\" cy=\"61.92\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"44.6\" y=\"56.92\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"58.6\" cy=\"261.54\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"44.6\" y=\"275.54\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"324.75\" cy=\"261.54\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"330.75\" y=\"275.54\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"324.75\" cy=\"61.92\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"330.75\" y=\"56.92\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"58.6\" cy=\"168.38\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"42.6\" y=\"172.38\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><circle cx=\"125.13\" cy=\"61.92\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"120.13\" y=\"53.92\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"204.98\" cy=\"261.54\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"200.98\" y=\"277.54\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"125.13\" cy=\"261.54\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"118.13\" y=\"277.54\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">M</text><circle cx=\"152.67\" cy=\"130.76\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"159.67\" y=\"143.76\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text><text x=\"220.94\" y=\"53.92\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">4</text><text x=\"331.75\" y=\"166.73\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">3</text></svg>",
          "caption": "第（2）问：过点 $E$ 作 $EM\\perp BC$，证 $\\triangle EMF\\sim\\triangle DAG$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "辅助线 $EM$（$EM\\perp BC$，$EM=AB=3$）"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "$\\triangle EMF$，直角边 $EM=3$"
            },
            {
              "color": "#2563eb",
              "style": "fill",
              "label": "$\\triangle DAG$，直角边 $DA=4$"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "相等的锐角 $\\angle MEF=\\angle ADG$"
            }
          ]
        },
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 450 267.2\"><polygon points=\"46.45,84.08 46.45,216.34 222.8,216.34 222.8,84.08\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"46.45\" y1=\"216.34\" x2=\"113.93\" y2=\"48.66\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"89.49\" y1=\"84.08\" x2=\"158.93\" y2=\"216.34\" stroke=\"#4b5563\" stroke-width=\"1.4\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"89.49\" y1=\"84.08\" x2=\"113.93\" y2=\"48.66\" stroke=\"#4b5563\" stroke-width=\"1.4\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"113.93\" y1=\"48.66\" x2=\"222.8\" y2=\"123.76\" stroke=\"#4b5563\" stroke-width=\"1.4\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"222.8\" y1=\"123.76\" x2=\"158.93\" y2=\"216.34\" stroke=\"#4b5563\" stroke-width=\"1.4\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"46.45\" y1=\"216.34\" x2=\"222.8\" y2=\"123.76\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"46.45\" y1=\"84.08\" x2=\"222.8\" y2=\"123.76\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"222.8\" y1=\"216.34\" x2=\"399.14\" y2=\"216.34\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"399.14\" y1=\"216.34\" x2=\"222.8\" y2=\"123.76\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"46.45\" y1=\"84.08\" x2=\"399.14\" y2=\"216.34\" stroke=\"#e11d48\" stroke-width=\"2\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"131.37,163.85 137.57,160.6 140.82,166.8\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"46.45\" cy=\"84.08\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"31.45\" y=\"80.08\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"46.45\" cy=\"216.34\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"32.45\" y=\"231.34\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"222.8\" cy=\"216.34\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"217.8\" y=\"231.34\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"222.8\" cy=\"84.08\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"227.8\" y=\"80.08\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"89.49\" cy=\"84.08\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"73.49\" y=\"78.08\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"158.93\" cy=\"216.34\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"154.93\" y=\"231.34\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"222.8\" cy=\"123.76\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"228.8\" y=\"119.76\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><circle cx=\"113.93\" cy=\"48.66\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"109.93\" y=\"40.66\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">H</text><circle cx=\"134.62\" cy=\"170.05\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"114.62\" y=\"173.05\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">O</text><circle cx=\"399.14\" cy=\"216.34\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"403.14\" y=\"230.34\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">B'</text><text x=\"32.45\" y=\"154.21\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">3</text><text x=\"306.97\" y=\"231.34\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#16a34a\">4</text></svg>",
          "caption": "第（3）问：连接 $BG$、$AG$ 转化线段，作对称点 $B'$ 求最短路径 $AB'$",
          "legend": [
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "辅助线 $BG$、$AG$（$EF\\perp BG$ 得 $4EF=3BG$，对称得 $AG=BH$）"
            },
            {
              "color": "#16a34a",
              "style": "dash",
              "label": "延长 $BC$ 得对称点 $B'$（$CB'=4$）及线段 $B'G$（$B'G=BG$）"
            },
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "最短路径 $AB'=\\sqrt{3^2+8^2}=\\sqrt{73}$"
            }
          ]
        }
      ],
      "check": "检验第（3）问取等时的位置与数值：当点 $G$ 为 $CD$ 中点（$CG=DG=\\dfrac{3}{2}$）时，$BG=AG=\\sqrt{4^2+\\left(\\dfrac{3}{2}\\right)^2}=\\dfrac{\\sqrt{73}}{2}$，在 $\\text{Rt}\\triangle FCG$ 中由 $BF=GF$ 列 $BF^2=(4-BF)^2+\\left(\\dfrac{3}{2}\\right)^2$ 解得 $BF=\\dfrac{73}{32}<4$；由 $EF=\\dfrac{3}{4}BG=\\dfrac{3\\sqrt{73}}{8}$ 在 $\\text{Rt}\\triangle EMF$ 中得 $MF=\\sqrt{EF^2-3^2}=\\dfrac{9}{8}$，故 $AE=BF-MF=\\dfrac{73}{32}-\\dfrac{36}{32}=\\dfrac{37}{32}$，满足 $0<AE<4$ 且 $0<BF<4$，点 $E$、$F$ 确实在线段 $AD$、$BC$ 上；此时 $3BH+4EF=3\\times\\dfrac{\\sqrt{73}}{2}+4\\times\\dfrac{3\\sqrt{73}}{8}=3\\sqrt{73}$，正确。",
      "pitfalls": [
        "第（2）问把相似比写反，用长边比短边算成 $\\dfrac{4}{3}$。以 $EF$ 为斜边的直角三角形的直角边 $EM=3$ 是短边；以 $DG$ 为斜边的直角三角形的直角边 $AD=4$ 是长边，所以 $\\dfrac{EF}{DG}=\\dfrac{3}{4}$。",
        "第（3）问算出 $AB'=\\sqrt{73}$ 后，忘记前面还提了一个公因数 $3$，错填成 $\\sqrt{73}$。"
      ],
      "summary": "综合探究题往往环环相扣：前两问证出的垂直线段比值结论，正是第（3）问消去系数、把双动点最值化成对称最短路径的关键桥梁。"
    }
  }
};
