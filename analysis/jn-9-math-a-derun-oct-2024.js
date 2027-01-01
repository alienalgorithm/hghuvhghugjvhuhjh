/* 2024 年 10 月济南市历下区德润初级中学九年级（上）月考数学 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-9-math-a-derun-oct-2024"] = {
  q: {
  "1": {
    "answer": "C",
    "knowledge": [
      {
        "name": "相似多边形的定义",
        "content": "边数相同的两个多边形，如果各角分别相等、各边成比例，这两个多边形就是相似多边形。判断两类图形是否一定相似时，必须同时检查对应角是否相等、对应边是否成比例。"
      }
    ],
    "keys": [
      {
        "q": "任意的两个",
        "m": "不管大小和形状怎样变化都要相似；只要能举出一对不相似的例子，就不成立。",
        "at": [
          [
            1,
            "只要能举出一对不相似的例子"
          ]
        ]
      },
      {
        "q": "不一定",
        "m": "易看漏词：题目要选的是“有可能不相似”的那类图形，不是一定相似的图形。",
        "at": [
          [
            "C",
            "长和宽的比不一定相等"
          ]
        ]
      },
      {
        "goal": true,
        "q": "是相似图形",
        "m": "逐类检查对应角是否一定相等、对应边是否一定成比例。"
      }
    ],
    "idea": "把四个选项逐个按“对应角是否都相等、对应边是否成比例”检查一遍；只要能举出一对不相似的例子，就是答案。",
    "steps": [
      {
        "title": "逐类检查对应角和对应边",
        "work": [
          "任意两个等边三角形：三个内角都是 $60^\\circ$，三边都相等，对应边之比都相同，一定相似",
          "任意两个等腰直角三角形：三个内角都是 $45^\\circ$，$45^\\circ$，$90^\\circ$，三边之比都是 $1:1:\\sqrt{2}$，对应边成比例，一定相似",
          "任意两个正方形：四个内角都是 $90^\\circ$，四条边都相等，对应边之比都相同，一定相似",
          "任意两个矩形：四个内角都是 $90^\\circ$，但长和宽的比不一定相等；只要能举出一对不相似的例子即可排除“一定相似”，例如长 $2$、宽 $1$ 的矩形与长 $3$、宽 $1$ 的矩形，对应边之比 $\\dfrac{2}{3}\\ne\\dfrac{1}{1}$，这两个矩形不相似",
          "因此任意的两个矩形不一定是相似图形，选 C"
        ],
        "why": "判断“任意两个是否一定相似”，正例要说明永远满足角等且边成比例，反例只需举出具体尺寸不同的两个图形。"
      }
    ],
    "end": [
      1,
      "因此任意的两个矩形不一定是相似图形，选 C"
    ],
    "options": [
      {
        "key": "A",
        "correct": true,
        "reason": "任意两个等边三角形的三个角都是 $60^\\circ$，三组对应边的比都相等，一定相似。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "任意两个等腰直角三角形的三个角都是 $45^\\circ$，$45^\\circ$，$90^\\circ$，三边之比都是 $1:1:\\sqrt{2}$，一定相似。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "矩形四个角都是 $90^\\circ$，但长和宽的比不一定相等，如长 $2$、宽 $1$ 的矩形与长 $3$、宽 $1$ 的矩形对应边不成比例，不一定相似。"
      },
      {
        "key": "D",
        "correct": true,
        "reason": "任意两个正方形的四个角都是 $90^\\circ$，四条边都相等，对应边成比例，一定相似。"
      }
    ],
    "pitfalls": [
      "只看四个角都是 $90^\\circ$ 就以为任意两个矩形都相似。多边形相似必须同时满足各角分别相等和各边成比例，缺一不可。",
      "没有看清“不一定”，错把一定相似的等边三角形或正方形当成答案。"
    ],
    "summary": "判断两类图形是否一定相似：看角是否固定、各边比例是否固定，矩形与菱形分别缺“边成比例”和“角相等”，都不一定相似。"
  },
  "2": {
    "answer": "B",
    "knowledge": [
      {
        "name": "成比例线段的判定",
        "content": "四条线段 $a$，$b$，$c$，$d$ 按长度从小到大排列后，如果最短线段与最长线段的乘积等于中间两条线段的乘积（即 $a\\cdot d=b\\cdot c$，等价于 $\\dfrac{a}{b}=\\dfrac{c}{d}$），这四条线段就是成比例线段。判断哪一组线段成比例时用。"
      }
    ],
    "keys": [
      {
        "q": "单位：$\\text{cm}$",
        "m": "每组四条线段的单位都是 $\\text{cm}$，已经统一，可以直接计算乘积，不用换算单位。",
        "at": [
          [
            1,
            "每组数据单位都是 $\\text{cm}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "成比例线段",
        "m": "先将每组四个数从小到大排序，再比较“最小数乘最大数”与“中间两数相乘”是否相等。"
      }
    ],
    "idea": "先把每组四个数按从小到大的顺序排好，再分别算出首尾两数的积与中间两数的积，看哪一组相等。",
    "steps": [
      {
        "title": "排序并计算首尾之积与中间两数之积",
        "work": [
          "每组数据单位都是 $\\text{cm}$，各选项均已按从小到大排列（选项 D 中 $1^2=1$，$(\\sqrt{2})^2=2$，$4^2=16$，$(3\\sqrt{2})^2=18$，因为 $1<2<16<18$，所以 $1<\\sqrt{2}<4<3\\sqrt{2}$）",
          "选项 A：$1\\times 4=4$，$2\\times 3=6$，$4\\ne 6$，不成比例",
          "选项 B：$3\\times 18=54$，$6\\times 9=54$，$3\\times 18=6\\times 9$（即 $\\dfrac{3}{6}=\\dfrac{9}{18}=\\dfrac{1}{2}$），成比例",
          "选项 C：$1\\times 6=6$，$2\\times 2=4$，$6\\ne 4$，不成比例",
          "选项 D：$1\\times 3\\sqrt{2}=3\\sqrt{2}$，$\\sqrt{2}\\times 4=4\\sqrt{2}$，$3\\sqrt{2}\\ne 4\\sqrt{2}$，不成比例",
          "因此成比例线段的是 B"
        ],
        "why": "按从小到大排序后，只有“最小乘最大等于中间两数相乘”这一种配对可能成立，检验一次就能确定。"
      }
    ],
    "end": [
      1,
      "因此成比例线段的是 B"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "首尾之积 $1\\times 4=4$，中间两数之积 $2\\times 3=6$，两者不相等。若把相邻两数都加 $1$ 误当成成比例，会错选 A。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "首尾之积 $3\\times 18=54$，中间两数之积 $6\\times 9=54$，满足 $\\dfrac{3}{6}=\\dfrac{9}{18}=\\dfrac{1}{2}$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "首尾之积 $1\\times 6=6$，中间两数之积 $2\\times 2=4$，两者不相等。若把 $2\\times 2$ 错算成 $6$ 或只看到有两个 $2$ 就猜成比例，会错选 C。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "先比较大小：$4^2=16$，$(3\\sqrt{2})^2=18$，所以 $4<3\\sqrt{2}$；首尾之积 $1\\times 3\\sqrt{2}=3\\sqrt{2}$，中间两数之积 $\\sqrt{2}\\times 4=4\\sqrt{2}$，不相等。若把 $3\\sqrt{2}$ 错当成比 $4$ 小，算成 $1\\times 4=4$ 与 $\\sqrt{2}\\times 3\\sqrt{2}=6$，同样不相等。"
      }
    ],
    "pitfalls": [
      "没有先排序就直接用前两个的比和后两个的比去验证；遇到含根号的数（如选项 D 的 $4$ 和 $3\\sqrt{2}$），要先平方比较大小再排序。",
      "把相邻两数相差相同（如 $1,2,3,4$ 都差 $1$）误当成成比例，错选 A。"
    ],
    "summary": "判断四条线段是否成比例：统一单位，从小到大排序，检验“最小×最大”是否等于“中间两数之积”。"
  },
  "3": {
    "answer": "D",
    "knowledge": [
      {
        "name": "两角分别相等的两个三角形相似",
        "content": "一个三角形的两个角分别等于另一个三角形的两个角，这两个三角形相似。三角形里出现平行于一边的直线时，常用同位角相等证明相似。"
      },
      {
        "name": "相似三角形面积的比等于相似比的平方",
        "content": "如果两个三角形相似，对应边的比是 $m:n$，那么它们的面积之比是 $m^2:n^2$。已知边长比求面积比时用。"
      }
    ],
    "keys": [
      {
        "q": "$DE\\parallel BC$",
        "m": "平行线给出相等的同位角，用来证明 $\\triangle ADE\\sim\\triangle ABC$。",
        "at": [
          [
            1,
            "$\\because DE\\parallel BC$"
          ]
        ]
      },
      {
        "q": "$AD:BD=1:2$",
        "m": "$AD$ 和 $BD$ 拼成边 $AB$，所以 $AD:AB=1:(1+2)=1:3$，注意不要直接把 $1:2$ 当成相似比。",
        "at": [
          [
            2,
            "$\\because AD:BD=1:2$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$S_{\\triangle ADE}:S_{\\triangle ABC}$",
        "m": "求出相似比 $AD:AB$ 后，再把比的前项和后项分别平方。"
      }
    ],
    "idea": "先由 $DE\\parallel BC$ 证得 $\\triangle ADE\\sim\\triangle ABC$，再由 $AD:BD=1:2$ 算出对应边之比 $AD:AB=1:3$，最后把相似比平方得到面积比。",
    "steps": [
      {
        "title": "证明 $\\triangle ADE\\sim\\triangle ABC$",
        "work": [
          "$\\because DE\\parallel BC$",
          "$\\therefore\\angle ADE=\\angle B$，$\\angle AED=\\angle C$（两直线平行，同位角相等）",
          "$\\therefore\\triangle ADE\\sim\\triangle ABC$（两角分别相等的两个三角形相似）"
        ],
        "why": "要求两个三角形的面积比，先证明这两个三角形相似。"
      },
      {
        "title": "求相似比 $AD:AB$ 并算面积比",
        "work": [
          "$\\because AD:BD=1:2$，且点 $D$ 在边 $AB$ 上",
          "设 $AD=k$（$k>0$），则 $BD=2k$",
          "$\\therefore AB=AD+BD=k+2k=3k$",
          "$\\therefore\\dfrac{AD}{AB}=\\dfrac{k}{3k}=\\dfrac{1}{3}$",
          "$\\because\\triangle ADE\\sim\\triangle ABC$",
          "$\\therefore\\dfrac{S_{\\triangle ADE}}{S_{\\triangle ABC}}=\\left(\\dfrac{AD}{AB}\\right)^2=\\left(\\dfrac{1}{3}\\right)^2=\\dfrac{1}{9}$（相似三角形面积的比等于相似比的平方）",
          "$\\therefore S_{\\triangle ADE}:S_{\\triangle ABC}=1:9$"
        ],
        "why": "$\\triangle ADE$ 和 $\\triangle ABC$ 的对应边是 $AD$ 和 $AB$，不是 $AD$ 和 $BD$，必须先把 $AB$ 表示出来。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$\\therefore S_{\\triangle ADE}:S_{\\triangle ABC}=1:9$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "直接把 $AD:BD=1:2$ 当成了相似比，算成 $1^2:2^2=1:4$，忘了 $AB=AD+BD$ 占 $3$ 份。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "算出了相似比 $1:3$，但把面积比错当成相似比的 $2$ 倍，算成 $1:(3\\times 2)=1:6$，面积比应是相似比的平方。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "$1:8$ 是 $\\triangle ADE$ 的面积与下方四边形 $BCED$ 的面积之比（$1:(9-1)=1:8$），不是与 $\\triangle ABC$ 的面积之比。"
      },
      {
        "key": "D",
        "correct": true,
        "reason": "相似比 $AD:AB=1:3$，平方后面积之比就是 $1:9$。"
      }
    ],
    "pitfalls": [
      "把 $AD:BD=1:2$ 直接当作 $\\triangle ADE$ 与 $\\triangle ABC$ 的相似比，错选 A。",
      "算出面积比 $1:9$ 后多减了一次 $1$ 写成 $1:8$，混淆了 $\\triangle ABC$ 和四边形 $BCED$。"
    ],
    "summary": "平行线截三角形求面积比：先由两段之比相加算出“部分比整体”的相似比，再把相似比平方。"
  },
  "4": {
    "answer": "D",
    "knowledge": [
      {
        "name": "相似三角形的判定定理",
        "content": "判定两个三角形相似常用的方法有：（1）两角分别相等（AA）；（2）两边成比例且夹角相等（SAS）；（3）三边成比例（SSS）。注意“两边成比例且其中一边的对角相等”不能判定相似。"
      }
    ],
    "keys": [
      {
        "q": "$\\angle BAD=\\angle CAE$",
        "m": "两边同时加上公共部分 $\\angle BAE$，能推出一组对应角 $\\angle BAC=\\angle DAE$。",
        "at": [
          [
            1,
            "$\\because\\angle BAD=\\angle CAE$"
          ]
        ]
      },
      {
        "q": "仍不能确定",
        "m": "易看漏词：要找的是添加后仍然不能判定相似的那一个条件。",
        "at": [
          [
            "D",
            "仍不能确定两个三角形相似"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$\\triangle ABC\\sim\\triangle ADE$",
        "m": "按字母顺序，对应顶点是 $A$ 对 $A$、$B$ 对 $D$、$C$ 对 $E$，对应边是 $AB$ 对 $AD$、$AC$ 对 $AE$、$BC$ 对 $DE$。"
      }
    ],
    "idea": "先由 $\\angle BAD=\\angle CAE$ 推出 $\\angle BAC=\\angle DAE$，已经有一对对应角相等；再逐项看添加的条件能否凑成两角相等或两边成比例且夹角相等。",
    "steps": [
      {
        "title": "由已知角推出 $\\angle BAC=\\angle DAE$",
        "work": [
          "$\\because\\angle BAD=\\angle CAE$",
          "$\\therefore\\angle BAD+\\angle BAE=\\angle CAE+\\angle BAE$（等式的两边加上同一个角，结果仍相等）",
          "$\\therefore\\angle DAE=\\angle BAC$（在题图中，$\\angle BAD$ 与 $\\angle BAE$ 拼成 $\\angle DAE$，$\\angle CAE$ 与 $\\angle BAE$ 拼成 $\\angle BAC$）"
        ],
        "why": "$\\angle BAD$ 和 $\\angle CAE$ 都不是两个目标三角形的内角，各自加上中间的 $\\angle BAE$ 后才变成 $\\triangle ADE$ 和 $\\triangle ABC$ 的内角。"
      },
      {
        "title": "逐项检查是否满足相似判定定理",
        "work": [
          "添加选项 A 的 $\\angle B=\\angle D$：结合 $\\angle BAC=\\angle DAE$，满足两角分别相等，能确定 $\\triangle ABC\\sim\\triangle ADE$",
          "添加选项 B 的 $\\angle C=\\angle AED$：结合 $\\angle BAC=\\angle DAE$，满足两角分别相等，能确定 $\\triangle ABC\\sim\\triangle ADE$",
          "添加选项 C 的 $\\dfrac{AB}{AD}=\\dfrac{AC}{AE}$：$AB$ 与 $AC$ 的夹角是 $\\angle BAC$，$AD$ 与 $AE$ 的夹角是 $\\angle DAE$，且 $\\angle BAC=\\angle DAE$，满足两边成比例且夹角相等，能确定 $\\triangle ABC\\sim\\triangle ADE$",
          "添加选项 D 的 $\\dfrac{AB}{AD}=\\dfrac{DE}{BC}$：一方面比的前后顺序写反了（右边把 $\\triangle ADE$ 的边 $DE$ 放在了分子），另一方面即使改成 $\\dfrac{AB}{AD}=\\dfrac{BC}{DE}$，相等的 $\\angle BAC$ 与 $\\angle DAE$ 也不是这两组边的夹角，无法确定相似",
          "因此仍不能确定 $\\triangle ABC\\sim\\triangle ADE$ 的是 D"
        ],
        "why": "已经有一组对应角相等，只要再补一组对应角相等，或者补这组相等角的两条夹边成比例，就能判定相似。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "因此仍不能确定 $\\triangle ABC\\sim\\triangle ADE$ 的是 D"
    ],
    "options": [
      {
        "key": "A",
        "correct": true,
        "reason": "有 $\\angle BAC=\\angle DAE$ 和 $\\angle B=\\angle D$，由两角分别相等可以确定 $\\triangle ABC\\sim\\triangle ADE$。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "有 $\\angle BAC=\\angle DAE$ 和 $\\angle C=\\angle AED$，由两角分别相等可以确定 $\\triangle ABC\\sim\\triangle ADE$。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "$AB$、$AC$ 的夹角是 $\\angle BAC$，$AD$、$AE$ 的夹角是 $\\angle DAE$，满足两边成比例且夹角相等，可以确定 $\\triangle ABC\\sim\\triangle ADE$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "右边把 $\\triangle ADE$ 的边 $DE$ 放分子、$\\triangle ABC$ 的边 $BC$ 放分母，比例颠倒；且 $\\angle BAC$ 与 $\\angle DAE$ 不是 $AB$、$BC$ 与 $AD$、$DE$ 的夹角，仍不能确定两个三角形相似。"
      }
    ],
    "pitfalls": [
      "看到比例式 $\\dfrac{AB}{AD}=\\dfrac{DE}{BC}$ 不看分子分母属于哪个三角形，也不检查相等的角是不是夹角，误以为能用“两边成比例且夹角相等”。"
    ],
    "summary": "已知一对角相等再添条件证相似：优先找另一对对应角相等，或者找这对相等角的两条夹边对应成比例。"
  },
  "5": {
    "answer": "A",
    "knowledge": [
      {
        "name": "两角分别相等的两个三角形相似",
        "content": "一个三角形的两个角分别等于另一个三角形的两个角，这两个三角形相似。用标杆测高度时，标杆与建筑物都垂直于地面，加上公共角就能证相似。"
      },
      {
        "name": "相似三角形的对应边成比例",
        "content": "两个三角形相似时，对应边的比相等。已知四条对应边中的三条，列比例式就能求出第四条。"
      }
    ],
    "keys": [
      {
        "q": "标杆 $BE$ 与建筑物 $CD$ 均垂直于地面 $AC$，且点 $A$，$E$，$D$ 在同一直线上",
        "src": "题图",
        "m": "得到两个直角 $\\angle ABE=\\angle ACD=90^\\circ$，且 $\\triangle ABE$ 与 $\\triangle ACD$ 共用 $\\angle A$。",
        "at": [
          [
            1,
            "$\\because BE\\perp AC$，$CD\\perp AC$"
          ]
        ]
      },
      {
        "q": "标杆 $BE$ 高 $1.5\\text{m}$",
        "m": "已知 $BE=1.5$ m，是所求建筑物高 $CD$ 的对应边。",
        "at": [
          [
            2,
            "代入 $BE=1.5$"
          ]
        ]
      },
      {
        "q": "$AB=1.2\\text{m}$，$AC=14\\text{m}$",
        "m": "$AB$ 和 $AC$ 是 $\\triangle ABE$ 与 $\\triangle ACD$ 的一组水平对应边，题目直接给了 $AC$，不用再把两段相加。",
        "at": [
          [
            2,
            "$AB=1.2$，$AC=14$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "建筑物 $CD$ 的高",
        "m": "由相似三角形对应边成比例列方程求 $CD$。"
      }
    ],
    "idea": "先由标杆与建筑物都垂直于地面，加上公共角 $\\angle A$ 证明 $\\triangle ABE\\sim\\triangle ACD$，再列对应边的比例式求 $CD$。",
    "steps": [
      {
        "title": "证明 $\\triangle ABE\\sim\\triangle ACD$",
        "work": [
          "$\\because BE\\perp AC$，$CD\\perp AC$（标杆与建筑物都垂直于地面）",
          "$\\therefore\\angle ABE=\\angle ACD=90^\\circ$（垂直的定义）",
          "又 $\\because\\angle BAE=\\angle CAD$（公共角）",
          "$\\therefore\\triangle ABE\\sim\\triangle ACD$（两角分别相等的两个三角形相似）"
        ],
        "why": "两个直角三角形有公共锐角 $\\angle A$，立刻能用两角分别相等证相似。"
      },
      {
        "title": "列比例式求 $CD$",
        "work": [
          "$\\because\\triangle ABE\\sim\\triangle ACD$",
          "$\\therefore\\dfrac{BE}{CD}=\\dfrac{AB}{AC}$（相似三角形的对应边成比例）",
          "代入 $BE=1.5$，$AB=1.2$，$AC=14$，得 $\\dfrac{1.5}{CD}=\\dfrac{1.2}{14}$",
          "$1.2CD=1.5\\times 14$（交叉相乘）",
          "$1.2CD=21$",
          "$CD=21\\div 1.2=17.5$（m）"
        ],
        "why": "$BE$ 与 $CD$ 都是竖直边，$AB$ 与 $AC$ 都是水平边，分子都放小三角形的边，分母都放大三角形的边，顺序不会反。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$CD=21\\div 1.2=17.5$"
    ],
    "options": [
      {
        "key": "A",
        "correct": true,
        "reason": "由 $\\dfrac{1.5}{1.2}=\\dfrac{5}{4}$，得 $CD=14\\times\\dfrac{5}{4}=17.5$ m。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "若把 $17.5$ m 误算成整数 $17$ m，代入验算 $\\dfrac{1.5}{17}\\approx 0.088$，而 $\\dfrac{1.2}{14}\\approx 0.086$，两者不相等。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "若把 $1.5\\times 14$ 错算成 $19.8$，再除以 $1.2$ 才会得 $16.5$ m，正确乘积是 $21$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "若把 $1.5\\times 14$ 错算成 $21.6$，再除以 $1.2$ 才会得 $18$ m，正确结果是 $17.5$ m。"
      }
    ],
    "check": "算比值验一遍：小三角形竖直边与水平边之比为 $1.5:1.2=5:4$，大三角形 $17.5:14=5:4$，两个比相等。",
    "pitfalls": [
      "把题目给的 $AC=14$ m 误当成 $BC=14$ m，多加一次 $AB=1.2$ m 算成 $AC=15.2$ m，会得到 $CD=19$ m。",
      "计算 $21\\div 1.2$ 时小数点移位出错，可先化成分数 $\\dfrac{1.5}{1.2}=\\dfrac{5}{4}$ 再乘 $14$，不容易算错。"
    ],
    "summary": "标杆测高：用直角和公共角证相似，把“小高比大高等于小底比大底”列成比例式，再看清题目给的是整段底边还是后半段。"
  },
  "6": {
    "answer": "B",
    "knowledge": [
      {
        "name": "黄金分割点与黄金比",
        "content": "点 $C$ 把线段 $AB$ 分成两条线段 $AC$ 和 $BC$，如果较长线段与全长的比等于较短线段与较长线段的比，那么点 $C$ 叫作线段 $AB$ 的黄金分割点，且 $\\dfrac{\\text{较长线段}}{AB}=\\dfrac{\\sqrt{5}-1}{2}$。已知全长求较长或较短线段时用。"
      }
    ],
    "keys": [
      {
        "q": "点 $C$ 是黄金分割点",
        "m": "较长线段与线段全长 $AB$ 的比等于 $\\dfrac{\\sqrt{5}-1}{2}$。",
        "at": [
          [
            1,
            "$\\therefore\\dfrac{BC}{AB}=\\dfrac{\\sqrt{5}-1}{2}$"
          ]
        ]
      },
      {
        "q": "$AC<BC$",
        "m": "明确指出 $BC$ 是较长线段、$AC$ 是较短线段，不要代反。",
        "at": [
          [
            1,
            "$\\because$ 点 $C$ 是线段 $AB$ 的黄金分割点，且 $AC<BC$"
          ]
        ]
      },
      {
        "q": "$AB=2$",
        "m": "把全长 $AB=2$ 代入公式，正好可以和分母 $2$ 约分。",
        "at": [
          [
            1,
            "代入 $AB=2$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "则 $BC$ 为",
        "m": "直接求出较长线段 $BC$ 的长。"
      }
    ],
    "idea": "先由 $AC<BC$ 确定 $BC$ 是较长线段，再用“较长线段等于 $\\dfrac{\\sqrt{5}-1}{2}$ 乘全长 $AB$”直接算出 $BC$。",
    "steps": [
      {
        "title": "确定较长线段并代入黄金比公式",
        "work": [
          "$\\because$ 点 $C$ 是线段 $AB$ 的黄金分割点，且 $AC<BC$",
          "$\\therefore BC$ 是较长线段",
          "$\\therefore\\dfrac{BC}{AB}=\\dfrac{\\sqrt{5}-1}{2}$（黄金分割的定义）",
          "代入 $AB=2$，得 $BC=2\\times\\dfrac{\\sqrt{5}-1}{2}$",
          "$BC=\\sqrt{5}-1$"
        ],
        "why": "黄金比 $\\dfrac{\\sqrt{5}-1}{2}$ 是较长线段与全长的比，先看清谁是较长线段，再乘全长 $AB$。"
      }
    ],
    "end": [
      1,
      "$BC=\\sqrt{5}-1$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "$\\dfrac{\\sqrt{5}-1}{2}$ 只是黄金比的值，忘记乘线段总长 $AB=2$ 才会错选 A。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "较长线段 $BC=2\\times\\dfrac{\\sqrt{5}-1}{2}=\\sqrt{5}-1$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "$3-\\sqrt{5}$ 是较短线段 $AC=2-(\\sqrt{5}-1)=3-\\sqrt{5}$ 的长度，看反了 $AC<BC$ 才会错选 C。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "$\\dfrac{3-\\sqrt{5}}{2}$ 是较短线段与全长的比 $1-\\dfrac{\\sqrt{5}-1}{2}$，既看反了较长线段又忘了乘 $AB=2$。"
      }
    ],
    "check": "算较短线段 $AC=2-(\\sqrt{5}-1)=3-\\sqrt{5}$，验算 $\\dfrac{AC}{BC}=\\dfrac{3-\\sqrt{5}}{\\sqrt{5}-1}=\\dfrac{(3-\\sqrt{5})(\\sqrt{5}+1)}{4}=\\dfrac{2\\sqrt{5}-2}{4}=\\dfrac{\\sqrt{5}-1}{2}=\\dfrac{BC}{AB}$，符合黄金分割定义。",
    "pitfalls": [
      "背了黄金比 $\\dfrac{\\sqrt{5}-1}{2}$ 却忘记乘线段全长 $AB=2$，会错选 A。",
      "没有看清 $AC<BC$，把较短线段 $AC=3-\\sqrt{5}$ 当成 $BC$，会错选 C。"
    ],
    "summary": "黄金分割求线段长：先看不等号分清较长线段和较短线段，较长线段等于 $\\dfrac{\\sqrt{5}-1}{2}\\times$ 全长，较短线段用全长减去较长线段。"
  },
  "7": {
    "answer": "A",
    "knowledge": [
      {
        "name": "用列表法求概率（不放回）",
        "content": "从 $n$ 个不同对象中随机选出 $2$ 个（不放回），可以用表格列出所有等可能的结果，并去掉主对角线上重复选同一个的结果。概率等于符合条件的结果数除以所有等可能的结果数。"
      }
    ],
    "keys": [
      {
        "q": "闭合开关 $D$ 或同时闭合开关 $A$，$B$，$C$ 可使小灯泡发光",
        "m": "发光只有两种可能：闭合 $D$，或者把 $A$、$B$、$C$ 三个开关全部闭合。",
        "at": [
          [
            1,
            "不可能同时闭合 $A$，$B$，$C$ 三个开关"
          ]
        ]
      },
      {
        "q": "任意闭合其中两个开关",
        "m": "只能闭合两个不同的开关（不放回），因此发光的唯一条件是两个开关里包含开关 $D$。",
        "at": [
          [
            2,
            "从 $4$ 个开关中任选 $2$ 个不同的开关"
          ]
        ]
      },
      {
        "goal": true,
        "q": "小灯泡发光的概率",
        "m": "用列表法数出所有等可能的结果数和包含开关 $D$ 的结果数，再相除。"
      }
    ],
    "idea": "先分析闭合两个开关时小灯泡发光的条件（必须包含开关 $D$），再列表找出全部 $12$ 种等可能结果和其中包含 $D$ 的结果数，相除即得概率。",
    "steps": [
      {
        "title": "确定小灯泡发光的条件",
        "work": [
          "因为只闭合两个开关，所以不可能同时闭合 $A$，$B$，$C$ 三个开关",
          "因此，闭合的两个开关中只要包含开关 $D$，小灯泡就会发光；不包含开关 $D$，小灯泡就不发光"
        ],
        "why": "先弄清什么结果算“发光”，后面在表格里数数才不会漏或重。"
      },
      {
        "title": "列表计算概率",
        "work": [
          "从 $4$ 个开关中任选 $2$ 个不同的开关，把两个开关按先后顺序列出表格（见图解，主对角线上同一开关不能选两次，用“—”划去）",
          "由表格可知，共有 $12$ 种等可能的结果",
          "其中包含开关 $D$（使小灯泡发光，图中红色底纹）的结果有 $(A,D)$，$(B,D)$，$(C,D)$，$(D,A)$，$(D,B)$，$(D,C)$，共 $6$ 种",
          "$\\therefore P(\\text{小灯泡发光})=\\dfrac{6}{12}=\\dfrac{1}{2}$"
        ],
        "why": "用表格把所有配对写齐，可以做到不重复、不遗漏。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\therefore P(\\text{小灯泡发光})=\\dfrac{6}{12}=\\dfrac{1}{2}$"
    ],
    "options": [
      {
        "key": "A",
        "correct": true,
        "reason": "$12$ 种等可能结果中有 $6$ 种包含开关 $D$，概率是 $\\dfrac{6}{12}=\\dfrac{1}{2}$。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "把含开关 $D$ 的结果少数了，例如误以为 $6$ 种组合里只有 $2$ 种含 $D$，算成 $\\dfrac{2}{6}=\\dfrac{1}{3}$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "当成了“只闭合一个开关”来做，从 $4$ 个开关里选 $D$ 才会错算成 $\\dfrac{1}{4}$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "误以为 $6$ 种组合里只有 $1$ 种能使灯泡发光，才会错算成 $\\dfrac{1}{6}$。"
      }
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 218\"><rect x=\"96\" y=\"54\" width=\"78\" height=\"38\" fill=\"#9ca3af\" fill-opacity=\"0.14\"/><rect x=\"330\" y=\"54\" width=\"78\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"174\" y=\"92\" width=\"78\" height=\"38\" fill=\"#9ca3af\" fill-opacity=\"0.14\"/><rect x=\"330\" y=\"92\" width=\"78\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"252\" y=\"130\" width=\"78\" height=\"38\" fill=\"#9ca3af\" fill-opacity=\"0.14\"/><rect x=\"330\" y=\"130\" width=\"78\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"96\" y=\"168\" width=\"78\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"174\" y=\"168\" width=\"78\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"252\" y=\"168\" width=\"78\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"330\" y=\"168\" width=\"78\" height=\"38\" fill=\"#9ca3af\" fill-opacity=\"0.14\"/><line x1=\"12\" y1=\"12\" x2=\"12\" y2=\"206\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"96\" y1=\"12\" x2=\"96\" y2=\"206\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"174\" y1=\"12\" x2=\"174\" y2=\"206\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"252\" y1=\"12\" x2=\"252\" y2=\"206\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"330\" y1=\"12\" x2=\"330\" y2=\"206\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"408\" y1=\"12\" x2=\"408\" y2=\"206\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"12\" x2=\"408\" y2=\"12\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"54\" x2=\"408\" y2=\"54\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"92\" x2=\"408\" y2=\"92\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"130\" x2=\"408\" y2=\"130\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"168\" x2=\"408\" y2=\"168\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"206\" x2=\"408\" y2=\"206\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"12\" x2=\"96\" y2=\"54\" stroke=\"#1f2937\" stroke-width=\"1\"/><text x=\"91\" y=\"28\" font-family=\"sans-serif\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">第二个</text><text x=\"17\" y=\"48\" font-family=\"sans-serif\" font-size=\"12\" fill=\"#1f2937\">第一个</text><text x=\"135\" y=\"39\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">A</text><text x=\"54\" y=\"78\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">A</text><text x=\"213\" y=\"39\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">B</text><text x=\"54\" y=\"116\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">B</text><text x=\"291\" y=\"39\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">C</text><text x=\"54\" y=\"154\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">C</text><text x=\"369\" y=\"39\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">D</text><text x=\"54\" y=\"192\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" text-anchor=\"middle\" fill=\"#1f2937\">D</text><text x=\"135\" y=\"78\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#9ca3af\">—</text><text x=\"213\" y=\"78\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(A, B)</text><text x=\"291\" y=\"78\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(A, C)</text><text x=\"369\" y=\"78\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#e11d48\">(A, D)</text><text x=\"135\" y=\"116\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(B, A)</text><text x=\"213\" y=\"116\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#9ca3af\">—</text><text x=\"291\" y=\"116\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(B, C)</text><text x=\"369\" y=\"116\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#e11d48\">(B, D)</text><text x=\"135\" y=\"154\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(C, A)</text><text x=\"213\" y=\"154\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">(C, B)</text><text x=\"291\" y=\"154\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#9ca3af\">—</text><text x=\"369\" y=\"154\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#e11d48\">(C, D)</text><text x=\"135\" y=\"192\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#e11d48\">(D, A)</text><text x=\"213\" y=\"192\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#e11d48\">(D, B)</text><text x=\"291\" y=\"192\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#e11d48\">(D, C)</text><text x=\"369\" y=\"192\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#9ca3af\">—</text></svg>",
        "caption": "任意闭合两个不同开关的 $12$ 种等可能结果",
        "legend": [
          {
            "color": "#e11d48",
            "style": "fill",
            "label": "包含开关 $D$、小灯泡发光的 $6$ 种结果"
          },
          {
            "color": "#9ca3af",
            "style": "fill",
            "label": "同一开关不能重复闭合，划去"
          }
        ]
      }
    ],
    "check": "不考虑先后顺序直接列组合：$(A,B)$、$(A,C)$、$(A,D)$、$(B,C)$、$(B,D)$、$(C,D)$ 共 $6$ 种，含 $D$ 的有 $3$ 种，概率 $\\dfrac{3}{6}=\\dfrac{1}{2}$，结果一致。",
    "pitfalls": [
      "列表时忘记去掉主对角线的 $(A,A)$，$(B,B)$，$(C,C)$，$(D,D)$，会把总结果数错算成 $16$ 种、含 $D$ 的错算成 $7$ 种，得到 $\\dfrac{7}{16}$。"
    ],
    "summary": "电路开关概率题：先判断哪些开关组合能接通电路，再用列表法（不放回要划去对角线）求出概率。"
  },
  "8": {
    "answer": "C",
    "knowledge": [
      {
        "name": "位似图形的性质",
        "content": "两个位似图形一定是相似图形；每一组对应点与位似中心都在同一条直线上；任意一组对应点到位似中心的距离之比等于相似比；对应边平行（或在同一条直线上）。判断位似图形有关说法的正误时用。"
      }
    ],
    "keys": [
      {
        "q": "以点 $O$ 为位似中心",
        "m": "每组对应点的连线都经过点 $O$，位似图形一定相似，且对应边平行（或共线）。",
        "at": [
          [
            1,
            "对应点连线都经过位似中心 $O$"
          ]
        ]
      },
      {
        "q": "把 $\\triangle ABC$ 放大为原图形的 $2$ 倍得到 $\\triangle A'B'C'$",
        "m": "$\\triangle A'B'C'$ 与 $\\triangle ABC$ 的相似比是 $2:1$，所以 $A'O=2AO$。",
        "at": [
          [
            2,
            "$\\therefore A'O=2AO$"
          ]
        ]
      },
      {
        "q": "点 $A$ 与点 $A'$ 分别在点 $O$ 的两侧",
        "src": "题图",
        "m": "点 $O$ 在线段 $AA'$ 上，因此 $AA'=AO+A'O$，不能把 $AA'$ 错当成 $A'O$。",
        "at": [
          [
            2,
            "$\\because$ 题图中点 $A$ 与点 $A'$ 分别在点 $O$ 的两侧"
          ]
        ]
      },
      {
        "q": "错误的是",
        "m": "易看漏词：要选出说法错误的那一项。",
        "at": [
          [
            "C",
            "因此 $AO:AA'=1:3$，不是 $1:2$"
          ]
        ]
      }
    ],
    "idea": "对照位似图形的四条性质逐项检查，重点结合题图看清点 $O$ 在线段 $AA'$ 之间，算出 $AO:AA'$ 的真实比值。",
    "steps": [
      {
        "title": "核对位似图形的基本性质（A、B、D）",
        "work": [
          "位似图形一定是相似图形，$\\therefore\\triangle ABC\\sim\\triangle A'B'C'$，选项 A 正确",
          "位似图形的对应点连线都经过位似中心 $O$，$\\therefore$ 点 $C$、点 $O$、点 $C'$ 三点在同一直线上，选项 B 正确",
          "位似图形的对应边平行或在同一条直线上，题图中直线 $AB$ 与直线 $A'B'$ 不重合，$\\therefore AB\\parallel A'B'$，选项 D 正确"
        ],
        "why": "先用位似图形的定义和基本性质，快速确认 A、B、D 三项都成立。"
      },
      {
        "title": "计算 $AO:AA'$（核对 C）",
        "work": [
          "$\\because$ 把 $\\triangle ABC$ 放大为原图形的 $2$ 倍得到 $\\triangle A'B'C'$",
          "$\\therefore A'O=2AO$（对应点到位似中心的距离之比等于相似比）",
          "$\\because$ 题图中点 $A$ 与点 $A'$ 分别在点 $O$ 的两侧，点 $O$ 在线段 $AA'$ 上",
          "$\\therefore AA'=AO+A'O=AO+2AO=3AO$",
          "$\\therefore AO:AA'=1:3\\ne 1:2$，选项 C 错误"
        ],
        "why": "相似比 $1:2$ 是 $AO:A'O$，不是 $AO:AA'$；必须看清 $A$、$O$、$A'$ 三点的排列顺序再求 $AA'$。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$\\therefore AO:AA'=1:3\\ne 1:2$，选项 C 错误"
    ],
    "options": [
      {
        "key": "A",
        "correct": true,
        "reason": "位似图形是特殊的相似图形，所以 $\\triangle ABC\\sim\\triangle A'B'C'$ 成立。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "对应点 $C$ 与 $C'$ 的连线必经过位似中心 $O$，三点在同一直线上。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "相似比 $1:2$ 指的是 $AO:A'O=1:2$；因为点 $O$ 在线段 $AA'$ 上，$AA'=AO+A'O=3AO$，因此 $AO:AA'=1:3$，不是 $1:2$。"
      },
      {
        "key": "D",
        "correct": true,
        "reason": "位似图形的对应边平行或在同一直线上，题图中 $AB$ 与 $A'B'$ 不共线，所以 $AB\\parallel A'B'$。"
      }
    ],
    "pitfalls": [
      "把对应点之间的距离 $AA'$ 看成对应点到位似中心的距离 $A'O$，错以为 $AO:AA'=1:2$。",
      "即使两个图形在位似中心的同侧，$AA'=A'O-AO=AO$，此时 $AO:AA'=1:1$，同样不等于 $1:2$。"
    ],
    "summary": "位似图形中，等于相似比的是“对应点到位似中心的距离之比” $AO:A'O$，求 $AO:AA'$ 时一定要看图判断点 $O$ 在线段上还是延长线上。"
  },
  "9": {
    "answer": "A",
    "knowledge": [
      {
        "name": "等腰三角形“三线合一”与勾股定理",
        "content": "等腰三角形底边上的高同时平分底边。把等腰三角形分成两个全等的直角三角形后，用勾股定理就能求出底边上的高。"
      },
      {
        "name": "相似三角形对应高的比等于相似比",
        "content": "两个三角形相似时，对应边上的高之比等于相似比。已知平行截出的腰长比和总高，求液体高度或液面距杯口距离时用。"
      }
    ],
    "keys": [
      {
        "q": "杯口宽 $6\\text{cm}$，两腰长均为 $5\\text{cm}$",
        "src": "题图 1",
        "m": "高脚杯的纵向截面是底边 $6$ cm、腰长 $5$ cm 的等腰三角形，作底边上的高可求出杯子总深度 $4$ cm。",
        "at": [
          [
            1,
            "$AB=6$ cm，$AC=BC=5$ cm"
          ]
        ]
      },
      {
        "q": "放在水平的桌面上",
        "m": "液面和杯口都是水平的，所以液面所在线段与杯口平行，可以证出两个截面三角形相似。",
        "at": [
          [
            2,
            "$\\because$ 液面和杯口都保持水平"
          ]
        ]
      },
      {
        "q": "剩余液体一侧腰长为 $3\\text{cm}$",
        "src": "题图 2",
        "m": "剩余液体截面三角形的腰长 $CE=3$ cm，与总腰长 $CA=5$ cm 的比就是相似比 $3:5$。",
        "at": [
          [
            2,
            "代入 $CE=3$，$CA=5$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "液面距离杯口的距离 $h=$",
        "m": "$h$ 是总深度减去液体深度，不要把液体深度直接当成 $h$。"
      }
    ],
    "idea": "把高脚杯截面画成等腰三角形 $ABC$，先作高 $CD\\perp AB$ 用勾股定理算出总深度 $4$ cm；再由液面平行于杯口证相似，求出液体深度 $CG$，最后用总深度减液体深度得到 $h$。",
    "steps": [
      {
        "title": "作高求高脚杯的总深度 $CD$",
        "work": [
          "把高脚杯的纵向截面记作等腰三角形 $ABC$（见图解），其中 $AB=6$ cm，$AC=BC=5$ cm",
          "过点 $C$ 作 $CD\\perp AB$ 于点 $D$（图中红色虚线）",
          "$\\because AC=BC$，$CD\\perp AB$",
          "$\\therefore AD=\\dfrac{1}{2}AB=\\dfrac{1}{2}\\times 6=3$（cm）（等腰三角形底边上的高平分底边）",
          "在 $\\mathrm{Rt}\\triangle ACD$ 中，$\\angle ADC=90^\\circ$",
          "$CD=\\sqrt{AC^2-AD^2}=\\sqrt{5^2-3^2}=\\sqrt{25-9}=4$（cm）（勾股定理）"
        ],
        "why": "题图只给了斜边 $5$ cm 和杯口宽 $6$ cm，要求竖直距离 $h$，必须先作出高 $CD$ 算出杯子的总深度。"
      },
      {
        "title": "用相似求液体深度 $CG$，再求 $h$",
        "work": [
          "在图解中，设液面与 $AC$、$BC$、$CD$ 分别交于点 $E$、$F$、$G$（图中蓝色实线 $EF$）",
          "$\\because$ 液面和杯口都保持水平",
          "$\\therefore EF\\parallel AB$",
          "$\\therefore\\angle CEF=\\angle A$，$\\angle CFE=\\angle B$（两直线平行，同位角相等）",
          "$\\therefore\\triangle CEF\\sim\\triangle CAB$（两角分别相等的两个三角形相似）",
          "$\\because CD\\perp AB$ 且 $EF\\parallel AB$",
          "$\\therefore CG\\perp EF$（如果一条直线垂直于两条平行线中的一条，那么这条直线也垂直于另一条），即 $CG$ 和 $CD$ 是这两个相似三角形的对应高",
          "$\\therefore\\dfrac{CG}{CD}=\\dfrac{CE}{CA}$（相似三角形对应高的比等于相似比）",
          "代入 $CE=3$，$CA=5$，$CD=4$，得 $\\dfrac{CG}{4}=\\dfrac{3}{5}$",
          "$CG=4\\times\\dfrac{3}{5}=\\dfrac{12}{5}$（cm）",
          "$\\therefore h=DG=CD-CG=4-\\dfrac{12}{5}=\\dfrac{8}{5}$（cm）"
        ],
        "why": "液面平行于杯口，使下方装液体的三角形与整个杯子截面相似，对应高的比等于腰长的比。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\therefore h=DG=CD-CG=4-\\dfrac{12}{5}=\\dfrac{8}{5}$"
    ],
    "options": [
      {
        "key": "A",
        "correct": true,
        "reason": "杯子总深度是 $4$ cm，液体深度是 $\\dfrac{12}{5}$ cm，两者相减得液面距杯口 $h=\\dfrac{8}{5}$ cm。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "直接用斜边相减 $5-3=2$ cm，把沿杯壁的斜长 $AE=2$ cm 错当成了竖直高度 $h$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "$\\dfrac{12}{5}$ cm 是液面到杯底的深度 $CG$，不是液面到杯口的距离 $h$，漏掉了用总深度 $4$ 去减。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "把杯口半径 $AD=3$ cm 或液体斜边 $CE=3$ cm 直接当成了 $h$，没有按相似求竖直高度。"
      }
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 282.8\"><polygon points=\"190,226.45 117.1,129.25 262.9,129.25\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"68.5,64.45 311.5,64.45 190,226.45\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"117.1\" y1=\"129.25\" x2=\"262.9\" y2=\"129.25\" stroke=\"#2563eb\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"190\" y1=\"226.45\" x2=\"190\" y2=\"64.45\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"181,64.45 181,73.45 190,73.45\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"182,129.25 182,137.25 190,137.25\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"68.5\" cy=\"64.45\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"52.5\" y=\"66.45\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"311.5\" cy=\"64.45\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"319.5\" y=\"66.45\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"190\" cy=\"226.45\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"185\" y=\"244.45\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"190\" cy=\"64.45\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"185\" y=\"54.45\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">D</text><circle cx=\"117.1\" cy=\"129.25\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"99.1\" y=\"133.25\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">E</text><circle cx=\"262.9\" cy=\"129.25\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"270.9\" y=\"133.25\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">F</text><circle cx=\"190\" cy=\"129.25\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"172\" y=\"123.25\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">G</text><text x=\"123.25\" y=\"56.45\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">3</text><text x=\"246.75\" y=\"56.45\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">3</text><text x=\"260.75\" y=\"151.45\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">5</text><text x=\"135.55\" y=\"183.85\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#2563eb\">3</text><text x=\"74.8\" y=\"98.85\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#1f2937\">2</text><text x=\"198\" y=\"101.85\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#e11d48\">h</text></svg>",
        "caption": "高脚杯纵向截面 $\\triangle ABC$、总深度 $CD$ 与液面 $EF$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "辅助高 $CD=4$ cm，上方一段 $DG$ 就是要求的 $h$"
          },
          {
            "color": "#2563eb",
            "style": "solid",
            "label": "水平液面 $EF\\parallel AB$，淡蓝色区域是剩余液体"
          }
        ]
      }
    ],
    "check": "换一种比例算：在 $\\mathrm{Rt}\\triangle ACD$ 中，$EG\\parallel AD$，由平行线分线段成比例得 $\\dfrac{DG}{CD}=\\dfrac{AE}{AC}=\\dfrac{5-3}{5}=\\dfrac{2}{5}$，所以 $h=4\\times\\dfrac{2}{5}=\\dfrac{8}{5}$ cm，一致。",
    "pitfalls": [
      "算出液体深度 $CG=\\dfrac{12}{5}$ cm 就直接选 C，忘记看清 $h$ 标在液面到杯口之间。",
      "把斜边上的差 $5-3=2$ cm 当成竖直距离 $h$，错选 B。"
    ],
    "summary": "圆锥或漏斗截面的液面问题：先作高用勾股定理求总高，再用液面平行杯口得相似，最后看清问的是液深还是距杯口的距离。"
  },
  "10": {
    "answer": "D",
    "knowledge": [
      {
        "name": "含 $30^\\circ$ 角的直角三角形的性质",
        "content": "在直角三角形中，如果一个锐角等于 $30^\\circ$，那么 $30^\\circ$ 角所对的直角边等于斜边的一半，另一条直角边是较短直角边的 $\\sqrt{3}$ 倍。正方形里出现等边三角形时，常由 $90^\\circ-60^\\circ=30^\\circ$ 得到这种直角三角形。"
      },
      {
        "name": "同高三角形的面积比等于底边之比",
        "content": "两个三角形如果有一条底边在同一条直线上、且共用另一个顶点，它们的高相等，面积之比就等于这两条底边的比。把面积比转化为线段比时用。"
      },
      {
        "name": "两角分别相等的两个三角形相似",
        "content": "平行线夹着的一对对顶三角形（“8 字形”），由内错角相等即可证明相似，从而求出线段之比。"
      }
    ],
    "keys": [
      {
        "q": "正方形 $ABCD$",
        "m": "四条边都相等，四个角都是 $90^\\circ$，$AD\\parallel BC$。",
        "at": [
          [
            1,
            "$\\because$ 四边形 $ABCD$ 是正方形"
          ]
        ]
      },
      {
        "q": "$\\triangle BPC$ 是等边三角形",
        "m": "$PB=PC=BC$，三个内角都是 $60^\\circ$；结合正方形四边相等，还能推出 $PC=CD$ 和 $\\angle ABE=\\angle DCF=30^\\circ$。",
        "at": [
          [
            1,
            "$\\because\\triangle BPC$ 是等边三角形"
          ]
        ]
      },
      {
        "q": "$BP$、$CP$ 的延长线分别交 $AD$ 于点 $E$、$F$",
        "m": "围出两个全等的含 $30^\\circ$ 角直角三角形 $\\triangle ABE$ 与 $\\triangle DCF$，且 $DF\\parallel BC$ 让 $\\triangle FDH\\sim\\triangle CBH$。",
        "at": [
          [
            3,
            "$\\because AD\\parallel BC$，点 $F$ 在 $AD$ 上"
          ]
        ]
      },
      {
        "goal": true,
        "q": "其中正确的为",
        "m": "按顺序逐一验证①②③④四个结论，找出全部正确的组合。"
      }
    ],
    "idea": "先利用正方形和等边三角形推出 $30^\\circ$ 角与 $\\triangle ABE\\cong\\triangle DCF$ 来检验①；再用等腰三角形 $PCD$ 算出 $\\angle PDE$ 检验②；用 $DF\\parallel BC$ 证 $\\triangle FDH\\sim\\triangle CBH$ 检验③；最后设 $DF=a$ 把各段边长都用 $a$ 表示出来直接检验④。",
    "steps": [
      {
        "title": "证明 $\\triangle ABE\\cong\\triangle DCF$，验证结论①",
        "work": [
          "$\\because$ 四边形 $ABCD$ 是正方形",
          "$\\therefore AB=BC=CD=AD$，$\\angle A=\\angle ABC=\\angle BCD=\\angle ADC=90^\\circ$，$AD\\parallel BC$（正方形的四条边相等，四个角都是直角，对边平行）",
          "$\\because\\triangle BPC$ 是等边三角形",
          "$\\therefore PB=PC=BC$，$\\angle PBC=\\angle PCB=60^\\circ$（等边三角形三边相等，三个内角都是 $60^\\circ$）",
          "$\\therefore\\angle ABE=\\angle ABC-\\angle PBC=90^\\circ-60^\\circ=30^\\circ$",
          "$\\angle DCF=\\angle BCD-\\angle PCB=90^\\circ-60^\\circ=30^\\circ$",
          "在 $\\triangle ABE$ 和 $\\triangle DCF$ 中，$\\angle A=\\angle FDC=90^\\circ$（点 $F$ 在 $AD$ 上，$\\angle FDC$ 即 $\\angle ADC$），$AB=DC$，$\\angle ABE=\\angle DCF=30^\\circ$",
          "$\\therefore\\triangle ABE\\cong\\triangle DCF$（ASA）",
          "$\\therefore AE=DF$，$BE=FC$（全等三角形的对应边相等）",
          "在 $\\mathrm{Rt}\\triangle ABE$ 中，$\\angle ABE=30^\\circ$",
          "$\\therefore AE=\\dfrac{1}{2}BE$（直角三角形中 $30^\\circ$ 角所对的直角边等于斜边的一半）",
          "$\\therefore AE=\\dfrac{1}{2}FC$（把 $BE$ 换成相等的 $FC$），结论①正确"
        ],
        "why": "$AE$ 和 $FC$ 分别在左右两个直角三角形里，先证左右两个三角形全等，再借助 $30^\\circ$ 角的性质就能把 $AE$ 和 $FC$ 联系起来。"
      },
      {
        "title": "在等腰 $\\triangle PCD$ 中求 $\\angle PDE$，验证结论②",
        "work": [
          "$\\because PC=BC$，$CD=BC$（第 1 步已得）",
          "$\\therefore PC=CD$（图中带红色单刻度的边相等），即 $\\triangle PCD$（图中淡绿色区域）是等腰三角形",
          "$\\because\\angle PCD=\\angle DCF=30^\\circ$（点 $P$ 在线段 $CF$ 上）",
          "$\\therefore\\angle CDP=\\dfrac{180^\\circ-30^\\circ}{2}=75^\\circ$（等腰三角形两底角相等，三角形内角和为 $180^\\circ$）",
          "$\\because\\angle ADC=90^\\circ$，点 $E$ 在边 $AD$ 上",
          "$\\therefore\\angle PDE=\\angle ADC-\\angle CDP=90^\\circ-75^\\circ=15^\\circ$，结论②正确"
        ],
        "why": "正方形的边 $CD$ 与等边三角形的边 $PC$ 都等于 $BC$，立刻得到等腰三角形 $PCD$，顶角 $30^\\circ$ 已知，底角就能算出来。"
      },
      {
        "title": "用相似求面积比，验证结论③",
        "work": [
          "设 $DF=a$（$a>0$）",
          "在 $\\mathrm{Rt}\\triangle DCF$ 中，$\\angle DCF=30^\\circ$",
          "$\\therefore FC=2DF=2a$（直角三角形中 $30^\\circ$ 角所对的直角边等于斜边的一半）",
          "$CD=\\sqrt{FC^2-DF^2}=\\sqrt{(2a)^2-a^2}=\\sqrt{3}a$（勾股定理）",
          "$\\therefore AD=BC=PC=\\sqrt{3}a$",
          "$\\because AD\\parallel BC$，点 $F$ 在 $AD$ 上",
          "$\\therefore DF\\parallel BC$",
          "$\\therefore\\angle HFD=\\angle HCB$，$\\angle HDF=\\angle HBC$（两直线平行，内错角相等）",
          "$\\therefore\\triangle FDH\\sim\\triangle CBH$（两角分别相等的两个三角形相似，图中淡橙色与淡蓝色区域）",
          "$\\therefore\\dfrac{DH}{BH}=\\dfrac{DF}{BC}=\\dfrac{a}{\\sqrt{3}a}=\\dfrac{\\sqrt{3}}{3}$（相似三角形的对应边成比例）",
          "$\\because\\triangle DHC$ 与 $\\triangle BHC$ 共用顶点 $C$，底边 $DH$ 与 $BH$ 在同一直线 $BD$ 上，所以两三角形的高相等",
          "$\\therefore\\dfrac{S_{\\triangle DHC}}{S_{\\triangle BHC}}=\\dfrac{DH}{BH}=\\dfrac{\\sqrt{3}}{3}\\ne\\dfrac{1}{2}$（同高三角形的面积比等于底边之比），结论③错误"
        ],
        "why": "把面积比转化成底边比 $DH:BH$，再借 $DF\\parallel BC$ 换成容易算的 $DF:BC$，顺便把后面第 4 步要用的各段边长也都用 $a$ 算出来了。"
      },
      {
        "title": "用含 $a$ 的式子分别算 $DE^2$ 与 $PF\\cdot FC$，验证结论④",
        "work": [
          "由第 1 步知 $AE=DF=a$，由第 3 步知 $AD=\\sqrt{3}a$，$PC=\\sqrt{3}a$，$FC=2a$",
          "$\\therefore DE=AD-AE=\\sqrt{3}a-a=(\\sqrt{3}-1)a$",
          "$PF=FC-PC=2a-\\sqrt{3}a=(2-\\sqrt{3})a$",
          "$\\therefore DE^2=[(\\sqrt{3}-1)a]^2=(3-2\\sqrt{3}+1)a^2=(4-2\\sqrt{3})a^2$",
          "$PF\\cdot FC=(2-\\sqrt{3})a\\cdot 2a=(4-2\\sqrt{3})a^2$",
          "$\\therefore DE^2=PF\\cdot FC$，结论④正确",
          "综上，正确的结论是①②④，选 D"
        ],
        "why": "所有线段都已经用同一个字母 $a$ 表示出来，直接算出等式两边比较，最直观也不容易错。"
      }
    ],
    "crux": 3,
    "end": [
      4,
      "综上，正确的结论是①②④，选 D"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "把错误的③当成了正确，并漏掉了正确的④。误以为 $DF$ 是 $AD$ 的一半（实际 $DF=\\dfrac{\\sqrt{3}}{3}AD$）才会错判③正确。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "错把③判为正确，又漏掉了正确的②和④。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "漏掉了正确的①，且误把③判为正确。"
      },
      {
        "key": "D",
        "correct": true,
        "reason": "①②④都经推理与计算成立，③的面积比应为 $\\dfrac{\\sqrt{3}}{3}$ 而非 $\\dfrac{1}{2}$。"
      }
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 372.19\"><polygon points=\"171.88,72.86 307.14,72.86 221.39,158.61\" fill=\"#f59e0b\" fill-opacity=\"0.22\" stroke=\"none\"/><polygon points=\"307.14,307.14 72.86,307.14 221.39,158.61\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"190,104.25 307.14,307.14 307.14,72.86\" fill=\"#16a34a\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"72.86,72.86 72.86,307.14 307.14,307.14 307.14,72.86\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"72.86\" y1=\"307.14\" x2=\"208.12\" y2=\"72.86\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"307.14\" y1=\"307.14\" x2=\"171.88\" y2=\"72.86\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"72.86\" y1=\"307.14\" x2=\"307.14\" y2=\"72.86\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"307.14\" y1=\"72.86\" x2=\"190\" y2=\"104.25\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"252.9\" y1=\"203.19\" x2=\"244.24\" y2=\"208.19\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"302.14\" y1=\"190\" x2=\"312.14\" y2=\"190\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"190\" y1=\"302.14\" x2=\"190\" y2=\"312.14\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><path d=\"M296.14,288.09 A22,22 0 0,1 307.14,285.14\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M280.1,80.1 A28,28 0 0,1 279.14,72.86\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"72.86\" cy=\"72.86\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"56.86\" y=\"74.86\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"72.86\" cy=\"307.14\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"56.86\" y=\"319.14\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"307.14\" cy=\"307.14\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"315.14\" y=\"319.14\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"307.14\" cy=\"72.86\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"315.14\" y=\"74.86\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"171.88\" cy=\"72.86\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"161.88\" y=\"62.86\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"208.12\" cy=\"72.86\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"210.12\" y=\"62.86\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"190\" cy=\"104.25\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"172\" y=\"110.25\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text><circle cx=\"221.39\" cy=\"158.61\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"231.39\" y=\"162.61\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">H</text><text x=\"280.14\" y=\"251.14\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#16a34a\">30°</text><text x=\"239.14\" y=\"83.86\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#e11d48\">15°</text></svg>",
        "caption": "正方形中的等腰 $\\triangle PCD$ 与相似三角形 $\\triangle FDH$、$\\triangle CBH$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "mark",
            "label": "等长边 $BC=PC=CD$ 与 $\\angle PDE=15^\\circ$"
          },
          {
            "color": "#16a34a",
            "style": "fill",
            "label": "顶角为 $30^\\circ$ 的等腰 $\\triangle PCD$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\triangle FDH$（与 $\\triangle CBH$ 相似）"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "$\\triangle CBH$（与 $\\triangle FDH$ 相似）"
          }
        ]
      }
    ],
    "pitfalls": [
      "在结论③中，误把 $DF:FC=1:2$ 当成 $DF:BC=1:2$，从而错算成 $\\dfrac{DH}{BH}=\\dfrac{1}{2}$，错选 A 或 C。实际上 $BC=CD=\\sqrt{3}DF$。"
    ],
    "summary": "正方形内嵌等边三角形：第一时间标出 $30^\\circ$ 角和相等边 $PC=CD$，设最短线段 $DF=a$ 把所有边都用 $a$ 表示，各结论都能直接算出。"
  },
  "11": {
    "answer": "$\\dfrac{5}{3}$",
    "knowledge": [
      {
        "name": "同分母分式的拆分",
        "content": "分子是两项之和时，可以把分式拆成两个同分母分式的和：$\\dfrac{a+b}{b}=\\dfrac{a}{b}+\\dfrac{b}{b}=\\dfrac{a}{b}+1$。已知 $\\dfrac{a}{b}$ 求 $\\dfrac{a+b}{b}$ 时用。"
      }
    ],
    "keys": [
      {
        "q": "$\\frac{a}{b}=\\frac{2}{3}$",
        "m": "不需要分别求 $a$ 和 $b$，只要把所求式子变成含 $\\dfrac{a}{b}$ 的形式就能整体代入。",
        "at": [
          [
            1,
            "代入 $\\dfrac{a}{b}=\\dfrac{2}{3}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$\\frac{a+b}{b}=$",
        "m": "拆开分子，把 $\\dfrac{b}{b}$ 化成 $1$。"
      }
    ],
    "idea": "把 $\\dfrac{a+b}{b}$ 拆成 $\\dfrac{a}{b}+\\dfrac{b}{b}$，再把 $\\dfrac{a}{b}=\\dfrac{2}{3}$ 整体代入。",
    "steps": [
      {
        "title": "拆分分子并代入",
        "work": [
          "$\\dfrac{a+b}{b}=\\dfrac{a}{b}+\\dfrac{b}{b}$（同分母分式拆分）",
          "$=\\dfrac{a}{b}+1$（因为 $b$ 是分母，$b\\ne 0$，所以 $\\dfrac{b}{b}=1$）",
          "$=\\dfrac{2}{3}+1$（代入 $\\dfrac{a}{b}=\\dfrac{2}{3}$）",
          "$=\\dfrac{5}{3}$"
        ],
        "why": "已知条件给出的是比值 $\\dfrac{a}{b}$，拆分后正好直接出现 $\\dfrac{a}{b}$，计算最省事。"
      }
    ],
    "end": [
      1,
      "$=\\dfrac{5}{3}$"
    ],
    "check": "取特殊值 $a=2$，$b=3$，满足 $\\dfrac{a}{b}=\\dfrac{2}{3}$，代入得 $\\dfrac{2+3}{3}=\\dfrac{5}{3}$，正确。",
    "pitfalls": [
      "把 $\\dfrac{b}{b}$ 错约分成 $0$，误填 $\\dfrac{2}{3}$。非零数除以本身等于 $1$。"
    ],
    "summary": "已知 $\\dfrac{a}{b}$ 求关于 $a$、$b$ 的分式的值：把分子拆分出 $\\dfrac{a}{b}$，或设 $a=2k$、$b=3k$ 代入约分。"
  },
  "12": {
    "answer": "$12$",
    "knowledge": [
      {
        "name": "用频率估计概率",
        "content": "大量重复同一试验时，某个事件出现的频率会稳定在它的概率附近，可以把这个稳定频率作为概率的估计值。摸球问题中，摸到某色球的概率等于该色球个数除以球的总个数。"
      }
    ],
    "keys": [
      {
        "q": "$8$ 个黄球",
        "m": "黄球个数 $8$ 做分子；设红球约有 $x$ 个，则球的总个数约是 $(x+8)$ 个，做分母。",
        "at": [
          [
            1,
            "设口袋中大约有红球 $x$ 个，则球的总个数约为 $(x+8)$ 个"
          ]
        ]
      },
      {
        "q": "通过大量重复摸球试验发现，摸到黄球的频率是 $0.4$",
        "m": "试验次数很多，可以用频率 $0.4$ 估计摸到黄球的概率。",
        "at": [
          [
            1,
            "估计摸到黄球的概率约为 $0.4$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "大约有红球",
        "m": "要求的是红球的个数，如果先算出了球的总个数，记得减去 $8$ 个黄球。"
      }
    ],
    "idea": "把稳定频率 $0.4$ 当作摸到黄球的概率，设红球约有 $x$ 个，用“黄球个数除以球的总个数等于 $0.4$”列方程求解。",
    "steps": [
      {
        "title": "列方程求红球个数",
        "work": [
          "通过大量重复摸球试验，摸到黄球的频率稳定在 $0.4$，估计摸到黄球的概率约为 $0.4$",
          "设口袋中大约有红球 $x$ 个，则球的总个数约为 $(x+8)$ 个",
          "$\\dfrac{8}{x+8}=0.4$（黄球个数除以球的总个数等于摸到黄球的概率）",
          "$0.4(x+8)=8$（两边都乘 $x+8$）",
          "$x+8=20$（两边都除以 $0.4$）",
          "$x=12$（两边都减 $8$）",
          "经检验，$x=12$ 是分式方程的解，口袋中大约有红球 $12$ 个"
        ],
        "why": "每个球除颜色外没有区别，被摸到的机会相同，可以用概率公式列出关于红球个数的方程。"
      }
    ],
    "end": [
      1,
      "$x=12$"
    ],
    "check": "红球 $12$ 个加黄球 $8$ 个共 $20$ 个球，摸到黄球的概率是 $\\dfrac{8}{20}=0.4$，与题中频率一致。",
    "pitfalls": [
      "算出球的总个数 $8\\div 0.4=20$ 就直接填 $20$，忘记减去 $8$ 个黄球。",
      "直接把 $8$ 错当成球的总个数，算成 $8\\times 0.4=3.2$，没有看清 $8$ 只是黄球的个数。"
    ],
    "summary": "已知某色球的个数与稳定频率求另一种球的个数：先用“该色球个数÷频率”求总数，再减去已知色球的个数。"
  },
  "13": {
    "answer": "$(3, 1)$",
    "knowledge": [
      {
        "name": "以原点为位似中心的坐标变化",
        "content": "以原点 $O$ 为位似中心，如果新图形与原图形的相似比为 $k$，那么两图形在原点同侧时，对应点的横、纵坐标都乘 $k$；在原点异侧时，横、纵坐标都乘 $-k$。"
      }
    ],
    "keys": [
      {
        "q": "位似中心是原点 $O$",
        "m": "位似中心在原点，可以直接把对应点的横、纵坐标同时乘同一个数。",
        "at": [
          [
            1,
            "位似中心是原点 $O$"
          ]
        ]
      },
      {
        "q": "$B$ 点坐标是 $(6, 2)$",
        "m": "按 $\\triangle OAB$ 与 $\\triangle OCD$ 的字母顺序，点 $D$ 是点 $B$ 的对应点。",
        "at": [
          [
            1,
            "由 $B(6,2)$"
          ]
        ]
      },
      {
        "q": "$\\triangle OAB$ 和 $\\triangle OCD$ 的相似比为 $2:1$",
        "m": "$\\triangle OAB$ 在前、$\\triangle OCD$ 在后，所以 $\\triangle OCD$ 与 $\\triangle OAB$ 的相似比是 $1:2$，坐标要乘 $\\dfrac{1}{2}$。",
        "at": [
          [
            1,
            "$\\therefore\\triangle OCD$ 与 $\\triangle OAB$ 的相似比为 $\\dfrac{1}{2}$"
          ]
        ]
      },
      {
        "q": "$\\triangle OCD$ 与 $\\triangle OAB$ 都在第一象限",
        "src": "题图",
        "m": "两个三角形在原点 $O$ 的同一侧，所以横、纵坐标乘正数 $\\dfrac{1}{2}$，不是 $-\\dfrac{1}{2}$。",
        "at": [
          [
            1,
            "都在原点 $O$ 的同侧（第一象限）"
          ]
        ]
      },
      {
        "goal": true,
        "q": "点 $D$ 的坐标",
        "m": "把点 $B$ 的横、纵坐标都乘 $\\dfrac{1}{2}$。"
      }
    ],
    "idea": "先由题图确定两个三角形在原点同侧，再由相似比顺序确定缩小为原来的 $\\dfrac{1}{2}$，把点 $B$ 的横、纵坐标都乘 $\\dfrac{1}{2}$。",
    "steps": [
      {
        "title": "按同侧位似规律求点 $D$ 的坐标",
        "work": [
          "$\\because\\triangle OAB$ 和 $\\triangle OCD$ 位似，位似中心是原点 $O$，且相似比为 $2:1$",
          "$\\therefore\\triangle OCD$ 与 $\\triangle OAB$ 的相似比为 $\\dfrac{1}{2}$",
          "$\\because$ 题图中 $\\triangle OCD$ 与 $\\triangle OAB$ 都在原点 $O$ 的同侧（第一象限），且点 $D$ 是点 $B$ 的对应点",
          "$\\therefore$ 点 $D$ 的横、纵坐标都等于点 $B$ 的横、纵坐标乘 $\\dfrac{1}{2}$",
          "由 $B(6,2)$，得 $D\\left(6\\times\\dfrac{1}{2},\\ 2\\times\\dfrac{1}{2}\\right)$",
          "$\\therefore$ 点 $D$ 的坐标为 $(3,1)$"
        ],
        "why": "题目配了图，明确把 $\\triangle OCD$ 画在第一象限内，所以只需算同侧这一个点。"
      }
    ],
    "end": [
      1,
      "$\\therefore$ 点 $D$ 的坐标为 $(3,1)$"
    ],
    "pitfalls": [
      "把相似比 $2:1$ 的顺序用反，把点 $B$ 的坐标乘 $2$ 错填成 $(12,4)$。题图中点 $D$ 在线段 $OB$ 上，离原点更近，坐标应变小。",
      "没有看图，按无图题习惯多写了异侧的 $(-3,-1)$；本题有图且点 $D$ 已画在第一象限内，只有 $(3,1)$ 一个点。"
    ],
    "summary": "原点位似求坐标：先看图定同侧还是异侧（决定正负号），再看顺序定放大还是缩小（决定乘 $k$ 还是乘 $\\dfrac{1}{k}$）。"
  },
  "14": {
    "answer": "$8$",
    "knowledge": [
      {
        "name": "光的反射与相似三角形测高",
        "content": "光在平面镜上反射时，反射角等于入射角，因此入射光线和反射光线与水平镜面的夹角也相等。结合人与树都垂直于地面，可以证出两个直角三角形相似，再由对应边成比例求高度。"
      }
    ],
    "keys": [
      {
        "q": "离树根部 $5\\text{m}$",
        "m": "镜子到树根的水平距离 $CD=5$ m。",
        "at": [
          [
            2,
            "$CD=5$"
          ]
        ]
      },
      {
        "q": "后退 $1\\text{m}$",
        "m": "小英脚底到镜子的水平距离 $BC=1$ m。",
        "at": [
          [
            2,
            "$BC=1$"
          ]
        ]
      },
      {
        "q": "正好在镜中看见树的顶端",
        "m": "由光的反射规律得两条光线与地面的夹角相等，即 $\\angle ACB=\\angle ECD$。",
        "at": [
          [
            1,
            "$\\because\\angle ACB=\\angle ECD$"
          ]
        ]
      },
      {
        "q": "眼睛到地面的距离为 $1.6\\text{m}$",
        "m": "小英眼睛离地面的竖直高度 $AB=1.6$ m。",
        "at": [
          [
            2,
            "$AB=1.6$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "大树的高度",
        "m": "设大树高度为 $x$ m，用相似三角形对应边成比例求解。"
      }
    ],
    "idea": "用字母标出小英、镜子和大树构成的示意图，先由直角和光的反射角相等证得 $\\triangle ABC\\sim\\triangle EDC$，再列比例式求树高。",
    "steps": [
      {
        "title": "画出示意图并证明 $\\triangle ABC\\sim\\triangle EDC$",
        "work": [
          "在图解中，用 $AB$ 表示小英眼睛到地面的距离（淡橙色 $\\triangle ABC$），$ED$ 表示大树的高度（淡蓝色 $\\triangle EDC$），点 $C$ 处的蓝色粗段表示镜子，红色虚线表示光线路径，点 $B$、$C$、$D$ 在同一水平地面上",
          "$\\because AB\\perp BD$，$ED\\perp BD$（人与大树都垂直于地面）",
          "$\\therefore\\angle ABC=\\angle EDC=90^\\circ$（垂直的定义）",
          "$\\because\\angle ACB=\\angle ECD$（反射角等于入射角，等角的余角相等）",
          "$\\therefore\\triangle ABC\\sim\\triangle EDC$（两角分别相等的两个三角形相似）"
        ],
        "why": "原题图没有标字母，先给关键点命名，就能把实际测高转化成标准的相似三角形问题。"
      },
      {
        "title": "列比例式求树高",
        "work": [
          "设大树的高度 $ED$ 为 $x$ m",
          "$\\because\\triangle ABC\\sim\\triangle EDC$",
          "$\\therefore\\dfrac{AB}{ED}=\\dfrac{BC}{DC}$（相似三角形的对应边成比例）",
          "代入 $AB=1.6$，$BC=1$，$CD=5$，得 $\\dfrac{1.6}{x}=\\dfrac{1}{5}$",
          "$x=1.6\\times 5=8$（交叉相乘）",
          "$\\therefore$ 大树的高度是 $8$ m"
        ],
        "why": "$AB$ 与 $ED$ 都是竖直直角边，$BC$ 与 $DC$ 都是水平直角边，一一对应即可列出方程。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$x=1.6\\times 5=8$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 360 424\"><polygon points=\"56,304 56,368 96,368\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"296,48 296,368 96,368\" fill=\"#2563eb\" fill-opacity=\"0.12\" stroke=\"none\"/><line x1=\"56\" y1=\"368\" x2=\"296\" y2=\"368\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"56\" y1=\"304\" x2=\"56\" y2=\"368\" stroke=\"#1f2937\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"296\" y1=\"48\" x2=\"296\" y2=\"368\" stroke=\"#1f2937\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"56\" y1=\"304\" x2=\"96\" y2=\"368\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"96\" y1=\"368\" x2=\"296\" y2=\"48\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"86\" y1=\"368\" x2=\"106\" y2=\"368\" stroke=\"#2563eb\" stroke-width=\"3.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"56,360 64,360 64,368\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"296,359 287,359 287,368\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M80,368 A16,16 0 0,1 87.52,354.43\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M104.48,354.43 A16,16 0 0,1 112,368\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"56\" cy=\"304\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"40\" y=\"306\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"56\" cy=\"368\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"40\" y=\"374\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"96\" cy=\"368\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"93\" y=\"386\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">C</text><circle cx=\"296\" cy=\"368\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"304\" y=\"374\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"296\" cy=\"48\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"304\" y=\"52\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><text x=\"14\" y=\"340\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#f59e0b\">1.6 m</text><text x=\"63\" y=\"386\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">1 m</text><text x=\"184\" y=\"386\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">5 m</text><text x=\"304.0\" y=\"212.0\" font-family=\"Times New Roman, serif\" font-size=\"14\" fill=\"#2563eb\"><tspan font-style=\"italic\">x</tspan> m</text></svg>",
        "caption": "镜面反射测树高示意图：$\\triangle ABC\\sim\\triangle EDC$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "光线路径 $A\\to C\\to E$ 及相等的夹角 $\\angle ACB=\\angle ECD$"
          },
          {
            "color": "#2563eb",
            "style": "solid",
            "label": "点 $C$ 处的平面镜与大树所在的 $\\triangle EDC$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "小英与镜子构成的 $\\triangle ABC$"
          }
        ]
      }
    ],
    "pitfalls": [
      "把比例式写反，列成 $\\dfrac{1.6}{x}=\\dfrac{5}{1}$ 错算出 $0.32$ m。大树比人高得多，算出比 $1.6$ m 还矮时要立刻检查比例方向。"
    ],
    "summary": "镜子测高题：人、镜、树构成两个相似直角三角形，满足“人高比树高等于人距镜子比树距镜子”。"
  },
  "15": {
    "answer": "$22$",
    "knowledge": [
      {
        "name": "中心对称图形的性质",
        "content": "中心对称图形绕对称中心旋转 $180^\\circ$ 后能与自身重合，对称位置上的图形全等、对应线段相等。用来确定图形中哪些小正方形大小相同。"
      },
      {
        "name": "“一线三垂直”模型证相似",
        "content": "一条直线上出现三个直角（或两个直角三角形的直角顶点分别在一条直线上，且它们之间的夹角为 $90^\\circ$）时，利用同角的余角相等可以证出两个直角三角形相似。斜放正方形或矩形嵌在大正方形内时常用。"
      },
      {
        "name": "勾股定理",
        "content": "直角三角形两直角边的平方和等于斜边的平方。倾斜小正方形的面积等于它的边长的平方，直接用两直角边平方和就能算出，不用开根号。"
      }
    ],
    "keys": [
      {
        "q": "边长为 $7$ 的正方形 $ABCD$",
        "m": "大正方形的竖直边长和水平边长都是 $7$，分别沿竖直方向和水平方向就能列出两个方程。",
        "at": [
          [
            3,
            "$\\because$ 正方形 $ABCD$ 的边长为 $7$"
          ]
        ]
      },
      {
        "q": "放入四个小正方形后形成一个中心对称图形",
        "m": "左上角与右下角的两个小正方形全等，中间并排倾斜的两个小正方形也全等，且倾斜长方形的长边 $HE$ 是短边 $HF$ 的 $2$ 倍。",
        "at": [
          [
            1,
            "由中心对称图形的性质"
          ]
        ]
      },
      {
        "q": "两顶点 $E$，$F$ 分别在边 $BC$，$AD$ 上",
        "m": "延长左上角小正方形的右边交 $BC$ 于点 $N$，可在直线 $GN$ 两侧构造“一线三垂直”相似三角形 $\\triangle GHF\\sim\\triangle NEH$。",
        "at": [
          [
            2,
            "延长 $GH$ 交 $BC$ 于点 $N$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "放入的四个小正方形的面积之和",
        "m": "四个小正方形面积之和等于 $2x^2+2(x^2+y^2)$，求出 $x$ 和 $y$ 就能直接算出来。"
      }
    ],
    "idea": "给四个小正方形的顶点标上字母，设左上角小正方形边长为 $x$、线段 $GF=y$；延长 $GH$ 交 $BC$ 于点 $N$，由“一线三垂直”证出 $\\triangle GHF\\sim\\triangle NEH$ 且相似比为 $1:2$，再用大正方形的竖直高和水平宽都等于 $7$ 列方程组求出 $x$ 和 $y$。",
    "steps": [
      {
        "title": "标字母并由中心对称确定各小正方形的边长关系",
        "work": [
          "在图解中，记左上角小正方形为 $AGHI$（点 $G$ 在 $AD$ 上，点 $I$ 在 $AB$ 上），右下角小正方形为 $CKLM$（点 $M$ 在 $BC$ 上，点 $L$ 在 $CD$ 上），中间两个倾斜小正方形拼成矩形 $HFKE$",
          "由中心对称图形的性质，左上角与右下角两个小正方形全等，中间两个倾斜小正方形也全等",
          "设小正方形 $AGHI$ 的边长 $AG=GH=x$（$x>0$），则 $CM=KM=x$",
          "设 $GF=y$（$y>0$），由中心对称得 $\\triangle MKE\\cong\\triangle GHF$，$\\therefore ME=GF=y$",
          "因为矩形 $HFKE$ 由两个全等的倾斜小正方形拼成，$\\therefore\\angle FHE=90^\\circ$，$HE=2HF$"
        ],
        "why": "先给图形各点命名，并用 $x$ 和 $y$ 两个字母把对称的线段全部标清，后面列方程就不会乱。"
      },
      {
        "title": "作辅助线构造“一线三垂直”证 $\\triangle GHF\\sim\\triangle NEH$",
        "work": [
          "延长 $GH$ 交 $BC$ 于点 $N$（图中红色虚线）",
          "$\\because$ 四边形 $ABCD$ 和四边形 $AGHI$ 都是正方形",
          "$\\therefore AD\\parallel BC$，$GH\\perp AD$，$\\angle A=\\angle B=\\angle AGH=90^\\circ$（正方形的四个角都是直角，对边平行）",
          "$\\therefore GN\\perp BC$（如果一条直线垂直于两条平行线中的一条，那么这条直线也垂直于另一条），$\\angle HGF=\\angle HNE=90^\\circ$",
          "$\\therefore$ 四边形 $ABNG$ 有三个内角是直角，是矩形，$\\therefore BN=AG=x$，$GN=AB=7$（矩形的对边相等）",
          "$\\because\\angle FHE=90^\\circ$，点 $G$、$H$、$N$ 在同一条直线上",
          "$\\therefore\\angle GHF+\\angle NHE=180^\\circ-90^\\circ=90^\\circ$（平角是 $180^\\circ$）",
          "$\\because\\angle HGF=90^\\circ$",
          "$\\therefore\\angle GHF+\\angle GFH=90^\\circ$（直角三角形的两个锐角互余）",
          "$\\therefore\\angle NHE=\\angle GFH$（同角的余角相等）",
          "又 $\\because\\angle HNE=\\angle HGF=90^\\circ$",
          "$\\therefore\\triangle GHF\\sim\\triangle NEH$（两角分别相等的两个三角形相似，图中淡橙色与淡蓝色区域）",
          "$\\therefore\\dfrac{NE}{GH}=\\dfrac{HN}{GF}=\\dfrac{HE}{HF}=2$（相似三角形的对应边成比例，$HE=2HF$）",
          "$\\therefore NE=2GH=2x$，$HN=2GF=2y$"
        ],
        "why": "斜着放的矩形两边互相垂直且长度比是 $1:2$，补出竖直线 $HN$ 就能把斜边比 $1:2$ 变成水平边和竖直边的比例。"
      },
      {
        "title": "利用正方形边长为 $7$ 列方程组求 $x$ 和 $y$",
        "work": [
          "$\\because$ 正方形 $ABCD$ 的边长为 $7$",
          "沿竖直方向：$GN=GH+HN=7$，即 $x+2y=7$",
          "沿水平方向：$BC=BN+NE+EM+MC=7$，代入 $BN=x$，$NE=2x$，$EM=y$，$MC=x$，得 $4x+y=7$",
          "由 $4x+y=7$ 得 $y=7-4x$",
          "把 $y=7-4x$ 代入 $x+2y=7$，得 $x+2(7-4x)=7$",
          "$x+14-8x=7$（去括号）",
          "$-7x=-7$（移项、合并同类项）",
          "$x=1$（两边都除以 $-7$）",
          "代入 $y=7-4x$，得 $y=7-4\\times 1=3$"
        ],
        "why": "大正方形的宽和高都等于 $7$，正好凑出两个一次方程，消元就能解出 $x$ 和 $y$。"
      },
      {
        "title": "计算四个小正方形的面积之和",
        "work": [
          "左上角与右下角两个小正方形的面积各为 $x^2=1^2=1$",
          "在 $\\mathrm{Rt}\\triangle GHF$ 中，$\\angle HGF=90^\\circ$，由勾股定理得中间每个倾斜小正方形的面积为 $HF^2=GH^2+GF^2=x^2+y^2=1^2+3^2=10$",
          "$\\therefore$ 四个小正方形的面积之和为 $2\\times 1+2\\times 10=2+20=22$"
        ],
        "why": "小正方形的面积就是边长的平方，用勾股定理直接求出 $HF^2=10$，不需要把 $HF$ 开根号。"
      }
    ],
    "crux": 2,
    "end": [
      4,
      "$\\therefore$ 四个小正方形的面积之和为 $2\\times 1+2\\times 10=2+20=22$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 390 390\"><polygon points=\"97.84,58.98 97.84,97.84 214.43,58.98\" fill=\"#f59e0b\" fill-opacity=\"0.22\" stroke=\"none\"/><polygon points=\"97.84,331.02 175.57,331.02 97.84,97.84\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"58.98,58.98 58.98,331.02 331.02,331.02 331.02,58.98\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"58.98,58.98 97.84,58.98 97.84,97.84 58.98,97.84\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"331.02,331.02 292.16,331.02 292.16,292.16 331.02,292.16\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"97.84,97.84 214.43,58.98 292.16,292.16 175.57,331.02\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"136.7\" y1=\"214.43\" x2=\"253.3\" y2=\"175.57\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"97.84\" y1=\"97.84\" x2=\"97.84\" y2=\"331.02\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"97.84,66.98 105.84,66.98 105.84,58.98\" stroke=\"#f59e0b\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"97.84,322.02 106.84,322.02 106.84,331.02\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"106.38,94.99 109.23,103.53 100.69,106.38\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"58.98\" cy=\"58.98\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"42.98\" y=\"60.98\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"58.98\" cy=\"331.02\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"42.98\" y=\"345.02\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"331.02\" cy=\"331.02\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"339.02\" y=\"345.02\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"331.02\" cy=\"58.98\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"339.02\" y=\"60.98\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"97.84\" cy=\"58.98\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"92.84\" y=\"48.98\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><circle cx=\"97.84\" cy=\"97.84\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"81.84\" y=\"113.84\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">H</text><circle cx=\"58.98\" cy=\"97.84\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"43.98\" y=\"101.84\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">I</text><circle cx=\"214.43\" cy=\"58.98\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"210.43\" y=\"48.98\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"175.57\" cy=\"331.02\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"171.57\" y=\"349.02\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"97.84\" cy=\"331.02\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"92.84\" y=\"349.02\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">N</text><circle cx=\"292.16\" cy=\"292.16\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"300.16\" y=\"284.16\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">K</text><circle cx=\"292.16\" cy=\"331.02\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"287.16\" y=\"349.02\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><circle cx=\"331.02\" cy=\"292.16\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"339.02\" y=\"296.16\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">L</text><text x=\"74.41\" y=\"50.98\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#f59e0b\">x</text><text x=\"152.14\" y=\"50.98\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#f59e0b\">y</text><text x=\"128.7\" y=\"348.02\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#2563eb\">2x</text><text x=\"75.84\" y=\"218.43\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#e11d48\">2y</text></svg>",
        "caption": "延长 $GH$ 交 $BC$ 于点 $N$，构造一线三垂直相似 $\\triangle GHF\\sim\\triangle NEH$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "辅助线 $HN$（$GH$ 的延长线，长 $2y$）"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\mathrm{Rt}\\triangle GHF$（直角边 $x$ 和 $y$）"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "$\\mathrm{Rt}\\triangle NEH$（与 $\\triangle GHF$ 相似，直角边 $2x$ 和 $2y$）"
          }
        ]
      }
    ],
    "check": "核对大正方形的另一组边：由中心对称知 $FD=BE=BN+NE=1+2=3$，于是 $AD=AG+GF+FD=1+3+3=7$；在 $\\mathrm{Rt}\\triangle NEH$ 中，两直角边 $NE=2$、$HN=6$，满足 $NE^2+HN^2=2^2+6^2=40=(2\\sqrt{10})^2=HE^2$，各项尺寸完全吻合。",
    "pitfalls": [
      "列水平方向方程 $BC=BN+NE+EM+MC$ 时漏掉最右边的 $MC=x$ 或最左边的 $BN=x$，会列成 $3x+y=7$ 导致解错。",
      "误以为四个小正方形全部一样大，实际上角上两个小正方形面积是 $1$，中间两个倾斜小正方形面积是 $10$。"
    ],
    "summary": "正方形中斜放正方形或矩形：沿水平或竖直方向作垂线构造“一线三垂直”相似，再把长和宽分别表示出来列方程组。"
  },
  "16": {
    "answer": "$AC=15$",
    "knowledge": [
      {
        "name": "平行线分线段成比例定理",
        "content": "两条直线被一组平行线所截，所得的对应线段成比例。即当 $l_1\\parallel l_2\\parallel l_3$ 时，有 $\\dfrac{AB}{BC}=\\dfrac{DE}{EF}$，也有 $\\dfrac{AB}{AC}=\\dfrac{DE}{DF}$。出现三条平行线截两条直线时用。"
      }
    ],
    "keys": [
      {
        "q": "$l_1\\parallel l_2\\parallel l_3$",
        "m": "满足平行线分线段成比例定理的条件，可以直接写出对应线段的比相等。",
        "at": [
          [
            1,
            "$\\because l_1\\parallel l_2\\parallel l_3$"
          ]
        ]
      },
      {
        "q": "$AB=5$，$DE=4$，$EF=8$",
        "m": "已知三条线段的长，代入比例式就能先求出 $BC$。",
        "at": [
          [
            1,
            "代入 $AB=5$，$DE=4$，$EF=8$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求 $AC$ 的长",
        "m": "注意题目求的是整条线段 $AC$，算出 $BC$ 后必须加上 $AB$。"
      }
    ],
    "idea": "由三条平行线分线段成比例先求出 $BC$，再把 $AB$ 和 $BC$ 相加得到 $AC$。",
    "steps": [
      {
        "title": "由平行线分线段成比例求 $BC$",
        "work": [
          "$\\because l_1\\parallel l_2\\parallel l_3$",
          "$\\therefore\\dfrac{AB}{BC}=\\dfrac{DE}{EF}$（两条直线被一组平行线所截，所得的对应线段成比例）",
          "代入 $AB=5$，$DE=4$，$EF=8$，得 $\\dfrac{5}{BC}=\\dfrac{4}{8}$",
          "$\\dfrac{5}{BC}=\\dfrac{1}{2}$（约分）",
          "$BC=10$（交叉相乘）"
        ],
        "why": "$AB$ 对应 $DE$，$BC$ 对应 $EF$，四个量中已知三个，就能求出 $BC$。"
      },
      {
        "title": "求 $AC$ 的长",
        "work": [
          "$\\because$ 题图中点 $B$ 在线段 $AC$ 上",
          "$\\therefore AC=AB+BC=5+10=15$"
        ],
        "why": "题目要求的是整条线段 $AC$ 的长，需要把 $AB$ 和 $BC$ 合起来。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\therefore AC=AB+BC=5+10=15$"
    ],
    "check": "直接用整段之比验一遍：$DF=DE+EF=4+8=12$，由 $\\dfrac{AB}{AC}=\\dfrac{DE}{DF}$ 得 $\\dfrac{5}{AC}=\\dfrac{4}{12}=\\dfrac{1}{3}$，解得 $AC=15$，一致。",
    "pitfalls": [
      "算出 $BC=10$ 就停笔，忘记题目问的是 $AC$ 而不是 $BC$。",
      "把对应关系写反，列成 $\\dfrac{AB}{BC}=\\dfrac{EF}{DE}$，会错算成 $BC=2.5$。"
    ],
    "summary": "平行线分线段成比例求长度：上段比下段等于上段比下段，算完分段后一定看清题目要的是分段还是全长。"
  },
  "17": {
    "answer": "$\\triangle ABC$ 是直角三角形（其中 $a=5$，$b=3$，$c=4$）",
    "knowledge": [
      {
        "name": "设 $k$ 法",
        "content": "遇到几个比连等时，设它们的共同比值为 $k$，把每个未知数都用含 $k$ 的一次式表示，再代入另一个等式求出 $k$。条件给出连等分式和一个和差等式时用。"
      },
      {
        "name": "勾股定理的逆定理",
        "content": "如果三角形的三边长满足两条较短边的平方和等于最长边的平方，那么这个三角形是直角三角形。算出三角形具体三边长后判断形状时用。"
      }
    ],
    "keys": [
      {
        "q": "$\\frac{a+4}{3}=\\frac{b+3}{2}=\\frac{c+8}{4}$",
        "m": "三个分式连等，设它们都等于 $k$，就能把 $a$、$b$、$c$ 全变成含 $k$ 的式子。",
        "at": [
          [
            1,
            "设 $\\dfrac{a+4}{3}=\\dfrac{b+3}{2}=\\dfrac{c+8}{4}=k$"
          ]
        ]
      },
      {
        "q": "$a+b+c=12$",
        "m": "把含 $k$ 的 $a$、$b$、$c$ 代入 $a+b+c=12$，列出一元一次方程求出 $k$。",
        "at": [
          [
            2,
            "代入 $a+b+c=12$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "探索 $\\triangle ABC$ 的形状",
        "m": "求出三边长 $a$、$b$、$c$ 后，检验较短两边的平方和是否等于最长边的平方。"
      }
    ],
    "idea": "用设 $k$ 法把 $a$、$b$、$c$ 都用 $k$ 表示，代入 $a+b+c=12$ 求出 $k$ 和三边长，再用勾股定理的逆定理判断三角形形状。",
    "steps": [
      {
        "title": "设 $k$，用 $k$ 表示 $a$、$b$、$c$",
        "work": [
          "设 $\\dfrac{a+4}{3}=\\dfrac{b+3}{2}=\\dfrac{c+8}{4}=k$",
          "$\\therefore a+4=3k$，$b+3=2k$，$c+8=4k$（各等式两边分别乘分母）",
          "$\\therefore a=3k-4$，$b=2k-3$，$c=4k-8$（分别移项）"
        ],
        "why": "$a$、$b$、$c$ 三个字母都未知，设出公共比值 $k$ 后，三个未知数就统一成了一个未知数 $k$。"
      },
      {
        "title": "代入 $a+b+c=12$ 求 $k$ 及三边长",
        "work": [
          "把 $a=3k-4$，$b=2k-3$，$c=4k-8$ 代入 $a+b+c=12$",
          "$(3k-4)+(2k-3)+(4k-8)=12$",
          "$9k-15=12$（合并同类项：$3k+2k+4k=9k$，$-4-3-8=-15$）",
          "$9k=27$（移项，两边都加 $15$）",
          "$k=3$（两边都除以 $9$）",
          "$\\therefore a=3\\times 3-4=5$，$b=2\\times 3-3=3$，$c=4\\times 3-8=4$"
        ],
        "why": "利用还没用过的和的条件 $a+b+c=12$，解出 $k$ 就能得到三条边的具体长度。"
      },
      {
        "title": "用勾股定理的逆定理判断形状",
        "work": [
          "在 $a=5$，$b=3$，$c=4$ 中，最长边是 $a=5$",
          "$b^2+c^2=3^2+4^2=9+16=25$",
          "$a^2=5^2=25$",
          "$\\therefore b^2+c^2=a^2$",
          "$\\therefore\\triangle ABC$ 是直角三角形（勾股定理的逆定理）"
        ],
        "why": "三边长 $3$、$4$、$5$ 互不相等，不是等腰三角形，检验两短边平方和是否等于最长边平方，就能确定是直角三角形。"
      }
    ],
    "crux": 1,
    "end": [
      3,
      "$\\therefore\\triangle ABC$ 是直角三角形（勾股定理的逆定理）"
    ],
    "check": "把 $a=5$，$b=3$，$c=4$ 代回原条件：$\\dfrac{5+4}{3}=3$，$\\dfrac{3+3}{2}=3$，$\\dfrac{4+8}{4}=3$，且 $5+3+4=12$，全部成立。",
    "pitfalls": [
      "移项时符号弄错，把 $a+4=3k$ 错写成 $a=3k+4$，导致后面算出的 $k$ 和三边全错。",
      "合并常数项时把 $-4-3-8$ 错算成 $-7$ 或 $-11$，要带着前面的负号一起加。"
    ],
    "summary": "连等比例求三角形形状：先设比值为 $k$ 求出三边长，再先看有没有相等的边、再验勾股定理逆定理。"
  },
  "18": {
    "answer": "（1）$\\triangle AOB\\sim\\triangle DOC$；（2）$OD=\\dfrac{20}{3}$",
    "knowledge": [
      {
        "name": "两角分别相等的两个三角形相似",
        "content": "一个三角形的两个角分别等于另一个三角形的两个角，这两个三角形相似。出现平行线和两条相交线段构成的“8 字形”时，用内错角相等即可证明相似。"
      },
      {
        "name": "相似三角形的对应边成比例",
        "content": "两个三角形相似时，对应边的比相等。写比例式时要严格按照相似记号里的顶点对应顺序来配对。"
      }
    ],
    "keys": [
      {
        "q": "$AB\\parallel CD$",
        "m": "平行线被 $AD$ 和 $BC$ 所截，能得到两组相等的内错角。",
        "at": [
          [
            1,
            "$\\because AB\\parallel CD$"
          ]
        ]
      },
      {
        "q": "线段 $AD$ 与线段 $BC$ 相交于点 $O$",
        "src": "题图",
        "m": "看清题图中的连线方向：点 $A$ 与点 $D$ 共线，点 $B$ 与点 $C$ 共线，所以 $\\angle A=\\angle D$、$\\angle B=\\angle C$，不要把 $A$ 和 $C$ 弄成对应点。",
        "at": [
          [
            1,
            "$\\therefore\\angle A=\\angle D$，$\\angle B=\\angle C$"
          ]
        ]
      },
      {
        "q": "$OA=4$，$OC=5$，$OB=3$",
        "m": "三条已知线段代入对应边比例式，就能求出第四条线段 $OD$。",
        "at": [
          [
            2,
            "代入 $OA=4$，$OB=3$，$OC=5$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求 $OD$ 的长",
        "m": "由 $\\triangle AOB\\sim\\triangle DOC$ 确定 $OA$ 对应 $OD$、$OB$ 对应 $OC$，再解比例式。"
      }
    ],
    "idea": "第（1）问由 $AB\\parallel CD$ 得到两对内错角相等证相似；第（2）问严格按 $\\triangle AOB\\sim\\triangle DOC$ 的字母顺序写比例式求出 $OD$。",
    "steps": [
      {
        "title": "（1）证明 $\\triangle AOB\\sim\\triangle DOC$",
        "work": [
          "$\\because AB\\parallel CD$",
          "$\\therefore\\angle A=\\angle D$，$\\angle B=\\angle C$（两直线平行，内错角相等；题图中 $AD$ 与 $BC$ 交于点 $O$）",
          "$\\therefore\\triangle AOB\\sim\\triangle DOC$（两角分别相等的两个三角形相似）"
        ],
        "why": "两条平行线被相交的线段 $AD$ 和 $BC$ 所截，直接给出两对内错角相等，刚好满足两角分别相等。"
      },
      {
        "title": "（2）列比例式求 $OD$",
        "work": [
          "$\\because\\triangle AOB\\sim\\triangle DOC$（第（1）问已证）",
          "$\\therefore\\dfrac{OA}{OD}=\\dfrac{OB}{OC}$（相似三角形的对应边成比例）",
          "代入 $OA=4$，$OB=3$，$OC=5$，得 $\\dfrac{4}{OD}=\\dfrac{3}{5}$",
          "$3OD=20$（交叉相乘）",
          "$OD=\\dfrac{20}{3}$（两边都除以 $3$）"
        ],
        "why": "按 $\\triangle AOB\\sim\\triangle DOC$ 的顶点顺序，第 1 个字母 $A$ 对 $D$、第 3 个字母 $B$ 对 $C$，所以 $OA$ 对应 $OD$，$OB$ 对应 $OC$。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$OD=\\dfrac{20}{3}$"
    ],
    "check": "验算比值：$\\dfrac{OA}{OD}=4\\div\\dfrac{20}{3}=\\dfrac{3}{5}$，与 $\\dfrac{OB}{OC}=\\dfrac{3}{5}$ 相等，正确。",
    "pitfalls": [
      "不看题图里的字母顺序，误以为 $OA$ 对应 $OC$、$OB$ 对应 $OD$，列成 $\\dfrac{4}{5}=\\dfrac{3}{OD}$ 会错算成 $OD=\\dfrac{15}{4}$。"
    ],
    "summary": "“8 字形”平行相似题：看清哪两条线段相交于点 $O$，共线的两个端点才是对应顶点，列比例式时严格按相似记号的字母顺序配对。"
  },
  "19": {
    "answer": "（1）$\\triangle OA'B'$ 见图解，$A'(-6, 2)$；（2）$10$",
    "knowledge": [
      {
        "name": "以原点为位似中心的坐标变化",
        "content": "以原点 $O$ 为位似中心，把图形放大为原来的 $k$ 倍时：新图形与原图形在原点同侧，各点横、纵坐标都乘 $k$；在原点异侧，各点横、纵坐标都乘 $-k$。"
      },
      {
        "name": "割补法求网格中三角形的面积",
        "content": "三角形的三条边都不在网格线上时，用一条边平行于坐标轴的长方形把三角形围住，用长方形面积减去周围几个直角三角形的面积，就能算出三角形面积。"
      }
    ],
    "keys": [
      {
        "q": "$(3, -1)$，$(2, 1)$",
        "m": "点 $A$ 和点 $B$ 都在 $y$ 轴右侧，把它们的横、纵坐标按位似规则计算就能得到 $A'$ 和 $B'$。",
        "at": [
          [
            1,
            "由 $A(3,-1)$"
          ],
          [
            1,
            "由 $B(2,1)$"
          ]
        ]
      },
      {
        "q": "以 $O$ 点为位似中心在 $y$ 轴的左侧",
        "m": "原三角形在 $y$ 轴右侧，新三角形要在 $y$ 轴左侧，说明两个图形在原点 $O$ 的异侧，坐标要乘负数。",
        "at": [
          [
            1,
            "与 $\\triangle OAB$ 分居原点 $O$ 的异侧"
          ]
        ]
      },
      {
        "q": "放大到原图的 $2$ 倍",
        "m": "相似比是 $2$，结合异侧可知横、纵坐标都乘 $-2$。",
        "at": [
          [
            1,
            "横坐标和纵坐标都乘 $-2$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$\\triangle OA'B'$ 的面积",
        "m": "三条边都是斜线段，用外接长方形面积减去周围三个直角三角形面积来算。"
      }
    ],
    "idea": "第（1）问先判断新旧图形分居原点两侧，把点 $A$、$B$ 的坐标都乘 $-2$ 描点连线；第（2）问画出一个水平竖直的长方形围住 $\\triangle OA'B'$，用长方形面积减去周围三个直角三角形的面积。",
    "steps": [
      {
        "title": "（1）算对应点坐标并画图",
        "work": [
          "$\\because\\triangle OAB$ 在 $y$ 轴右侧，要求在 $y$ 轴左侧放大到原图的 $2$ 倍",
          "$\\therefore\\triangle OA'B'$ 与 $\\triangle OAB$ 分居原点 $O$ 的异侧，各顶点的横坐标和纵坐标都乘 $-2$",
          "原点 $O(0,0)$ 的对应点仍是 $O(0,0)$",
          "由 $A(3,-1)$ 得 $A'(3\\times(-2),\\ (-1)\\times(-2))$，即 $A'(-6,2)$",
          "由 $B(2,1)$ 得 $B'(2\\times(-2),\\ 1\\times(-2))$，即 $B'(-4,-2)$",
          "在网格中描出点 $A'(-6,2)$ 和点 $B'(-4,-2)$，顺次连接 $O$、$A'$、$B'$，图中红色实线围成的 $\\triangle OA'B'$ 就是所求图形，其中 $A'(-6,2)$"
        ],
        "why": "先算出对应点的精确坐标再描点连线，画出来的位似图形最准确，也能直接读出 $A'$ 的坐标。"
      },
      {
        "title": "（2）用外接长方形求 $\\triangle OA'B'$ 的面积",
        "work": [
          "取点 $Q(0,2)$，$M(-6,-2)$，$N(0,-2)$，长方形 $A'QNM$（由图中绿色虚线与 $y$ 轴围成）正好围住 $\\triangle OA'B'$",
          "$A'Q=0-(-6)=6$，$A'M=2-(-2)=4$",
          "长方形 $A'QNM$ 的面积为 $6\\times 4=24$",
          "周围三个直角三角形的面积分别为：",
          "$S_{\\triangle A'QO}=\\dfrac{1}{2}\\times A'Q\\times QO=\\dfrac{1}{2}\\times 6\\times 2=6$（$QO=2-0=2$）",
          "$S_{\\triangle A'MB'}=\\dfrac{1}{2}\\times A'M\\times MB'=\\dfrac{1}{2}\\times 4\\times 2=4$（$MB'=-4-(-6)=2$）",
          "$S_{\\triangle ONB'}=\\dfrac{1}{2}\\times ON\\times NB'=\\dfrac{1}{2}\\times 2\\times 4=4$（$ON=0-(-2)=2$，$NB'=0-(-4)=4$）",
          "$\\therefore S_{\\triangle OA'B'}=24-6-4-4=10$"
        ],
        "why": "$\\triangle OA'B'$ 的三条边都不与坐标轴平行，不好直接量底和高，用外接长方形减去周围三个直角三角形最稳妥。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\therefore S_{\\triangle OA'B'}=24-6-4-4=10$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 253.82\"><polygon points=\"220,128.39 42.69,69.28 101.79,187.49\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"42.69\" y1=\"217.04\" x2=\"42.69\" y2=\"39.73\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"72.24\" y1=\"217.04\" x2=\"72.24\" y2=\"39.73\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"101.79\" y1=\"217.04\" x2=\"101.79\" y2=\"39.73\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"131.34\" y1=\"217.04\" x2=\"131.34\" y2=\"39.73\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"160.9\" y1=\"217.04\" x2=\"160.9\" y2=\"39.73\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"190.45\" y1=\"217.04\" x2=\"190.45\" y2=\"39.73\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"220\" y1=\"217.04\" x2=\"220\" y2=\"39.73\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"249.55\" y1=\"217.04\" x2=\"249.55\" y2=\"39.73\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"279.1\" y1=\"217.04\" x2=\"279.1\" y2=\"39.73\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"308.66\" y1=\"217.04\" x2=\"308.66\" y2=\"39.73\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"338.21\" y1=\"217.04\" x2=\"338.21\" y2=\"39.73\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"367.76\" y1=\"217.04\" x2=\"367.76\" y2=\"39.73\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"397.31\" y1=\"217.04\" x2=\"397.31\" y2=\"39.73\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"42.69\" y1=\"217.04\" x2=\"397.31\" y2=\"217.04\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"42.69\" y1=\"187.49\" x2=\"397.31\" y2=\"187.49\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"42.69\" y1=\"157.94\" x2=\"397.31\" y2=\"157.94\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"42.69\" y1=\"128.39\" x2=\"397.31\" y2=\"128.39\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"42.69\" y1=\"98.84\" x2=\"397.31\" y2=\"98.84\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"42.69\" y1=\"69.28\" x2=\"397.31\" y2=\"69.28\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"42.69\" y1=\"39.73\" x2=\"397.31\" y2=\"39.73\" stroke=\"#d1d5db\" stroke-width=\"0.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"22\" y1=\"128.39\" x2=\"418\" y2=\"128.39\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"220\" y1=\"231.82\" x2=\"220\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M418,128.39 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M220,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"101.79\" y1=\"125.39\" x2=\"101.79\" y2=\"131.39\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"160.9\" y1=\"125.39\" x2=\"160.9\" y2=\"131.39\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"279.1\" y1=\"125.39\" x2=\"279.1\" y2=\"131.39\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"338.21\" y1=\"125.39\" x2=\"338.21\" y2=\"131.39\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"397.31\" y1=\"125.39\" x2=\"397.31\" y2=\"131.39\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"42.69\" y1=\"125.39\" x2=\"42.69\" y2=\"131.39\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"217\" y1=\"69.28\" x2=\"223\" y2=\"69.28\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"217\" y1=\"187.49\" x2=\"223\" y2=\"187.49\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"42.69\" y1=\"69.28\" x2=\"220\" y2=\"69.28\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"42.69\" y1=\"69.28\" x2=\"42.69\" y2=\"187.49\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"42.69\" y1=\"187.49\" x2=\"220\" y2=\"187.49\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"42.69\" y1=\"69.28\" x2=\"308.66\" y2=\"157.94\" stroke=\"#2563eb\" stroke-width=\"1.3\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"101.79\" y1=\"187.49\" x2=\"279.1\" y2=\"98.84\" stroke=\"#2563eb\" stroke-width=\"1.3\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"220,128.39 308.66,157.94 279.1,98.84\" stroke=\"#1f2937\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"220,128.39 42.69,69.28 101.79,187.49\" stroke=\"#e11d48\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"414\" y=\"146.39\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"228\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"205\" y=\"115\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><text x=\"95.79\" y=\"144.39\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">−4</text><text x=\"154.9\" y=\"144.39\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">−2</text><text x=\"275.1\" y=\"142.8\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">2</text><text x=\"334.21\" y=\"144.39\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">4</text><text x=\"393.31\" y=\"144.39\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">6</text><text x=\"22.69\" y=\"143.39\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">−6</text><text x=\"205\" y=\"63.28\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">2</text><text x=\"198\" y=\"202.49\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">−2</text><circle cx=\"308.66\" cy=\"157.94\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"314.66\" y=\"169.94\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"279.1\" cy=\"98.84\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"285.1\" y=\"92.84\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"42.69\" cy=\"69.28\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"34.69\" y=\"59.28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">A'</text><circle cx=\"101.79\" cy=\"187.49\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"95.79\" y=\"205.49\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">B'</text><circle cx=\"42.69\" cy=\"187.49\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"24.69\" y=\"201.49\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">M</text><circle cx=\"220\" cy=\"187.49\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"228\" y=\"199.49\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">N</text><circle cx=\"220\" cy=\"69.28\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"228\" y=\"63.28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">Q</text></svg>",
        "caption": "位似放大后的 $\\triangle OA'B'$ 及求面积用的外接长方形 $A'QNM$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "solid",
            "label": "所求的 $\\triangle OA'B'$（$A'(-6,2)$，$B'(-4,-2)$）"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "对应点连线 $A'A$、$B'B$，均经过原点 $O$"
          },
          {
            "color": "#16a34a",
            "style": "dash",
            "label": "外接长方形 $A'QNM$ 的三条边，第（2）问求面积用"
          }
        ]
      }
    ],
    "check": "先算原 $\\triangle OAB$ 的面积：外接长方形宽 $3$、高 $2$（面积 $6$），减去周围三个直角三角形 $\\dfrac{1}{2}\\times 2\\times 1+\\dfrac{1}{2}\\times 1\\times 2+\\dfrac{1}{2}\\times 3\\times 1=3.5$，得 $S_{\\triangle OAB}=2.5$；相似比是 $2$，面积放大为原来的 $2^2=4$ 倍，$2.5\\times 4=10$，一致。",
    "pitfalls": [
      "没有注意“在 $y$ 轴的左侧”，把坐标直接乘 $2$ 得到 $(6,-2)$ 和 $(4,2)$，会画在 $y$ 轴右侧导致全错。",
      "用原三角形面积 $2.5$ 求放大后面积时只乘 $2$ 错算成 $5$；面积之比是相似比的平方，应乘 $2^2=4$。"
    ],
    "summary": "原点位似网格作图：看清同侧还是异侧定符号，乘相似比算坐标再连线；算斜三角形面积优先用外接长方形割补法。"
  },
  "20": {
    "answer": "（1）$\\triangle ABE\\sim\\triangle EGB$；（2）$CG=6$",
    "knowledge": [
      {
        "name": "两角分别相等的两个三角形相似",
        "content": "一个三角形的两个角分别等于另一个三角形的两个角，这两个三角形相似。正方形中已知一组平行边和两个直角时，常用内错角相等加直角证相似。"
      },
      {
        "name": "勾股定理与相似三角形对应边成比例",
        "content": "在直角三角形中由两直角边求斜边用勾股定理；两个三角形相似时，按对应顶点顺序写出对应边比例式，就能求出未知线段长。"
      }
    ],
    "keys": [
      {
        "q": "正方形 $ABCD$",
        "m": "提供 $\\angle A=90^\\circ$、$AD\\parallel BC$ 以及 $AD=BC=AB$。",
        "at": [
          [
            1,
            "$\\because$ 四边形 $ABCD$ 是正方形"
          ],
          [
            2,
            "$\\therefore AD=BC=AB=4$"
          ]
        ]
      },
      {
        "q": "$\\angle BEF=90^\\circ$",
        "m": "点 $G$ 在 $EF$ 的延长线上，所以 $\\angle BEG=90^\\circ$，与 $\\angle A=90^\\circ$ 构成一对相等的角。",
        "at": [
          [
            1,
            "$\\because\\angle BEF=90^\\circ$，点 $G$ 在 $EF$ 的延长线上"
          ]
        ]
      },
      {
        "q": "$E$ 为边 $AD$ 的中点",
        "m": "得出 $AE=\\dfrac{1}{2}AD=2$，就能在 $\\mathrm{Rt}\\triangle ABE$ 中算出斜边 $BE$。",
        "at": [
          [
            2,
            "$\\because$ 点 $E$ 是边 $AD$ 的中点"
          ]
        ]
      },
      {
        "q": "$AB=4$",
        "m": "代入算出 $AE=2$ 和 $BE=2\\sqrt{5}$，进而由相似算出 $BG$，再减去 $BC=4$ 得到 $CG$。",
        "at": [
          [
            2,
            "$AB=4$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求 $CG$ 的长",
        "m": "先用第（1）问的相似求出 $BG$，再用 $BG-BC$ 得到 $CG$。"
      }
    ],
    "idea": "第（1）问由正方形得到直角和平行线，用直角相等加上内错角 $\\angle AEB=\\angle EBG$ 证相似；第（2）问先用勾股定理算 $BE$，再用相似比例式求 $BG$，最后减 $BC$ 得到 $CG$。",
    "steps": [
      {
        "title": "（1）证明 $\\triangle ABE\\sim\\triangle EGB$",
        "work": [
          "$\\because$ 四边形 $ABCD$ 是正方形",
          "$\\therefore\\angle A=90^\\circ$，$AD\\parallel BC$（正方形的四个角都是直角，对边平行）",
          "$\\because$ 点 $E$ 在 $AD$ 上，点 $G$ 在 $BC$ 的延长线上",
          "$\\therefore AE\\parallel BG$",
          "$\\therefore\\angle AEB=\\angle EBG$（两直线平行，内错角相等）",
          "$\\because\\angle BEF=90^\\circ$，点 $G$ 在 $EF$ 的延长线上",
          "$\\therefore\\angle BEG=90^\\circ$",
          "$\\therefore\\angle A=\\angle BEG$",
          "又 $\\because\\angle AEB=\\angle EBG$",
          "$\\therefore\\triangle ABE\\sim\\triangle EGB$（两角分别相等的两个三角形相似）"
        ],
        "why": "要证的两个三角形都是直角三角形，已经有一对直角相等，再借 $AD\\parallel BG$ 找出一对内错角相等就够了。"
      },
      {
        "title": "（2）求 $BE$、$BG$，再求 $CG$",
        "work": [
          "$\\because$ 四边形 $ABCD$ 是正方形，$AB=4$",
          "$\\therefore AD=BC=AB=4$（正方形的四条边都相等）",
          "$\\because$ 点 $E$ 是边 $AD$ 的中点",
          "$\\therefore AE=\\dfrac{1}{2}AD=\\dfrac{1}{2}\\times 4=2$（线段中点的定义）",
          "在 $\\mathrm{Rt}\\triangle ABE$ 中，$\\angle A=90^\\circ$",
          "$BE=\\sqrt{AB^2+AE^2}=\\sqrt{4^2+2^2}=\\sqrt{16+4}=\\sqrt{20}=2\\sqrt{5}$（勾股定理）",
          "$\\because\\triangle ABE\\sim\\triangle EGB$（第（1）问已证）",
          "$\\therefore\\dfrac{AE}{EB}=\\dfrac{BE}{GB}$（相似三角形的对应边成比例）",
          "代入 $AE=2$，$EB=BE=2\\sqrt{5}$，得 $\\dfrac{2}{2\\sqrt{5}}=\\dfrac{2\\sqrt{5}}{BG}$",
          "$2BG=(2\\sqrt{5})^2=20$（交叉相乘）",
          "$BG=10$（两边都除以 $2$）",
          "$\\because$ 点 $C$ 在线段 $BG$ 上",
          "$\\therefore CG=BG-BC=10-4=6$"
        ],
        "why": "$\\triangle ABE\\sim\\triangle EGB$ 中斜边 $BE$ 既是小三角形的斜边又是大三角形的一条直角边，知道 $AE$ 和 $BE$ 就能直接算出大三角形的斜边 $BG$。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\therefore CG=BG-BC=10-4=6$"
    ],
    "check": "换一条路验算：由一线三垂直得 $\\triangle ABE\\sim\\triangle DEF$，$\\dfrac{AE}{DF}=\\dfrac{AB}{DE}$，即 $\\dfrac{2}{DF}=\\dfrac{4}{2}$，得 $DF=1$，所以 $CF=4-1=3$；再由 $DE\\parallel CG$ 得 $\\triangle DEF\\sim\\triangle CGF$，$\\dfrac{CG}{DE}=\\dfrac{CF}{DF}=\\dfrac{3}{1}$，得 $CG=3\\times 2=6$，正确。",
    "pitfalls": [
      "列比例式时把对应边弄错，误以为 $AB$ 对应 $BG$。在 $\\triangle ABE\\sim\\triangle EGB$ 中，$A$ 对 $E$、$B$ 对 $G$、$E$ 对 $B$，所以 $AE$ 对 $EB$、$BE$ 对 $GB$。",
      "求出 $BG=10$ 后直接当成 $CG$，漏减正方形边长 $BC=4$。"
    ],
    "summary": "正方形中含直角折线求延长线长度：先用平行内错角与直角证相似，按相似记号字母顺序写比例式求出总长，再减去正方形边长。"
  },
  "21": {
    "answer": "（1）$40$，补全条形统计图见图解一（$C$ 层次人数为 $14$）；（2）$54$，$1350$；（3）$\\dfrac{1}{6}$",
    "knowledge": [
      {
        "name": "条形统计图与扇形统计图的结合",
        "content": "总人数等于某一层次的人数除以该层次所占的百分比；扇形圆心角度数等于 $360^\\circ$ 乘该层次人数占总人数的比例；用样本估计总体时，用总体人数乘样本中符合条件人数的占比。"
      },
      {
        "name": "用列表法求概率（不放回）",
        "content": "从 $4$ 人中随机选 $2$ 位不同的人，用 $4\\times 4$ 表格列出全部组合并划去主对角线上的同人组合，用符合条件的结果数除以总等可能结果数。"
      }
    ],
    "keys": [
      {
        "q": "条形图中 $A$ 有 $6$ 人、$B$ 有 $12$ 人、$D$ 有 $8$ 人；扇形图中 $B$ 占 $30\\%$、$C$ 占 $35\\%$",
        "src": "题图统计图",
        "m": "只有 $B$ 层次同时知道人数和百分比，先用 $12\\div 30\\%$ 算出总人数 $40$，再算 $C$ 层次人数和 $\\angle\\alpha$。",
        "at": [
          [
            1,
            "由条形统计图知 $B$ 层次有 $12$ 人，由扇形统计图知 $B$ 层次占 $30\\%$"
          ],
          [
            2,
            "$A$ 层次有 $6$ 人"
          ]
        ]
      },
      {
        "q": "该小区有 $3000$ 名居民",
        "m": "总体人数是 $3000$，乘样本中赞同（$A$ 和 $B$ 两层次）的比例即可估计人数。",
        "at": [
          [
            2,
            "该小区共有 $3000$ 名居民"
          ]
        ]
      },
      {
        "q": "从这四位居民中随机选择两位",
        "m": "选出的是两位不同的居民（不放回），列表时要划去主对角线。",
        "at": [
          [
            3,
            "从甲、乙、丙、丁 $4$ 位居民中随机选 $2$ 位不同的居民"
          ]
        ]
      },
      {
        "goal": true,
        "q": "恰好选中甲和乙的概率",
        "m": "在表格里数出（甲，乙）和（乙，甲）这 $2$ 种结果，除以总结果数 $12$。"
      }
    ],
    "idea": "第（1）问找同时给出人数和百分比的 $B$ 层次算出总人数，再算 $C$ 层次人数补全条形图；第（2）问分别用占比乘 $360^\\circ$ 和 $3000$；第（3）问列表求不放回选两人的概率。",
    "steps": [
      {
        "title": "（1）求被抽查总人数并补全条形统计图",
        "work": [
          "由条形统计图知 $B$ 层次有 $12$ 人，由扇形统计图知 $B$ 层次占 $30\\%$",
          "$\\therefore$ 本次被抽查的居民总人数为 $12\\div 30\\%=40$（人）",
          "$C$ 层次的人数为 $40-6-12-8=14$（人）（或 $40\\times 35\\%=14$ 人）",
          "在条形统计图的 $C$ 层次位置画出高度为 $14$ 的直条（图解一中红色直条）"
        ],
        "why": "两个统计图互相配合，$B$ 层次的数据最完整，是求总人数的突破口。"
      },
      {
        "title": "（2）求 $\\angle\\alpha$ 的度数并估计全小区赞同人数",
        "work": [
          "由条形统计图知 $A$ 层次有 $6$ 人",
          "$\\therefore\\angle\\alpha=360^\\circ\\times\\dfrac{6}{40}=54^\\circ$，即 $\\angle\\alpha$ 的度数是 $54$ 度",
          "样本中对“广场舞”表示赞同（包括 $A$ 层次和 $B$ 层次）的人数为 $6+12=18$（人）",
          "该小区共有 $3000$ 名居民，估计表示赞同的大约有 $3000\\times\\dfrac{18}{40}=1350$（人）"
        ],
        "why": "扇形统计图一圈是 $360^\\circ$，圆心角与样本占比成正比；估计总体时注意题目括号里写明“包括 $A$ 层次和 $B$ 层次”。"
      },
      {
        "title": "（3）列表求恰好选中甲和乙的概率",
        "work": [
          "从甲、乙、丙、丁 $4$ 位居民中随机选 $2$ 位不同的居民，列出所有可能结果的表格（见图解二，主对角线上同一人不能选两次，用“—”划去）",
          "由表格可知，共有 $12$ 种等可能的结果",
          "其中恰好选中甲和乙（图解二中红色底纹）的结果有（甲，乙），（乙，甲），共 $2$ 种",
          "$\\therefore P(\\text{恰好选中甲和乙})=\\dfrac{2}{12}=\\dfrac{1}{6}$"
        ],
        "why": "列表法把先后选出的两人排成 $4\\times 4$ 表格，去掉对角线后每种结果出现的机会相等，直接数数相除即可。"
      }
    ],
    "crux": 1,
    "end": [
      3,
      "$\\therefore P(\\text{恰好选中甲和乙})=\\dfrac{2}{12}=\\dfrac{1}{6}$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 250\"><line x1=\"56\" y1=\"185.3\" x2=\"356\" y2=\"185.3\" stroke=\"#e5e7eb\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><text x=\"48\" y=\"189.3\" font-family=\"Times New Roman, serif\" font-size=\"13\" text-anchor=\"end\" fill=\"#1f2937\">2</text><line x1=\"56\" y1=\"162.5\" x2=\"356\" y2=\"162.5\" stroke=\"#e5e7eb\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><text x=\"48\" y=\"166.5\" font-family=\"Times New Roman, serif\" font-size=\"13\" text-anchor=\"end\" fill=\"#1f2937\">4</text><line x1=\"56\" y1=\"139.8\" x2=\"356\" y2=\"139.8\" stroke=\"#e5e7eb\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><text x=\"48\" y=\"143.8\" font-family=\"Times New Roman, serif\" font-size=\"13\" text-anchor=\"end\" fill=\"#1f2937\">6</text><line x1=\"56\" y1=\"117.0\" x2=\"356\" y2=\"117.0\" stroke=\"#e5e7eb\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><text x=\"48\" y=\"121.0\" font-family=\"Times New Roman, serif\" font-size=\"13\" text-anchor=\"end\" fill=\"#1f2937\">8</text><line x1=\"56\" y1=\"94.3\" x2=\"356\" y2=\"94.3\" stroke=\"#e5e7eb\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><text x=\"48\" y=\"98.3\" font-family=\"Times New Roman, serif\" font-size=\"13\" text-anchor=\"end\" fill=\"#1f2937\">10</text><line x1=\"56\" y1=\"71.5\" x2=\"356\" y2=\"71.5\" stroke=\"#e5e7eb\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><text x=\"48\" y=\"75.5\" font-family=\"Times New Roman, serif\" font-size=\"13\" text-anchor=\"end\" fill=\"#1f2937\">12</text><line x1=\"56\" y1=\"48.8\" x2=\"356\" y2=\"48.8\" stroke=\"#e5e7eb\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/><text x=\"48\" y=\"52.8\" font-family=\"Times New Roman, serif\" font-size=\"13\" text-anchor=\"end\" fill=\"#1f2937\">14</text><text x=\"48\" y=\"212\" font-family=\"Times New Roman, serif\" font-size=\"13\" text-anchor=\"end\" fill=\"#1f2937\">0</text><line x1=\"56\" y1=\"208\" x2=\"368\" y2=\"208\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><line x1=\"56\" y1=\"208\" x2=\"56\" y2=\"26\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><path d=\"M368,208 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M56,26 l-4,8 l8,0 z\" fill=\"#1f2937\"/><text x=\"64\" y=\"32\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#1f2937\">人数</text><text x=\"366\" y=\"230\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"end\" fill=\"#1f2937\">层次</text><rect x=\"86\" y=\"139.8\" width=\"42\" height=\"68.3\" fill=\"#cbd5e1\" fill-opacity=\"0.45\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><text x=\"107\" y=\"133.8\" font-family=\"Times New Roman, serif\" font-size=\"14\" font-weight=\"400\" text-anchor=\"middle\" fill=\"#1f2937\">6</text><text x=\"107\" y=\"226\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">A</text><rect x=\"158\" y=\"71.5\" width=\"42\" height=\"136.5\" fill=\"#cbd5e1\" fill-opacity=\"0.45\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><text x=\"179\" y=\"65.5\" font-family=\"Times New Roman, serif\" font-size=\"14\" font-weight=\"400\" text-anchor=\"middle\" fill=\"#1f2937\">12</text><text x=\"179\" y=\"226\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">B</text><rect x=\"230\" y=\"48.8\" width=\"42\" height=\"159.3\" fill=\"#e11d48\" fill-opacity=\"0.25\" stroke=\"#e11d48\" stroke-width=\"1.8\"/><text x=\"251\" y=\"42.8\" font-family=\"Times New Roman, serif\" font-size=\"14\" font-weight=\"700\" text-anchor=\"middle\" fill=\"#e11d48\">14</text><text x=\"251\" y=\"226\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#e11d48\">C</text><rect x=\"302\" y=\"117.0\" width=\"42\" height=\"91.0\" fill=\"#cbd5e1\" fill-opacity=\"0.45\" stroke=\"#1f2937\" stroke-width=\"1.4\"/><text x=\"323\" y=\"111.0\" font-family=\"Times New Roman, serif\" font-size=\"14\" font-weight=\"400\" text-anchor=\"middle\" fill=\"#1f2937\">8</text><text x=\"323\" y=\"226\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" text-anchor=\"middle\" fill=\"#1f2937\">D</text></svg>",
        "caption": "图解一：补全后的条形统计图（$C$ 层次人数为 $14$）",
        "legend": [
          {
            "color": "#e11d48",
            "style": "fill",
            "label": "补全的 $C$ 层次直条（$14$ 人）"
          }
        ]
      },
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 218\"><rect x=\"96\" y=\"54\" width=\"78\" height=\"38\" fill=\"#9ca3af\" fill-opacity=\"0.14\"/><rect x=\"174\" y=\"54\" width=\"78\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.18\"/><rect x=\"96\" y=\"92\" width=\"78\" height=\"38\" fill=\"#e11d48\" fill-opacity=\"0.18\"/><rect x=\"174\" y=\"92\" width=\"78\" height=\"38\" fill=\"#9ca3af\" fill-opacity=\"0.14\"/><rect x=\"252\" y=\"130\" width=\"78\" height=\"38\" fill=\"#9ca3af\" fill-opacity=\"0.14\"/><rect x=\"330\" y=\"168\" width=\"78\" height=\"38\" fill=\"#9ca3af\" fill-opacity=\"0.14\"/><line x1=\"12\" y1=\"12\" x2=\"12\" y2=\"206\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"96\" y1=\"12\" x2=\"96\" y2=\"206\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"174\" y1=\"12\" x2=\"174\" y2=\"206\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"252\" y1=\"12\" x2=\"252\" y2=\"206\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"330\" y1=\"12\" x2=\"330\" y2=\"206\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"408\" y1=\"12\" x2=\"408\" y2=\"206\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"12\" x2=\"408\" y2=\"12\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"54\" x2=\"408\" y2=\"54\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"92\" x2=\"408\" y2=\"92\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"130\" x2=\"408\" y2=\"130\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"168\" x2=\"408\" y2=\"168\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"206\" x2=\"408\" y2=\"206\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"12\" x2=\"96\" y2=\"54\" stroke=\"#1f2937\" stroke-width=\"1\"/><text x=\"91\" y=\"28\" font-family=\"sans-serif\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">第二人</text><text x=\"17\" y=\"48\" font-family=\"sans-serif\" font-size=\"12\" fill=\"#1f2937\">第一人</text><text x=\"135\" y=\"39\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">甲</text><text x=\"54\" y=\"78\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">甲</text><text x=\"213\" y=\"39\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">乙</text><text x=\"54\" y=\"116\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">乙</text><text x=\"291\" y=\"39\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">丙</text><text x=\"54\" y=\"154\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">丙</text><text x=\"369\" y=\"39\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">丁</text><text x=\"54\" y=\"192\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">丁</text><text x=\"135\" y=\"78\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#9ca3af\">—</text><text x=\"213\" y=\"78\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#e11d48\">(甲, 乙)</text><text x=\"291\" y=\"78\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">(甲, 丙)</text><text x=\"369\" y=\"78\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">(甲, 丁)</text><text x=\"135\" y=\"116\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#e11d48\">(乙, 甲)</text><text x=\"213\" y=\"116\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#9ca3af\">—</text><text x=\"291\" y=\"116\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">(乙, 丙)</text><text x=\"369\" y=\"116\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">(乙, 丁)</text><text x=\"135\" y=\"154\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">(丙, 甲)</text><text x=\"213\" y=\"154\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">(丙, 乙)</text><text x=\"291\" y=\"154\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#9ca3af\">—</text><text x=\"369\" y=\"154\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">(丙, 丁)</text><text x=\"135\" y=\"192\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">(丁, 甲)</text><text x=\"213\" y=\"192\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">(丁, 乙)</text><text x=\"291\" y=\"192\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#1f2937\">(丁, 丙)</text><text x=\"369\" y=\"192\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#9ca3af\">—</text></svg>",
        "caption": "图解二：从甲、乙、丙、丁 $4$ 人中随机选 $2$ 人的列表",
        "legend": [
          {
            "color": "#e11d48",
            "style": "fill",
            "label": "恰好选中甲和乙的 $2$ 种结果"
          },
          {
            "color": "#9ca3af",
            "style": "fill",
            "label": "同一人不能重复选择，划去"
          }
        ]
      }
    ],
    "check": "核对四个层次人数之和：$6+12+14+8=40$，且 $C$ 层次占比 $\\dfrac{14}{40}=35\\%$，与扇形图完全吻合；各扇形百分比之和 $15\\%+30\\%+35\\%+20\\%=100\\%$。",
    "pitfalls": [
      "第（2）问估计赞同人数时只算了 $A$ 层次（$450$ 人）或只算了 $B$ 层次（$900$ 人），漏看括号里的“包括 $A$ 层次和 $B$ 层次”。",
      "第（3）问列表时忘了划去主对角线，把分母错写成 $16$，得到 $\\dfrac{2}{16}=\\dfrac{1}{8}$。"
    ],
    "summary": "双统计图配概率综合题：先找人数和百分比都已知的那一组求总数，补图后再做估算；不放回选两人列表时务必划去主对角线。"
  },
  "22": {
    "answer": "旗杆的高 $AB$ 为 $3$ 米",
    "knowledge": [
      {
        "name": "平行投影与相似三角形测高",
        "content": "同一时刻太阳光线可以看作平行光线，地面上竖直放置的物体、影长和光线构成相似直角三角形，因此同一时刻物高与影长的比相等。用影子测建筑物或旗杆高度时用。"
      }
    ],
    "keys": [
      {
        "q": "在某一时刻，他们在阳光下",
        "m": "同一时刻太阳光线互相平行，即 $AD\\parallel BC\\parallel EG$，能推出相等的同位角。",
        "at": [
          [
            1,
            "同一时刻太阳光线互相平行，$\\therefore AD\\parallel BC\\parallel EG$"
          ]
        ]
      },
      {
        "q": "$AO\\perp OD$，$EF\\perp FG$",
        "m": "给出三个直角 $\\angle AOD=\\angle BOC=\\angle EFG=90^\\circ$，结合相等的同位角即可证相似。",
        "at": [
          [
            1,
            "$\\because AO\\perp OD$，$EF\\perp FG$"
          ]
        ]
      },
      {
        "q": "$OC$ 为 $16$ 米，$OA$ 的影长 $OD$ 为 $20$ 米，小明的影长 $FG$ 为 $2.4$ 米",
        "m": "三个水平影长全部已知，分别是三个相似直角三角形的一组对应直角边。",
        "at": [
          [
            2,
            "$OD=20$，$FG=2.4$"
          ],
          [
            2,
            "$OC=16$"
          ]
        ]
      },
      {
        "q": "小明的身高 $EF$ 为 $1.8$ 米",
        "m": "代入比例式就能分别求出 $OA$ 和 $OB$ 的高度。",
        "at": [
          [
            2,
            "代入 $EF=1.8$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求旗杆的高 $AB$",
        "m": "旗杆在建筑物顶部，所以 $AB=OA-OB$，分别求出 $OA$ 和 $OB$ 再相减。"
      }
    ],
    "idea": "先由太阳光线平行和垂直于地面证明 $\\triangle AOD\\sim\\triangle EFG$ 与 $\\triangle BOC\\sim\\triangle EFG$，分别算出 $OA$ 和 $OB$，最后相减得到旗杆高 $AB$。",
    "steps": [
      {
        "title": "证明 $\\triangle AOD\\sim\\triangle EFG$ 与 $\\triangle BOC\\sim\\triangle EFG$",
        "work": [
          "同一时刻太阳光线互相平行，$\\therefore AD\\parallel BC\\parallel EG$",
          "$\\because$ 点 $O$、$C$、$D$、$F$、$G$ 在同一直线上",
          "$\\therefore\\angle ADO=\\angle EGF$，$\\angle BCO=\\angle EGF$（两直线平行，同位角相等）",
          "$\\because AO\\perp OD$，$EF\\perp FG$，且点 $A$、$B$、$O$ 在同一直线上",
          "$\\therefore\\angle AOD=\\angle BOC=\\angle EFG=90^\\circ$（垂直的定义）",
          "$\\therefore\\triangle AOD\\sim\\triangle EFG$，$\\triangle BOC\\sim\\triangle EFG$（两角分别相等的两个三角形相似）"
        ],
        "why": "要把影长转化为物高，先证明建筑物和旗杆形成的直角三角形都与小明的直角三角形相似。"
      },
      {
        "title": "分别求 $OA$ 和 $OB$，再相减求 $AB$",
        "work": [
          "$\\because\\triangle AOD\\sim\\triangle EFG$",
          "$\\therefore\\dfrac{OA}{EF}=\\dfrac{OD}{FG}$（相似三角形的对应边成比例）",
          "代入 $EF=1.8$，$OD=20$，$FG=2.4$，得 $\\dfrac{OA}{1.8}=\\dfrac{20}{2.4}$",
          "$OA=\\dfrac{1.8\\times 20}{2.4}=15$（米）（两边都乘 $1.8$）",
          "$\\because\\triangle BOC\\sim\\triangle EFG$",
          "$\\therefore\\dfrac{OB}{EF}=\\dfrac{OC}{FG}$（相似三角形的对应边成比例）",
          "代入 $EF=1.8$，$OC=16$，$FG=2.4$，得 $\\dfrac{OB}{1.8}=\\dfrac{16}{2.4}$",
          "$OB=\\dfrac{1.8\\times 16}{2.4}=12$（米）（两边都乘 $1.8$）",
          "$\\because$ 点 $A$、$B$、$O$ 在同一直线上，点 $B$ 在线段 $AO$ 上",
          "$\\therefore AB=OA-OB=15-12=3$（米）",
          "答：旗杆的高 $AB$ 为 $3$ 米"
        ],
        "why": "两个影长 $OD$ 和 $OC$ 分别对应整高 $OA$ 和楼高 $OB$，分别算出来相减就能得到顶上旗杆的高 $AB$。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\therefore AB=OA-OB=15-12=3$"
    ],
    "check": "先算同一时刻物高与影长之比：$\\dfrac{EF}{FG}=\\dfrac{1.8}{2.4}=\\dfrac{3}{4}$；影长之差 $CD=OD-OC=20-16=4$ 米，则旗杆高 $AB=4\\times\\dfrac{3}{4}=3$ 米，一致。",
    "pitfalls": [
      "忘记先证明三角形相似就直接写“物高比影长相等”。在解答题里必须写出太阳光线平行、同位角相等和直角相等，完整证出相似再列比例式。"
    ],
    "summary": "阳光影子测高解答题：先用“光线平行+垂直地面”证相似，再用对应边成比例算出两个高度，顶部物体的高度用总高减下方高度。"
  },
  "23": {
    "answer": "（1）$1:3$；（2）$1:5$；（3）$1:7$；（4）$1:(2n+1)$",
    "knowledge": [
      {
        "name": "平行线分线段成比例定理",
        "content": "平行于三角形一边的直线截其他两边，所得的对应线段成比例。遇到中线与另一条过顶点的线段相交求比例时，常过中点作已知交线的平行线，把一条线段上的比转移到另一条边上。"
      }
    ],
    "keys": [
      {
        "q": "$AD$ 为 $BC$ 边上的中线",
        "m": "点 $D$ 是 $BC$ 的中点（$BD=CD$）；过中点 $D$ 作 $DG\\parallel BF$ 交 $AC$ 于点 $G$，就能得到 $FG=CG$。",
        "at": [
          [
            1,
            "$\\because AD$ 为 $BC$ 边上的中线"
          ]
        ]
      },
      {
        "q": "$AE:ED=1:n$",
        "m": "借 $EF\\parallel DG$，把中线 $AD$ 上的比 $AE:ED=1:n$ 转移到边 $AC$ 上，得到 $AF:FG=1:n$。",
        "at": [
          [
            2,
            "代入 $AE:ED=1:n$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "猜想 $AF:AC=$",
        "m": "先证明一般情形 $AF:AC=1:(2n+1)$，再把 $n=1$，$2$，$3$ 分别代入就得到前三个空的答案。"
      }
    ],
    "idea": "过中点 $D$ 作 $DG\\parallel BF$ 交 $AC$ 于点 $G$：先在 $\\triangle CBF$ 里由 $D$ 是 $BC$ 中点得出 $FG=CG$，再在 $\\triangle ADG$ 里由 $EF\\parallel DG$ 得出 $AF:FG=AE:ED$，把三段相加就能同时解决全部四问。",
    "steps": [
      {
        "title": "作平行辅助线，证明 $FG=CG$",
        "work": [
          "过点 $D$ 作 $DG\\parallel BF$，交 $AC$ 于点 $G$（图中红色虚线）",
          "$\\because AD$ 为 $BC$ 边上的中线",
          "$\\therefore BD=CD$（三角形中线的定义，图中蓝色单刻度线段相等）",
          "$\\because DG\\parallel BF$，在 $\\triangle CBF$ 中点 $D$ 在 $BC$ 上、点 $G$ 在 $FC$ 上",
          "$\\therefore\\dfrac{FG}{CG}=\\dfrac{BD}{CD}=1$（平行于三角形一边的直线截其他两边，所得的对应线段成比例）",
          "$\\therefore FG=CG$（图中绿色双刻度线段相等）"
        ],
        "why": "$AE:ED$ 在中线 $AD$ 上，$AF:AC$ 在边 $AC$ 上，两条线段不在同一个三角形的对应位置；过中点 $D$ 作 $BF$ 的平行线，正好把 $BC$ 上的 $1:1$ 和 $AD$ 上的 $1:n$ 都搬到边 $AC$ 上。"
      },
      {
        "title": "证明一般结论（4）：$AF:AC=1:(2n+1)$",
        "work": [
          "$\\because DG\\parallel BF$，点 $E$ 在线段 $BF$ 上",
          "$\\therefore EF\\parallel DG$",
          "在 $\\triangle ADG$（图中淡橙色区域）中，$\\because EF\\parallel DG$",
          "$\\therefore\\dfrac{AF}{FG}=\\dfrac{AE}{ED}$（平行于三角形一边的直线截其他两边，所得的对应线段成比例）",
          "代入 $AE:ED=1:n$，得 $\\dfrac{AF}{FG}=\\dfrac{1}{n}$",
          "$\\therefore FG=n\\cdot AF$（交叉相乘）",
          "结合第 1 步的 $CG=FG$，得 $CG=n\\cdot AF$",
          "$\\therefore AC=AF+FG+CG=AF+n\\cdot AF+n\\cdot AF=(2n+1)AF$",
          "$\\therefore AF:AC=1:(2n+1)$"
        ],
        "why": "把 $FG$ 和 $CG$ 都用 $AF$ 表示出来，再相加拼成整条边 $AC$，比例关系一目了然。"
      },
      {
        "title": "代入 $n=1,2,3$ 写出（1）～（3）的答案",
        "work": [
          "（1）当 $E$ 是 $AD$ 的中点时，$AE:ED=1:1$，即 $n=1$，$\\therefore AF:AC=1:(2\\times 1+1)=1:3$",
          "（2）当 $AE:ED=1:2$ 时，$n=2$，$\\therefore AF:AC=1:(2\\times 2+1)=1:5$",
          "（3）当 $AE:ED=1:3$ 时，$n=3$，$\\therefore AF:AC=1:(2\\times 3+1)=1:7$",
          "（4）当 $AE:ED=1:n$ 时，猜想 $AF:AC=1:(2n+1)$，证明过程见第 1 步和第 2 步"
        ],
        "why": "一般规律证明完后，把具体的 $n$ 代进去就能一次核对前三个空，完全不会算错。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\therefore AF:AC=1:(2n+1)$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 390 352.96\"><polygon points=\"248.25,53.78 192.68,294.55 300.34,204.26\" fill=\"#f59e0b\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"248.25,53.78 53.78,294.55 331.59,294.55\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"248.25\" y1=\"53.78\" x2=\"192.68\" y2=\"294.55\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"53.78\" y1=\"294.55\" x2=\"269.08\" y2=\"113.97\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"192.68\" y1=\"294.55\" x2=\"300.34\" y2=\"204.26\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"123.23\" y1=\"289.55\" x2=\"123.23\" y2=\"299.55\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><line x1=\"262.14\" y1=\"289.55\" x2=\"262.14\" y2=\"299.55\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><line x1=\"288.78\" y1=\"155.59\" x2=\"279.33\" y2=\"158.86\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><line x1=\"290.09\" y1=\"159.37\" x2=\"280.64\" y2=\"162.64\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><line x1=\"320.03\" y1=\"245.88\" x2=\"310.58\" y2=\"249.15\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><line x1=\"321.34\" y1=\"249.66\" x2=\"311.89\" y2=\"252.93\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><circle cx=\"248.25\" cy=\"53.78\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"243.25\" y=\"43.78\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"53.78\" cy=\"294.55\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"37.78\" y=\"308.55\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"331.59\" cy=\"294.55\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"339.59\" y=\"308.55\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"192.68\" cy=\"294.55\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"187.68\" y=\"312.55\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"226.02\" cy=\"150.09\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"208.02\" y=\"146.09\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"269.08\" cy=\"113.97\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"277.08\" y=\"111.97\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"300.34\" cy=\"204.26\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"309.34\" y=\"206.26\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">G</text></svg>",
        "caption": "过中点 $D$ 作 $DG\\parallel BF$ 交 $AC$ 于点 $G$，把比例转移到边 $AC$ 上",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "辅助线 $DG\\parallel BF$"
          },
          {
            "color": "#2563eb",
            "style": "mark",
            "label": "$BD=CD$（$D$ 是 $BC$ 中点）"
          },
          {
            "color": "#16a34a",
            "style": "mark",
            "label": "由 $DG\\parallel BF$ 得 $FG=CG$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\triangle ADG$（内含 $EF\\parallel DG$）"
          }
        ]
      }
    ],
    "pitfalls": [
      "把 $AC$ 错算成 $AF+FG=(n+1)AF$，漏掉了最下面还有一段 $CG=FG=n\\cdot AF$，会错写成 $1:(n+1)$。",
      "第（4）问写答案时写成 $1:2n+1$ 而忘记给 $2n+1$ 加括号，容易引起歧义，规范写法应是 $1:(2n+1)$。"
    ],
    "summary": "三角形内中线与截线相交求比例：过中点作截线的平行线（或过分点作底边平行线），把两条线上的比例搬到同一条边上再相加。"
  },
  "24": {
    "answer": "（1）$10\\text{cm}$；（2）$t=2$；（3）$t=3$ 或 $t=\\dfrac{40}{11}$",
    "knowledge": [
      {
        "name": "动点问题中的时间范围与线段表示",
        "content": "路程等于速度乘时间。当动点从起点向终点移动时，剩余线段等于总长减去已走过的路程；多个动点同时运动且“有一点到达端点就停止”时，时间上限取各点到达所需时间的较小值。"
      },
      {
        "name": "勾股定理与一元二次方程",
        "content": "直角三角形两直角边的平方和等于斜边的平方。解出方程的根后，必须检查每一个根是否在运动时间范围内，超出范围的根要舍去。"
      },
      {
        "name": "两边成比例且夹角相等（分类讨论）",
        "content": "题目说“以点 $C$，$P$，$Q$ 为顶点的三角形与 $\\triangle ABC$ 相似”而没有用“$\\sim$”固定对应顺序时，必须讨论直角两边的两种对应方式，避免漏解。"
      }
    ],
    "keys": [
      {
        "q": "$AC=20\\text{cm}$，$BC=15\\text{cm}$",
        "m": "用来表示 $CP=20-4t$、确定停止时间，以及第（3）问列相似比例。",
        "at": [
          [
            1,
            "$AC=20$ cm，$BC=15$ cm"
          ]
        ]
      },
      {
        "q": "点 $P$ 的速度是 $4\\text{cm/s}$，点 $Q$ 的速度是 $2\\text{cm/s}$",
        "m": "经过 $t$ 秒，$AP=4t$ cm（所以 $CP=20-4t$ cm），$CQ=2t$ cm。",
        "at": [
          [
            1,
            "$AP=4t$ cm，$CQ=2t$ cm"
          ]
        ]
      },
      {
        "q": "当有一点到达所在线段的端点时，就停止运动",
        "m": "易看漏条件：点 $P$ 只需 $5$ 秒到 $C$，点 $Q$ 需 $7.5$ 秒到 $B$，所以 $0\\le t\\le 5$，第（2）问解出的 $t=6$ 必须舍去。",
        "at": [
          [
            1,
            "运动时间 $t$ 的范围是 $0\\le t\\le 5$"
          ],
          [
            3,
            "因为 $0\\le t\\le 5$，所以 $t_2=6$ 超出范围应舍去"
          ]
        ]
      },
      {
        "q": "以点 $C$，$P$，$Q$ 为顶点的三角形与 $\\triangle ABC$ 相似",
        "m": "没有固定顶点对应顺序，公共直角 $\\angle C$ 决定 $C$ 对 $C$，但点 $P$ 可对 $A$ 或对 $B$，必须分两种情况。",
        "at": [
          [
            4,
            "公共直角 $\\angle C=90^\\circ$ 决定了点 $C$ 对应点 $C$，但点 $P$ 可对应点 $A$ 或点 $B$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$PQ$ 的长度等于 $4\\sqrt{10}$",
        "m": "在 $\\mathrm{Rt}\\triangle CPQ$ 中用勾股定理列关于 $t$ 的方程，解后检验是否在 $0$～$5$ 之间。"
      }
    ],
    "idea": "先算出运动时间范围 $0\\le t\\le 5$ 并用 $t$ 表示 $CP$ 和 $CQ$。第（1）问代入 $t=3$ 用勾股定理；第（2）问用勾股定理列方程并舍去大于 $5$ 的根；第（3）问按 $\\triangle CPQ\\sim\\triangle CAB$ 和 $\\triangle CPQ\\sim\\triangle CBA$ 分两种情况求解。",
    "steps": [
      {
        "title": "先定运动时间范围，并用 $t$ 表示 $CP$ 和 $CQ$",
        "work": [
          "已知 $AC=20$ cm，$BC=15$ cm",
          "点 $P$ 到达点 $C$ 需要 $20\\div 4=5$（秒），点 $Q$ 到达点 $B$ 需要 $15\\div 2=7.5$（秒）",
          "$\\because$ 点 $P$ 先到达端点，运动随即停止",
          "$\\therefore$ 运动时间 $t$ 的范围是 $0\\le t\\le 5$（构成 $\\triangle CPQ$ 时需 $0<t<5$）",
          "经过 $t$ 秒，$AP=4t$ cm，$CQ=2t$ cm",
          "$\\therefore CP=AC-AP=(20-4t)$ cm"
        ],
        "why": "所有动点题动笔前都先把时间上限和动线段表达式写出来，后面三问全用它们，也不会忘记舍根。"
      },
      {
        "title": "（1）求 $t=3$ 时 $P$，$Q$ 两点之间的距离",
        "work": [
          "当 $t=3$ 时，$CP=20-4\\times 3=8$（cm），$CQ=2\\times 3=6$（cm）",
          "在 $\\mathrm{Rt}\\triangle CPQ$ 中，$\\angle C=90^\\circ$",
          "$PQ=\\sqrt{CP^2+CQ^2}=\\sqrt{8^2+6^2}=\\sqrt{64+36}=\\sqrt{100}=10$（cm）（勾股定理）"
        ],
        "why": "把 $t=3$ 代入两条直角边 $CP$ 和 $CQ$，直接用勾股定理就能算出斜边 $PQ$。"
      },
      {
        "title": "（2）用勾股定理列方程求 $t$",
        "work": [
          "在 $\\mathrm{Rt}\\triangle CPQ$ 中，$\\angle C=90^\\circ$，$CP^2+CQ^2=PQ^2$（勾股定理）",
          "代入 $CP=20-4t$，$CQ=2t$，$PQ=4\\sqrt{10}$，得 $(20-4t)^2+(2t)^2=(4\\sqrt{10})^2$",
          "$400-160t+16t^2+4t^2=160$（展开平方，$(4\\sqrt{10})^2=16\\times 10=160$）",
          "$20t^2-160t+240=0$（移项、合并同类项）",
          "$t^2-8t+12=0$（两边都除以 $20$）",
          "$(t-2)(t-6)=0$（因式分解）",
          "$t_1=2$，$t_2=6$",
          "因为 $0\\le t\\le 5$，所以 $t_2=6$ 超出范围应舍去，保留 $t=2$",
          "$\\therefore$ 当 $t=2$ 时，$PQ$ 的长度等于 $4\\sqrt{10}$"
        ],
        "why": "$PQ$ 是直角三角形的斜边，用勾股定理列出方程，解完一定要对照第 1 步的时间范围检验。"
      },
      {
        "title": "（3）分两种对应情况求相似时的 $t$",
        "work": [
          "$\\because$ 公共直角 $\\angle C=90^\\circ$ 决定了点 $C$ 对应点 $C$，但点 $P$ 可对应点 $A$ 或点 $B$，所以分两种情况（见图解）：",
          "情况一：当 $\\triangle CPQ\\sim\\triangle CAB$（图中红色虚线 $P_1Q_1$）时",
          "$\\dfrac{CP}{CA}=\\dfrac{CQ}{CB}$（相似三角形的对应边成比例）",
          "代入 $CP=20-4t$，$CA=20$，$CQ=2t$，$CB=15$，得 $\\dfrac{20-4t}{20}=\\dfrac{2t}{15}$",
          "$15(20-4t)=40t$（交叉相乘）",
          "$300-60t=40t$（去括号）",
          "$100t=300$（移项、合并同类项）",
          "$t=3$（两边都除以 $100$），满足 $0<3<5$，保留",
          "情况二：当 $\\triangle CPQ\\sim\\triangle CBA$（图中蓝色虚线 $P_2Q_2$）时",
          "$\\dfrac{CP}{CB}=\\dfrac{CQ}{CA}$（相似三角形的对应边成比例）",
          "代入 $CP=20-4t$，$CB=15$，$CQ=2t$，$CA=20$，得 $\\dfrac{20-4t}{15}=\\dfrac{2t}{20}$",
          "$\\dfrac{20-4t}{15}=\\dfrac{t}{10}$（右边约分）",
          "$10(20-4t)=15t$（交叉相乘）",
          "$200-40t=15t$（去括号）",
          "$55t=200$（移项、合并同类项）",
          "$t=\\dfrac{200}{55}=\\dfrac{40}{11}$（两边都除以 $55$ 并约分），满足 $0<\\dfrac{40}{11}<5$，保留",
          "$\\therefore$ 当 $t=3$ 或 $t=\\dfrac{40}{11}$ 时，以点 $C$，$P$，$Q$ 为顶点的三角形与 $\\triangle ABC$ 相似"
        ],
        "why": "两个直角三角形已经有一对直角 $\\angle C$ 相等，只要夹直角的两条直角边对应成比例就相似，两条边有两种配对方式，都要算出来。"
      }
    ],
    "crux": 4,
    "end": [
      4,
      "$\\therefore$ 当 $t=3$ 或 $t=\\dfrac{40}{11}$ 时，以点 $C$，$P$，$Q$ 为顶点的三角形与 $\\triangle ABC$ 相似"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 430 259.93\"><polygon points=\"259.48,52.78 175.75,115.58 306.58,115.58\" fill=\"#e11d48\" fill-opacity=\"0.12\" stroke=\"none\"/><polygon points=\"259.48,52.78 202.39,95.6 316.57,128.9\" fill=\"#2563eb\" fill-opacity=\"0.12\" stroke=\"none\"/><polygon points=\"50.16,209.77 377.22,209.77 259.48,52.78\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"175.75\" y1=\"115.58\" x2=\"306.58\" y2=\"115.58\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"202.39\" y1=\"95.6\" x2=\"316.57\" y2=\"128.9\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"251.48,58.78 257.48,66.78 265.48,60.78\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"50.16\" cy=\"209.77\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"34.16\" y=\"221.77\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"377.22\" cy=\"209.77\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"385.22\" y=\"221.77\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"259.48\" cy=\"52.78\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"254.48\" y=\"42.78\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"175.75\" cy=\"115.58\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"148.75\" y=\"111.58\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">P<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"306.58\" cy=\"115.58\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"315.58\" y=\"111.58\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">Q<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"202.39\" cy=\"95.6\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"177.39\" y=\"89.6\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">P<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"316.57\" cy=\"128.9\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"327.57\" y=\"140.9\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">Q<tspan font-size=\"11\" dy=\"4\">2</tspan></text></svg>",
        "caption": "第（3）问相似三角形的两种位置：$P_1Q_1$（$t=3$）与 $P_2Q_2$（$t=\\dfrac{40}{11}$）",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "情况一：$P_1Q_1\\parallel AB$，$\\triangle CP_1Q_1\\sim\\triangle CAB$（$t=3$）"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "情况二：$\\triangle CP_2Q_2\\sim\\triangle CBA$（$t=\\dfrac{40}{11}$）"
          }
        ]
      }
    ],
    "check": "检验 $t=\\dfrac{40}{11}$：$CP=20-\\dfrac{160}{11}=\\dfrac{60}{11}$，$CQ=\\dfrac{80}{11}$，于是 $\\dfrac{CP}{CB}=\\dfrac{60}{11\\times 15}=\\dfrac{4}{11}$，$\\dfrac{CQ}{CA}=\\dfrac{80}{11\\times 20}=\\dfrac{4}{11}$，两边成比例且夹角均为 $90^\\circ$，确实相似。",
    "pitfalls": [
      "第（2）问把 $t=2$ 和 $t=6$ 都当成答案，没有检验“点 $P$ 到点 $C$ 只需 $5$ 秒就停止”，$t=6$ 时点 $P$ 已超出线段 $AC$。",
      "第（3）问只想到 $PQ\\parallel AB$ 的情况（$t=3$），漏掉了交叉对应 $\\triangle CPQ\\sim\\triangle CBA$ 的 $t=\\dfrac{40}{11}$。"
    ],
    "summary": "直角三角形动点问题：先求时间上限并写清动边表达式；用勾股定理解方程必验范围；“以三点为顶点相似”没有固定字母顺序，直角两边必分两种对应讨论。"
  },
  "25": {
    "answer": "【问题初探】$BE=CD$（相等），$BE\\perp CD$（垂直）；【类比再探】$\\angle EBD=90^\\circ$；【方法迁移】$BE=\\dfrac{2\\sqrt{3}}{3}$",
    "knowledge": [
      {
        "name": "手拉手全等模型（SAS）",
        "content": "共顶点的两个等腰直角三角形，利用两个直角减去公共角得到夹角相等，再用 SAS 证明拉手三角形全等，从而得出对应边相等、对应角相等。出现共顶点等腰直角三角形时用。"
      },
      {
        "name": "构造垂线转化为手拉手模型",
        "content": "当直角顶点从三角形顶点移到边上某点 $M$ 时，过点 $M$ 作该边的垂线交斜边于点 $K$，构造出与原直角三角形相似的小直角三角形 $\\triangle BMK$，就能再次套用手拉手全等或相似模型。"
      },
      {
        "name": "两边成比例且夹角相等的两个三角形相似",
        "content": "当共顶点的两个直角三角形从等腰直角三角形变成含 $30^\\circ$ 角的直角三角形时，直角边不再相等而是成相同的比例，手拉手全等随之升级为手拉手相似（SAS 相似）。"
      }
    ],
    "keys": [
      {
        "q": "$\\angle DAE=90^\\circ$，$AD=AE$",
        "m": "与等腰直角 $\\triangle ABC$ 共用直角顶点 $A$，直接构成手拉手全等 $\\triangle BAE\\cong\\triangle CAD$。",
        "at": [
          [
            1,
            "$\\because\\angle BAC=\\angle DAE=90^\\circ$，$AB=AC$，$AD=AE$"
          ]
        ]
      },
      {
        "q": "点 $M$ 是 $AB$ 上一点",
        "m": "直角顶点从 $A$ 移到了边 $AB$ 上的点 $M$，过点 $M$ 作 $MK\\perp AB$ 交 $BC$ 于点 $K$，就能在点 $M$ 处重现手拉手模型。",
        "at": [
          [
            2,
            "过点 $M$ 作 $MK\\perp AB$ 交 $BC$ 于点 $K$"
          ]
        ]
      },
      {
        "q": "$\\angle ACB=30^\\circ$，$BC=6$，点 $M$ 是 $AB$ 中点",
        "m": "可先求出 $AB=3$、$\\angle B=60^\\circ$、$BM=\\dfrac{3}{2}$，进而算出 $BK=3$ 和 $\\dfrac{BM}{KM}=\\dfrac{1}{\\sqrt{3}}$。",
        "at": [
          [
            4,
            "$\\because\\angle BAC=90^\\circ$，$\\angle ACB=30^\\circ$，$BC=6$"
          ]
        ]
      },
      {
        "q": "$BD=1$",
        "m": "结合 $BK=3$，确认点 $D$ 在线段 $BK$ 上，并算出 $KD=3-1=2$。",
        "at": [
          [
            4,
            "$\\because BD=1$，$BK=3$"
          ]
        ]
      },
      {
        "q": "$MD=\\sqrt{3}ME$",
        "m": "得出 $\\dfrac{ME}{MD}=\\dfrac{1}{\\sqrt{3}}$，恰好等于 $\\dfrac{BM}{KM}$，使手拉手全等升级为手拉手相似 $\\triangle BME\\sim\\triangle KMD$。",
        "at": [
          [
            5,
            "$\\because MD=\\sqrt{3}ME$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求 $BE$ 的长",
        "m": "由手拉手相似 $\\triangle BME\\sim\\triangle KMD$ 列出对应边比例式，代入 $KD=2$ 算出 $BE$。"
      }
    ],
    "idea": "【问题初探】直接用共顶点 $A$ 证 $\\triangle BAE\\cong\\triangle CAD$ 得 $BE=CD$ 与 $BE\\perp CD$；【类比再探】过点 $M$ 作 $MK\\perp AB$ 交 $BC$ 于点 $K$，构造等腰直角 $\\triangle BMK$ 复刻手拉手全等 $\\triangle BME\\cong\\triangle KMD$；【方法迁移】用完全相同的辅助线 $MK\\perp AB$ 构造含 $30^\\circ$ 角的 $\\mathrm{Rt}\\triangle BMK$，将全等升级为手拉手相似 $\\triangle BME\\sim\\triangle KMD$ 求出 $BE$。",
    "steps": [
      {
        "title": "【问题初探】证明 $\\triangle BAE\\cong\\triangle CAD$，得数量与位置关系",
        "work": [
          "$\\because\\angle BAC=\\angle DAE=90^\\circ$，$AB=AC$，$AD=AE$",
          "$\\therefore\\angle BAC-\\angle BAD=\\angle DAE-\\angle BAD$（等式两边减去同一个角 $\\angle BAD$）",
          "$\\therefore\\angle CAD=\\angle BAE$",
          "在 $\\triangle BAE$ 和 $\\triangle CAD$ 中，$AB=AC$，$\\angle BAE=\\angle CAD$，$AE=AD$",
          "$\\therefore\\triangle BAE\\cong\\triangle CAD$（SAS）",
          "$\\therefore BE=CD$（全等三角形的对应边相等），$\\angle ABE=\\angle C$（全等三角形的对应角相等）",
          "$\\because$ 在 $\\triangle ABC$ 中，$\\angle BAC=90^\\circ$，$AB=AC$",
          "$\\therefore\\angle ABC=\\angle C=45^\\circ$（等腰直角三角形的两个底角都是 $45^\\circ$）",
          "$\\therefore\\angle ABE=45^\\circ$",
          "$\\therefore\\angle EBD=\\angle ABE+\\angle ABC=45^\\circ+45^\\circ=90^\\circ$（点 $D$ 在 $BC$ 上，$\\angle ABD$ 即 $\\angle ABC$）",
          "$\\therefore BE\\perp CD$（垂直的定义）",
          "$\\therefore BE$ 与 $CD$ 的数量关系是相等（$BE=CD$），位置关系是垂直（$BE\\perp CD$）"
        ],
        "why": "两个等腰直角三角形共用顶点 $A$，先证拉手三角形全等，边长关系和角度关系会一起出来。"
      },
      {
        "title": "【类比再探】作辅助线 $MK\\perp AB$，构造等腰直角 $\\triangle BMK$",
        "work": [
          "过点 $M$ 作 $MK\\perp AB$ 交 $BC$ 于点 $K$（图解一中红色虚线）",
          "$\\because\\triangle ABC$ 中 $\\angle BAC=90^\\circ$，$AB=AC$",
          "$\\therefore\\angle ABC=45^\\circ$（等腰直角三角形的底角是 $45^\\circ$）",
          "$\\because MK\\perp AB$",
          "$\\therefore\\angle BMK=90^\\circ$（垂直的定义）",
          "$\\therefore\\angle BKM=90^\\circ-\\angle ABC=90^\\circ-45^\\circ=45^\\circ$（直角三角形的两个锐角互余）",
          "$\\therefore\\angle BKM=\\angle ABC$",
          "$\\therefore MB=MK$（等角对等边，图解一中红色单刻度线段相等）"
        ],
        "why": "在图（2）里直角顶点变成了 $M$，过 $M$ 作 $AB$ 的垂线，就在点 $M$ 处补出了一个新的等腰直角三角形 $BMK$，和【问题初探】完全一样。"
      },
      {
        "title": "【类比再探】证明 $\\triangle BME\\cong\\triangle KMD$，求 $\\angle EBD$",
        "work": [
          "$\\because\\angle BMK=\\angle DME=90^\\circ$（图（2）中点 $D$ 位于线段 $BK$ 上）",
          "$\\therefore\\angle BMK-\\angle BMD=\\angle DME-\\angle BMD$（等式两边减去同一个角 $\\angle BMD$）",
          "$\\therefore\\angle KMD=\\angle BME$",
          "在 $\\triangle BME$ 和 $\\triangle KMD$ 中，$MB=MK$，$\\angle BME=\\angle KMD$，$ME=MD$",
          "$\\therefore\\triangle BME\\cong\\triangle KMD$（SAS，图解一中淡橙色与淡蓝色区域）",
          "$\\therefore\\angle MBE=\\angle MKD$（全等三角形的对应角相等，图解一中绿色等角弧）",
          "$\\because$ 点 $D$ 在线段 $BK$ 上，$\\angle MKD$ 与 $\\angle BKM$ 是同一个角",
          "$\\therefore\\angle MBE=\\angle BKM=45^\\circ$",
          "$\\therefore\\angle EBD=\\angle MBE+\\angle ABC=45^\\circ+45^\\circ=90^\\circ$"
        ],
        "why": "全等把点 $K$ 处的 $45^\\circ$ 角搬到了点 $B$ 旁边的 $\\angle MBE$，和原来的 $\\angle ABC=45^\\circ$ 拼在一起正好是 $90^\\circ$。"
      },
      {
        "title": "【方法迁移】作同样辅助线 $MK\\perp AB$，算出 $BK$、$KM$ 和 $KD$",
        "work": [
          "$\\because\\angle BAC=90^\\circ$，$\\angle ACB=30^\\circ$，$BC=6$",
          "$\\therefore AB=\\dfrac{1}{2}BC=3$（直角三角形中 $30^\\circ$ 角所对的直角边等于斜边的一半）",
          "$\\angle ABC=90^\\circ-30^\\circ=60^\\circ$（直角三角形的两个锐角互余）",
          "$\\because$ 点 $M$ 是 $AB$ 的中点",
          "$\\therefore BM=\\dfrac{1}{2}AB=\\dfrac{3}{2}$（线段中点的定义）",
          "过点 $M$ 作 $MK\\perp AB$ 交 $BC$ 于点 $K$（图解二中红色虚线），则 $\\angle BMK=90^\\circ$",
          "在 $\\mathrm{Rt}\\triangle BMK$ 中，$\\angle BKM=90^\\circ-\\angle ABC=90^\\circ-60^\\circ=30^\\circ$（图解二中绿色角弧）",
          "$\\therefore BK=2BM=2\\times\\dfrac{3}{2}=3$（直角三角形中 $30^\\circ$ 角所对的直角边等于斜边的一半）",
          "$KM=\\sqrt{BK^2-BM^2}=\\sqrt{3^2-\\left(\\dfrac{3}{2}\\right)^2}=\\sqrt{9-\\dfrac{9}{4}}=\\sqrt{\\dfrac{27}{4}}=\\dfrac{3\\sqrt{3}}{2}$（勾股定理）",
          "$\\therefore\\dfrac{BM}{KM}=\\dfrac{\\frac{3}{2}}{\\frac{3\\sqrt{3}}{2}}=\\dfrac{1}{\\sqrt{3}}$",
          "$\\because BD=1$，$BK=3$，且 $1<3$",
          "$\\therefore$ 点 $D$ 在线段 $BK$ 上，$KD=BK-BD=3-1=2$"
        ],
        "why": "沿用【类比再探】同一条辅助线，先在含 $30^\\circ$ 角的 $\\mathrm{Rt}\\triangle BMK$ 中把各边和两直角边之比算清楚。"
      },
      {
        "title": "【方法迁移】证明 $\\triangle BME\\sim\\triangle KMD$，求 $BE$",
        "work": [
          "$\\because\\angle BMK=\\angle DME=90^\\circ$，点 $D$ 在线段 $BK$ 上",
          "$\\therefore\\angle BMK-\\angle BMD=\\angle DME-\\angle BMD$，即 $\\angle KMD=\\angle BME$",
          "$\\because MD=\\sqrt{3}ME$",
          "$\\therefore\\dfrac{ME}{MD}=\\dfrac{1}{\\sqrt{3}}$（两边都除以 $\\sqrt{3}MD$）",
          "结合第 4 步的 $\\dfrac{BM}{KM}=\\dfrac{1}{\\sqrt{3}}$，得 $\\dfrac{BM}{KM}=\\dfrac{ME}{MD}$",
          "又 $\\because\\angle BME=\\angle KMD$",
          "$\\therefore\\triangle BME\\sim\\triangle KMD$（两边成比例且夹角相等的两个三角形相似，图解二中淡橙色与淡蓝色区域）",
          "$\\therefore\\dfrac{BE}{KD}=\\dfrac{BM}{KM}=\\dfrac{1}{\\sqrt{3}}$（相似三角形的对应边成比例）",
          "代入 $KD=2$，得 $\\dfrac{BE}{2}=\\dfrac{1}{\\sqrt{3}}$",
          "$BE=\\dfrac{2}{\\sqrt{3}}=\\dfrac{2\\sqrt{3}}{3}$（分子、分母都乘 $\\sqrt{3}$）"
        ],
        "why": "两个直角三角形的两条直角边之比恰好都是 $1:\\sqrt{3}$，夹角又相等，手拉手全等自然升级为手拉手相似。"
      }
    ],
    "crux": 2,
    "end": [
      5,
      "$BE=\\dfrac{2}{\\sqrt{3}}=\\dfrac{2\\sqrt{3}}{3}$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 255.34\"><polygon points=\"139.73,115.62 57.75,197.59 57.75,72.22\" fill=\"#f59e0b\" fill-opacity=\"0.22\" stroke=\"none\"/><polygon points=\"139.73,115.62 221.7,197.59 96.33,197.59\" fill=\"#2563eb\" fill-opacity=\"0.18\" stroke=\"none\"/><polygon points=\"202.41,52.93 57.75,197.59 347.07,197.59\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"139.73\" y1=\"115.62\" x2=\"96.33\" y2=\"197.59\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"139.73\" y1=\"115.62\" x2=\"57.75\" y2=\"72.22\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"96.33\" y1=\"197.59\" x2=\"57.75\" y2=\"72.22\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"57.75\" y1=\"197.59\" x2=\"57.75\" y2=\"72.22\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"139.73\" y1=\"115.62\" x2=\"221.7\" y2=\"197.59\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"133.36,121.98 139.73,128.34 146.09,121.98\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><line x1=\"102.28\" y1=\"160.14\" x2=\"95.2\" y2=\"153.07\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"184.25\" y1=\"153.07\" x2=\"177.18\" y2=\"160.14\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><path d=\"M57.75,179.59 A18,18 0 0,1 70.48,184.86\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M203.7,197.59 A18,18 0 0,1 208.97,184.86\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"202.41\" cy=\"52.93\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"197.41\" y=\"42.93\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"57.75\" cy=\"197.59\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"41.75\" y=\"211.59\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"347.07\" cy=\"197.59\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"355.07\" y=\"211.59\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"139.73\" cy=\"115.62\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"122.73\" y=\"102.62\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><circle cx=\"96.33\" cy=\"197.59\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"91.33\" y=\"215.59\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"221.7\" cy=\"197.59\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"217.7\" y=\"215.59\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">K</text><circle cx=\"57.75\" cy=\"72.22\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"41.75\" y=\"68.22\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text></svg>",
        "caption": "图解一（【类比再探】）：过点 $M$ 作 $MK\\perp AB$，构造 $\\triangle BME\\cong\\triangle KMD$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "辅助线 $MK\\perp AB$ 及等长边 $MB=MK$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\triangle BME$"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "$\\triangle KMD$（与 $\\triangle BME$ 全等）"
          },
          {
            "color": "#16a34a",
            "style": "mark",
            "label": "相等的角 $\\angle MBE=\\angle MKD=45^\\circ$"
          }
        ]
      },
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 238.78\"><polygon points=\"99.82,116.99 63.14,180.54 63.14,124.05\" fill=\"#f59e0b\" fill-opacity=\"0.24\" stroke=\"none\"/><polygon points=\"99.82,116.99 209.89,180.54 112.05,180.54\" fill=\"#2563eb\" fill-opacity=\"0.18\" stroke=\"none\"/><polygon points=\"136.51,53.45 63.14,180.54 356.65,180.54\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"99.82\" y1=\"116.99\" x2=\"112.05\" y2=\"180.54\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"99.82\" y1=\"116.99\" x2=\"63.14\" y2=\"124.05\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"112.05\" y1=\"180.54\" x2=\"63.14\" y2=\"124.05\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"63.14\" y1=\"180.54\" x2=\"63.14\" y2=\"124.05\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"99.82\" y1=\"116.99\" x2=\"209.89\" y2=\"180.54\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"132.01,61.24 139.81,65.74 144.31,57.95\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"95.32,124.79 103.12,129.29 107.62,121.49\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M332.65,180.54 A24,24 0 0,1 335.86,168.54\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M189.89,180.54 A20,20 0 0,1 192.57,170.54\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"136.51\" cy=\"53.45\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"132.51\" y=\"43.45\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"63.14\" cy=\"180.54\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"45.14\" y=\"194.54\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"356.65\" cy=\"180.54\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"364.65\" y=\"194.54\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"99.82\" cy=\"116.99\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"85.82\" y=\"106.99\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><circle cx=\"112.05\" cy=\"180.54\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"107.05\" y=\"198.54\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"209.89\" cy=\"180.54\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"205.89\" y=\"198.54\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">K</text><circle cx=\"63.14\" cy=\"124.05\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"46.14\" y=\"120.05\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><text x=\"84.59\" y=\"197.54\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">1</text><text x=\"157.97\" y=\"197.54\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">2</text><text x=\"302.65\" y=\"176.54\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#16a34a\">30°</text></svg>",
        "caption": "图解二（【方法迁移】）：过点 $M$ 作 $MK\\perp AB$，构造 $\\triangle BME\\sim\\triangle KMD$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "辅助线 $MK\\perp AB$（$BK=3$，$KD=2$）"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\triangle BME$"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "$\\triangle KMD$（与 $\\triangle BME$ 相似，相似比为 $1:\\sqrt{3}$）"
          },
          {
            "color": "#16a34a",
            "style": "mark",
            "label": "相等的 $30^\\circ$ 角 $\\angle ACB=\\angle BKM=30^\\circ$"
          }
        ]
      }
    ],
    "check": "在【方法迁移】中还可验证方向：由 $\\triangle BME\\sim\\triangle KMD$ 得 $\\angle MBE=\\angle MKD=30^\\circ$，故 $\\angle EBD=30^\\circ+60^\\circ=90^\\circ$，点 $E$ 仍在过点 $B$ 且垂直于 $BC$ 的直线上，角度与边长比例全部吻合。",
    "pitfalls": [
      "在【方法迁移】中写反比例关系，把 $MD=\\sqrt{3}ME$ 当成 $\\dfrac{ME}{MD}=\\sqrt{3}$，会错算成 $BE=2\\sqrt{3}$。看清 $MD$ 是较长边、$ME$ 是较短边，所以 $\\dfrac{ME}{MD}=\\dfrac{1}{\\sqrt{3}}$，结果要小于 $KD=2$。",
      "结果 $\\dfrac{2}{\\sqrt{3}}$ 忘记分母有理化，规范答案应写成 $\\dfrac{2\\sqrt{3}}{3}$。"
    ],
    "summary": "三问递进的几何压轴题，后两问的方法都在第一问里：当直角顶点移到边上某点 $M$ 时，过点 $M$ 作该边的垂线就能重现第一问的手拉手全等或手拉手相似模型。"
  }
}
};
