/* 2024 年 11 月济南市高新区九年级（上）期中数学 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-9-math-a-gaoxin-mid-2024"] = { q: {
"1": {
  "answer": "B",
  "knowledge": [
    {
      "name": "左视图",
      "content": "从几何体的左面往右看，看到的平面图形叫左视图。看得见的轮廓线画成实线，被遮挡、看不见的轮廓线画成虚线。判断或绘制从左面看到的图形时用。"
    }
  ],
  "keys": [
    {
      "q": "实木正方体",
      "m": "正方体是实心的，从左面看外轮廓是一个实线正方形，并且会挡住里面的空洞。",
      "at": [
        [
          1,
          "外面的实木正方体"
        ],
        [
          2,
          "被外面的实木挡住"
        ]
      ]
    },
    {
      "q": "内部有一个圆锥体空洞",
      "m": "圆锥从左面看是一个等腰三角形，因为这个空洞在正方体内部，两条腰被遮挡，要画成虚线。",
      "at": [
        [
          1,
          "内部的圆锥体空洞"
        ],
        [
          2,
          "圆锥体空洞在实木正方体的内部"
        ]
      ]
    },
    {
      "goal": true,
      "q": "左视图",
      "m": "左视图是从左面往右看，不是从上面往下看。"
    }
  ],
  "idea": "先把几何体分成外面的正方体和内部的圆锥体空洞两部分，确定从左面看到的形状，再判断内部线条画实线还是虚线。",
  "steps": [
    {
      "title": "确定外轮廓和内部形状",
      "work": [
        "外面的实木正方体，从左面看是一个正方形。",
        "内部的圆锥体空洞，顶点在上面、底面圆在下面，从左面看是一个尖朝上的等腰三角形。"
      ],
      "why": "先分别看外面和里面的基本几何体，就能排除画成圆的选项。"
    },
    {
      "title": "判断内部线条是实线还是虚线",
      "work": [
        "圆锥体空洞在实木正方体的内部，从左面看时，空洞的侧面轮廓被外面的实木挡住、看不见。",
        "看不见的轮廓线要画成虚线，所以左视图是正方形里面有一个虚线等腰三角形，选 B。"
      ],
      "why": "选项 A 和选项 B 都是三角形，区别只在于三角形的两条腰画实线还是虚线。"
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
      "reason": "里面的等腰三角形画成了实线，但圆锥体空洞在实木内部，从左面看不见，不能画实线。"
    },
    {
      "key": "B",
      "correct": true,
      "reason": "外轮廓是实线正方形，内部被挡住的圆锥体轮廓画成虚线等腰三角形。"
    },
    {
      "key": "C",
      "correct": false,
      "reason": "里面画成了实线圆，圆锥从左面看是三角形而不是圆，且内部轮廓不应画实线。"
    },
    {
      "key": "D",
      "correct": false,
      "reason": "里面画成了虚线圆，从上面往下看圆锥底面才呈现圆形，不是从左面看。"
    }
  ],
  "pitfalls": [
    "忽略“实木正方体内部”，误把圆锥的轮廓画成实线，会错选 A。",
    "把“左视图”当成“俯视图”，看到圆锥底面是圆就错选 D。"
  ],
  "summary": "判断三视图：先定观察方向，再看外轮廓和内部形状，最后记清看得见画实线、看不见画虚线。"
},
"2": {
  "answer": "B",
  "knowledge": [
    {
      "name": "比例的基本性质",
      "content": "若 $\\dfrac{a}{b}=\\dfrac{c}{d}$（$b\\ne0$，$d\\ne0$），则 $ad=bc$（交叉相乘积相等）。把一个比例式改写成另一种比的形式时用。"
    }
  ],
  "keys": [
    {
      "q": "$\\frac{a}{4}=\\frac{b}{3}$",
      "m": "交叉相乘可以得到 $3a=4b$，再把 $b$ 除到左边、$3$ 除到右边就能求 $\\dfrac{a}{b}$。",
      "at": [
        [
          1,
          "$\\because\\dfrac{a}{4}=\\dfrac{b}{3}$"
        ]
      ]
    },
    {
      "goal": true,
      "q": "$\\frac{a}{b}$",
      "m": "分子是 $a$，分母是 $b$，顺序不能写反。"
    }
  ],
  "idea": "把 $\\dfrac{a}{4}=\\dfrac{b}{3}$ 交叉相乘写成等积式，再变形求出 $\\dfrac{a}{b}$。",
  "steps": [
    {
      "title": "变形求比值",
      "work": [
        "$\\because\\dfrac{a}{4}=\\dfrac{b}{3}$",
        "$\\therefore 3a=4b$（比例的基本性质，两边同时乘 $12$）",
        "$\\therefore\\dfrac{a}{b}=\\dfrac{4}{3}$（两边同时除以 $3b$，其中 $b\\ne0$）"
      ],
      "why": "直接交换比例的内项也可以，写成 $3a=4b$ 再除更不容易把分子和分母写反。"
    }
  ],
  "end": [
    1,
    "$\\therefore\\dfrac{a}{b}=\\dfrac{4}{3}$"
  ],
  "options": [
    {
      "key": "A",
      "correct": false,
      "reason": "把分子和分母写反了，$\\dfrac{3}{4}$ 是 $\\dfrac{b}{a}$ 的值，不是 $\\dfrac{a}{b}$ 的值。"
    },
    {
      "key": "B",
      "correct": true,
      "reason": "由 $3a=4b$ 两边同时除以 $3b$，得到 $\\dfrac{a}{b}=\\dfrac{4}{3}$。"
    },
    {
      "key": "C",
      "correct": false,
      "reason": "把分母 $4$ 和 $3$ 直接相乘得到 $12$，没有按比例的性质变形。"
    },
    {
      "key": "D",
      "correct": false,
      "reason": "把 $\\dfrac{1}{4}$ 和 $\\dfrac{1}{3}$ 相乘得到 $\\dfrac{1}{12}$，不是 $\\dfrac{a}{b}$ 的值。"
    }
  ],
  "check": "取 $a=4$，$b=3$，满足 $\\dfrac{4}{4}=\\dfrac{3}{3}=1$，这时 $\\dfrac{a}{b}=\\dfrac{4}{3}$，正确。",
  "pitfalls": [
    "由 $3a=4b$ 变形时把系数配错，写成 $\\dfrac{a}{b}=\\dfrac{3}{4}$，会错选 A。交叉相乘验证：$a\\times3$ 才等于 $b\\times4$。"
  ],
  "summary": "已知两个分式相等求字母的比：先交叉相乘化成等积式，再变形并交叉相乘检验。"
},
"3": {
  "answer": "D",
  "knowledge": [
    {
      "name": "反比例函数的图象与性质",
      "content": "对于反比例函数 $y=\\dfrac{k}{x}$（$k\\ne0$）：当 $k>0$ 时，图象在第一、三象限，在每个象限内 $y$ 随 $x$ 的增大而减小；当 $k<0$ 时，图象在第二、四象限，在每个象限内 $y$ 随 $x$ 的增大而增大。图象无限接近坐标轴，但永不与坐标轴相交。"
    }
  ],
  "keys": [
    {
      "q": "$y=\\frac{-6}{x}$",
      "m": "比例系数 $k=-6<0$，决定图象在第二、四象限，以及每个象限内的增减性。",
      "at": [
        [
          1,
          "$k=-6<0$"
        ],
        [
          2,
          "$y=\\dfrac{-6}{x}$"
        ]
      ]
    },
    {
      "goal": true,
      "q": "下列说法正确的是",
      "m": "逐条核对象限、与坐标轴的交点、经过的点和增减性。"
    }
  ],
  "idea": "先找出比例系数 $k=-6$ 的正负号，再依次检验四个选项中的性质和点的坐标。",
  "steps": [
    {
      "title": "确定比例系数 $k$ 的符号并判断象限与增减性",
      "work": [
        "在反比例函数 $y=\\dfrac{-6}{x}$ 中，$k=-6<0$",
        "$\\therefore$ 图象分布在第二、四象限（反比例函数当 $k<0$ 时图象在第二、四象限）",
        "在每个象限内，$y$ 的值随 $x$ 的增大而增大",
        "$\\therefore$ 当 $x<0$ 时（图象在第二象限），$y$ 的值随 $x$ 的增大而增大"
      ],
      "why": "反比例函数的象限位置和增减性都由比例系数 $k$ 的正负决定。"
    },
    {
      "title": "核对坐标轴交点和点 $(-4,-1.5)$",
      "work": [
        "因为分母 $x\\ne0$，且 $y=\\dfrac{-6}{x}\\ne0$，所以图象与 $x$ 轴、$y$ 轴都不能相交",
        "把 $x=-4$ 代入 $y=\\dfrac{-6}{x}$，得 $y=\\dfrac{-6}{-4}=1.5\\ne-1.5$",
        "$\\therefore$ 图象不经过点 $(-4,-1.5)$，只有 D 正确"
      ],
      "why": "判断一个点是否在函数图象上，只需把横坐标代入表达式算出纵坐标，看算出的纵坐标与已知纵坐标是否相等。"
    }
  ],
  "crux": 1,
  "end": [
    2,
    "只有 D 正确"
  ],
  "options": [
    {
      "key": "A",
      "correct": false,
      "reason": "比例系数 $k=-6<0$，图象应分布在第二、四象限，不是第一、三象限。"
    },
    {
      "key": "B",
      "correct": false,
      "reason": "在 $y=\\dfrac{-6}{x}$ 中 $x\\ne0$ 且 $y\\ne0$，图象永远不会与 $x$ 轴或 $y$ 轴相交。"
    },
    {
      "key": "C",
      "correct": false,
      "reason": "把 $x=-4$ 代入得 $y=\\dfrac{-6}{-4}=1.5$，不是 $-1.5$（负负得正），所以图象不经过点 $(-4,-1.5)$。"
    },
    {
      "key": "D",
      "correct": true,
      "reason": "因为 $k=-6<0$，且限定了 $x<0$（在第二象限同一支上），所以 $y$ 随 $x$ 的增大而增大。"
    }
  ],
  "check": "在 $x<0$ 这一支上取两个数验证：$x=-6$ 时 $y=1$，$x=-2$ 时 $y=3$，$x$ 从 $-6$ 增大到 $-2$，$y$ 从 $1$ 增大到 $3$，D 正确。",
  "pitfalls": [
    "计算 $(-4)\\times(-1.5)$ 时漏掉两个负号相乘得正，以为积是 $-6$，会错选 C。",
    "记反 $k<0$ 时的增减性，以为 $k<0$ 就是 $y$ 随 $x$ 增大而减小。"
  ],
  "summary": "判断反比例函数性质：先看 $k$ 的正负定象限和增减性，再用 $xy=k$ 检验点是否在图象上。"
},
"4": {
  "answer": "C",
  "knowledge": [
    {
      "name": "锐角的正弦",
      "content": "在直角三角形中，锐角 $B$ 的正弦等于 $\\angle B$ 的对边与斜边的比，即 $\\sin B=\\dfrac{\\angle B\\text{ 的对边}}{\\text{斜边}}$。已知直角三角形的边长求锐角正弦值时用。"
    }
  ],
  "keys": [
    {
      "q": "$\\angle C=90^\\circ$",
      "m": "$\\angle C$ 是直角，所以 $\\angle C$ 的对边 $AB$ 是斜边，$AC$ 和 $BC$ 是直角边。",
      "at": [
        [
          1,
          "$\\because\\angle C=90^\\circ$"
        ]
      ]
    },
    {
      "q": "$AB=4$，$AC=3$",
      "m": "斜边 $AB=4$，$\\angle B$ 的对边 $AC=3$，直接可以算 $\\sin B$，不需要先求 $BC$。",
      "at": [
        [
          1,
          "$\\therefore\\sin B=\\dfrac{AC}{AB}=\\dfrac{3}{4}$"
        ]
      ]
    },
    {
      "goal": true,
      "q": "$\\sin B=$",
      "m": "求 $\\angle B$ 的对边与斜边的比。"
    }
  ],
  "idea": "先根据 $\\angle C=90^\\circ$ 分清斜边和 $\\angle B$ 的对边，再直接代入正弦的定义计算。",
  "steps": [
    {
      "title": "按正弦的定义计算 $\\sin B$",
      "work": [
        "$\\because\\angle C=90^\\circ$",
        "$\\therefore$ 斜边是 $AB=4$，$\\angle B$ 的对边是 $AC=3$（直角所对的边是斜边）",
        "$\\therefore\\sin B=\\dfrac{AC}{AB}=\\dfrac{3}{4}$（锐角的正弦等于对边与斜边的比）"
      ],
      "why": "$\\angle B$ 的对边 $AC$ 和斜边 $AB$ 题目都已直接给出，不需要再求第三边 $BC$。"
    }
  ],
  "end": [
    1,
    "$\\therefore\\sin B=\\dfrac{AC}{AB}=\\dfrac{3}{4}$"
  ],
  "options": [
    {
      "key": "A",
      "correct": false,
      "reason": "看到边长 $3$ 和 $4$ 就当成两条直角边、把斜边错算成 $5$，才会得到 $\\dfrac{3}{5}$。本题斜边就是 $AB=4$。"
    },
    {
      "key": "B",
      "correct": false,
      "reason": "同样误把 $3$ 和 $4$ 当成两条直角边、斜边当成 $5$，再用 $4$ 除以 $5$ 才得到 $\\dfrac{4}{5}$。"
    },
    {
      "key": "C",
      "correct": true,
      "reason": "$\\angle B$ 的对边是 $AC=3$，斜边是 $AB=4$，所以 $\\sin B=\\dfrac{3}{4}$。"
    },
    {
      "key": "D",
      "correct": false,
      "reason": "由勾股定理得 $BC=\\sqrt{4^2-3^2}=\\sqrt{7}$，$\\dfrac{\\sqrt{7}}{4}=\\dfrac{BC}{AB}$ 是 $\\cos B$ 的值，不是 $\\sin B$ 的值。"
    }
  ],
  "pitfalls": [
    "习惯性看到 $3$ 和 $4$ 就套“勾三股四弦五”，没看清 $AB=4$ 是斜边，会错选 A。",
    "把正弦和余弦记混，用邻边 $BC$ 除以斜边 $AB$，会错选 D。"
  ],
  "summary": "求锐角三角函数值：先找直角定斜边，再找所求角的对边与邻边，按定义代入。"
},
"5": {
  "answer": "D",
  "knowledge": [
    {
      "name": "平行线分线段成比例定理的推论",
      "content": "平行于三角形一边的直线截其他两边（或两边的延长线），所得的对应线段成比例。例如 $DE\\parallel BC$ 时，有 $\\dfrac{AE}{EC}=\\dfrac{AD}{BD}$，变形可得 $\\dfrac{AE}{AD}=\\dfrac{EC}{BD}$。"
    }
  ],
  "keys": [
    {
      "q": "$DE\\parallel BC$",
      "m": "由平行线截 $\\triangle ABC$ 的两边，可以得到对应线段成比例。",
      "at": [
        [
          1,
          "$\\because DE\\parallel BC$"
        ]
      ]
    },
    {
      "q": "$EC:BD=2:3$",
      "m": "把 $\\dfrac{AE}{EC}=\\dfrac{AD}{BD}$ 变形为 $\\dfrac{AE}{AD}=\\dfrac{EC}{BD}$，就能直接代入 $2:3$。",
      "at": [
        [
          1,
          "$\\because EC:BD=2:3$"
        ]
      ]
    },
    {
      "q": "$AD=6$",
      "m": "代入比例式就可以算出 $AE$。",
      "at": [
        [
          1,
          "$\\therefore\\dfrac{AE}{6}=\\dfrac{2}{3}$"
        ]
      ]
    },
    {
      "goal": true,
      "q": "$AE$ 的长",
      "m": "解比例式求 $AE$。"
    }
  ],
  "idea": "由 $DE\\parallel BC$ 写出对应线段的比例式，把 $EC:BD$ 凑在一起，代入 $AD=6$ 求出 $AE$。",
  "steps": [
    {
      "title": "列比例式求 $AE$",
      "work": [
        "$\\because DE\\parallel BC$",
        "$\\therefore\\dfrac{AE}{EC}=\\dfrac{AD}{BD}$（平行于三角形一边的直线截其他两边，所得的对应线段成比例）",
        "$\\therefore\\dfrac{AE}{AD}=\\dfrac{EC}{BD}$（两边同时乘 $\\dfrac{EC}{AD}$）",
        "$\\because EC:BD=2:3$，$AD=6$",
        "$\\therefore\\dfrac{AE}{6}=\\dfrac{2}{3}$（代入已知数值）",
        "$3AE=12$（交叉相乘）",
        "$AE=4$（两边同时除以 $3$）"
      ],
      "why": "题目给的是 $EC$ 与 $BD$ 的比，不是 $AD$ 与 $BD$ 的比，把比例式的内项 $EC$ 和 $AD$ 互换，正好出现 $\\dfrac{EC}{BD}$。"
    }
  ],
  "end": [
    1,
    "$AE=4$"
  ],
  "options": [
    {
      "key": "A",
      "correct": false,
      "reason": "若 $AE=1$，则 $AE:AD=1:6$，不等于 $EC:BD=2:3$。"
    },
    {
      "key": "B",
      "correct": false,
      "reason": "算成了 $6\\div3=2$，漏乘了分子 $2$。"
    },
    {
      "key": "C",
      "correct": false,
      "reason": "若 $AE=3$，则 $AE:AD=3:6=1:2$，不等于 $2:3$。"
    },
    {
      "key": "D",
      "correct": true,
      "reason": "$AE:AD=4:6=2:3$，与 $EC:BD=2:3$ 相等。"
    }
  ],
  "check": "取 $EC=2$，$BD=3$，满足 $EC:BD=2:3$；此时 $\\dfrac{AD}{BD}=\\dfrac{6}{3}=2$，$\\dfrac{AE}{EC}=\\dfrac{4}{2}=2$，两边相等，正确。",
  "pitfalls": [
    "把比例写反成 $\\dfrac{AE}{6}=\\dfrac{3}{2}$，会错算成 $AE=9$。$EC$ 和 $AE$ 都在边 $AC$ 上，$BD$ 和 $AD$ 都在边 $AB$ 上，所以 $AE$ 对应 $EC$、$AD$ 对应 $BD$。"
  ],
  "summary": "三角形里见平行线求线段长：先写对应线段比例式，再根据已知的比灵活交换内项代入。"
},
"6": {
  "answer": "A",
  "knowledge": [
    {
      "name": "反比例函数图象的位置",
      "content": "对于 $y=\\dfrac{m}{x}$（$m\\ne0$），$m>0$ 时双曲线在第一、三象限；$m<0$ 时双曲线在第二、四象限。注意本题分子是 $-k$，不是 $k$。"
    },
    {
      "name": "一次函数图象的位置",
      "content": "对于直线 $y=ax+b$（$a\\ne0$），$a>0$ 时直线从左往右上升，$a<0$ 时从左往右下降；$b>0$ 时直线与 $y$ 轴交在正半轴，$b<0$ 时交在负半轴。"
    }
  ],
  "keys": [
    {
      "q": "$y=-\\frac{k}{x}$",
      "m": "反比例函数的比例系数是 $-k$，符号与 $k$ 相反。",
      "at": [
        [
          1,
          "反比例函数 $y=-\\dfrac{k}{x}$ 的比例系数是 $-k<0$"
        ],
        [
          2,
          "反比例函数 $y=-\\dfrac{k}{x}$ 的比例系数 $-k>0$"
        ]
      ]
    },
    {
      "q": "$y=kx-k\\ (k\\ne 0)$",
      "m": "一次函数中 $x$ 的系数是 $k$，常数项是 $-k$，$k$ 与 $-k$ 的符号相反。",
      "at": [
        [
          1,
          "一次函数 $y=kx-k$ 中"
        ],
        [
          2,
          "一次函数 $y=kx-k$ 中"
        ]
      ]
    },
    {
      "goal": true,
      "q": "大致图象",
      "m": "分 $k>0$ 和 $k<0$ 两种情况画出大致位置，再与四个选项核对。"
    }
  ],
  "idea": "按 $k>0$ 和 $k<0$ 分两种情况，分别确定双曲线所在象限、直线的升降方向和直线与 $y$ 轴的交点位置，再对照四个图。",
  "steps": [
    {
      "title": "情况一：假设 $k>0$",
      "work": [
        "当 $k>0$ 时，$-k<0$",
        "反比例函数 $y=-\\dfrac{k}{x}$ 的比例系数是 $-k<0$，双曲线分布在第二、四象限",
        "一次函数 $y=kx-k$ 中，$x$ 的系数 $k>0$，直线从左往右上升；常数项 $-k<0$，直线与 $y$ 轴交在负半轴",
        "$\\therefore$ 直线经过第一、三、四象限",
        "观察四个选项，B、D 虽然双曲线在第二、四象限，但直线都不是经过第一、三、四象限，均不符合"
      ],
      "why": "题目没有给出 $k$ 的正负，必须把 $k>0$ 和 $k<0$ 两种情况都查一遍。"
    },
    {
      "title": "情况二：假设 $k<0$",
      "work": [
        "当 $k<0$ 时，$-k>0$",
        "反比例函数 $y=-\\dfrac{k}{x}$ 的比例系数 $-k>0$，双曲线分布在第一、三象限",
        "一次函数 $y=kx-k$ 中，$x$ 的系数 $k<0$，直线从左往右下降；常数项 $-k>0$，直线与 $y$ 轴交在正半轴",
        "$\\therefore$ 直线经过第一、二、四象限，与选项 A 一致"
      ],
      "why": "双曲线在第一、三象限且直线从左往右下降、交 $y$ 轴正半轴，正好对应图 A。"
    }
  ],
  "crux": 1,
  "end": [
    2,
    "与选项 A 一致"
  ],
  "options": [
    {
      "key": "A",
      "correct": true,
      "reason": "双曲线在第一、三象限说明 $-k>0$ 即 $k<0$，直线从左往右下降且交 $y$ 轴正半轴也说明 $k<0$ 且 $-k>0$，两图象对应的 $k$ 的符号一致。"
    },
    {
      "key": "B",
      "correct": false,
      "reason": "双曲线在第二、四象限说明 $k>0$，此时常数项 $-k<0$，直线应交 $y$ 轴负半轴，但图 B 的直线交在 $y$ 轴正半轴。"
    },
    {
      "key": "C",
      "correct": false,
      "reason": "双曲线在第一、三象限说明 $k<0$，直线应从左往右下降并交 $y$ 轴正半轴，但图 C 的直线从左往右上升且交 $y$ 轴负半轴，正好反了。"
    },
    {
      "key": "D",
      "correct": false,
      "reason": "图 D 的直线从左往右下降且交 $y$ 轴负半轴，说明 $k<0$ 且 $-k<0$（即 $k>0$），$k$ 不能同时小于 $0$ 又大于 $0$，不可能出现。"
    }
  ],
  "check": "令 $y=kx-k=0$，因为 $k\\ne0$，得 $x=1$，所以无论 $k$ 取正数还是负数，直线必过 $x$ 轴正半轴上的点 $(1,0)$。图 A 直线过 $x$ 轴正半轴，B、D 过 $x$ 轴负半轴直接排除；再看 C，双曲线在第一、三象限要求 $k<0$，直线应下降而 C 上升，排除 C。",
  "pitfalls": [
    "没看清反比例函数式子前面的负号，把 $y=-\\dfrac{k}{x}$ 当成 $y=\\dfrac{k}{x}$，会错选 C。",
    "忽略一次函数常数项 $-k$ 前面的负号，误以为 $k>0$ 时直线交 $y$ 轴正半轴，会错选 B。"
  ],
  "summary": "两函数共存选图象：按字母正负分类，分别定出双曲线象限、直线升降和与 $y$ 轴交点位置，找出没有矛盾的一项。"
},
"7": {
  "answer": "D",
  "knowledge": [
    {
      "name": "平行于三角形一边的直线截得相似三角形",
      "content": "平行于三角形一边的直线和其他两边相交，所构成的三角形与原三角形相似。测井深、测高问题中，常由矩形对边平行先证相似，再列比例方程。"
    },
    {
      "name": "相似三角形的对应边成比例",
      "content": "两个三角形相似时，对应边的比相等。列方程时要分清哪条边是小三角形的边、哪条边是大三角形的边。"
    }
  ],
  "keys": [
    {
      "q": "矩形 $ABCD$",
      "m": "矩形的对边平行，所以 $AD\\parallel BC$，即 $DF\\parallel BC$，可以证出两个三角形相似。",
      "at": [
        [
          1,
          "$\\because$ 四边形 $ABCD$ 是矩形"
        ]
      ]
    },
    {
      "q": "设井深为 $x$ 尺",
      "m": "井深是 $CD=x$，大三角形 $\\triangle EBC$ 的竖直边 $EC$ 要把木长 $ED=5$ 和井深 $CD=x$ 加起来。",
      "at": [
        [
          2,
          "$EC=ED+CD=5+x$"
        ]
      ]
    },
    {
      "q": "$ED=5$，$DF=0.4$，$BC=5$，$CD=x$",
      "src": "题图",
      "m": "四条线段都在 $\\triangle EFD$ 和 $\\triangle EBC$ 中，直接代入比例式。",
      "at": [
        [
          2,
          "代入 $ED=5$，$EC=5+x$，$DF=0.4$，$BC=5$"
        ]
      ]
    },
    {
      "goal": true,
      "q": "所列方程中，正确的是",
      "m": "写出正确的比例方程。"
    }
  ],
  "idea": "先由矩形的对边平行证出 $\\triangle EFD\\sim\\triangle EBC$，再按对应边成比例列出含 $x$ 的方程。",
  "steps": [
    {
      "title": "证明 $\\triangle EFD$ 与 $\\triangle EBC$ 相似",
      "work": [
        "$\\because$ 四边形 $ABCD$ 是矩形",
        "$\\therefore AD\\parallel BC$（矩形的对边平行），点 $F$ 在边 $AD$ 上，故 $DF\\parallel BC$",
        "$\\therefore\\triangle EFD\\sim\\triangle EBC$（平行于三角形一边的直线和其他两边相交，所构成的三角形与原三角形相似）"
      ],
      "why": "已知数据分别在小三角形 $EFD$ 和大三角形 $EBC$ 里，平行线能直接建立 $\\triangle EFD$ 与 $\\triangle EBC$ 的相似关系。"
    },
    {
      "title": "按对应边列方程",
      "work": [
        "$\\because\\triangle EFD\\sim\\triangle EBC$",
        "$\\therefore\\dfrac{ED}{EC}=\\dfrac{DF}{BC}$（相似三角形的对应边成比例）",
        "由题图知 $ED=5$，$CD=x$，点 $D$ 在线段 $EC$ 上，故 $EC=ED+CD=5+x$",
        "代入 $ED=5$，$EC=5+x$，$DF=0.4$，$BC=5$，得 $\\dfrac{5}{5+x}=\\dfrac{0.4}{5}$"
      ],
      "why": "顶点 $E$、$F$、$D$ 分别对应 $E$、$B$、$C$，所以竖直边 $ED$ 对应 $EC$，水平边 $DF$ 对应 $BC$。"
    }
  ],
  "crux": 2,
  "end": [
    2,
    "$\\dfrac{5}{5+x}=\\dfrac{0.4}{5}$"
  ],
  "options": [
    {
      "key": "A",
      "correct": false,
      "reason": "把大三角形的边 $EC$ 错写成了 $CD=x$，漏加了井上的木长 $ED=5$。"
    },
    {
      "key": "B",
      "correct": false,
      "reason": "左边分子错写成了 $x$（应是 $ED=5$），并且右边把 $DF:BC$ 写反成了 $BC:DF$。"
    },
    {
      "key": "C",
      "correct": false,
      "reason": "点 $D$ 在点 $E$ 和点 $C$ 之间，$EC$ 是 $5+x$，不是 $5-x$，且分子应是 $5$ 不是 $x$。"
    },
    {
      "key": "D",
      "correct": true,
      "reason": "左边是竖直边之比 $\\dfrac{ED}{EC}=\\dfrac{5}{5+x}$，右边是水平边之比 $\\dfrac{DF}{BC}=\\dfrac{0.4}{5}$，对应顺序一致。"
    }
  ],
  "pitfalls": [
    "把 $\\triangle EBC$ 的边 $EC$ 误写成井深 $x$，忘记加上木高 $5$ 尺，会错选 A。",
    "没有把“四寸”换算成“$0.4$ 尺”（题图已标好 $0.4$，直接按题图用即可）。"
  ],
  "summary": "相似测深或测高：先证小三角形与大三角形相似，写比例时注意大三角形的整条边是两段之和。"
},
"8": {
  "answer": "C",
  "knowledge": [
    {
      "name": "两角分别相等的两个三角形相似",
      "content": "一个三角形的两个角分别等于另一个三角形的两个角，这两个三角形相似。图中有公共角、又标出另一对相等的角时用。"
    },
    {
      "name": "两边成比例且夹角相等的两个三角形相似",
      "content": "两个三角形有两组对应边的比相等，并且这两组边的夹角相等，这两个三角形相似。一定要确认已知的角正好是这两条边的夹角。"
    }
  ],
  "keys": [
    {
      "q": "$\\angle A=80^\\circ$",
      "m": "若阴影三角形里出现 $80^\\circ$ 的角，就与 $\\angle A$ 相等，再配一个公共角就能证相似。",
      "at": [
        [
          1,
          "共用 $\\angle B$，且阴影三角形的另一角是 $80^\\circ=\\angle A$"
        ],
        [
          1,
          "共用 $\\angle C$，且阴影三角形的另一角是 $80^\\circ=\\angle A$"
        ]
      ]
    },
    {
      "q": "$AB=8$，$AC=6$",
      "m": "$AB$ 和 $AC$ 是夹 $\\angle A$ 的两条边，在选项 D 里用来算阴影三角形的边长和比值。",
      "at": [
        [
          2,
          "由 $AB=8$ 得这条边长 $8-5=3$"
        ],
        [
          2,
          "由 $AC=6$ 得这条边长 $6-2=4$"
        ]
      ]
    },
    {
      "q": "不相似",
      "m": "易看漏：本题要找出与 $\\triangle ABC$ 不相似的那一项，不是找相似的。",
      "at": [
        [
          "idea",
          "与 $\\triangle ABC$ 不相似"
        ]
      ]
    },
    {
      "goal": true,
      "q": "剪下的阴影三角形",
      "m": "逐个检验四个阴影三角形能否判定与 $\\triangle ABC$ 相似，找出不相似的那一项。"
    }
  ],
  "idea": "逐个检查选项 A、B、C、D 的剪法，分别用两角分别相等或两边成比例且夹角相等判断阴影三角形是否与 $\\triangle ABC$ 相似，找出与 $\\triangle ABC$ 不相似的一项。",
  "steps": [
    {
      "title": "检验选项 A 和选项 B",
      "work": [
        "选项 A：阴影三角形与 $\\triangle ABC$ 共用 $\\angle B$，且阴影三角形的另一角是 $80^\\circ=\\angle A$",
        "$\\therefore$ 选项 A 的阴影三角形与 $\\triangle ABC$ 相似（两角分别相等的两个三角形相似）",
        "选项 B：阴影三角形与 $\\triangle ABC$ 共用 $\\angle C$，且阴影三角形的另一角是 $80^\\circ=\\angle A$",
        "$\\therefore$ 选项 B 的阴影三角形与 $\\triangle ABC$ 相似（两角分别相等的两个三角形相似）"
      ],
      "why": "选项 A 和 B 都直接标出了 $80^\\circ$，加上公共角，立刻满足两角分别相等。"
    },
    {
      "title": "检验选项 D",
      "work": [
        "选项 D：阴影三角形与 $\\triangle ABC$ 共用 $\\angle A$",
        "阴影三角形落在 $AB$ 上的边，由 $AB=8$ 得这条边长 $8-5=3$",
        "阴影三角形落在 $AC$ 上的边，由 $AC=6$ 得这条边长 $6-2=4$",
        "计算夹 $\\angle A$ 两边的比：$\\dfrac{3}{6}=\\dfrac{1}{2}$，$\\dfrac{4}{8}=\\dfrac{1}{2}$，所以 $\\dfrac{3}{AC}=\\dfrac{4}{AB}$",
        "$\\therefore$ 选项 D 的阴影三角形与 $\\triangle ABC$ 相似（两边成比例且夹角相等的两个三角形相似）"
      ],
      "why": "注意图中标出的 $5$ 和 $2$ 是空白部分的长度，阴影三角形的两条边要用总长去减。"
    },
    {
      "title": "检验选项 C",
      "work": [
        "选项 C：阴影三角形与 $\\triangle ABC$ 共用 $\\angle C$，夹 $\\angle C$ 的两边长是 $3$（在 $CA$ 上）和 $4$（在 $CB$ 上）",
        "在 $\\triangle ABC$ 中，夹 $\\angle C$ 的两边是 $AC=6$ 和 $BC$，题目没有给出 $BC$ 的长",
        "若要两三角形相似，需满足 $\\dfrac{3}{6}=\\dfrac{4}{BC}$（即 $BC=8$）或 $\\dfrac{3}{BC}=\\dfrac{4}{6}$（即 $BC=4.5$）",
        "检验 $BC=4.5$：过点 $B$ 作 $BD\\perp AC$ 于点 $D$，因 $\\angle A=80^\\circ>60^\\circ$，得 $BD=AB\\sin 80^\\circ>8\\sin 60^\\circ=4\\sqrt{3}=\\sqrt{48}>6$",
        "$\\therefore BC\\ge BD>6>4.5$（垂线段最短），$BC$ 不可能是 $4.5$",
        "检验 $BC=8$：若 $BC=8=AB$，则 $\\angle C=\\angle A=80^\\circ$（等边对等角），$\\angle B=180^\\circ-80^\\circ-80^\\circ=20^\\circ<30^\\circ$",
        "过点 $A$ 作 $AF\\perp BC$ 于点 $F$（因为 $\\angle B$、$\\angle C$ 都是锐角，垂足 $F$ 在线段 $BC$ 上）",
        "则 $AF=AB\\sin 20^\\circ<8\\sin 30^\\circ=4$，$BF=AB\\cos 20^\\circ>8\\cos 30^\\circ=4\\sqrt{3}=\\sqrt{48}>6$",
        "$\\therefore CF=BC-BF<8-6=2$",
        "$\\therefore AC=\\sqrt{AF^2+CF^2}<\\sqrt{4^2+2^2}=\\sqrt{20}<\\sqrt{36}=6$（勾股定理），与已知 $AC=6$ 矛盾，故 $BC$ 不可能是 $8$",
        "$\\therefore$ 选项 C 的阴影三角形与 $\\triangle ABC$ 不相似，选 C"
      ],
      "why": "学生容易把 $BC$ 错看成 $AB=8$，认为 $3:6=4:8$；实际上 $8$ 是 $AB$ 的长，不是 $BC$ 的长。"
    }
  ],
  "crux": 3,
  "end": [
    3,
    "选 C"
  ],
  "options": [
    {
      "key": "A",
      "correct": false,
      "reason": "阴影三角形与 $\\triangle ABC$ 共用 $\\angle B$，且有一个 $80^\\circ$ 的角等于 $\\angle A$，由两角分别相等可知与 $\\triangle ABC$ 相似，并非不相似。"
    },
    {
      "key": "B",
      "correct": false,
      "reason": "阴影三角形与 $\\triangle ABC$ 共用 $\\angle C$，且有一个 $80^\\circ$ 的角等于 $\\angle A$，由两角分别相等可知与 $\\triangle ABC$ 相似，并非不相似。"
    },
    {
      "key": "C",
      "correct": true,
      "reason": "阴影三角形与 $\\triangle ABC$ 只共用 $\\angle C$，夹 $\\angle C$ 的两边分别是 $3$ 和 $4$，而原三角形中夹 $\\angle C$ 的另一边 $BC$ 既不等于 $8$ 也不等于 $4.5$，两边不成比例，与 $\\triangle ABC$ 不相似。"
    },
    {
      "key": "D",
      "correct": false,
      "reason": "阴影三角形与 $\\triangle ABC$ 共用 $\\angle A$，夹 $\\angle A$ 的两边长是 $8-5=3$ 和 $6-2=4$，满足 $\\dfrac{3}{6}=\\dfrac{4}{8}=\\dfrac{1}{2}$，由两边成比例且夹角相等可知与 $\\triangle ABC$ 相似，并非不相似。"
    }
  ],
  "pitfalls": [
    "看选项 C 时把 $AB=8$ 错当成 $BC=8$，算出 $\\dfrac{3}{6}=\\dfrac{4}{8}$，误以为 C 相似。",
    "看选项 D 时直接拿图里的 $5$ 和 $2$ 去比 $\\dfrac{5}{8}$ 和 $\\dfrac{2}{6}$，忘了先用 $8-5$、$6-2$ 求阴影三角形的边长，会错选 D。"
  ],
  "summary": "判断剪出的三角形是否相似：先找公共角，再看有没有另一对等角（AA），或者夹这个公共角的两边是否对应成比例（SAS），注意核对已知长度到底属于哪条边。"
},
"9": {
  "answer": "B",
  "knowledge": [
    {
      "name": "反比例函数系数 $k$ 的几何意义",
      "content": "过反比例函数 $y=\\dfrac{k}{x}$（$k\\ne0$）图象上任意一点作坐标轴的垂线，这点、垂足和原点围成的直角三角形面积恒等于 $\\dfrac{1}{2}|k|$。判断三角形面积是否为定值时用。"
    },
    {
      "name": "勾股定理与勾股定理的逆定理",
      "content": "在直角三角形中，两条直角边的平方和等于斜边的平方；反过来，若三角形两条边的平方和等于第三条边的平方，则第三条边所对的角是 $90^\\circ$。判断 $\\angle POQ$ 能否等于 $90^\\circ$ 时用。"
    }
  ],
  "keys": [
    {
      "q": "$x<0$ 时依次取倒数、乘 $2$、取相反数；$x>0$ 时依次取倒数、乘 $4$",
      "src": "题图",
      "m": "据此可以写出两段的函数表达式：$x<0$ 时 $y=-\\dfrac{2}{x}$，$x>0$ 时 $y=\\dfrac{4}{x}$。",
      "at": [
        [
          1,
          "$x<0$ 时，$y=-\\dfrac{2}{x}$"
        ],
        [
          1,
          "$x>0$ 时，$y=\\dfrac{4}{x}$"
        ]
      ]
    },
    {
      "q": "点 $M$ 是 $y$ 轴正半轴上任意一点",
      "m": "设点 $M$ 的坐标为 $(0,m)$，其中 $m$ 可以取任意正数。",
      "at": [
        [
          2,
          "设点 $M(0,m)$（$m>0$）"
        ],
        [
          4,
          "因为点 $M$ 可在 $y$ 轴正半轴任意取"
        ]
      ]
    },
    {
      "q": "过点 $M$ 作 $PQ$ 平行 $x$ 轴交图象于点 $P, Q$",
      "m": "点 $P$、$Q$ 的纵坐标都是 $m$，且 $OM\\perp PQ$，方便求 $PM$、$MQ$ 和面积。",
      "at": [
        [
          2,
          "$\\because PQ\\parallel x$ 轴，点 $M(0,m)$"
        ],
        [
          4,
          "$\\because OM\\perp PQ$"
        ]
      ]
    },
    {
      "goal": true,
      "q": "其中正确结论是",
      "m": "逐条判断①②③④⑤的对错。"
    }
  ],
  "idea": "先按图①的程序框图写出 $x<0$ 和 $x>0$ 两段的函数表达式，判断①③；再设点 $M(0,m)$ 算出 $PM$、$MQ$ 和 $\\triangle OPQ$ 的面积，判断②④；最后用勾股定理的逆定理检验 $\\angle POQ=90^\\circ$ 是否有正数解 $m$。",
  "steps": [
    {
      "title": "由程序框图写出函数表达式，判断①和③",
      "work": [
        "当 $x<0$ 时：输入 $x$，取倒数得 $\\dfrac{1}{x}$，乘 $2$ 得 $\\dfrac{2}{x}$，取相反数得 $y=-\\dfrac{2}{x}$",
        "$\\therefore$ $x<0$ 时，$y=-\\dfrac{2}{x}$，结论①写成 $y=\\dfrac{2}{x}$ 错误",
        "当 $x>0$ 时：输入 $x$，取倒数得 $\\dfrac{1}{x}$，乘 $4$ 得 $y=\\dfrac{4}{x}$",
        "$\\because$ $x>0$ 时，$y=\\dfrac{4}{x}$ 中 $k=4>0$",
        "$\\therefore$ 在第一象限内，$y$ 随 $x$ 的增大而减小，结论③错误"
      ],
      "why": "只有先按流程一步步算出两段表达式，后面的面积、线段比和角度才能计算。"
    },
    {
      "title": "用 $m$ 表示 $PM$ 和 $MQ$，判断④",
      "work": [
        "设点 $M(0,m)$（$m>0$）",
        "$\\because PQ\\parallel x$ 轴，点 $M(0,m)$",
        "$\\therefore$ 点 $P$ 和点 $Q$ 的纵坐标都是 $m$",
        "把 $y=m$ 代入 $y=-\\dfrac{2}{x}$，得 $x_P=-\\dfrac{2}{m}$，则 $PM=0-\\left(-\\dfrac{2}{m}\\right)=\\dfrac{2}{m}$（图中红色线段）",
        "把 $y=m$ 代入 $y=\\dfrac{4}{x}$，得 $x_Q=\\dfrac{4}{m}$，则 $MQ=\\dfrac{4}{m}-0=\\dfrac{4}{m}$（图中蓝色线段）",
        "$\\therefore MQ=\\dfrac{4}{m}=2\\times\\dfrac{2}{m}=2PM$，结论④正确"
      ],
      "why": "点 $P$ 在第二象限，横坐标是负数，线段长 $PM$ 要取横坐标的相反数。"
    },
    {
      "title": "计算 $\\triangle OPQ$ 的面积，判断②",
      "work": [
        "$\\because OM\\perp PQ$（$PQ\\parallel x$ 轴，$y$ 轴垂直于 $x$ 轴）",
        "$S_{\\triangle OPM}=\\dfrac{1}{2}\\cdot PM\\cdot OM=\\dfrac{1}{2}\\cdot\\dfrac{2}{m}\\cdot m=1$（图中红色区域）",
        "$S_{\\triangle OQM}=\\dfrac{1}{2}\\cdot MQ\\cdot OM=\\dfrac{1}{2}\\cdot\\dfrac{4}{m}\\cdot m=2$（图中蓝色区域）",
        "$\\therefore S_{\\triangle OPQ}=S_{\\triangle OPM}+S_{\\triangle OQM}=1+2=3$",
        "$\\therefore \\triangle OPQ$ 的面积始终等于 $3$，是定值，结论②正确"
      ],
      "why": "分母里的 $m$ 和高 $OM=m$ 约掉，面积与点 $M$ 的位置无关。"
    },
    {
      "title": "判断 $\\angle POQ$ 能否等于 $90^\\circ$，判断⑤",
      "work": [
        "$\\because OM\\perp PQ$，在 $\\mathrm{Rt}\\triangle OPM$ 和 $\\mathrm{Rt}\\triangle OQM$ 中",
        "$OP^2=OM^2+PM^2=m^2+\\dfrac{4}{m^2}$，$OQ^2=OM^2+MQ^2=m^2+\\dfrac{16}{m^2}$（勾股定理）",
        "$PQ=PM+MQ=\\dfrac{2}{m}+\\dfrac{4}{m}=\\dfrac{6}{m}$，$PQ^2=\\dfrac{36}{m^2}$",
        "若 $\\angle POQ=90^\\circ$，则 $OP^2+OQ^2=PQ^2$（勾股定理）",
        "$\\left(m^2+\\dfrac{4}{m^2}\\right)+\\left(m^2+\\dfrac{16}{m^2}\\right)=\\dfrac{36}{m^2}$",
        "$2m^2=\\dfrac{16}{m^2}$（移项、合并同类项）",
        "$(m^2)^2=8$（两边同时除以 $2$ 再乘 $m^2$）",
        "$\\because m^2>0$，$\\therefore m^2=\\sqrt{8}=2\\sqrt{2}$（取算术平方根）",
        "因为点 $M$ 可在 $y$ 轴正半轴任意取，存在正数 $m$ 使 $m^2=2\\sqrt{2}$，此时满足 $OP^2+OQ^2=PQ^2$，由勾股定理的逆定理得 $\\angle POQ=90^\\circ$（图中绿色直角）",
        "$\\therefore$ 结论⑤正确，正确结论是②④⑤，选 B"
      ],
      "why": "只要找到一个正数 $m$ 使 $OP^2+OQ^2=PQ^2$，就能确定 $\\angle POQ$ 可以等于 $90^\\circ$。"
    }
  ],
  "crux": 4,
  "end": [
    4,
    "选 B"
  ],
  "options": [
    {
      "key": "A",
      "correct": false,
      "reason": "把结论①错当成正确的。图①左支最后一步是“取相反数”，所以 $x<0$ 时是 $y=-\\dfrac{2}{x}$，不是 $y=\\dfrac{2}{x}$。"
    },
    {
      "key": "B",
      "correct": true,
      "reason": "②④⑤全部成立，①漏了负号、③增减性说反。"
    },
    {
      "key": "C",
      "correct": false,
      "reason": "把结论③错当成正确的。$x>0$ 时 $y=\\dfrac{4}{x}$ 中 $k=4>0$，$y$ 应随 $x$ 的增大而减小。"
    },
    {
      "key": "D",
      "correct": false,
      "reason": "把错误的③选进来了，同时漏掉了正确的④。"
    }
  ],
  "figures": [
    {
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 230.42\"><polygon points=\"182.12,179.33 115.81,85.56 182.12,85.56\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"182.12,179.33 314.74,85.56 182.12,85.56\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"26\" y1=\"179.33\" x2=\"394\" y2=\"179.33\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"182.12\" y1=\"204.42\" x2=\"182.12\" y2=\"26\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M394,179.33 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M182.12,26 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"31.58,138.03 32.48,137.78 33.38,137.53 34.28,137.28 35.18,137.02 36.08,136.76 36.98,136.49 37.89,136.22 38.79,135.95 39.69,135.68 40.59,135.4 41.49,135.12 42.39,134.83 43.29,134.55 44.2,134.25 45.1,133.96 46,133.66 46.9,133.35 47.8,133.04 48.7,132.73 49.6,132.41 50.51,132.09 51.41,131.77 52.31,131.44 53.21,131.1 54.11,130.76 55.01,130.42 55.91,130.07 56.82,129.71 57.72,129.35 58.62,128.99 59.52,128.62 60.42,128.24 61.32,127.86 62.22,127.47 63.13,127.08 64.03,126.68 64.93,126.28 65.83,125.87 66.73,125.45 67.63,125.02 68.53,124.59 69.44,124.16 70.34,123.71 71.24,123.26 72.14,122.8 73.04,122.33 73.94,121.86 74.84,121.37 75.75,120.88 76.65,120.38 77.55,119.87 78.45,119.36 79.35,118.83 80.25,118.3 81.15,117.75 82.05,117.2 82.96,116.63 83.86,116.06 84.76,115.47 85.66,114.87 86.56,114.27 87.46,113.65 88.36,113.01 89.27,112.37 90.17,111.71 91.07,111.04 91.97,110.36 92.87,109.67 93.77,108.95 94.67,108.23 95.58,107.49 96.48,106.73 97.38,105.96 98.28,105.17 99.18,104.37 100.08,103.54 100.98,102.7 101.89,101.84 102.79,100.96 103.69,100.06 104.59,99.14 105.49,98.19 106.39,97.23 107.29,96.24 108.2,95.22 109.1,94.19 110,93.12 110.9,92.03 111.8,90.91 112.7,89.76 113.6,88.58 114.51,87.37 115.41,86.13 116.31,84.86 117.21,83.54 118.11,82.19 119.01,80.81 119.91,79.38 120.82,77.91 121.72,76.4 122.62,74.84 123.52,73.23 124.42,71.57 125.32,69.86 126.22,68.1 127.13,66.27 128.03,64.39 128.93,62.44 129.83,60.43 130.73,58.34 131.63,56.18 132.53,53.94 133.44,51.62 134.34,49.21 135.24,46.71 136.14,44.11 137.04,41.4 137.94,38.59 138.84,35.66 139.75,32.6\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"266.87,32.6 267.89,34.34 268.9,36.03 269.91,37.68 270.92,39.3 271.94,40.88 272.95,42.42 273.96,43.93 274.98,45.41 275.99,46.85 277,48.27 278.01,49.65 279.03,51.01 280.04,52.33 281.05,53.64 282.07,54.91 283.08,56.16 284.09,57.38 285.11,58.58 286.12,59.76 287.13,60.91 288.14,62.04 289.16,63.15 290.17,64.24 291.18,65.31 292.2,66.36 293.21,67.39 294.22,68.4 295.23,69.39 296.25,70.37 297.26,71.33 298.27,72.27 299.29,73.2 300.3,74.11 301.31,75 302.33,75.88 303.34,76.74 304.35,77.59 305.36,78.43 306.38,79.25 307.39,80.06 308.4,80.86 309.42,81.64 310.43,82.41 311.44,83.17 312.45,83.92 313.47,84.66 314.48,85.38 315.49,86.09 316.51,86.8 317.52,87.49 318.53,88.17 319.55,88.84 320.56,89.5 321.57,90.16 322.58,90.8 323.6,91.43 324.61,92.06 325.62,92.67 326.64,93.28 327.65,93.88 328.66,94.47 329.67,95.05 330.69,95.63 331.7,96.2 332.71,96.76 333.73,97.31 334.74,97.85 335.75,98.39 336.76,98.92 337.78,99.44 338.79,99.96 339.8,100.47 340.82,100.97 341.83,101.47 342.84,101.96 343.86,102.44 344.87,102.92 345.88,103.4 346.89,103.86 347.91,104.32 348.92,104.78 349.93,105.23 350.95,105.67 351.96,106.11 352.97,106.55 353.98,106.98 355,107.4 356.01,107.82 357.02,108.23 358.04,108.64 359.05,109.05 360.06,109.45 361.08,109.84 362.09,110.23 363.1,110.62 364.11,111 365.13,111.38 366.14,111.76 367.15,112.13 368.17,112.49 369.18,112.85 370.19,113.21 371.2,113.57 372.22,113.92 373.23,114.26 374.24,114.61 375.26,114.95 376.27,115.28 377.28,115.61 378.29,115.94 379.31,116.27 380.32,116.59 381.33,116.91 382.35,117.23 383.36,117.54 384.37,117.85 385.39,118.15 386.4,118.46 387.41,118.76 388.42,119.05\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"182.12\" y1=\"179.33\" x2=\"115.81\" y2=\"85.56\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"182.12\" y1=\"179.33\" x2=\"314.74\" y2=\"85.56\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"115.81\" y1=\"85.56\" x2=\"182.12\" y2=\"85.56\" stroke=\"#e11d48\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"182.12\" y1=\"85.56\" x2=\"314.74\" y2=\"85.56\" stroke=\"#2563eb\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"390\" y=\"197.33\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"190.12\" y=\"32\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"168.12\" y=\"195.33\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"182.12,94.56 191.12,94.56 191.12,85.56\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"176.35,171.17 184.51,165.39 190.29,173.56\" stroke=\"#16a34a\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"115.81\" cy=\"85.56\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"99.81\" y=\"79.56\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text><circle cx=\"314.74\" cy=\"85.56\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"320.74\" y=\"79.56\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">Q</text><circle cx=\"182.12\" cy=\"85.56\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"188.12\" y=\"77.56\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><text x=\"140.86\" y=\"113.54\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"12\" fill=\"#e11d48\">S<tspan font-size=\"11\" dy=\"4\">1</tspan>=1</text><text x=\"212.79\" y=\"115.21\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"12\" fill=\"#2563eb\">S<tspan font-size=\"11\" dy=\"4\">2</tspan>=2</text></svg>",
      "caption": "当 $m^2=2\\sqrt{2}$ 时，$\\angle POQ=90^\\circ$，且始终有 $MQ=2PM$、$S_{\\triangle OPQ}=3$",
      "legend": [
        {
          "color": "#e11d48",
          "style": "fill",
          "label": "$\\triangle OPM$ 面积恒为 $S_1=1$，红色线段 $PM=\\dfrac{2}{m}$"
        },
        {
          "color": "#2563eb",
          "style": "fill",
          "label": "$\\triangle OQM$ 面积恒为 $S_2=2$，蓝色线段 $MQ=\\dfrac{4}{m}=2PM$"
        },
        {
          "color": "#16a34a",
          "style": "mark",
          "label": "当 $m^2=2\\sqrt{2}$ 时，$\\angle POQ=90^\\circ$"
        }
      ]
    }
  ],
  "pitfalls": [
    "看图①左支时漏掉最下面的“取相反数”一步，错把①判成正确，会错选 A。",
    "认为 $m^2=2\\sqrt{2}$ 含根号不是有理数就以为⑤不成立。坐标轴上的点可以取无理数坐标，只要存在正实数 $m$ 即可。"
  ],
  "summary": "双支反比例函数综合题：先写出每支的表达式，再设动点坐标表示线段长和面积，判断直角就用勾股定理的逆定理检验方程有无正解。"
},
"10": {
  "answer": "D",
  "knowledge": [
    {
      "name": "正方形的对角线性质",
      "content": "正方形的对角线平分一组对角（与边夹角为 $45^\\circ$），且对角线长度等于边长的 $\\sqrt{2}$ 倍。两个正方形共顶点时，常由此得到相等的 $45^\\circ$ 角和相等的边比。"
    },
    {
      "name": "两边成比例且夹角相等的两个三角形相似",
      "content": "两组对应边的比相等且夹角相等的两个三角形相似。两个正方形共顶点 $B$ 时，常用对角线与边的比都是 $\\sqrt{2}$ 证手拉手相似。"
    },
    {
      "name": "两角分别相等的两个三角形相似",
      "content": "有公共角且另有一组 $45^\\circ$ 角相等的两个三角形相似，常用来证明形如“一条线段的平方等于另两条线段之积”的等式。"
    }
  ],
  "keys": [
    {
      "q": "正方形 $ABCD$",
      "m": "对角线 $BD$ 满足 $\\angle ABD=\\angle BDC=45^\\circ$，且 $\\dfrac{AB}{BD}=\\dfrac{1}{\\sqrt{2}}$。",
      "at": [
        [
          1,
          "$\\because BD$ 是正方形 $ABCD$ 的对角线"
        ],
        [
          2,
          "$\\dfrac{AB}{BD}=\\dfrac{1}{\\sqrt{2}}$"
        ]
      ]
    },
    {
      "q": "以 $BE$ 为对角线作正方形 $BGEF$",
      "m": "对角线 $BE$ 满足 $\\angle FBE=\\angle BEF=45^\\circ$，且 $\\dfrac{BF}{BE}=\\dfrac{1}{\\sqrt{2}}$，$BE^2=2BG^2$。",
      "at": [
        [
          1,
          "$\\because BE$ 是正方形 $BGEF$ 的对角线"
        ],
        [
          2,
          "$\\dfrac{BF}{BE}=\\dfrac{1}{\\sqrt{2}}$"
        ],
        [
          4,
          "$\\therefore BE^2=BG^2+GE^2=2BG^2$"
        ]
      ]
    },
    {
      "q": "边 $EF$ 与正方形 $ABCD$ 的对角线 $BD$ 相交于点 $H$",
      "m": "点 $H$ 在 $BD$ 和 $EF$ 上，从而 $\\triangle BHE$ 与 $\\triangle BED$ 共用 $\\angle EBD$ 且 $\\angle BEH=\\angle BDE=45^\\circ$。",
      "at": [
        [
          4,
          "$\\because$ 点 $H$ 在 $BD$ 上，点 $H$ 在 $EF$ 上"
        ]
      ]
    },
    {
      "goal": true,
      "q": "其中正确的有",
      "m": "逐条证明①②③④，数出正确的个数。"
    }
  ],
  "idea": "先由两个正方形的对角线都得到 $45^\\circ$ 角和 $1:\\sqrt{2}$ 的边比，依次推出①和②；再由②的对应角相等推出③；最后用公共角和 $45^\\circ$ 角证 $\\triangle BHE\\sim\\triangle BED$ 推出④。",
  "steps": [
    {
      "title": "利用两个 $45^\\circ$ 角，判断①",
      "work": [
        "$\\because BD$ 是正方形 $ABCD$ 的对角线，$\\therefore\\angle ABD=45^\\circ$（正方形的对角线平分一组对角）",
        "$\\because BE$ 是正方形 $BGEF$ 的对角线，$\\therefore\\angle FBE=45^\\circ$（正方形的对角线平分一组对角）",
        "$\\therefore\\angle ABD=\\angle FBE$（等量代换）",
        "$\\therefore\\angle ABD-\\angle FBD=\\angle FBE-\\angle FBD$（两边同时减去公共角 $\\angle FBD$）",
        "即 $\\angle ABF=\\angle DBE$（图中两个绿色角），结论①正确"
      ],
      "why": "两个 $45^\\circ$ 角有重叠部分 $\\angle FBD$，同时减去重叠角就得到相等的两个角。"
    },
    {
      "title": "证 $\\triangle ABF\\sim\\triangle DBE$，判断②",
      "work": [
        "在正方形 $ABCD$ 中，$\\angle BAD=90^\\circ$，$AB=AD$，$\\therefore BD=\\sqrt{AB^2+AD^2}=\\sqrt{2}AB$（勾股定理），即 $\\dfrac{AB}{BD}=\\dfrac{1}{\\sqrt{2}}$",
        "在正方形 $BGEF$ 中，$\\angle BFE=90^\\circ$，$BF=EF$，$\\therefore BE=\\sqrt{BF^2+EF^2}=\\sqrt{2}BF$（勾股定理），即 $\\dfrac{BF}{BE}=\\dfrac{1}{\\sqrt{2}}$",
        "$\\therefore\\dfrac{AB}{BD}=\\dfrac{BF}{BE}$（等量代换）",
        "又 $\\because\\angle ABF=\\angle DBE$（第 1 步已证）",
        "$\\therefore\\triangle ABF\\sim\\triangle DBE$（两边成比例且夹角相等的两个三角形相似，图中红色区域与蓝色区域），结论②正确"
      ],
      "why": "两个正方形共用顶点 $B$，边与对角线的比都是 $1:\\sqrt{2}$，配合第 1 步的夹角相等正好构成 SAS 相似。"
    },
    {
      "title": "延长 $AF$ 交 $BD$ 于点 $M$，判断③",
      "work": [
        "延长 $AF$ 交 $BD$ 于点 $M$（图中红色虚线）",
        "$\\because\\triangle ABF\\sim\\triangle DBE$（第 2 步已证）",
        "$\\therefore\\angle BAF=\\angle BDE$（相似三角形的对应角相等）",
        "$\\because$ 点 $E$ 在边 $CD$ 上，$BD$ 是正方形 $ABCD$ 的对角线，$\\therefore\\angle BDE=\\angle BDC=45^\\circ$（正方形的对角线平分一组对角）",
        "$\\therefore\\angle BAM=\\angle BAF=45^\\circ$（等量代换）",
        "在 $\\triangle ABM$ 中，$\\angle ABM=\\angle ABD=45^\\circ$",
        "$\\therefore\\angle AMB=180^\\circ-\\angle BAM-\\angle ABM=180^\\circ-45^\\circ-45^\\circ=90^\\circ$（三角形内角和等于 $180^\\circ$）",
        "$\\therefore AF\\perp BD$（图中红色直角），结论③正确"
      ],
      "why": "要证两条线段互相垂直，延长 $AF$ 与 $BD$ 相交于点 $M$，在 $\\triangle ABM$ 里算出交角为 $90^\\circ$ 即可。"
    },
    {
      "title": "证 $\\triangle BHE\\sim\\triangle BED$，判断④",
      "work": [
        "$\\because$ 点 $H$ 在 $BD$ 上，点 $H$ 在 $EF$ 上",
        "$\\therefore\\angle HBE=\\angle EBD$（公共角），$\\angle BEH=\\angle BEF=45^\\circ$（正方形 $BGEF$ 的对角线平分一组对角）",
        "$\\because\\angle BDE=45^\\circ$（第 3 步已得），$\\therefore\\angle BEH=\\angle BDE$",
        "$\\therefore\\triangle BHE\\sim\\triangle BED$（两角分别相等的两个三角形相似）",
        "$\\therefore\\dfrac{BH}{BE}=\\dfrac{BE}{BD}$（相似三角形的对应边成比例）",
        "$\\therefore BE^2=BH\\cdot BD$（交叉相乘）",
        "在正方形 $BGEF$ 中，$\\angle G=90^\\circ$，$BG=GE$，$\\therefore BE^2=BG^2+GE^2=2BG^2$（勾股定理）",
        "$\\therefore 2BG^2=BH\\cdot BD$（等量代换），结论④正确",
        "综上，①②③④全部正确，共 $4$ 个，选 D"
      ],
      "why": "看到等积式 $2BG^2=BH\\cdot BD$，先用正方形把 $2BG^2$ 换成 $BE^2$，等式就变成 $BE^2=BH\\cdot BD$，立刻指向公共边 $BE$ 的子母相似 $\\triangle BHE\\sim\\triangle BED$。"
    }
  ],
  "crux": 4,
  "end": [
    4,
    "选 D"
  ],
  "options": [
    {
      "key": "A",
      "correct": false,
      "reason": "只判断出 $1$ 个正确，漏掉了另外 $3$ 个正确结论。"
    },
    {
      "key": "B",
      "correct": false,
      "reason": "只判断出①②正确，没有继续利用相似的对应角证出③，也没有通过子母相似证出④。"
    },
    {
      "key": "C",
      "correct": false,
      "reason": "漏掉了④（没有把 $2BG^2$ 转化成对角线的平方 $BE^2$），四个结论其实全部正确。"
    },
    {
      "key": "D",
      "correct": true,
      "reason": "①②③④都能由正方形的对角线性质和相似三角形严格证明，共 $4$ 个正确。"
    }
  ],
  "figures": [
    {
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 354.71\"><polygon points=\"55.68,299.03 293.1,299.03 123.94,230.77\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"55.68,61.61 293.1,299.03 192.19,61.61\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"55.68,299.03 293.1,299.03 293.1,61.61 55.68,61.61\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"293.1\" y1=\"299.03\" x2=\"55.68\" y2=\"61.61\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"293.1\" y1=\"299.03\" x2=\"192.19\" y2=\"61.61\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"293.1,299.03 361.35,129.87 192.19,61.61 123.94,230.77\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"55.68\" y1=\"299.03\" x2=\"123.94\" y2=\"230.77\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"123.94\" y1=\"230.77\" x2=\"174.39\" y2=\"180.32\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"168.02,186.69 174.39,193.05 180.75,186.69\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M271.1,299.03 A22,22 0 0,1 272.7,290.8\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M274.71,280.65 A26,26 0 0,1 282.93,275.1\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"55.68\" cy=\"299.03\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"40.68\" y=\"313.03\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"293.1\" cy=\"299.03\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"299.1\" y=\"313.03\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"293.1\" cy=\"61.61\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"299.1\" y=\"55.61\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"55.68\" cy=\"61.61\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"40.68\" y=\"55.61\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"192.19\" cy=\"61.61\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"187.19\" y=\"53.61\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"123.94\" cy=\"230.77\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"107.94\" y=\"234.77\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"361.35\" cy=\"129.87\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"368.35\" y=\"133.87\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><circle cx=\"152.95\" cy=\"158.88\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"160.95\" y=\"153.88\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">H</text><circle cx=\"174.39\" cy=\"180.32\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"182.39\" y=\"174.32\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">M</text></svg>",
      "caption": "延长 $AF$ 交 $BD$ 于点 $M$，通过 $\\triangle ABF\\sim\\triangle DBE$ 证垂直",
      "legend": [
        {
          "color": "#e11d48",
          "style": "fill",
          "label": "$\\triangle ABF$；红色虚线为 $AF$ 延长至 $BD$ 上的交点 $M$，$\\angle AMB=90^\\circ$"
        },
        {
          "color": "#2563eb",
          "style": "fill",
          "label": "$\\triangle DBE$，与 $\\triangle ABF$ 相似"
        },
        {
          "color": "#16a34a",
          "style": "mark",
          "label": "相等的角：$\\angle ABF=\\angle DBE$"
        }
      ]
    }
  ],
  "pitfalls": [
    "写第 4 步相似时把顶点顺序写错（如把 $\\triangle BHE$ 和 $\\triangle BDE$ 对应错），会导致比例式写反。要按等角对齐：$B$ 对 $B$，$E$（$45^\\circ$）对 $D$（$45^\\circ$），所以 $\\triangle BHE\\sim\\triangle BED$。"
  ],
  "summary": "共顶点的两个正方形综合题：善用 $45^\\circ$ 对角线角与 $1:\\sqrt{2}$ 边比构造手拉手相似，遇到 $2BG^2$ 立刻换算成对角线平方 $BE^2$ 再找子母相似。"
},
"11": {
  "answer": "$2$",
  "knowledge": [
    {
      "name": "反比例函数图象上点的坐标特征",
      "content": "点 $(x,y)$ 在反比例函数 $y=\\dfrac{k}{x}$ 的图象上，则横、纵坐标的积满足 $xy=k$。已知点在图象上求其中一个坐标时用。"
    }
  ],
  "keys": [
    {
      "q": "$y=-\\frac{6}{x}$",
      "m": "反比例函数图象上任意一点的横、纵坐标之积等于 $-6$。",
      "at": [
        [
          1,
          "$-3=-\\dfrac{6}{a}$"
        ]
      ]
    },
    {
      "q": "经过点 $(a, -3)$",
      "m": "把 $x=a$，$y=-3$ 代入表达式即可列出关于 $a$ 的方程。",
      "at": [
        [
          1,
          "把 $x=a$，$y=-3$ 代入 $y=-\\dfrac{6}{x}$"
        ]
      ]
    },
    {
      "goal": true,
      "q": "$a=$",
      "m": "解出 $a$ 的值。"
    }
  ],
  "idea": "把点 $(a,-3)$ 的横、纵坐标直接代入反比例函数表达式求出 $a$。",
  "steps": [
    {
      "title": "代入点的坐标求 $a$",
      "work": [
        "把 $x=a$，$y=-3$ 代入 $y=-\\dfrac{6}{x}$，得 $-3=-\\dfrac{6}{a}$",
        "$-3a=-6$（两边同时乘 $a$）",
        "$a=2$（两边同时除以 $-3$）"
      ],
      "why": "点在函数图象上，点的坐标就一定满足函数表达式。"
    }
  ],
  "end": [
    1,
    "$a=2$"
  ],
  "check": "检验 $x=2$ 时，$y=-\\dfrac{6}{2}=-3$，正好是点 $(2,-3)$，正确。",
  "pitfalls": [
    "除以 $-3$ 时忘记负负得正，错填成 $-2$。"
  ],
  "summary": "点在反比例函数 $y=\\dfrac{k}{x}$ 上，直接用 $xy=k$ 列方程求未知坐标。"
},
"12": {
  "answer": "$2$",
  "knowledge": [
    {
      "name": "坡度（坡比）",
      "content": "坡面的铅直高度 $h$ 与水平宽度 $l$ 的比叫做坡度，记作 $i=h:l$。遇到坡度问题，把斜坡画成直角三角形，设铅直高度和水平宽度后用勾股定理求解。"
    },
    {
      "name": "勾股定理",
      "content": "直角三角形中，两条直角边的平方和等于斜边的平方。已知斜坡长和两直角边的比求高度时用。"
    }
  ],
  "keys": [
    {
      "q": "坡度 $i=1:2$",
      "m": "铅直高度与水平宽度的比是 $1:2$，设铅直高度为 $x$，水平宽度就是 $2x$。",
      "at": [
        [
          1,
          "设小球距离地面的高度为 $x$（$x>0$），由坡度 $i=1:2$ 得水平前进距离为 $2x$"
        ]
      ]
    },
    {
      "q": "坡面向上前进了 $2\\sqrt{5}$",
      "m": "沿着坡面前进的距离 $2\\sqrt{5}$ 是直角三角形的斜边，不是水平宽度。",
      "at": [
        [
          1,
          "$x^2+(2x)^2=(2\\sqrt{5})^2$"
        ]
      ]
    },
    {
      "goal": true,
      "q": "小球距离地面的高度",
      "m": "求出铅直高度 $x$。"
    }
  ],
  "idea": "把斜坡看作直角三角形，由坡度 $1:2$ 设铅直高度为 $x$、水平宽度为 $2x$，用勾股定理列出方程求 $x$。",
  "steps": [
    {
      "title": "设高度，用勾股定理列方程求解",
      "work": [
        "设小球距离地面的高度为 $x$（$x>0$），由坡度 $i=1:2$ 得水平前进距离为 $2x$",
        "由坡面、铅直高度和水平距离围成的直角三角形中，小球沿坡面前进的距离 $2\\sqrt{5}$ 是斜边",
        "$x^2+(2x)^2=(2\\sqrt{5})^2$（勾股定理）",
        "$x^2+4x^2=20$（分别计算平方）",
        "$5x^2=20$（合并同类项）",
        "$x^2=4$（两边同时除以 $5$）",
        "$x=2$（$x>0$，取正数）"
      ],
      "why": "坡度给出的是两条直角边的比，坡面长是斜边，三边正好满足勾股定理。"
    }
  ],
  "end": [
    1,
    "$x=2$"
  ],
  "check": "高度是 $2$ 时，水平宽度是 $2\\times2=4$，斜坡长为 $\\sqrt{2^2+4^2}=\\sqrt{20}=2\\sqrt{5}$，与题目一致，正确。",
  "pitfalls": [
    "把坡面长 $2\\sqrt{5}$ 误当成水平宽度，错算成 $2\\sqrt{5}\\div2=\\sqrt{5}$。",
    "算 $(2x)^2$ 时漏把 $2$ 平方，写成 $x^2+2x^2=20$。"
  ],
  "summary": "坡度问题：设铅直高度和水平宽度为两直角边，沿坡面走的距离是斜边，再用勾股定理求边长。"
},
"13": {
  "answer": "$4:25$",
  "knowledge": [
    {
      "name": "相似三角形面积的比等于相似比的平方",
      "content": "两个三角形相似，对应边的比（相似比）为 $m:n$ 时，面积的比为 $m^2:n^2$。求相似三角形面积之比时用。"
    }
  ],
  "keys": [
    {
      "q": "$\\triangle ADE\\sim\\triangle ABC$",
      "m": "按顶点顺序，$AD$ 与 $AB$ 是对应边，面积之比等于 $\\left(\\dfrac{AD}{AB}\\right)^2$。",
      "at": [
        [
          2,
          "$\\because\\triangle ADE\\sim\\triangle ABC$"
        ]
      ]
    },
    {
      "q": "$AD:DB=2:3$",
      "m": "$DB$ 不是 $\\triangle ABC$ 的边，要先算 $AD:AB=2:(2+3)=2:5$。",
      "at": [
        [
          1,
          "$\\because AD:DB=2:3$"
        ]
      ]
    },
    {
      "goal": true,
      "q": "$S_{\\triangle ADE}:S_{\\triangle ABC}=$",
      "m": "算出相似比后再平方。"
    }
  ],
  "idea": "先由 $AD:DB=2:3$ 算出对应边 $AD$ 与 $AB$ 的比，再平方得到面积之比。",
  "steps": [
    {
      "title": "求相似比 $AD:AB$",
      "work": [
        "$\\because AD:DB=2:3$",
        "设 $AD=2k$（$k>0$），则 $DB=3k$",
        "$\\because$ 题图中点 $D$ 在线段 $AB$ 上",
        "$\\therefore AB=AD+DB=2k+3k=5k$",
        "$\\therefore\\dfrac{AD}{AB}=\\dfrac{2k}{5k}=\\dfrac{2}{5}$"
      ],
      "why": "$\\triangle ABC$ 的边是整条 $AB$，不是局部线段 $DB$，必须先把 $AD$ 和 $DB$ 加起来。"
    },
    {
      "title": "平方求面积比",
      "work": [
        "$\\because\\triangle ADE\\sim\\triangle ABC$",
        "$\\therefore\\dfrac{S_{\\triangle ADE}}{S_{\\triangle ABC}}=\\left(\\dfrac{AD}{AB}\\right)^2=\\left(\\dfrac{2}{5}\\right)^2=\\dfrac{4}{25}$（相似三角形面积的比等于相似比的平方）",
        "即 $S_{\\triangle ADE}:S_{\\triangle ABC}=4:25$"
      ],
      "why": "相似比是 $2:5$，面积比要对分子和分母同时平方。"
    }
  ],
  "crux": 1,
  "end": [
    2,
    "即 $S_{\\triangle ADE}:S_{\\triangle ABC}=4:25$"
  ],
  "pitfalls": [
    "直接把 $AD:DB=2:3$ 当成相似比，平方错填成 $4:9$。",
    "算出相似比 $2:5$ 后忘记平方，错填成 $2:5$。"
  ],
  "summary": "已知线段分段比求相似三角形面积比：先由分段比算出对应整边的相似比，再平方。"
},
"14": {
  "answer": "$\\sqrt{5}$",
  "knowledge": [
    {
      "name": "同角的余角相等",
      "content": "如果两个角都与同一个角互余（和为 $90^\\circ$），那么这两个角相等。矩形中出现对角线的垂线时，常用同角的余角相等来转移角。"
    },
    {
      "name": "锐角的正切与勾股定理",
      "content": "在直角三角形中，$\\tan\\alpha=\\dfrac{\\text{对边}}{\\text{邻边}}$；知道两条直角边后，用勾股定理求斜边。"
    }
  ],
  "keys": [
    {
      "q": "矩形 $ABCD$",
      "m": "矩形的四个角都是直角，所以 $\\angle BAD=90^\\circ$，$\\angle BAC$ 与 $\\angle EAF$ 互余。",
      "at": [
        [
          1,
          "$\\because$ 四边形 $ABCD$ 是矩形"
        ]
      ]
    },
    {
      "q": "$EF\\perp AC$ 于点 $F$",
      "m": "$\\angle AFE=90^\\circ$，所以 $\\triangle AFE$ 是直角三角形，且 $\\angle AEF$ 也与 $\\angle EAF$ 互余。",
      "at": [
        [
          1,
          "$\\because EF\\perp AC$"
        ]
      ]
    },
    {
      "q": "$\\tan\\angle BAC=2$",
      "m": "把 $\\angle BAC$ 转移到 $\\mathrm{Rt}\\triangle AFE$ 中的 $\\angle AEF$，得到 $\\tan\\angle AEF=2$。",
      "at": [
        [
          2,
          "$\\therefore\\tan\\angle AEF=\\tan\\angle BAC=2$"
        ]
      ]
    },
    {
      "q": "$EF=1$",
      "m": "在 $\\mathrm{Rt}\\triangle AFE$ 中代入 $EF=1$ 即可求出 $AF$，再求 $AE$。",
      "at": [
        [
          2,
          "$\\therefore AF=2EF=2\\times1=2$"
        ]
      ]
    },
    {
      "goal": true,
      "q": "$AE$ 的长",
      "m": "$AE$ 是 $\\mathrm{Rt}\\triangle AFE$ 的斜边。"
    }
  ],
  "idea": "先利用同角的余角相等证明 $\\angle AEF=\\angle BAC$，再在 $\\mathrm{Rt}\\triangle AFE$ 中由正切值求出 $AF$，最后用勾股定理求 $AE$。",
  "steps": [
    {
      "title": "证明 $\\angle AEF=\\angle BAC$",
      "work": [
        "$\\because$ 四边形 $ABCD$ 是矩形",
        "$\\therefore\\angle BAD=90^\\circ$（矩形的四个角都是直角）",
        "$\\therefore\\angle BAC+\\angle EAF=90^\\circ$（角的和差关系）",
        "$\\because EF\\perp AC$",
        "$\\therefore\\angle AFE=90^\\circ$（垂直的定义）",
        "$\\therefore\\angle AEF+\\angle EAF=90^\\circ$（直角三角形的两个锐角互余）",
        "$\\therefore\\angle AEF=\\angle BAC$（同角的余角相等）"
      ],
      "why": "已知的正切值在 $\\angle BAC$ 上，而已知边长 $EF$ 和所求边 $AE$ 都在 $\\mathrm{Rt}\\triangle AFE$ 里，所以把角转移进 $\\mathrm{Rt}\\triangle AFE$。"
    },
    {
      "title": "在 $\\mathrm{Rt}\\triangle AFE$ 中求 $AF$ 和 $AE$",
      "work": [
        "$\\because\\angle AEF=\\angle BAC$，$\\tan\\angle BAC=2$",
        "$\\therefore\\tan\\angle AEF=\\tan\\angle BAC=2$（等角的正切值相等）",
        "在 $\\mathrm{Rt}\\triangle AFE$ 中，$\\angle AFE=90^\\circ$，$\\tan\\angle AEF=\\dfrac{AF}{EF}=2$",
        "$\\because EF=1$，$\\therefore AF=2EF=2\\times1=2$",
        "$\\therefore AE=\\sqrt{AF^2+EF^2}=\\sqrt{2^2+1^2}=\\sqrt{5}$（勾股定理）"
      ],
      "why": "$\\angle AEF$ 的对边是 $AF$，邻边是 $EF$，由正切立刻求出另一条直角边 $AF$。"
    }
  ],
  "crux": 1,
  "end": [
    2,
    "$\\therefore AE=\\sqrt{AF^2+EF^2}=\\sqrt{2^2+1^2}=\\sqrt{5}$"
  ],
  "check": "用相似再验一遍：由 $\\angle AFE=\\angle B=90^\\circ$ 和 $\\angle AEF=\\angle BAC$ 得 $\\triangle AFE\\sim\\triangle CBA$，所以 $\\dfrac{AF}{EF}=\\dfrac{CB}{AB}=\\tan\\angle BAC=2$，由 $EF=1$ 得 $AF=2$，$AE=\\sqrt{2^2+1^2}=\\sqrt{5}$，一致。",
  "pitfalls": [
    "把 $\\angle EAF$ 错当成等于 $\\angle BAC$，导致把 $\\dfrac{EF}{AF}$ 算成 $2$、$AF=\\dfrac{1}{2}$，错填成 $\\dfrac{\\sqrt{5}}{2}$。"
  ],
  "summary": "矩形里出现对角线的垂线：先用“同角的余角相等”找到相等的锐角，再在含已知边的直角三角形里用三角函数和勾股定理求解。"
},
"15": {
  "answer": "$-6$",
  "knowledge": [
    {
      "name": "反比例函数图象上点的坐标关系",
      "content": "反比例函数 $y=\\dfrac{k}{x}$ 图象上所有点的横、纵坐标之积都等于 $k$。当同一支曲线上出现多个点时，设其中一个点的坐标，就能用 $k$ 表示其他点的坐标。"
    },
    {
      "name": "钝角三角形的面积公式",
      "content": "三角形的面积等于底乘这条底上的高再除以 $2$。当高落在底边的延长线上时，同样用 $\\dfrac{1}{2}\\times\\text{底}\\times\\text{高}$ 计算。"
    }
  ],
  "keys": [
    {
      "q": "函数图象位于第二象限",
      "src": "题图",
      "m": "第二象限的点横坐标小于 $0$、纵坐标大于 $0$，所以 $k<0$，最终结果一定是负数。",
      "at": [
        [
          1,
          "设点 $E(a,b)$，其中 $a<0$，$b>0$"
        ],
        [
          2,
          "$BC=x_C-x_B=\\dfrac{1}{3}a-a=-\\dfrac{2}{3}a$"
        ]
      ]
    },
    {
      "q": "$\\angle B=90^\\circ$，边 $BC\\perp y$ 轴，边 $AB\\perp x$ 轴",
      "m": "点 $A$、$E$、$B$ 横坐标相同，点 $B$、$C$ 纵坐标相同，且 $BC\\perp AB$，说明 $BC$ 是 $\\triangle ACE$ 边 $AE$ 上的高。",
      "at": [
        [
          1,
          "$\\because AB\\perp x$ 轴，$BC\\perp y$ 轴"
        ],
        [
          2,
          "$\\because\\angle B=90^\\circ$，$BC\\perp AB$"
        ]
      ]
    },
    {
      "q": "$AE:BE=1:2$",
      "m": "点 $B$ 到 $x$ 轴的距离 $AB$ 是 $AE$ 的 $3$ 倍，即点 $B$ 的纵坐标是点 $E$ 纵坐标的 $3$ 倍。",
      "at": [
        [
          1,
          "$\\because AE:BE=1:2$"
        ]
      ]
    },
    {
      "q": "$S_{\\triangle ACE}=2$",
      "m": "用 $a$、$b$ 表示出 $\\triangle ACE$ 的面积并令面积等于 $2$，即可直接求出 $k=ab$。",
      "at": [
        [
          2,
          "$\\because S_{\\triangle ACE}=2$"
        ]
      ]
    },
    {
      "goal": true,
      "q": "$k$ 的值",
      "m": "求出 $k=ab$，注意符号为负。"
    }
  ],
  "idea": "设点 $E(a,b)$，利用垂直关系和 $AE:BE=1:2$ 依次写出点 $B$、点 $C$ 的坐标，算出底 $AE$ 和高 $BC$，代入 $\\triangle ACE$ 的面积等于 $2$ 求出 $k=ab$。",
  "steps": [
    {
      "title": "设点 $E$ 的坐标，表示点 $B$ 和点 $C$ 的坐标",
      "work": [
        "设点 $E(a,b)$，其中 $a<0$，$b>0$（点 $E$ 在第二象限）",
        "$\\because$ 点 $E$ 在反比例函数 $y=\\dfrac{k}{x}$ 的图象上，$\\therefore k=ab$（反比例函数图象上点的横、纵坐标之积等于 $k$）",
        "$\\because AB\\perp x$ 轴，$BC\\perp y$ 轴，且题图中点 $A$ 在 $x$ 轴上",
        "$\\therefore$ 点 $A$ 的坐标为 $(a,0)$，$AE=b$（图中红色线段）",
        "$\\because AE:BE=1:2$，$\\therefore BE=2b$，$AB=AE+BE=3b$",
        "$\\therefore$ 点 $B$ 的坐标为 $(a,3b)$",
        "$\\because BC\\perp y$ 轴，$\\therefore$ 点 $C$ 的纵坐标与点 $B$ 相同，为 $3b$",
        "把 $y=3b$ 代入 $y=\\dfrac{k}{x}=\\dfrac{ab}{x}$，得 $x_C=\\dfrac{ab}{3b}=\\dfrac{1}{3}a$",
        "$\\therefore$ 点 $C$ 的坐标为 $\\left(\\dfrac{1}{3}a,3b\\right)$"
      ],
      "why": "点 $E$ 和点 $C$ 都在同一条双曲线上，横、纵坐标的积都等于 $ab$，纵坐标扩大为 $3$ 倍，横坐标就缩小为原来的 $\\dfrac{1}{3}$。"
    },
    {
      "title": "利用 $\\triangle ACE$ 的面积求 $k$",
      "work": [
        "由 $B(a,3b)$、$C\\left(\\dfrac{1}{3}a,3b\\right)$ 且 $a<0$（点 $C$ 在点 $B$ 的右边），得",
        "$BC=x_C-x_B=\\dfrac{1}{3}a-a=-\\dfrac{2}{3}a$（图中蓝色线段）",
        "$\\because\\angle B=90^\\circ$，$BC\\perp AB$，且点 $E$ 在线段 $AB$ 上",
        "$\\therefore BC$ 是 $\\triangle ACE$ 中边 $AE$ 上的高（高落在底边 $AE$ 的延长线上）",
        "$S_{\\triangle ACE}=\\dfrac{1}{2}\\cdot AE\\cdot BC=\\dfrac{1}{2}\\cdot b\\cdot\\left(-\\dfrac{2}{3}a\\right)=-\\dfrac{1}{3}ab=-\\dfrac{1}{3}k$（图中橙色区域）",
        "$\\because S_{\\triangle ACE}=2$",
        "$\\therefore -\\dfrac{1}{3}k=2$",
        "$\\therefore k=-6$（两边同时乘 $-3$）"
      ],
      "why": "算面积时不需要单独求出 $a$ 和 $b$，只要凑出整体 $ab$ 就能直接换回 $k$。"
    }
  ],
  "crux": 2,
  "end": [
    2,
    "$\\therefore k=-6$"
  ],
  "figures": [
    {
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 390 428.16\"><polygon points=\"113.23,364 244.06,91.42 113.23,273.14\" fill=\"#f59e0b\" fill-opacity=\"0.18\" stroke=\"none\"/><line x1=\"26\" y1=\"364\" x2=\"364\" y2=\"364\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"309.48\" y1=\"402.16\" x2=\"309.48\" y2=\"26\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M364,364 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M309.48,26 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"31.45,299.86 33.05,299.49 34.64,299.12 36.24,298.74 37.84,298.36 39.43,297.97 41.03,297.57 42.63,297.18 44.22,296.78 45.82,296.37 47.42,295.96 49.01,295.54 50.61,295.12 52.21,294.69 53.8,294.26 55.4,293.82 57,293.37 58.59,292.93 60.19,292.47 61.79,292.01 63.38,291.54 64.98,291.07 66.58,290.59 68.17,290.1 69.77,289.61 71.37,289.11 72.96,288.61 74.56,288.09 76.15,287.58 77.75,287.05 79.35,286.52 80.94,285.97 82.54,285.42 84.14,284.87 85.73,284.3 87.33,283.73 88.93,283.15 90.52,282.56 92.12,281.96 93.72,281.36 95.31,280.74 96.91,280.11 98.51,279.48 100.1,278.83 101.7,278.18 103.3,277.52 104.89,276.84 106.49,276.16 108.09,275.46 109.68,274.75 111.28,274.03 112.88,273.3 114.47,272.56 116.07,271.8 117.66,271.04 119.26,270.26 120.86,269.46 122.45,268.66 124.05,267.84 125.65,267 127.24,266.15 128.84,265.29 130.44,264.41 132.03,263.51 133.63,262.6 135.23,261.67 136.82,260.72 138.42,259.76 140.02,258.78 141.61,257.78 143.21,256.76 144.81,255.72 146.4,254.66 148,253.57 149.6,252.47 151.19,251.35 152.79,250.2 154.39,249.03 155.98,247.83 157.58,246.61 159.18,245.36 160.77,244.09 162.37,242.79 163.96,241.46 165.56,240.1 167.16,238.71 168.75,237.29 170.35,235.83 171.95,234.35 173.54,232.82 175.14,231.27 176.74,229.67 178.33,228.03 179.93,226.36 181.53,224.64 183.12,222.88 184.72,221.07 186.32,219.22 187.91,217.32 189.51,215.37 191.11,213.36 192.7,211.3 194.3,209.19 195.9,207.01 197.49,204.77 199.09,202.47 200.69,200.1 202.28,197.66 203.88,195.14 205.47,192.55 207.07,189.88 208.67,187.12 210.26,184.28 211.86,181.34 213.46,178.3 215.05,175.16 216.65,171.91 218.25,168.55 219.84,165.07 221.44,161.46 223.04,157.72 224.63,153.84 226.23,149.81 227.83,145.62 229.42,141.27 231.02,136.74 232.62,132.02 234.21,127.1 235.81,121.96 237.41,116.6 239,111 240.6,105.13 242.2,98.99 243.79,92.55 245.39,85.79 246.99,78.68 248.58,71.2 250.18,63.32 251.77,55 253.37,46.21 254.97,36.9\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"113.23\" y1=\"273.14\" x2=\"113.23\" y2=\"91.42\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"113.23\" y1=\"364\" x2=\"244.06\" y2=\"91.42\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"113.23\" y1=\"273.14\" x2=\"244.06\" y2=\"91.42\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"113.23\" y1=\"364\" x2=\"113.23\" y2=\"273.14\" stroke=\"#e11d48\" stroke-width=\"2.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"113.23\" y1=\"91.42\" x2=\"244.06\" y2=\"91.42\" stroke=\"#2563eb\" stroke-width=\"2.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"360\" y=\"382\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"317.48\" y=\"32\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"295.48\" y=\"380\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"113.23,100.42 122.23,100.42 122.23,91.42\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"113.23\" cy=\"364\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"101.23\" y=\"382\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"113.23\" cy=\"91.42\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"97.23\" y=\"87.42\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"244.06\" cy=\"91.42\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"250.06\" y=\"87.42\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"178.65\" cy=\"227.71\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"185.65\" y=\"237.71\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"113.23\" cy=\"273.14\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"95.23\" y=\"265.14\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text></svg>",
      "caption": "$\\triangle ACE$ 以 $AE$ 为底、以 $BC$ 为高（高在底边 $AE$ 的延长线上）",
      "legend": [
        {
          "color": "#f59e0b",
          "style": "fill",
          "label": "$\\triangle ACE$，面积为 $2$"
        },
        {
          "color": "#e11d48",
          "style": "solid",
          "label": "底边 $AE=b$"
        },
        {
          "color": "#2563eb",
          "style": "solid",
          "label": "高 $BC=-\\dfrac{2}{3}a$，$\\angle B=90^\\circ$"
        }
      ]
    }
  ],
  "check": "取一个具体点检验：令 $a=-6$，$b=1$，则 $k=-6$，$E(-6,1)$，$B(-6,3)$，$C(-2,3)$；此时 $AE=1$，$BE=2$，满足 $AE:BE=1:2$，$BC=-2-(-6)=4$，$S_{\\triangle ACE}=\\dfrac{1}{2}\\times1\\times4=2$，全部符合。",
  "pitfalls": [
    "算线段 $BC$ 长度时没有注意 $a<0$，直接写成 $\\dfrac{2}{3}a$，最后丢掉负号错填成 $6$。",
    "把 $BC$ 误当成底、$AB$ 误当成高，漏看面积给的是 $\\triangle ACE$ 而不是 $\\triangle ABC$。"
  ],
  "summary": "反比例函数求 $k$ 的面积题：设出曲线上一个点的坐标 $(a,b)$，把各边长都用 $a$、$b$ 表示，最后通过面积整体求出 $k=ab$，别忘根据象限检查 $k$ 的正负。"
},
"16": {
  "answer": "$3+2\\sqrt{3}$",
  "knowledge": [
    {
      "name": "实数混合运算常用法则",
      "content": "负数的绝对值等于它的相反数；$a^{-1}=\\dfrac{1}{a}$（$a\\ne0$）；$a^0=1$（$a\\ne0$）；$\\tan 60^\\circ=\\sqrt{3}$；二次根式化简时把被开方数里的完全平方因数开出来。"
    }
  ],
  "keys": [
    {
      "q": "$| -\\sqrt{3} | + \\left(\\frac{1}{2}\\right)^{-1} + (\\pi+1)^0 - \\tan 60^\\circ + \\sqrt{12}$",
      "m": "式子由五项组成，分别涉及绝对值、负整数次幂、零次幂、特殊角正切值和二次根式化简，先把每一项单独化简再加减。",
      "at": [
        [
          1,
          "$|-\\sqrt{3}|=\\sqrt{3}$"
        ],
        [
          1,
          "$\\left(\\dfrac{1}{2}\\right)^{-1}=2$"
        ],
        [
          1,
          "$(\\pi+1)^0=1$"
        ],
        [
          1,
          "$\\tan 60^\\circ=\\sqrt{3}$"
        ],
        [
          1,
          "$\\sqrt{12}=\\sqrt{4\\times3}=2\\sqrt{3}$"
        ]
      ]
    },
    {
      "goal": true,
      "q": "计算",
      "m": "先逐项化简，再把有理数和同类二次根式分别合并。"
    }
  ],
  "idea": "先把式子中的五项分别化简，再合并有理数部分和同类二次根式。",
  "steps": [
    {
      "title": "逐项化简",
      "work": [
        "$|-\\sqrt{3}|=\\sqrt{3}$（负数的绝对值等于它的相反数）",
        "$\\left(\\dfrac{1}{2}\\right)^{-1}=2$（一个非零数的 $-1$ 次幂等于它的倒数）",
        "$(\\pi+1)^0=1$（$\\pi+1\\ne0$，任何非零数的 $0$ 次幂等于 $1$）",
        "$\\tan 60^\\circ=\\sqrt{3}$（特殊角的正切值）",
        "$\\sqrt{12}=\\sqrt{4\\times3}=2\\sqrt{3}$（化简二次根式）"
      ],
      "why": "五项运算互相独立，先分别算出每一项的值，就不容易算乱符号。"
    },
    {
      "title": "代入原式并合并",
      "work": [
        "原式 $=\\sqrt{3}+2+1-\\sqrt{3}+2\\sqrt{3}$",
        "$=(2+1)+(\\sqrt{3}-\\sqrt{3}+2\\sqrt{3})$（把有理数和同类二次根式分别归类）",
        "$=3+2\\sqrt{3}$"
      ],
      "why": "$\\sqrt{3}$ 与 $-\\sqrt{3}$ 恰好抵消，剩下的整数和二次根式不能再合并。"
    }
  ],
  "crux": 1,
  "end": [
    2,
    "$=3+2\\sqrt{3}$"
  ],
  "pitfalls": [
    "把 $\\left(\\dfrac{1}{2}\\right)^{-1}$ 错算成 $-\\dfrac{1}{2}$ 或 $-2$。负指数不是变正负号，而是取倒数。",
    "记混 $\\tan 60^\\circ$ 和 $\\tan 30^\\circ$，把 $\\tan 60^\\circ$ 错写成 $\\dfrac{\\sqrt{3}}{3}$。"
  ],
  "summary": "实数混合计算：先分别算绝对值、负整数次幂、零次幂、特殊角三角函数和二次根式，最后再加减合并。"
},
"17": {
  "answer": "（1）$DE=\\dfrac{35}{8}$；（2）$BC=12$",
  "knowledge": [
    {
      "name": "平行线分线段成比例定理",
      "content": "两条直线被一组平行线所截，所得的对应线段成比例。当 $a\\parallel b\\parallel c$ 时，有 $\\dfrac{AB}{BC}=\\dfrac{DE}{EF}$，也有 $\\dfrac{BC}{AC}=\\dfrac{EF}{DF}$。"
    }
  ],
  "keys": [
    {
      "q": "$a\\parallel b\\parallel c$",
      "m": "三条平行线截直线 $m$、$n$，对应线段的比相等。",
      "at": [
        [
          1,
          "$\\because a\\parallel b\\parallel c$"
        ],
        [
          2,
          "$\\because a\\parallel b\\parallel c$"
        ]
      ]
    },
    {
      "q": "$AB=5$，$BC=8$，$EF=7$",
      "m": "第（1）问四条对应线段已知三条，代入 $\\dfrac{AB}{BC}=\\dfrac{DE}{EF}$ 求 $DE$。",
      "at": [
        [
          1,
          "$\\dfrac{5}{8}=\\dfrac{DE}{7}$"
        ]
      ]
    },
    {
      "q": "$DE:EF=3:4$，$AC=21$",
      "m": "第（2）问由 $DE:EF=3:4$ 得到 $AB:BC=3:4$，再由总长 $AC=AB+BC=21$ 求 $BC$。",
      "at": [
        [
          2,
          "$\\because DE:EF=3:4$"
        ],
        [
          2,
          "$3k+4k=21$"
        ]
      ]
    },
    {
      "goal": true,
      "q": "求 $DE$ 的长",
      "m": "列比例式求出 $DE$。"
    },
    {
      "goal": true,
      "q": "求 $BC$ 的长",
      "m": "求出 $k$ 后算 $4k$。"
    }
  ],
  "idea": "两问都由 $a\\parallel b\\parallel c$ 写出 $\\dfrac{AB}{BC}=\\dfrac{DE}{EF}$：第（1）问直接代入求 $DE$；第（2）问按 $3:4$ 设 $AB=3k$、$BC=4k$，用 $AB+BC=21$ 求出 $k$ 再算 $BC$。",
  "steps": [
    {
      "title": "（1）列比例式求 $DE$",
      "work": [
        "$\\because a\\parallel b\\parallel c$",
        "$\\therefore\\dfrac{AB}{BC}=\\dfrac{DE}{EF}$（两条直线被一组平行线所截，所得的对应线段成比例）",
        "$\\dfrac{5}{8}=\\dfrac{DE}{7}$（代入 $AB=5$，$BC=8$，$EF=7$）",
        "$8DE=35$（交叉相乘）",
        "$DE=\\dfrac{35}{8}$（两边同时除以 $8$）"
      ],
      "why": "$AB$、$DE$ 夹在平行线 $a$、$b$ 之间，$BC$、$EF$ 夹在平行线 $b$、$c$ 之间，它们一一对应。"
    },
    {
      "title": "（2）用设 $k$ 法求 $BC$",
      "work": [
        "$\\because a\\parallel b\\parallel c$",
        "$\\therefore\\dfrac{AB}{BC}=\\dfrac{DE}{EF}$（两条直线被一组平行线所截，所得的对应线段成比例）",
        "$\\because DE:EF=3:4$，$\\therefore AB:BC=3:4$（等量代换）",
        "设 $AB=3k$（$k>0$），则 $BC=4k$",
        "$\\because$ 题图中点 $B$ 在线段 $AC$ 上，$AC=21$",
        "$\\therefore AB+BC=AC$，即 $3k+4k=21$",
        "$7k=21$（合并同类项）",
        "$k=3$（两边同时除以 $7$）",
        "$\\therefore BC=4k=4\\times3=12$"
      ],
      "why": "已知的是整条线段 $AC$，用 $3k$ 和 $4k$ 表示 $AB$ 和 $BC$，相加等于 $21$ 就能立刻算出 $k$。"
    }
  ],
  "crux": 2,
  "end": [
    2,
    "$\\therefore BC=4k=4\\times3=12$"
  ],
  "check": "第（2）问检验：$AB=9$，$BC=12$，则 $AB+BC=21=AC$，且 $AB:BC=9:12=3:4=DE:EF$，正确。",
  "pitfalls": [
    "第（1）问把对应关系写反，写成 $\\dfrac{5}{8}=\\dfrac{7}{DE}$，会错算成 $DE=\\dfrac{56}{5}$。",
    "第（2）问把 $AC=21$ 错当成 $AB=21$，算成 $BC=28$。"
  ],
  "summary": "平行线分线段成比例：先对齐“上比下等于上比下”，已知总长和分段比时设 $k$ 求每一段最不容易出错。"
},
"18": {
  "answer": "（1）作图见图解，顶点坐标为 $A'(1,-1)$，$B'(2,0)$，$C'(2,2)$；（2）$4$，$1$",
  "knowledge": [
    {
      "name": "以原点为位似中心的坐标变化规律",
      "content": "在平面直角坐标系中，以原点 $O$ 为位似中心，新图形与原图形的相似比为 $k$ 时：若两图形在原点同侧，对应点坐标同时乘 $k$；若在原点异侧，对应点坐标同时乘 $-k$。"
    },
    {
      "name": "相似三角形面积的比等于相似比的平方",
      "content": "若两个三角形的相似比为 $1:2$，则面积之比为 $1:4$。算出原三角形面积后可直接求新三角形面积。"
    }
  ],
  "keys": [
    {
      "q": "$A(-2, 2)$，$B(-4, 0)$，$C(-4, -4)$",
      "m": "三个顶点都在 $y$ 轴左侧，且 $B$、$C$ 横坐标都是 $-4$，说明边 $BC$ 平行于 $y$ 轴，方便直接算底和高。",
      "at": [
        [
          1,
          "由 $A(-2,2)$ 得 $A'(1,-1)$"
        ],
        [
          2,
          "点 $B(-4,0)$ 与点 $C(-4,-4)$ 的横坐标都是 $-4$"
        ]
      ]
    },
    {
      "q": "在 $y$ 轴右侧，以 $O$ 为位似中心",
      "m": "原三角形在 $y$ 轴左侧，新三角形在 $y$ 轴右侧，说明两个三角形在原点 $O$ 的异侧，坐标要乘负数。",
      "at": [
        [
          1,
          "$\\because \\triangle ABC$ 在 $y$ 轴左侧，$\\triangle A'B'C'$ 在 $y$ 轴右侧"
        ]
      ]
    },
    {
      "q": "与 $\\triangle ABC$ 的相似比为 $1:2$",
      "m": "新图形缩小为原来的一半，异侧缩小要把每个顶点的横、纵坐标都乘 $-\\dfrac{1}{2}$。",
      "at": [
        [
          1,
          "把原三角形每个顶点的横、纵坐标都乘 $-\\dfrac{1}{2}$"
        ],
        [
          2,
          "相似比为 $1:2$"
        ]
      ]
    },
    {
      "goal": true,
      "q": "画出 $\\triangle A'B'C'$",
      "m": "先算出 $A'$、$B'$、$C'$ 的坐标，再描点顺次连接。"
    },
    {
      "goal": true,
      "q": "$\\triangle ABC$ 面积",
      "m": "以竖直边 $BC$ 为底算面积，再算 $\\triangle A'B'C'$ 的面积。"
    }
  ],
  "idea": "第（1）问先由“在 $y$ 轴右侧”判断为原点异侧位似，把三个顶点的坐标同乘 $-\\dfrac{1}{2}$ 后描点连线；第（2）问以平行于 $y$ 轴的边 $BC$ 为底求 $\\triangle ABC$ 的面积，再由面积比等于相似比的平方求 $\\triangle A'B'C'$ 的面积。",
  "steps": [
    {
      "title": "（1）算对应顶点坐标并画图",
      "work": [
        "$\\because \\triangle ABC$ 在 $y$ 轴左侧，$\\triangle A'B'C'$ 在 $y$ 轴右侧，位似中心为原点 $O$",
        "$\\therefore \\triangle A'B'C'$ 与 $\\triangle ABC$ 在原点 $O$ 的异侧",
        "又 $\\because \\triangle A'B'C'$ 与 $\\triangle ABC$ 的相似比为 $1:2$",
        "$\\therefore$ 把原三角形每个顶点的横、纵坐标都乘 $-\\dfrac{1}{2}$",
        "由 $A(-2,2)$ 得 $A'(1,-1)$（$-2\\times\\left(-\\dfrac{1}{2}\\right)=1$，$2\\times\\left(-\\dfrac{1}{2}\\right)=-1$）",
        "由 $B(-4,0)$ 得 $B'(2,0)$（$-4\\times\\left(-\\dfrac{1}{2}\\right)=2$，$0\\times\\left(-\\dfrac{1}{2}\\right)=0$）",
        "由 $C(-4,-4)$ 得 $C'(2,2)$（$-4\\times\\left(-\\dfrac{1}{2}\\right)=2$，$-4\\times\\left(-\\dfrac{1}{2}\\right)=2$）",
        "在网格中描出 $A'(1,-1)$、$B'(2,0)$、$C'(2,2)$，顺次连接三点，图中红色三角形 $\\triangle A'B'C'$ 即为所求"
      ],
      "why": "先算准三个对应点的坐标再连线，并且检查 $AA'$、$BB'$、$CC'$（图中蓝色虚线）都经过原点 $O$，就不会画偏。"
    },
    {
      "title": "（2）分别求两个三角形的面积",
      "work": [
        "点 $B(-4,0)$ 与点 $C(-4,-4)$ 的横坐标都是 $-4$，所以边 $BC$ 平行于 $y$ 轴",
        "$BC=0-(-4)=4$",
        "点 $A(-2,2)$ 到直线 $BC$（直线 $x=-4$）的距离（即 $BC$ 边上的高）为 $-2-(-4)=2$",
        "$\\therefore S_{\\triangle ABC}=\\dfrac{1}{2}\\times4\\times2=4$",
        "$\\because \\triangle A'B'C'\\sim\\triangle ABC$，相似比为 $1:2$",
        "$\\therefore\\dfrac{S_{\\triangle A'B'C'}}{S_{\\triangle ABC}}=\\left(\\dfrac{1}{2}\\right)^2=\\dfrac{1}{4}$（相似三角形面积的比等于相似比的平方）",
        "$\\therefore S_{\\triangle A'B'C'}=4\\times\\dfrac{1}{4}=1$"
      ],
      "why": "边 $BC$ 竖直在网格线上，直接拿 $BC$ 作底，横坐标之差就是高，不需要再套大长方形。"
    }
  ],
  "crux": 1,
  "end": [
    2,
    "$\\therefore S_{\\triangle A'B'C'}=4\\times\\dfrac{1}{4}=1$"
  ],
  "figures": [
    {
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 400\"><line x1=\"26.0\" y1=\"374.0\" x2=\"26.0\" y2=\"26.0\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"26.0\" y1=\"374.0\" x2=\"374.0\" y2=\"374.0\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"60.8\" y1=\"374.0\" x2=\"60.8\" y2=\"26.0\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"26.0\" y1=\"339.2\" x2=\"374.0\" y2=\"339.2\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"95.6\" y1=\"374.0\" x2=\"95.6\" y2=\"26.0\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"26.0\" y1=\"304.4\" x2=\"374.0\" y2=\"304.4\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"130.4\" y1=\"374.0\" x2=\"130.4\" y2=\"26.0\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"26.0\" y1=\"269.6\" x2=\"374.0\" y2=\"269.6\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"165.2\" y1=\"374.0\" x2=\"165.2\" y2=\"26.0\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"26.0\" y1=\"234.8\" x2=\"374.0\" y2=\"234.8\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"200.0\" y1=\"374.0\" x2=\"200.0\" y2=\"26.0\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"26.0\" y1=\"200.0\" x2=\"374.0\" y2=\"200.0\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"234.8\" y1=\"374.0\" x2=\"234.8\" y2=\"26.0\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"26.0\" y1=\"165.2\" x2=\"374.0\" y2=\"165.2\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"269.6\" y1=\"374.0\" x2=\"269.6\" y2=\"26.0\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"26.0\" y1=\"130.4\" x2=\"374.0\" y2=\"130.4\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"304.4\" y1=\"374.0\" x2=\"304.4\" y2=\"26.0\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"26.0\" y1=\"95.6\" x2=\"374.0\" y2=\"95.6\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"339.2\" y1=\"374.0\" x2=\"339.2\" y2=\"26.0\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"26.0\" y1=\"60.8\" x2=\"374.0\" y2=\"60.8\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"374.0\" y1=\"374.0\" x2=\"374.0\" y2=\"26.0\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><line x1=\"26.0\" y1=\"26.0\" x2=\"374.0\" y2=\"26.0\" stroke=\"#d1d5db\" stroke-width=\"0.8\"/><polygon points=\"234.8,234.8 269.6,200 269.6,130.4\" fill=\"#e11d48\" fill-opacity=\"0.16\" stroke=\"none\"/><line x1=\"26\" y1=\"200\" x2=\"374\" y2=\"200\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"200\" y1=\"374\" x2=\"200\" y2=\"26\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M374,200 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M200,26 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"130.4\" y1=\"130.4\" x2=\"234.8\" y2=\"234.8\" stroke=\"#2563eb\" stroke-width=\"1.5\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"60.8\" y1=\"200\" x2=\"269.6\" y2=\"200\" stroke=\"#2563eb\" stroke-width=\"1.5\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"60.8\" y1=\"339.2\" x2=\"269.6\" y2=\"130.4\" stroke=\"#2563eb\" stroke-width=\"1.5\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"130.4,130.4 60.8,200 60.8,339.2\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"234.8,234.8 269.6,200 269.6,130.4\" stroke=\"#e11d48\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"370\" y=\"218\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"208\" y=\"32\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"174\" y=\"214\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"130.4\" cy=\"130.4\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"126.4\" y=\"122.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"60.8\" cy=\"200\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"45.8\" y=\"194\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"60.8\" cy=\"339.2\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"44.8\" y=\"345.2\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"234.8\" cy=\"234.8\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"239.8\" y=\"249.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">A'</text><circle cx=\"269.6\" cy=\"200\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"276.6\" y=\"214\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">B'</text><circle cx=\"269.6\" cy=\"130.4\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"275.6\" y=\"124.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">C'</text></svg>",
      "caption": "原点异侧位似作图得到 $\\triangle A'B'C'$，对应点连线都经过原点 $O$",
      "legend": [
        {
          "color": "#e11d48",
          "style": "solid",
          "label": "作出的 $\\triangle A'B'C'$，顶点为 $A'(1,-1)$、$B'(2,0)$、$C'(2,2)$"
        },
        {
          "color": "#2563eb",
          "style": "dash",
          "label": "对应点连线 $AA'$、$BB'$、$CC'$，交于位似中心 $O$"
        }
      ]
    }
  ],
  "check": "直接用坐标算 $\\triangle A'B'C'$ 的面积：$B'(2,0)$ 和 $C'(2,2)$ 的纵坐标差 $B'C'=2$，点 $A'(1,-1)$ 到直线 $x=2$ 的距离是 $2-1=1$，所以 $S_{\\triangle A'B'C'}=\\dfrac{1}{2}\\times2\\times1=1$，与相似比平方算出的结果一致。",
  "pitfalls": [
    "把“相似比为 $1:2$”当成放大 $2$ 倍，坐标错乘 $-2$，画出的三角形会超出网格且面积变成 $16$。",
    "第（2）问求 $\\triangle A'B'C'$ 面积时只把 $4$ 除以 $2$ 错填成 $2$，忘了面积比要平方。"
  ],
  "summary": "坐标系原点位似作图：先看同侧还是异侧定正负，再把各顶点坐标同乘位似比；算面积优先找平行于坐标轴的边作底。"
},
"19": {
  "answer": "证明见步骤（证出 $\\triangle ADE\\sim\\triangle ACB$ 即可得 $\\angle AED=\\angle B$）",
  "knowledge": [
    {
      "name": "两边成比例且夹角相等的两个三角形相似",
      "content": "如果两个三角形的两组对应边成比例，并且它们的夹角相等，那么这两个三角形相似。已知两边长度和一个公共角时优先使用。"
    },
    {
      "name": "相似三角形的对应角相等",
      "content": "两个三角形相似时，对应顶点处的角相等。要证两个角相等且它们不在平行线或全等三角形里时，常通过证相似来解决。"
    }
  ],
  "keys": [
    {
      "q": "$AB=7.8$，$AD=3$，$AC=6$，$AE=3.9$",
      "m": "这四条边正好都以点 $A$ 为端点，分别算比值发现 $\\dfrac{AD}{AC}=\\dfrac{AE}{AB}=\\dfrac{1}{2}$。",
      "at": [
        [
          1,
          "$\\therefore\\dfrac{AD}{AC}=\\dfrac{3}{6}=\\dfrac{1}{2}$"
        ],
        [
          1,
          "$\\dfrac{AE}{AB}=\\dfrac{3.9}{7.8}=\\dfrac{1}{2}$"
        ]
      ]
    },
    {
      "q": "$D, E$ 是 $AB, AC$ 上的点",
      "m": "$\\triangle ADE$ 和 $\\triangle ACB$ 共用顶角 $\\angle A$。",
      "at": [
        [
          2,
          "$\\angle DAE=\\angle CAB$（公共角）"
        ]
      ]
    },
    {
      "goal": true,
      "q": "求证：$\\angle AED=\\angle B$",
      "m": "要让 $\\angle AED$ 与 $\\angle B$ 对应，应证 $\\triangle ADE\\sim\\triangle ACB$。"
    }
  ],
  "idea": "先算出夹公共角 $\\angle A$ 的两组边的比，发现比值都是 $\\dfrac{1}{2}$，再由 SAS 证 $\\triangle ADE\\sim\\triangle ACB$，从而得到对应角 $\\angle AED=\\angle B$。",
  "steps": [
    {
      "title": "计算夹 $\\angle A$ 两边的比",
      "work": [
        "$\\because AD=3$，$AC=6$，$AE=3.9$，$AB=7.8$",
        "$\\therefore\\dfrac{AD}{AC}=\\dfrac{3}{6}=\\dfrac{1}{2}$",
        "$\\dfrac{AE}{AB}=\\dfrac{3.9}{7.8}=\\dfrac{1}{2}$",
        "$\\therefore\\dfrac{AD}{AC}=\\dfrac{AE}{AB}$（等量代换）"
      ],
      "why": "如果按同侧配对算 $\\dfrac{AD}{AB}=\\dfrac{3}{7.8}$ 和 $\\dfrac{AE}{AC}=\\dfrac{3.9}{6}$，两个比不相等；交叉配对后正好都等于 $\\dfrac{1}{2}$。"
    },
    {
      "title": "证相似，得出角相等",
      "work": [
        "在 $\\triangle ADE$ 和 $\\triangle ACB$ 中",
        "$\\dfrac{AD}{AC}=\\dfrac{AE}{AB}$（第 1 步已证），$\\angle DAE=\\angle CAB$（公共角）",
        "$\\therefore\\triangle ADE\\sim\\triangle ACB$（两边成比例且夹角相等的两个三角形相似）",
        "$\\therefore\\angle AED=\\angle B$（相似三角形的对应角相等）"
      ],
      "why": "对应顶点是 $A$ 对 $A$、$D$ 对 $C$、$E$ 对 $B$，所以 $\\angle AED$ 与 $\\angle B$ 正好是对应角。"
    }
  ],
  "crux": 1,
  "end": [
    2,
    "$\\therefore\\angle AED=\\angle B$"
  ],
  "pitfalls": [
    "习惯性地算 $\\dfrac{AD}{AB}$ 与 $\\dfrac{AE}{AC}$，发现不相等就卡住。有公共角时，两三角形可以是反方向对应的（$D$ 对应 $C$，$E$ 对应 $B$）。",
    "把相似记成 $\\triangle ADE\\sim\\triangle ABC$，顶点顺序写错会导致扣分。"
  ],
  "summary": "共角三角形证角相等：先分别把短边比短边、长边比长边算出比值，再配公共角用 SAS 证相似。"
},
"20": {
  "answer": "（1）$OB=2\\text{m}$；（2）围墙 $AB$ 的高度为 $\\dfrac{7}{2}\\text{m}$（即 $3.5\\text{m}$）",
  "knowledge": [
    {
      "name": "两角分别相等的两个三角形相似",
      "content": "两个直角三角形若共用一个锐角，则它们相似。测高问题中，围墙与窗户所在墙面都垂直于地面，容易构造出两对相似直角三角形。"
    },
    {
      "name": "用同一未知量列方程",
      "content": "当两个比例式都含有 $AB$ 和 $OB$ 时，把 $AB$ 都用含 $OB$ 的式子表示出来，令两个式子相等就能先求出 $OB$。"
    }
  ],
  "keys": [
    {
      "q": "$OF=5\\text{m}$",
      "m": "大直角三角形 $\\triangle FBA$ 的底边 $BF=OB+OF=OB+5$。",
      "at": [
        [
          2,
          "$BF=OB+OF=OB+5$"
        ]
      ]
    },
    {
      "q": "$OE=0.8\\text{m}$",
      "m": "直角三角形 $\\triangle EBA$ 的底边 $BE=OB+OE=OB+0.8$。",
      "at": [
        [
          1,
          "$BE=OB+OE=OB+0.8$"
        ]
      ]
    },
    {
      "q": "窗高 $CD=1.5\\text{m}$，窗户距地面的高度 $OD=1\\text{m}$",
      "m": "得到 $OD=1$，并且点 $C$ 距地面的高度 $OC=OD+CD=2.5\\text{m}$。",
      "at": [
        [
          1,
          "$\\dfrac{1}{AB}=\\dfrac{0.8}{OB+0.8}$"
        ],
        [
          2,
          "$OC=OD+CD=1+1.5=2.5$"
        ]
      ]
    },
    {
      "goal": true,
      "q": "求 $OB$ 的长",
      "m": "先由两对相似把 $AB$ 用 $OB$ 表示出来，再列方程求 $OB$。"
    },
    {
      "goal": true,
      "q": "求出围墙 $AB$ 的高度",
      "m": "把求出的 $OB$ 代回表达式算出 $AB$。"
    }
  ],
  "idea": "围墙 $AB$ 和工具房墙面 $OC$ 都垂直于地面，利用两条光线分别证出 $\\triangle EOD\\sim\\triangle EBA$ 和 $\\triangle FOC\\sim\\triangle FBA$，两次用 $OB$ 表示 $AB$ 并令这两个式子相等，先求 $OB$，再代回求 $AB$。",
  "steps": [
    {
      "title": "（1）由光线 $ADE$ 证相似，用 $OB$ 表示 $AB$",
      "work": [
        "由题意知围墙和工具房墙面都垂直于地面，即 $AB\\perp BF$，$OC\\perp BF$",
        "$\\therefore\\angle EOD=\\angle EBA=90^\\circ$（垂直的定义）",
        "又 $\\because\\angle OED=\\angle BEA$（公共角）",
        "$\\therefore\\triangle EOD\\sim\\triangle EBA$（两角分别相等的两个三角形相似）",
        "$\\therefore\\dfrac{OD}{AB}=\\dfrac{OE}{BE}$（相似三角形的对应边成比例）",
        "$BE=OB+OE=OB+0.8$（点 $O$ 在线段 $BE$ 上）",
        "代入 $OD=1$，$OE=0.8$，得 $\\dfrac{1}{AB}=\\dfrac{0.8}{OB+0.8}$",
        "$\\therefore AB=\\dfrac{OB+0.8}{0.8}=\\dfrac{5}{4}OB+1$（交叉相乘再除以 $0.8$）"
      ],
      "why": "只靠一条光线含有 $AB$ 和 $OB$ 两个未知数，先整理出 $AB$ 关于 $OB$ 的式子。"
    },
    {
      "title": "（1）由光线 $ACF$ 证相似，再表示 $AB$ 并求 $OB$",
      "work": [
        "$\\because\\angle FOC=\\angle FBA=90^\\circ$，$\\angle OFC=\\angle BFA$（公共角）",
        "$\\therefore\\triangle FOC\\sim\\triangle FBA$（两角分别相等的两个三角形相似）",
        "$\\therefore\\dfrac{OC}{AB}=\\dfrac{OF}{BF}$（相似三角形的对应边成比例）",
        "$OC=OD+CD=1+1.5=2.5$（m），$BF=OB+OF=OB+5$",
        "代入 $OC=2.5$，$OF=5$，得 $\\dfrac{2.5}{AB}=\\dfrac{5}{OB+5}$",
        "$\\therefore AB=\\dfrac{2.5(OB+5)}{5}=\\dfrac{1}{2}OB+\\dfrac{5}{2}$（交叉相乘再除以 $5$）",
        "令两个 $AB$ 的表达式相等：$\\dfrac{5}{4}OB+1=\\dfrac{1}{2}OB+\\dfrac{5}{2}$",
        "$5OB+4=2OB+10$（两边同时乘 $4$ 去分母）",
        "$3OB=6$（移项、合并同类项）",
        "$OB=2$（m）（两边同时除以 $3$）"
      ],
      "why": "两次光线照到同一个围墙顶端 $A$，两个式子算出的都是围墙高度 $AB$，所以它们相等。"
    },
    {
      "title": "（2）代回求围墙 $AB$ 的高度",
      "work": [
        "把 $OB=2$ 代入 $AB=\\dfrac{1}{2}OB+\\dfrac{5}{2}$",
        "$AB=\\dfrac{1}{2}\\times2+\\dfrac{5}{2}=1+\\dfrac{5}{2}=\\dfrac{7}{2}=3.5$（m）",
        "答：（1）$OB$ 的长为 $2\\text{m}$；（2）围墙 $AB$ 的高度为 $3.5\\text{m}$（即 $\\dfrac{7}{2}\\text{m}$）。"
      ],
      "why": "$OB$ 已经求出，代入 $AB=\\dfrac{1}{2}OB+\\dfrac{5}{2}$ 就能直接算出 $AB$。"
    }
  ],
  "crux": 2,
  "end": [
    3,
    "$AB=\\dfrac{1}{2}\\times2+\\dfrac{5}{2}=1+\\dfrac{5}{2}=\\dfrac{7}{2}=3.5$"
  ],
  "check": "把 $OB=2$ 代入第一个式子检验：$AB=\\dfrac{2+0.8}{0.8}=\\dfrac{2.8}{0.8}=3.5$（m），两次计算完全一致，正确。",
  "pitfalls": [
    "把窗高 $CD=1.5\\text{m}$ 错当成 $OC$ 代入比例式，忘了加上窗户离地面的高度 $OD=1\\text{m}$。",
    "把底边 $BE$ 错写成 $OB$、把 $BF$ 错写成 $OB$，漏加了 $OE$ 和 $OF$。"
  ],
  "summary": "两条视线测高且水平距离未知：分别列出两对相似三角形的比例式，把待求高度都用未知水平距离表示，消去高度先求距离，再代回求高度。"
},
"21": {
  "answer": "（1）$BD$ 的长度约为 $446.4$ 米；（2）甲选择的路线较近（甲路线长约 $873.2$ 米，乙路线长约 $889.8$ 米）",
  "knowledge": [
    {
      "name": "方向角的转化",
      "content": "正东、正西方向与正南、正北方向互相垂直（夹角为 $90^\\circ$）。把北偏东、北偏西、南偏西等方向角转化成三角形的内角后，再解直角三角形。"
    },
    {
      "name": "作垂线构造直角三角形",
      "content": "当三角形不是直角三角形但已知两个特殊角（如 $45^\\circ$ 和 $60^\\circ$）和一边长时，从第三个顶点向对边作高，分成两个特殊直角三角形分别求解。"
    }
  ],
  "keys": [
    {
      "q": "$B, D$ 在 $A$ 的正东方向，$C$ 在 $B$ 的正南方向",
      "m": "点 $A$、$B$、$D$ 在同一条东西直线上，且 $BC\\perp AD$，所以 $\\angle CBD=90^\\circ$。",
      "at": [
        [
          1,
          "点 $A$、$B$、$D$ 在同一条东西方向直线上"
        ],
        [
          3,
          "$\\because C$ 在 $B$ 的正南方向，$D$ 在 $B$ 的正东方向"
        ]
      ]
    },
    {
      "q": "在 $D$ 的南偏西 $60^\\circ$ 方向",
      "m": "$CD$ 与正南方向夹角为 $60^\\circ$，所以 $\\angle BDC=90^\\circ-60^\\circ=30^\\circ$。",
      "at": [
        [
          3,
          "$\\therefore\\angle BDC=90^\\circ-60^\\circ=30^\\circ$"
        ]
      ]
    },
    {
      "q": "$E$ 在 $A$ 的北偏东 $45^\\circ$ 方向，且在 $D$ 的北偏西 $30^\\circ$ 方向",
      "m": "转化成 $\\triangle ADE$ 的内角：$\\angle EAD=45^\\circ$，$\\angle EDA=60^\\circ$。",
      "at": [
        [
          1,
          "$\\therefore\\angle EAD=90^\\circ-45^\\circ=45^\\circ$"
        ],
        [
          1,
          "$\\therefore\\angle EDA=90^\\circ-30^\\circ=60^\\circ$"
        ]
      ]
    },
    {
      "q": "$AB=100$ 米，$DE=400$ 米",
      "m": "先由 $DE=400$ 解 $\\triangle EFD$ 和 $\\triangle EFA$ 求出 $AD$，再减去 $AB=100$ 得 $BD$。",
      "at": [
        [
          2,
          "$DF=DE\\cdot\\cos 60^\\circ=400\\times\\dfrac{1}{2}=200$"
        ],
        [
          2,
          "$\\therefore BD=AD-AB=200\\sqrt{3}+200-100=200\\sqrt{3}+100$"
        ]
      ]
    },
    {
      "q": "结果保留小数点后一位",
      "m": "最后代入参考数据算出小数，并按要求保留一位小数。",
      "at": [
        [
          2,
          "$BD\\approx200\\times1.732+100=446.4$"
        ]
      ]
    },
    {
      "goal": true,
      "q": "求 $BD$ 的长度",
      "m": "算出 $AD$ 后减去 $AB$，再代入参考数据保留一位小数。"
    },
    {
      "goal": true,
      "q": "谁选择的路线较近",
      "m": "分别算出甲的 $AB+BC+CD$ 和乙的 $AE+DE$，比较大小。"
    }
  ],
  "idea": "第（1）问过点 $E$ 作 $EF\\perp AD$，把 $\\triangle ADE$ 分成含 $60^\\circ$ 角和含 $45^\\circ$ 角的两个直角三角形，求出 $DF$、$EF$、$AF$，再算 $BD=AF+DF-AB$；第（2）问保留精确根式算 $BC+CD$ 和 $AE+DE$，再代入参考数据比较。",
  "steps": [
    {
      "title": "（1）作高 $EF\\perp AD$，转化方向角",
      "work": [
        "过点 $E$ 作 $EF\\perp AD$ 于点 $F$（图中红色虚线）",
        "点 $A$、$B$、$D$ 在同一条东西方向直线上，正北方向垂直于东西方向",
        "$\\because E$ 在 $A$ 的北偏东 $45^\\circ$ 方向，$\\therefore\\angle EAD=90^\\circ-45^\\circ=45^\\circ$",
        "$\\because E$ 在 $D$ 的北偏西 $30^\\circ$ 方向，$\\therefore\\angle EDA=90^\\circ-30^\\circ=60^\\circ$"
      ],
      "why": "$\\triangle ADE$ 不是直角三角形，作 $EF\\perp AD$ 就能同时保留 $45^\\circ$ 和 $60^\\circ$ 两个特殊角。"
    },
    {
      "title": "（1）解两个直角三角形求 $BD$",
      "work": [
        "在 $\\mathrm{Rt}\\triangle EFD$ 中（图中蓝色区域），$\\angle EFD=90^\\circ$，$\\angle EDF=60^\\circ$，$DE=400$ 米",
        "$DF=DE\\cdot\\cos 60^\\circ=400\\times\\dfrac{1}{2}=200$（米）",
        "$EF=DE\\cdot\\sin 60^\\circ=400\\times\\dfrac{\\sqrt{3}}{2}=200\\sqrt{3}$（米）",
        "在 $\\mathrm{Rt}\\triangle EFA$ 中，$\\angle EFA=90^\\circ$，$\\angle EAF=45^\\circ$",
        "$\\therefore\\angle AEF=90^\\circ-45^\\circ=45^\\circ$（直角三角形的两个锐角互余）",
        "$\\therefore AF=EF=200\\sqrt{3}$ 米（等角对等边）",
        "$AD=AF+DF=200\\sqrt{3}+200$（米）",
        "$\\because AB=100$ 米，$\\therefore BD=AD-AB=200\\sqrt{3}+200-100=200\\sqrt{3}+100$（米）",
        "$BD\\approx200\\times1.732+100=446.4$（米）",
        "答：$BD$ 的长度约为 $446.4$ 米。"
      ],
      "why": "先算含已知边 $DE=400$ 的 $\\mathrm{Rt}\\triangle EFD$，得到公共直角边 $EF$，就能顺势解出 $\\mathrm{Rt}\\triangle EFA$。"
    },
    {
      "title": "（2）分别计算甲、乙的路线长并比较",
      "work": [
        "$\\because C$ 在 $B$ 的正南方向，$D$ 在 $B$ 的正东方向，$\\therefore\\angle CBD=90^\\circ$",
        "$\\because C$ 在 $D$ 的南偏西 $60^\\circ$ 方向，$\\therefore\\angle BDC=90^\\circ-60^\\circ=30^\\circ$",
        "在 $\\mathrm{Rt}\\triangle CBD$ 中（图中绿色区域），$BD=200\\sqrt{3}+100$ 米",
        "$BC=BD\\cdot\\tan 30^\\circ=(200\\sqrt{3}+100)\\times\\dfrac{\\sqrt{3}}{3}=200+\\dfrac{100\\sqrt{3}}{3}$（米）",
        "$CD=\\dfrac{BD}{\\cos 30^\\circ}=\\dfrac{200\\sqrt{3}+100}{\\dfrac{\\sqrt{3}}{2}}=(200\\sqrt{3}+100)\\times\\dfrac{2\\sqrt{3}}{3}=400+\\dfrac{200\\sqrt{3}}{3}$（米）",
        "甲的路线长 $=AB+BC+CD=100+\\left(200+\\dfrac{100\\sqrt{3}}{3}\\right)+\\left(400+\\dfrac{200\\sqrt{3}}{3}\\right)$",
        "$=700+\\dfrac{300\\sqrt{3}}{3}=700+100\\sqrt{3}\\approx700+100\\times1.732=873.2$（米）",
        "在 $\\mathrm{Rt}\\triangle EFA$ 中，$AE=\\dfrac{EF}{\\sin 45^\\circ}=\\dfrac{200\\sqrt{3}}{\\dfrac{\\sqrt{2}}{2}}=200\\sqrt{6}$（米）",
        "乙的路线长 $=AE+DE=200\\sqrt{6}+400\\approx200\\times2.449+400=889.8$（米）",
        "$\\because 873.2<889.8$，$\\therefore$ 甲选择的路线较近。"
      ],
      "why": "第（2）问保留 $BD=200\\sqrt{3}+100$ 的准确值代入，分母里的 $3$ 在 $BC+CD$ 时恰好消掉，比直接用小数 $446.4$ 算更准也更省事。"
    }
  ],
  "crux": 1,
  "end": [
    3,
    "$\\therefore$ 甲选择的路线较近。"
  ],
  "figures": [
    {
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 430 457.79\"><polygon points=\"251.92,61.35 251.92,253.91 363.09,253.91\" fill=\"#2563eb\" fill-opacity=\"0.13\" stroke=\"none\"/><polygon points=\"114.94,253.91 114.94,397.18 363.09,253.91\" fill=\"#16a34a\" fill-opacity=\"0.12\" stroke=\"none\"/><line x1=\"59.35\" y1=\"253.91\" x2=\"363.09\" y2=\"253.91\" stroke=\"#1f2937\" stroke-width=\"1.4\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"59.35\" y1=\"253.91\" x2=\"59.35\" y2=\"181.65\" stroke=\"#9ca3af\" stroke-width=\"1.2\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"363.09\" y1=\"253.91\" x2=\"363.09\" y2=\"170.53\" stroke=\"#9ca3af\" stroke-width=\"1.2\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"363.09\" y1=\"253.91\" x2=\"363.09\" y2=\"337.29\" stroke=\"#9ca3af\" stroke-width=\"1.2\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"59.35\" y1=\"253.91\" x2=\"251.92\" y2=\"61.35\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"251.92\" y1=\"61.35\" x2=\"363.09\" y2=\"253.91\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"114.94\" y1=\"253.91\" x2=\"114.94\" y2=\"397.18\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"114.94\" y1=\"397.18\" x2=\"363.09\" y2=\"253.91\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"59.35\" y1=\"253.91\" x2=\"114.94\" y2=\"253.91\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"251.92\" y1=\"61.35\" x2=\"251.92\" y2=\"253.91\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"251.92,244.91 260.92,244.91 260.92,253.91\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"114.94,262.91 123.94,262.91 123.94,253.91\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M59.35,231.91 A22,22 0 0,1 74.91,238.36\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M352.09,234.86 A22,22 0 0,1 363.09,231.91\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M363.09,273.91 A20,20 0 0,1 345.77,263.91\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"59.35\" cy=\"253.91\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"43.35\" y=\"258.91\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"114.94\" cy=\"253.91\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"100.94\" y=\"269.91\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"114.94\" cy=\"397.18\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"100.94\" y=\"411.18\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"363.09\" cy=\"253.91\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"371.09\" y=\"258.91\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"251.92\" cy=\"61.35\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"246.92\" y=\"52.35\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"251.92\" cy=\"253.91\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"247.92\" y=\"271.91\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">F</text><text x=\"67\" y=\"218\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#1f2937\">45°</text><text x=\"336\" y=\"188\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#1f2937\">30°</text><text x=\"332\" y=\"302\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#1f2937\">60°</text></svg>",
      "caption": "过点 $E$ 作 $EF\\perp AD$，构造 $\\mathrm{Rt}\\triangle EFD$ 和等腰 $\\mathrm{Rt}\\triangle EFA$",
      "legend": [
        {
          "color": "#e11d48",
          "style": "dash",
          "label": "新作的高 $EF\\perp AD$，垂足为 $F$"
        },
        {
          "color": "#2563eb",
          "style": "fill",
          "label": "$\\mathrm{Rt}\\triangle EFD$，含 $\\angle EDF=60^\\circ$"
        },
        {
          "color": "#16a34a",
          "style": "fill",
          "label": "$\\mathrm{Rt}\\triangle CBD$，含 $\\angle BDC=30^\\circ$"
        }
      ]
    }
  ],
  "check": "在 $\\mathrm{Rt}\\triangle CBD$ 中 $\\angle BDC=30^\\circ$，所以斜边 $CD=2BC$，从而 $BC+CD=3BC=3\\cdot BD\\cdot\\dfrac{\\sqrt{3}}{3}=\\sqrt{3}\\cdot BD=\\sqrt{3}(200\\sqrt{3}+100)=600+100\\sqrt{3}$，加上 $AB=100$ 得 $700+100\\sqrt{3}\\approx873.2$ 米，结果一致。",
  "pitfalls": [
    "把“北偏西 $30^\\circ$”直接当成 $\\angle EDA=30^\\circ$，忘记用 $90^\\circ-30^\\circ=60^\\circ$ 转换，会把 $DF$ 和 $EF$ 算反。",
    "算甲的路线时漏加第一段 $AB=100$ 米，只算了 $BC+CD$。"
  ],
  "summary": "解含方向角的实际问题：先把每个方向角换算成三角形内角，再从钝角或非特殊角顶点作高分成两个直角三角形；中间过程保留根式，最后一步再取近似值。"
},
"22": {
  "answer": "（1）$t=\\dfrac{10}{3}$；（2）$t=\\dfrac{5}{2}$；（3）$t=\\dfrac{30}{11}$ 或 $t=\\dfrac{50}{13}$",
  "knowledge": [
    {
      "name": "动点线段长的表示",
      "content": "动点运动 $t$ 秒走过的路程等于“速度乘时间”，剩下的线段长等于“总长减去走过的路程”，同时要先写出 $t$ 的取值范围。"
    },
    {
      "name": "相似三角形的分类讨论",
      "content": "题目用汉字写“$\\triangle PQC$ 与 $\\triangle ABC$ 相似”（没有用符号 $\\sim$ 固定顶点顺序）时，要按公共角以外的顶点对应关系分情况讨论。"
    }
  ],
  "keys": [
    {
      "q": "$\\angle B=90^\\circ$，$AB=8\\text{cm}$，$BC=6\\text{cm}$",
      "m": "由勾股定理可得斜边 $AC=10\\text{cm}$，同时 $\\sin C=\\dfrac{AB}{AC}=\\dfrac{4}{5}$。",
      "at": [
        [
          1,
          "$\\therefore AC=\\sqrt{AB^2+BC^2}=\\sqrt{8^2+6^2}=10$"
        ],
        [
          2,
          "$\\therefore\\dfrac{PH}{AB}=\\dfrac{PC}{AC}$"
        ]
      ]
    },
    {
      "q": "点 $P$ 从 $A$ 点出发沿 $AC$ 向 $C$ 点运动，速度为每秒 $2\\text{cm}$",
      "m": "$AP=2t$，$PC=10-2t$，走到点 $C$ 需 $10\\div2=5$ 秒，所以 $0<t<5$。",
      "at": [
        [
          1,
          "$AP=2t$，$PC=10-2t$"
        ]
      ]
    },
    {
      "q": "点 $Q$ 从 $C$ 点出发沿 $CB$ 向 $B$ 点运动，速度为每秒 $1\\text{cm}$",
      "m": "$CQ=t$，在 $5$ 秒内点 $Q$ 走 $5\\text{cm}<6\\text{cm}$，始终在线段 $BC$ 上。",
      "at": [
        [
          1,
          "$CQ=t$"
        ]
      ]
    },
    {
      "q": "以 $\\angle C$ 为顶角的等腰三角形",
      "m": "顶角是 $\\angle C$，所以两条腰是 $PC$ 和 $QC$，即 $PC=QC$。",
      "at": [
        [
          1,
          "当 $\\triangle PQC$ 是以 $\\angle C$ 为顶角的等腰三角形时，$PC=QC$"
        ]
      ]
    },
    {
      "q": "$\\triangle PQC$ 与 $\\triangle ABC$ 相似",
      "m": "未用符号 $\\sim$ 固定对应顺序，共用 $\\angle C$ 时点 $Q$ 可对应点 $B$，也可对应点 $A$，分两种情况。",
      "at": [
        [
          3,
          "情况一：$\\triangle CQP\\sim\\triangle CBA$"
        ],
        [
          3,
          "情况二：$\\triangle CPQ\\sim\\triangle CBA$"
        ]
      ]
    },
    {
      "goal": true,
      "q": "当 $t$ 为何值时",
      "m": "每一问解出 $t$ 后都要检查是否满足 $0<t<5$。"
    }
  ],
  "idea": "先用勾股定理求 $AC=10\\text{cm}$，用 $t$ 表示 $PC$ 和 $CQ$。第（1）问由 $PC=CQ$ 列方程；第（2）问过点 $P$ 作 $PH\\perp BC$ 求出高 $PH$，由面积等于 $5$ 列一元二次方程；第（3）问按 $\\triangle CQP\\sim\\triangle CBA$ 和 $\\triangle CPQ\\sim\\triangle CBA$ 两种情况分别列比例式。",
  "steps": [
    {
      "title": "（1）表示线段长并由 $PC=QC$ 求 $t$",
      "work": [
        "在 $\\mathrm{Rt}\\triangle ABC$ 中，$\\angle B=90^\\circ$，$AB=8$，$BC=6$",
        "$\\therefore AC=\\sqrt{AB^2+BC^2}=\\sqrt{8^2+6^2}=10$（cm）（勾股定理）",
        "点 $P$ 到达点 $C$ 的时间为 $10\\div2=5$（秒），此时点 $Q$ 运动 $1\\times5=5<6$（cm），未到达点 $B$",
        "在运动过程中（$0<t<5$），$AP=2t$，$PC=10-2t$，$CQ=t$",
        "当 $\\triangle PQC$ 是以 $\\angle C$ 为顶角的等腰三角形时，$PC=QC$",
        "$10-2t=t$",
        "$3t=10$（移项、合并同类项）",
        "$t=\\dfrac{10}{3}$（两边同时除以 $3$），满足 $0<t<5$"
      ],
      "why": "先算好 $AC$ 和 $t$ 的取值范围，三问都要用到 $PC=10-2t$ 和 $CQ=t$。"
    },
    {
      "title": "（2）作高 $PH\\perp BC$，由面积等于 $5$ 列方程",
      "work": [
        "过点 $P$ 作 $PH\\perp BC$ 于点 $H$（第一幅图中红色虚线）",
        "$\\because PH\\perp BC$，$AB\\perp BC$（$\\angle B=90^\\circ$），$\\therefore\\angle PHC=\\angle B=90^\\circ$",
        "又 $\\because\\angle PCH=\\angle ACB$（公共角），$\\therefore\\triangle CHP\\sim\\triangle CBA$（两角分别相等的两个三角形相似）",
        "$\\therefore\\dfrac{PH}{AB}=\\dfrac{PC}{AC}$（相似三角形的对应边成比例）",
        "代入 $AB=8$，$AC=10$，$PC=10-2t$，得 $\\dfrac{PH}{8}=\\dfrac{10-2t}{10}$",
        "$PH=\\dfrac{4}{5}(10-2t)$（两边同时乘 $8$ 并约分）",
        "$S_{\\triangle PQC}=\\dfrac{1}{2}\\cdot CQ\\cdot PH=\\dfrac{1}{2}\\cdot t\\cdot\\dfrac{4}{5}(10-2t)=\\dfrac{2}{5}t(10-2t)$",
        "令 $\\dfrac{2}{5}t(10-2t)=5$",
        "$2t(10-2t)=25$（两边同时乘 $5$）",
        "$20t-4t^2=25$（去括号）",
        "$4t^2-20t+25=0$（移项整理）",
        "$(2t-5)^2=0$（完全平方公式因式分解）",
        "$t_1=t_2=\\dfrac{5}{2}$，满足 $0<t<5$"
      ],
      "why": "$\\triangle PQC$ 的底边 $CQ$ 在 $BC$ 上，过点 $P$ 向 $BC$ 作垂线，就能利用相似求出高 $PH$。"
    },
    {
      "title": "（3）按公共角 $\\angle C$ 分两种情况求相似",
      "work": [
        "$\\triangle PQC$ 与 $\\triangle ABC$ 共用锐角 $\\angle C$（在 $\\mathrm{Rt}\\triangle ABC$ 中 $AB\\ne BC$，$\\angle C$ 与 $\\angle A$、$\\angle B$ 都不相等，故 $\\angle C$ 只能与自身对应），要使两三角形相似，分两种对应关系（第二幅图）",
        "情况一：$\\triangle CQP\\sim\\triangle CBA$（此时 $\\angle PQC=\\angle B=90^\\circ$，第二幅图左，红色三角形）",
        "$\\dfrac{CQ}{CB}=\\dfrac{CP}{CA}$（相似三角形的对应边成比例）",
        "$\\dfrac{t}{6}=\\dfrac{10-2t}{10}$（代入 $CQ=t$，$CB=6$，$CP=10-2t$，$CA=10$）",
        "$10t=6(10-2t)$（交叉相乘）",
        "$10t=60-12t$（去括号）",
        "$22t=60$（移项、合并同类项）",
        "$t=\\dfrac{30}{11}$（两边同时除以 $22$ 并约分），满足 $0<t<5$",
        "情况二：$\\triangle CPQ\\sim\\triangle CBA$（此时 $\\angle QPC=\\angle B=90^\\circ$，第二幅图右，蓝色三角形）",
        "$\\dfrac{CP}{CB}=\\dfrac{CQ}{CA}$（相似三角形的对应边成比例）",
        "$\\dfrac{10-2t}{6}=\\dfrac{t}{10}$（代入各边长）",
        "$10(10-2t)=6t$（交叉相乘）",
        "$100-20t=6t$（去括号）",
        "$26t=100$（移项、合并同类项）",
        "$t=\\dfrac{50}{13}$（两边同时除以 $26$ 并约分），满足 $0<t<5$",
        "$\\therefore$ 当 $t=\\dfrac{30}{11}$ 或 $t=\\dfrac{50}{13}$ 时，$\\triangle PQC$ 与 $\\triangle ABC$ 相似"
      ],
      "why": "两个三角形共用 $\\angle C$，夹 $\\angle C$ 的两条边有两种配对方式，也就是直角顶点分别落在 $Q$ 或 $P$ 处。"
    }
  ],
  "crux": 3,
  "end": [
    3,
    "$\\therefore$ 当 $t=\\dfrac{30}{11}$ 或 $t=\\dfrac{50}{13}$ 时，$\\triangle PQC$ 与 $\\triangle ABC$ 相似"
  ],
  "figures": [
    {
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 370 455.62\"><polygon points=\"185,221.69 205.38,384.77 307.31,384.77\" fill=\"#f59e0b\" fill-opacity=\"0.17\" stroke=\"none\"/><polygon points=\"62.69,58.62 62.69,384.77 307.31,384.77\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"185\" y1=\"221.69\" x2=\"205.38\" y2=\"384.77\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"185\" y1=\"221.69\" x2=\"185\" y2=\"384.77\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"62.69,374.77 72.69,374.77 72.69,384.77\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"185,375.77 194,375.77 194,384.77\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"62.69\" cy=\"58.62\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"48.69\" y=\"54.62\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"62.69\" cy=\"384.77\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"46.69\" y=\"399.77\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"307.31\" cy=\"384.77\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"313.31\" y=\"399.77\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"185\" cy=\"221.69\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"193\" y=\"217.69\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text><circle cx=\"185\" cy=\"384.77\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"172\" y=\"401.77\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">H</text><circle cx=\"205.38\" cy=\"384.77\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"209.38\" y=\"401.77\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">Q</text></svg>",
      "caption": "第（2）问：过点 $P$ 作 $PH\\perp BC$，求 $\\triangle PQC$ 的高",
      "legend": [
        {
          "color": "#e11d48",
          "style": "dash",
          "label": "新作的高 $PH\\perp BC$，由 $\\triangle CHP\\sim\\triangle CBA$ 得 $PH=\\dfrac{4}{5}(10-2t)$"
        },
        {
          "color": "#f59e0b",
          "style": "fill",
          "label": "动点构成的 $\\triangle PQC$"
        }
      ]
    },
    {
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 450 310.17\"><polygon points=\"128.19,152.93 128.19,243.73 196.29,243.73\" fill=\"#e11d48\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"371.45,197.63 309.99,243.73 406.02,243.73\" fill=\"#2563eb\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"46.47,43.98 46.47,243.73 196.29,243.73\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"128.19\" y1=\"152.93\" x2=\"128.19\" y2=\"243.73\" stroke=\"#e11d48\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"256.21,43.98 256.21,243.73 406.02,243.73\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"371.45\" y1=\"197.63\" x2=\"309.99\" y2=\"243.73\" stroke=\"#2563eb\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"46.47,235.73 54.47,235.73 54.47,243.73\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"128.19,235.73 136.19,235.73 136.19,243.73\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"46.47\" cy=\"43.98\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"32.47\" y=\"41.98\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"46.47\" cy=\"243.73\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"32.47\" y=\"257.73\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"196.29\" cy=\"243.73\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"201.29\" y=\"257.73\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"128.19\" cy=\"152.93\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"135.19\" y=\"148.93\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">P</text><circle cx=\"128.19\" cy=\"243.73\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"123.19\" y=\"259.73\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">Q</text><text x=\"72.39\" y=\"276.19\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#e11d48\">情况一：∠PQC = 90°</text><polyline points=\"256.21,235.73 264.21,235.73 264.21,243.73\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"365.05,202.43 369.85,208.83 376.25,204.03\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"256.21\" cy=\"43.98\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"242.21\" y=\"41.98\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"256.21\" cy=\"243.73\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"242.21\" y=\"257.73\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"406.02\" cy=\"243.73\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"411.02\" y=\"257.73\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"371.45\" cy=\"197.63\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"378.45\" y=\"193.63\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">P</text><circle cx=\"309.99\" cy=\"243.73\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"304.99\" y=\"259.73\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">Q</text><text x=\"282.12\" y=\"276.19\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#2563eb\">情况二：∠QPC = 90°</text></svg>",
      "caption": "第（3）问：共用 $\\angle C$，直角分别在 $Q$ 和 $P$ 处的两种相似情形",
      "legend": [
        {
          "color": "#e11d48",
          "style": "fill",
          "label": "情况一：$\\triangle CQP\\sim\\triangle CBA$，$\\angle PQC=90^\\circ$，$t=\\dfrac{30}{11}$"
        },
        {
          "color": "#2563eb",
          "style": "fill",
          "label": "情况二：$\\triangle CPQ\\sim\\triangle CBA$，$\\angle QPC=90^\\circ$，$t=\\dfrac{50}{13}$"
        }
      ]
    }
  ],
  "check": "第（2）问代入 $t=\\dfrac{5}{2}$ 检验：$PC=10-5=5$（点 $P$ 为 $AC$ 中点），故 $PH=\\dfrac{1}{2}AB=4$，$CQ=\\dfrac{5}{2}$，面积为 $\\dfrac{1}{2}\\times\\dfrac{5}{2}\\times4=5$，正确。",
  "pitfalls": [
    "把 $PC$ 误写成 $2t$。点 $P$ 从 $A$ 向 $C$ 运动，$2t$ 是 $AP$，$PC$ 是剩下的 $10-2t$。",
    "第（3）问只想到 $PQ\\parallel AB$（即 $t=\\dfrac{30}{11}$），漏掉 $PQ\\perp AC$（即 $t=\\dfrac{50}{13}$）。"
  ],
  "summary": "直角三角形动点问题：先写出各边关于 $t$ 的式子和 $t$ 的范围；求面积就向底边作高，求相似见汉字“与……相似”必分类讨论。"
},
"23": {
  "answer": "（1）一次函数 $y_1=-x+2$，反比例函数 $y_2=-\\dfrac{3}{x}$；（2）$-1\\le x<0$ 或 $x\\ge 3$；（3）点 $P$ 的坐标为 $\\left(0,\\dfrac{7}{2}\\right)$ 或 $\\left(0,-\\dfrac{13}{4}\\right)$ 或 $\\left(0,\\dfrac{13}{4}\\right)$",
  "knowledge": [
    {
      "name": "用图象解函数不等式",
      "content": "不等式 $y_1\\le y_2$ 的解集，就是直线 $y_1$ 位于双曲线 $y_2$ 下方（含交点）时对应的 $x$ 的取值范围。注意双曲线在 $x=0$ 处断开，解集不能跨过 $x=0$。"
    },
    {
      "name": "平行四边形对角线互相平分的坐标关系",
      "content": "若以四个点为顶点的四边形是平行四边形，则两条对角线的中点重合，即每条对角线两个端点的横坐标之和相等、纵坐标之和也相等。没有指定顶点顺序时，要按哪两点连成对角线分三种情况讨论。"
    }
  ],
  "keys": [
    {
      "q": "点 $B$ 坐标为 $(3, -1)$",
      "m": "点 $B$ 同时在直线和双曲线上，分别代入就能求出 $k$ 和 $m$。",
      "at": [
        [
          1,
          "把 $B(3,-1)$ 代入 $y_1=kx+2$"
        ],
        [
          1,
          "把 $B(3,-1)$ 代入 $y_2=\\dfrac{m}{x}$"
        ]
      ]
    },
    {
      "q": "另一个交点 $A(-1, 3)$",
      "m": "两个交点的横坐标 $-1$ 和 $3$，加上 $y$ 轴 $x=0$，把整个数轴分成四段来比较两图象的高低。",
      "at": [
        [
          2,
          "两交点 $A(-1,3)$、$B(3,-1)$ 的横坐标分别是 $-1$ 和 $3$"
        ]
      ]
    },
    {
      "q": "$kx+2\\le\\frac{m}{x}$",
      "m": "即 $y_1\\le y_2$，找直线在双曲线下方或相交的 $x$ 的范围，包含等号所以交点处取闭端、$x=0$ 处不能取等。",
      "at": [
        [
          2,
          "不等式 $kx+2\\le\\dfrac{m}{x}$ 表示一次函数图象不在反比例函数图象上方"
        ]
      ]
    },
    {
      "q": "$P$ 为 $y$ 轴上的点，$Q$ 为反比例函数图象上的点",
      "m": "设 $P(0,p)$、$Q\\left(x_Q,-\\dfrac{3}{x_Q}\\right)$，横坐标中 $x_P=0$ 已知，用对角线中点公式先定 $x_Q$，再求 $y_Q$ 和 $p$。",
      "at": [
        [
          3,
          "设 $P(0,p)$，$Q\\left(x_Q,-\\dfrac{3}{x_Q}\\right)$"
        ]
      ]
    },
    {
      "q": "以 $A, B, P, Q$ 为顶点的四边形是平行四边形",
      "m": "没有规定字母顺序，按 $AB$、$AP$、$AQ$ 分别作对角线分三种情况讨论。",
      "at": [
        [
          3,
          "情况一：以 $AB$ 和 $PQ$ 为对角线"
        ],
        [
          3,
          "情况二：以 $AP$ 和 $BQ$ 为对角线"
        ],
        [
          3,
          "情况三：以 $AQ$ 和 $BP$ 为对角线"
        ]
      ]
    },
    {
      "goal": true,
      "q": "满足条件的点 $P$ 的坐标",
      "m": "三种情况分别算出 $P$ 的坐标，并确认四个点不在同一条直线上。"
    }
  ],
  "idea": "第（1）问代入点 $B$ 求出 $k$、$m$；第（2）问以 $x=-1$、$x=0$、$x=3$ 为界看哪几段直线在双曲线下方；第（3）问设 $P(0,p)$、$Q\\left(x_Q,-\\dfrac{3}{x_Q}\\right)$，按 $AB$、$AP$、$AQ$ 分别作对角线分三种情况，用“对角线端点横、纵坐标之和分别相等”求解。",
  "steps": [
    {
      "title": "（1）代入点 $B$ 求解析式",
      "work": [
        "把 $B(3,-1)$ 代入 $y_1=kx+2$，得 $3k+2=-1$",
        "$3k=-3$（移项）",
        "$k=-1$（两边同时除以 $3$）",
        "$\\therefore$ 一次函数的解析式为 $y_1=-x+2$",
        "把 $B(3,-1)$ 代入 $y_2=\\dfrac{m}{x}$，得 $-1=\\dfrac{m}{3}$",
        "$m=-3$（两边同时乘 $3$）",
        "$\\therefore$ 反比例函数的解析式为 $y_2=-\\dfrac{3}{x}$"
      ],
      "why": "两个函数表达式里各只有一个未知系数，同一个交点 $B$ 就足够全部求出来。"
    },
    {
      "title": "（2）看图象写不等式解集",
      "work": [
        "不等式 $kx+2\\le\\dfrac{m}{x}$ 表示一次函数图象不在反比例函数图象上方（即直线在双曲线下方或两图象相交）",
        "两交点 $A(-1,3)$、$B(3,-1)$ 的横坐标分别是 $-1$ 和 $3$（第一幅图中蓝色虚线），且反比例函数中 $x\\ne0$",
        "在 $y$ 轴左侧（$x<0$）：当 $-1\\le x<0$ 时，直线位于双曲线下方（$x=-1$ 处相交）",
        "在 $y$ 轴右侧（$x>0$）：当 $x\\ge 3$ 时，直线位于双曲线下方（$x=3$ 处相交）",
        "$\\therefore$ 不等式 $kx+2\\le\\dfrac{m}{x}$ 的解集为 $-1\\le x<0$ 或 $x\\ge 3$（第一幅图中 $x$ 轴上的红色部分）"
      ],
      "why": "以两条竖直分界线 $x=-1$、$x=3$ 和 $y$ 轴把平面分成四块，逐块看哪条线在下面，就不会漏写 $x<0$。"
    },
    {
      "title": "（3）按对角线分三种情况求点 $P$ 的坐标",
      "work": [
        "设 $P(0,p)$，$Q\\left(x_Q,-\\dfrac{3}{x_Q}\\right)$（$x_Q\\ne0$），已知 $A(-1,3)$，$B(3,-1)$",
        "平行四边形的对角线互相平分，两条对角线的中点重合，即对角线两端点的横坐标之和相等、纵坐标之和也相等",
        "情况一：以 $AB$ 和 $PQ$ 为对角线（第二幅图中红色平行四边形 $AP_1BQ_1$）",
        "$x_P+x_Q=x_A+x_B$，即 $0+x_Q=-1+3=2$，得 $x_Q=2$",
        "把 $x_Q=2$ 代入 $y=-\\dfrac{3}{x}$，得 $y_Q=-\\dfrac{3}{2}$，故 $Q_1\\left(2,-\\dfrac{3}{2}\\right)$",
        "$y_P+y_Q=y_A+y_B$，即 $p+\\left(-\\dfrac{3}{2}\\right)=3+(-1)=2$",
        "$p=2+\\dfrac{3}{2}=\\dfrac{7}{2}$，得 $P_1\\left(0,\\dfrac{7}{2}\\right)$（直线 $AB$ 交 $y$ 轴于点 $(0,2)$，点 $P_1$ 不在直线 $AB$ 上，能构成平行四边形）",
        "情况二：以 $AP$ 和 $BQ$ 为对角线（第二幅图中蓝色平行四边形 $AQ_2P_2B$）",
        "$x_A+x_P=x_B+x_Q$，即 $-1+0=3+x_Q$，得 $x_Q=-4$",
        "把 $x_Q=-4$ 代入 $y=-\\dfrac{3}{x}$，得 $y_Q=-\\dfrac{3}{-4}=\\dfrac{3}{4}$，故 $Q_2\\left(-4,\\dfrac{3}{4}\\right)$",
        "$y_A+y_P=y_B+y_Q$，即 $3+p=-1+\\dfrac{3}{4}=-\\dfrac{1}{4}$",
        "$p=-\\dfrac{1}{4}-3=-\\dfrac{13}{4}$，得 $P_2\\left(0,-\\dfrac{13}{4}\\right)$（点 $P_2$ 不在直线 $AB$ 上，能构成平行四边形）",
        "情况三：以 $AQ$ 和 $BP$ 为对角线（第二幅图中绿色平行四边形 $AP_3Q_3B$）",
        "$x_A+x_Q=x_B+x_P$，即 $-1+x_Q=3+0$，得 $x_Q=4$",
        "把 $x_Q=4$ 代入 $y=-\\dfrac{3}{x}$，得 $y_Q=-\\dfrac{3}{4}$，故 $Q_3\\left(4,-\\dfrac{3}{4}\\right)$",
        "$y_A+y_Q=y_B+y_P$，即 $3+\\left(-\\dfrac{3}{4}\\right)=-1+p$",
        "$\\dfrac{9}{4}=-1+p$，$p=\\dfrac{13}{4}$，得 $P_3\\left(0,\\dfrac{13}{4}\\right)$（点 $P_3$ 不在直线 $AB$ 上，能构成平行四边形）",
        "综上，点 $P$ 的坐标为 $\\left(0,\\dfrac{7}{2}\\right)$ 或 $\\left(0,-\\dfrac{13}{4}\\right)$ 或 $\\left(0,\\dfrac{13}{4}\\right)$"
      ],
      "why": "因为点 $P$ 的横坐标固定是 $0$，在每种情况里都能先从横坐标之和直接算出 $x_Q$，再由反比例函数算出 $y_Q$，最后从纵坐标之和一步求出 $p$。"
    }
  ],
  "crux": 3,
  "end": [
    3,
    "综上，点 $P$ 的坐标为 $\\left(0,\\dfrac{7}{2}\\right)$ 或 $\\left(0,-\\dfrac{13}{4}\\right)$ 或 $\\left(0,\\dfrac{13}{4}\\right)$"
  ],
  "figures": [
    {
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 382.45\"><polygon points=\"153.67,348.94 191.22,348.94 191.22,33.51 153.67,33.51\" fill=\"#e11d48\" fill-opacity=\"0.08\" stroke=\"none\"/><polygon points=\"303.88,348.94 386.49,348.94 386.49,33.51 303.88,33.51\" fill=\"#e11d48\" fill-opacity=\"0.08\" stroke=\"none\"/><line x1=\"26\" y1=\"213.76\" x2=\"394\" y2=\"213.76\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"191.22\" y1=\"356.45\" x2=\"191.22\" y2=\"26\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M394,213.76 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M191.22,26 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"29.76,187.56 30.91,187.37 32.06,187.18 33.21,186.98 34.36,186.79 35.51,186.59 36.66,186.39 37.82,186.18 38.97,185.97 40.12,185.76 41.27,185.54 42.42,185.33 43.57,185.1 44.73,184.88 45.88,184.65 47.03,184.42 48.18,184.18 49.33,183.94 50.48,183.7 51.63,183.45 52.79,183.2 53.94,182.94 55.09,182.68 56.24,182.42 57.39,182.15 58.54,181.87 59.7,181.59 60.85,181.31 62,181.02 63.15,180.73 64.3,180.43 65.45,180.12 66.61,179.81 67.76,179.49 68.91,179.17 70.06,178.84 71.21,178.51 72.36,178.17 73.51,177.82 74.67,177.46 75.82,177.1 76.97,176.73 78.12,176.35 79.27,175.97 80.42,175.58 81.58,175.18 82.73,174.77 83.88,174.35 85.03,173.92 86.18,173.48 87.33,173.04 88.48,172.58 89.64,172.11 90.79,171.64 91.94,171.15 93.09,170.65 94.24,170.14 95.39,169.61 96.55,169.08 97.7,168.53 98.85,167.96 100,167.38 101.15,166.79 102.3,166.18 103.46,165.56 104.61,164.92 105.76,164.26 106.91,163.58 108.06,162.89 109.21,162.17 110.36,161.44 111.52,160.68 112.67,159.91 113.82,159.1 114.97,158.28 116.12,157.43 117.27,156.55 118.43,155.65 119.58,154.71 120.73,153.75 121.88,152.75 123.03,151.72 124.18,150.66 125.33,149.55 126.49,148.41 127.64,147.23 128.79,146 129.94,144.73 131.09,143.41 132.24,142.03 133.4,140.6 134.55,139.12 135.7,137.57 136.85,135.96 138,134.27 139.15,132.51 140.31,130.68 141.46,128.76 142.61,126.74 143.76,124.63 144.91,122.41 146.06,120.09 147.21,117.63 148.37,115.05 149.52,112.33 150.67,109.45 151.82,106.4 152.97,103.17 154.12,99.73 155.28,96.08 156.43,92.19 157.58,88.03 158.73,83.57 159.88,78.79 161.03,73.64 162.19,68.08 163.34,62.07 164.49,55.53 165.64,48.41 166.79,40.62 167.94,32.06\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"221.27,354.57 222.67,348.27 224.08,342.5 225.49,337.21 226.9,332.34 228.31,327.83 229.71,323.66 231.12,319.78 232.53,316.17 233.94,312.79 235.35,309.63 236.76,306.66 238.16,303.88 239.57,301.25 240.98,298.78 242.39,296.44 243.8,294.22 245.2,292.12 246.61,290.13 248.02,288.24 249.43,286.43 250.84,284.72 252.24,283.08 253.65,281.52 255.06,280.02 256.47,278.59 257.88,277.22 259.29,275.91 260.69,274.65 262.1,273.44 263.51,272.28 264.92,271.16 266.33,270.08 267.73,269.04 269.14,268.05 270.55,267.08 271.96,266.15 273.37,265.25 274.78,264.39 276.18,263.55 277.59,262.73 279,261.95 280.41,261.19 281.82,260.45 283.22,259.74 284.63,259.04 286.04,258.37 287.45,257.72 288.86,257.08 290.27,256.47 291.67,255.87 293.08,255.29 294.49,254.72 295.9,254.17 297.31,253.63 298.71,253.11 300.12,252.6 301.53,252.11 302.94,251.62 304.35,251.15 305.76,250.69 307.16,250.24 308.57,249.8 309.98,249.38 311.39,248.96 312.8,248.55 314.2,248.15 315.61,247.76 317.02,247.38 318.43,247.01 319.84,246.65 321.24,246.29 322.65,245.94 324.06,245.6 325.47,245.27 326.88,244.94 328.29,244.62 329.69,244.31 331.1,244 332.51,243.7 333.92,243.4 335.33,243.11 336.73,242.83 338.14,242.55 339.55,242.27 340.96,242.01 342.37,241.74 343.78,241.49 345.18,241.23 346.59,240.98 348,240.74 349.41,240.5 350.82,240.26 352.22,240.03 353.63,239.8 355.04,239.58 356.45,239.36 357.86,239.14 359.27,238.93 360.67,238.72 362.08,238.51 363.49,238.31 364.9,238.11 366.31,237.92 367.71,237.72 369.12,237.53 370.53,237.35 371.94,237.16 373.35,236.98 374.76,236.8 376.16,236.63 377.57,236.46 378.98,236.29 380.39,236.12 381.8,235.95 383.2,235.79 384.61,235.63 386.02,235.47 387.43,235.32 388.84,235.16 390.24,235.01\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"86.08,33.51 91.15,38.58 96.22,43.65 101.29,48.72 106.36,53.79 111.43,58.86 116.5,63.93 121.57,69 126.64,74.07 131.71,79.13 136.78,84.2 141.84,89.27 146.91,94.34 151.98,99.41 157.05,104.48 162.12,109.55 167.19,114.62 172.26,119.69 177.33,124.76 182.4,129.83 187.47,134.9 192.54,139.97 197.61,145.04 202.68,150.11 207.75,155.18 212.82,160.24 217.89,165.31 222.96,170.38 228.02,175.45 233.09,180.52 238.16,185.59 243.23,190.66 248.3,195.73 253.37,200.8 258.44,205.87 263.51,210.94 268.58,216.01 273.65,221.08 278.72,226.15 283.79,231.22 288.86,236.29 293.93,241.36 299,246.42 304.07,251.49 309.13,256.56 314.2,261.63 319.27,266.7 324.34,271.77 329.41,276.84 334.48,281.91 339.55,286.98 344.62,292.05 349.69,297.12 354.76,302.19 359.83,307.26 364.9,312.33 369.97,317.4 375.04,322.47 380.11,327.53 385.18,332.6 390.24,337.67\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"153.67\" y1=\"101.1\" x2=\"153.67\" y2=\"213.76\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"303.88\" y1=\"251.31\" x2=\"303.88\" y2=\"213.76\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"153.67\" y1=\"213.76\" x2=\"191.22\" y2=\"213.76\" stroke=\"#e11d48\" stroke-width=\"3.4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"303.88\" y1=\"213.76\" x2=\"382.73\" y2=\"213.76\" stroke=\"#e11d48\" stroke-width=\"3.4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"390\" y=\"231.76\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"199.22\" y=\"32\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"177.22\" y=\"229.76\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"153.67\" cy=\"213.76\" r=\"3.6\" fill=\"#e11d48\"/><circle cx=\"303.88\" cy=\"213.76\" r=\"3.6\" fill=\"#e11d48\"/><circle cx=\"191.22\" cy=\"213.76\" r=\"3.6\" fill=\"#ffffff\" stroke=\"#e11d48\" stroke-width=\"1.8\"/><circle cx=\"153.67\" cy=\"101.1\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"161.67\" y=\"103.1\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"303.88\" cy=\"251.31\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"309.88\" y=\"243.31\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"139.67\" y=\"231.76\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">-1</text><text x=\"300.88\" y=\"205.76\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#2563eb\">3</text></svg>",
      "caption": "第（2）问：以 $x=-1$、$x=0$、$x=3$ 分区，找直线在双曲线下方（含交点）的 $x$ 范围",
      "legend": [
        {
          "color": "#2563eb",
          "style": "dash",
          "label": "交点对应的分界线 $x=-1$ 和 $x=3$"
        },
        {
          "color": "#e11d48",
          "style": "solid",
          "label": "解集 $-1\\le x<0$ 或 $x\\ge 3$（原点处为空心圈，不含 $x=0$）"
        }
      ]
    },
    {
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 386.75\"><polygon points=\"178.16,86.86 216.2,67.84 330.31,239.02 292.27,258.04\" fill=\"#e11d48\" fill-opacity=\"0.11\" stroke=\"none\"/><polygon points=\"178.16,86.86 64.04,172.45 216.2,324.61 330.31,239.02\" fill=\"#2563eb\" fill-opacity=\"0.1\" stroke=\"none\"/><polygon points=\"178.16,86.86 216.2,77.35 368.35,229.51 330.31,239.02\" fill=\"#16a34a\" fill-opacity=\"0.1\" stroke=\"none\"/><line x1=\"26\" y1=\"200.98\" x2=\"414\" y2=\"200.98\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"216.2\" y1=\"360.75\" x2=\"216.2\" y2=\"26\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M414,200.98 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M216.2,26 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"29.8,177.69 31.14,177.52 32.48,177.35 33.82,177.18 35.15,177 36.49,176.82 37.83,176.64 39.17,176.46 40.51,176.27 41.84,176.08 43.18,175.89 44.52,175.69 45.86,175.5 47.19,175.29 48.53,175.09 49.87,174.88 51.21,174.67 52.55,174.45 53.88,174.24 55.22,174.01 56.56,173.79 57.9,173.56 59.23,173.32 60.57,173.09 61.91,172.84 63.25,172.6 64.58,172.35 65.92,172.09 67.26,171.83 68.6,171.57 69.94,171.3 71.27,171.03 72.61,170.75 73.95,170.46 75.29,170.17 76.62,169.88 77.96,169.58 79.3,169.27 80.64,168.96 81.97,168.64 83.31,168.31 84.65,167.98 85.99,167.64 87.33,167.3 88.66,166.94 90,166.58 91.34,166.21 92.68,165.84 94.01,165.45 95.35,165.06 96.69,164.66 98.03,164.25 99.36,163.82 100.7,163.39 102.04,162.95 103.38,162.5 104.72,162.04 106.05,161.57 107.39,161.08 108.73,160.59 110.07,160.08 111.4,159.56 112.74,159.02 114.08,158.47 115.42,157.91 116.76,157.33 118.09,156.73 119.43,156.12 120.77,155.49 122.11,154.84 123.44,154.18 124.78,153.49 126.12,152.79 127.46,152.06 128.79,151.31 130.13,150.54 131.47,149.75 132.81,148.92 134.15,148.07 135.48,147.2 136.82,146.29 138.16,145.35 139.5,144.38 140.83,143.38 142.17,142.34 143.51,141.26 144.85,140.14 146.18,138.98 147.52,137.77 148.86,136.51 150.2,135.21 151.54,133.85 152.87,132.43 154.21,130.95 155.55,129.4 156.89,127.79 158.22,126.1 159.56,124.33 160.9,122.48 162.24,120.53 163.58,118.49 164.91,116.33 166.25,114.07 167.59,111.67 168.93,109.15 170.26,106.47 171.6,103.64 172.94,100.63 174.28,97.43 175.61,94.01 176.95,90.37 178.29,86.46 179.63,82.27 180.97,77.77 182.3,72.9 183.64,67.64 184.98,61.93 186.32,55.7 187.65,48.89 188.99,41.41 190.33,33.16\" stroke=\"#9ca3af\" stroke-width=\"1.3\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"244.35,355.19 245.73,347.98 247.11,341.4 248.49,335.39 249.87,329.88 251.26,324.8 252.64,320.1 254.02,315.75 255.4,311.7 256.78,307.93 258.17,304.41 259.55,301.11 260.93,298.02 262.31,295.11 263.69,292.37 265.08,289.79 266.46,287.35 267.84,285.03 269.22,282.84 270.6,280.76 271.99,278.79 273.37,276.91 274.75,275.11 276.13,273.41 277.52,271.77 278.9,270.21 280.28,268.72 281.66,267.29 283.04,265.92 284.43,264.6 285.81,263.34 287.19,262.13 288.57,260.96 289.95,259.83 291.34,258.75 292.72,257.71 294.1,256.7 295.48,255.73 296.86,254.79 298.25,253.89 299.63,253.01 301.01,252.16 302.39,251.34 303.78,250.55 305.16,249.78 306.54,249.03 307.92,248.31 309.3,247.6 310.69,246.92 312.07,246.26 313.45,245.62 314.83,244.99 316.21,244.38 317.6,243.79 318.98,243.21 320.36,242.65 321.74,242.11 323.12,241.58 324.51,241.06 325.89,240.55 327.27,240.06 328.65,239.58 330.03,239.11 331.42,238.66 332.8,238.21 334.18,237.77 335.56,237.35 336.95,236.93 338.33,236.52 339.71,236.13 341.09,235.74 342.47,235.36 343.86,234.98 345.24,234.62 346.62,234.26 348,233.91 349.38,233.57 350.77,233.24 352.15,232.91 353.53,232.59 354.91,232.27 356.29,231.97 357.68,231.66 359.06,231.37 360.44,231.07 361.82,230.79 363.2,230.51 364.59,230.23 365.97,229.96 367.35,229.7 368.73,229.44 370.12,229.18 371.5,228.93 372.88,228.69 374.26,228.44 375.64,228.21 377.03,227.97 378.41,227.74 379.79,227.52 381.17,227.29 382.55,227.07 383.94,226.86 385.32,226.65 386.7,226.44 388.08,226.24 389.46,226.03 390.85,225.84 392.23,225.64 393.61,225.45 394.99,225.26 396.38,225.07 397.76,224.89 399.14,224.71 400.52,224.53 401.9,224.36 403.29,224.18 404.67,224.01 406.05,223.85 407.43,223.68 408.81,223.52 410.2,223.36\" stroke=\"#9ca3af\" stroke-width=\"1.3\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"178.16\" y1=\"86.86\" x2=\"330.31\" y2=\"239.02\" stroke=\"#1f2937\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"178.16,86.86 216.2,67.84 330.31,239.02 292.27,258.04\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"178.16,86.86 64.04,172.45 216.2,324.61 330.31,239.02\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"178.16,86.86 216.2,77.35 368.35,229.51 330.31,239.02\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"410\" y=\"218.98\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"224.2\" y=\"32\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"202.2\" y=\"216.98\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"178.16\" cy=\"86.86\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"161.16\" y=\"80.86\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"330.31\" cy=\"239.02\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"336.31\" y=\"254.02\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"216.2\" cy=\"67.84\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"223.2\" y=\"57.84\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">P<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"292.27\" cy=\"258.04\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"260\" y=\"256\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">Q<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"216.2\" cy=\"324.61\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"224\" y=\"340\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">P<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"64.04\" cy=\"172.45\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"40\" y=\"161\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">Q<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"216.2\" cy=\"77.35\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"230.2\" y=\"79.35\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">P<tspan font-size=\"11\" dy=\"4\">3</tspan></text><circle cx=\"368.35\" cy=\"229.51\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"374\" y=\"248\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">Q<tspan font-size=\"11\" dy=\"4\">3</tspan></text></svg>",
      "caption": "第（3）问：按对角线分别为 $AB$、$AP$、$AQ$ 构成的三个平行四边形",
      "legend": [
        {
          "color": "#e11d48",
          "style": "dash",
          "label": "情况一：$AB$ 为对角线，$P_1\\left(0,\\dfrac{7}{2}\\right)$，$Q_1\\left(2,-\\dfrac{3}{2}\\right)$"
        },
        {
          "color": "#2563eb",
          "style": "dash",
          "label": "情况二：$AP$ 为对角线，$P_2\\left(0,-\\dfrac{13}{4}\\right)$，$Q_2\\left(-4,\\dfrac{3}{4}\\right)$"
        },
        {
          "color": "#16a34a",
          "style": "dash",
          "label": "情况三：$AQ$ 为对角线，$P_3\\left(0,\\dfrac{13}{4}\\right)$，$Q_3\\left(4,-\\dfrac{3}{4}\\right)$"
        }
      ]
    }
  ],
  "check": "第（2）问取数检验：取 $x=-0.5$ 时，$y_1=2.5\\le y_2=6$ 成立；取 $x=1$ 时，$y_1=1>y_2=-3$ 不成立；取 $x=4$ 时，$y_1=-2\\le y_2=-0.75$ 成立，解集正确。",
  "pitfalls": [
    "第（2）问忘了 $x\\ne0$，把 $-1\\le x<0$ 误写成 $-1\\le x\\le0$，或者漏写 $-1\\le x<0$ 只写了 $x\\ge 3$。",
    "第（3）问漏掉以 $AB$ 为对角线的情况，或者以为只平移一次漏掉一种情况，少了答案。"
  ],
  "summary": "函数与平行四边形存在性：先定解析式；看图解不等式按交点横坐标和 $y$ 轴分区；存在性题按谁作对角线分三类，用“对角线端点横、纵坐标之和相等”求解并检验不共线。"
},
"24": {
  "answer": "（1）$2$；（2）证明见步骤；（3）$3$",
  "knowledge": [
    {
      "name": "反比例函数系数 $k$ 的几何意义（矩形与三角形面积）",
      "content": "过反比例函数 $y=\\dfrac{k}{x}$（$x>0$）图象上任意一点分别向 $x$ 轴、$y$ 轴作垂线，与两坐标轴围成的矩形面积恒等于 $|k|$；连接该点与原点，所得直角三角形的面积恒等于 $\\dfrac{1}{2}|k|$。"
    },
    {
      "name": "等高矩形的面积比等于底边比",
      "content": "两个矩形如果高相等，则它们的面积之比等于底边长之比；反过来，高相等时面积之比也就等于底边长之比。"
    }
  ],
  "keys": [
    {
      "q": "$S_{\\text{矩形}OCEG}=S_{\\text{矩形}OHFA}=|k|$",
      "m": "材料给出的核心方法：过 $E$、$F$ 作坐标轴垂线，两个小矩形面积都等于 $|k|$。",
      "at": [
        [
          1,
          "当 $k=1$ 时，$S_{\\text{矩形}OCEG}=|k|=1$"
        ],
        [
          2,
          "$S_{\\text{矩形}OCEG}=S_{\\text{矩形}OHFA}=|k|$"
        ]
      ]
    },
    {
      "q": "已知 $CE=BE$，若反比例函数 $y=\\frac{k}{x}\\ (x>0)$ 的系数 $k=1$",
      "m": "第（1）问中矩形 $OCEG$ 的面积是 $1$，且正好是大矩形 $OCBA$ 面积的一半。",
      "at": [
        [
          1,
          "$\\because CE=BE$"
        ]
      ]
    },
    {
      "q": "若 $CE=\\frac{1}{2}BE$",
      "m": "第（2）问中 $BE=2CE$，所以 $BC=CE+BE=3CE$，矩形 $OCEG$ 的面积占大矩形的 $\\dfrac{1}{3}$。",
      "at": [
        [
          2,
          "$\\because CE=\\dfrac{1}{2}BE$"
        ]
      ]
    },
    {
      "q": "反比例函数 $y=\\frac{1}{x}\\ (x>0)$",
      "m": "第（3）问中 $k=1$，所以 $S_{\\text{矩形}OCEG}=1$，且 $S_{\\triangle OCE}=S_{\\triangle OAF}=\\dfrac{1}{2}$。",
      "at": [
        [
          3,
          "由 $k=1$ 得 $S_{\\text{矩形}OCEG}=|k|=1$"
        ]
      ]
    },
    {
      "q": "若 $CE=\\frac{1}{3}BE$",
      "m": "第（3）问中 $BE=3CE$，所以 $BC=4CE$，大矩形 $OCBA$ 的面积是矩形 $OCEG$ 的 $4$ 倍。",
      "at": [
        [
          3,
          "$\\because CE=\\dfrac{1}{3}BE$"
        ]
      ]
    },
    {
      "goal": true,
      "q": "图中阴影部分（即四边形 $OEBF$）的面积",
      "m": "用大矩形 $OCBA$ 的面积减去空白的两个直角三角形 $\\triangle OCE$ 和 $\\triangle OAF$ 的面积。"
    }
  ],
  "idea": "三问全部沿用材料的“$k$ 的几何意义 + 面积比转化为线段比”思路：第（1）问直接用 $2$ 倍关系求矩形面积；第（2）问仿照材料作垂线 $EG$、$FH$，由 $\\dfrac{1}{3}$ 面积关系推出 $AF=\\dfrac{1}{2}BF$；第（3）问先求大矩形面积为 $4$，再减去两个面积各为 $\\dfrac{1}{2}$ 的直角三角形。",
  "steps": [
    {
      "title": "（1）求图 1 中矩形 $OCBA$ 的面积",
      "work": [
        "由阅读材料可知，当 $k=1$ 时，$S_{\\text{矩形}OCEG}=|k|=1$",
        "$\\because CE=BE$",
        "$\\therefore S_{\\text{矩形}OCEG}=\\dfrac{1}{2}S_{\\text{矩形}OCBA}$（阅读材料已证）",
        "$\\therefore S_{\\text{矩形}OCBA}=2S_{\\text{矩形}OCEG}=2\\times1=2$"
      ],
      "why": "直接套用材料里的结论，把 $k=1$ 代入即可。"
    },
    {
      "title": "（2）仿照材料证明 $AF=\\dfrac{1}{2}BF$",
      "work": [
        "在图 2 中，过点 $E$ 作 $EG\\perp x$ 轴，垂足为 $G$（第一幅图中红色虚线）；过点 $F$ 作 $FH\\perp y$ 轴，垂足为 $H$（第一幅图中蓝色虚线）",
        "根据反比例函数系数 $k$ 的几何意义，得 $S_{\\text{矩形}OCEG}=S_{\\text{矩形}OHFA}=|k|$（第一幅图中红色区域与蓝色区域面积相等）",
        "$\\because CE=\\dfrac{1}{2}BE$，$\\therefore BE=2CE$",
        "$\\therefore BC=CE+BE=CE+2CE=3CE$，即 $CE=\\dfrac{1}{3}BC$",
        "$\\because$ 矩形 $OCEG$ 与矩形 $OCBA$ 同高（高都是 $OC$）",
        "$\\therefore S_{\\text{矩形}OCEG}=\\dfrac{1}{3}S_{\\text{矩形}OCBA}$（等高矩形的面积比等于底边比）",
        "$\\therefore S_{\\text{矩形}OHFA}=\\dfrac{1}{3}S_{\\text{矩形}OCBA}$（等量代换）",
        "$\\because$ 矩形 $OHFA$ 与矩形 $OCBA$ 同宽（宽都是 $OA$）",
        "$\\therefore AF=\\dfrac{1}{3}AB$（等宽矩形的面积比等于高之比）",
        "$\\therefore BF=AB-AF=AB-\\dfrac{1}{3}AB=\\dfrac{2}{3}AB=2AF$",
        "即 $AF=\\dfrac{1}{2}BF$"
      ],
      "why": "阅读材料给出的证明就是模板，把原来的 $\\dfrac{1}{2}$ 换成 $\\dfrac{1}{3}$，逻辑完全相同。"
    },
    {
      "title": "（3）用割补法求四边形 $OEBF$ 的面积",
      "work": [
        "在图 3 中，过点 $E$ 作 $EG\\perp x$ 轴于点 $G$（第二幅图中红色虚线）",
        "由 $k=1$ 得 $S_{\\text{矩形}OCEG}=|k|=1$",
        "$\\because CE=\\dfrac{1}{3}BE$，$\\therefore BE=3CE$，$BC=CE+BE=4CE$，即 $CE=\\dfrac{1}{4}BC$",
        "$\\therefore S_{\\text{矩形}OCEG}=\\dfrac{1}{4}S_{\\text{矩形}OCBA}$（同高矩形面积比等于底边比）",
        "$\\therefore S_{\\text{矩形}OCBA}=4S_{\\text{矩形}OCEG}=4\\times1=4$",
        "根据反比例函数系数 $k$ 的几何意义，得 $S_{\\triangle OCE}=\\dfrac{1}{2}|k|=\\dfrac{1}{2}$（第二幅图中蓝色区域），$S_{\\triangle OAF}=\\dfrac{1}{2}|k|=\\dfrac{1}{2}$（第二幅图中绿色区域）",
        "$\\therefore S_{\\text{四边形}OEBF}=S_{\\text{矩形}OCBA}-S_{\\triangle OCE}-S_{\\triangle OAF}=4-\\dfrac{1}{2}-\\dfrac{1}{2}=3$（第二幅图中橙色区域）"
      ],
      "why": "阴影四边形 $OEBF$ 是不规则四边形，不好直接算，用大矩形面积减去周围两个直角三角形面积最方便。"
    }
  ],
  "crux": 2,
  "end": [
    3,
    "$\\therefore S_{\\text{四边形}OEBF}=S_{\\text{矩形}OCBA}-S_{\\triangle OCE}-S_{\\triangle OAF}=4-\\dfrac{1}{2}-\\dfrac{1}{2}=3$"
  ],
  "figures": [
    {
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 324.35\"><polygon points=\"63.83,260.52 63.83,109.22 139.48,109.22 139.48,260.52\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"63.83,260.52 63.83,210.09 290.78,210.09 290.78,260.52\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><line x1=\"26\" y1=\"260.52\" x2=\"374\" y2=\"260.52\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"63.83\" y1=\"298.35\" x2=\"63.83\" y2=\"26\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M374,260.52 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M63.83,26 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"115.27,38.02 117.3,46.46 119.33,54.29 121.36,61.57 123.39,68.35 125.42,74.68 127.45,80.61 129.48,86.17 131.51,91.4 133.54,96.33 135.57,100.97 137.6,105.36 139.63,109.52 141.66,113.46 143.69,117.2 145.72,120.75 147.75,124.13 149.78,127.35 151.81,130.42 153.84,133.36 155.87,136.16 157.9,138.85 159.93,141.42 161.96,143.88 163.99,146.24 166.02,148.51 168.05,150.7 170.08,152.79 172.11,154.81 174.14,156.76 176.17,158.63 178.2,160.44 180.23,162.19 182.26,163.87 184.29,165.5 186.32,167.08 188.35,168.6 190.38,170.07 192.41,171.5 194.44,172.89 196.47,174.23 198.5,175.53 200.53,176.79 202.56,178.01 204.59,179.2 206.62,180.36 208.65,181.48 210.68,182.58 212.71,183.64 214.74,184.67 216.77,185.68 218.8,186.66 220.83,187.62 222.86,188.55 224.89,189.45 226.92,190.34 228.95,191.2 230.98,192.04 233.01,192.86 235.04,193.67 237.07,194.45 239.1,195.22 241.13,195.96 243.16,196.69 245.19,197.41 247.22,198.11 249.25,198.79 251.28,199.46 253.31,200.11 255.34,200.75 257.37,201.38 259.4,201.99 261.43,202.6 263.46,203.18 265.49,203.76 267.52,204.33 269.55,204.88 271.58,205.43 273.61,205.96 275.64,206.48 277.67,206.99 279.7,207.5 281.73,207.99 283.76,208.48 285.79,208.95 287.82,209.42 289.85,209.88 291.88,210.33 293.91,210.77 295.94,211.21 297.97,211.64 300,212.06 302.03,212.47 304.06,212.87 306.09,213.27 308.12,213.67 310.15,214.05 312.18,214.43 314.21,214.81 316.24,215.17 318.27,215.54 320.3,215.89 322.33,216.24 324.36,216.59 326.39,216.93 328.42,217.26 330.45,217.59 332.48,217.91 334.51,218.23 336.54,218.55 338.57,218.86 340.6,219.16 342.63,219.47 344.66,219.76 346.69,220.06 348.72,220.34 350.75,220.63 352.78,220.91 354.81,221.18 356.84,221.46 358.87,221.73\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"63.83\" y1=\"109.22\" x2=\"290.78\" y2=\"109.22\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"290.78\" y1=\"109.22\" x2=\"290.78\" y2=\"260.52\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"139.48\" y1=\"109.22\" x2=\"139.48\" y2=\"260.52\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"290.78\" y1=\"210.09\" x2=\"63.83\" y2=\"210.09\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"370\" y=\"278.52\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"71.83\" y=\"32\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"49.83\" y=\"276.52\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"139.48,251.52 148.48,251.52 148.48,260.52\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"72.83,210.09 72.83,201.09 63.83,201.09\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"63.83\" cy=\"109.22\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"47.83\" y=\"113.22\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"139.48\" cy=\"109.22\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"143.48\" y=\"101.22\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"290.78\" cy=\"109.22\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"296.78\" y=\"103.22\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"290.78\" cy=\"260.52\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"286.78\" y=\"278.52\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"290.78\" cy=\"210.09\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"298.78\" y=\"208.09\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"139.48\" cy=\"260.52\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"134.48\" y=\"278.52\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">G</text><circle cx=\"63.83\" cy=\"210.09\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"46.83\" y=\"215.09\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">H</text></svg>",
      "caption": "第（2）问：作 $EG\\perp x$ 轴、$FH\\perp y$ 轴，利用两小矩形面积相等转化线段比",
      "legend": [
        {
          "color": "#e11d48",
          "style": "dash",
          "label": "垂线 $EG$，红色矩形 $OCEG$ 面积为 $|k|$，占大矩形的 $\\dfrac{1}{3}$"
        },
        {
          "color": "#2563eb",
          "style": "dash",
          "label": "垂线 $FH$，蓝色矩形 $OHFA$ 面积也为 $|k|$，从而 $AF=\\dfrac{1}{3}AB$"
        }
      ]
    },
    {
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 294.28\"><polygon points=\"65.65,228.63 124.38,96.48 300.58,96.48 300.58,195.59\" fill=\"#f59e0b\" fill-opacity=\"0.18\" stroke=\"none\"/><polygon points=\"65.65,228.63 65.65,96.48 124.38,96.48\" fill=\"#2563eb\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"65.65,228.63 300.58,228.63 300.58,195.59\" fill=\"#16a34a\" fill-opacity=\"0.15\" stroke=\"none\"/><line x1=\"26\" y1=\"228.63\" x2=\"374\" y2=\"228.63\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"65.65\" y1=\"268.28\" x2=\"65.65\" y2=\"26\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M374,228.63 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M65.65,26 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"105.29,32.85 107.42,42.83 109.55,51.84 111.68,60.02 113.81,67.47 115.94,74.29 118.07,80.56 120.19,86.34 122.32,91.69 124.45,96.65 126.58,101.26 128.71,105.56 130.84,109.58 132.97,113.34 135.1,116.88 137.23,120.2 139.36,123.33 141.49,126.29 143.62,129.08 145.74,131.73 147.87,134.24 150,136.62 152.13,138.89 154.26,141.04 156.39,143.1 158.52,145.06 160.65,146.93 162.78,148.72 164.91,150.44 167.04,152.08 169.16,153.65 171.29,155.16 173.42,156.62 175.55,158.01 177.68,159.35 179.81,160.64 181.94,161.89 184.07,163.09 186.2,164.25 188.33,165.36 190.46,166.44 192.58,167.49 194.71,168.5 196.84,169.47 198.97,170.42 201.1,171.33 203.23,172.22 205.36,173.08 207.49,173.91 209.62,174.72 211.75,175.51 213.88,176.27 216.01,177.01 218.13,177.73 220.26,178.43 222.39,179.11 224.52,179.78 226.65,180.42 228.78,181.05 230.91,181.67 233.04,182.26 235.17,182.85 237.3,183.41 239.43,183.97 241.55,184.51 243.68,185.04 245.81,185.55 247.94,186.05 250.07,186.55 252.2,187.03 254.33,187.5 256.46,187.96 258.59,188.4 260.72,188.84 262.85,189.27 264.97,189.69 267.1,190.1 269.23,190.51 271.36,190.9 273.49,191.29 275.62,191.67 277.75,192.04 279.88,192.4 282.01,192.76 284.14,193.11 286.27,193.45 288.39,193.79 290.52,194.12 292.65,194.44 294.78,194.76 296.91,195.07 299.04,195.38 301.17,195.68 303.3,195.97 305.43,196.26 307.56,196.55 309.69,196.83 311.82,197.1 313.94,197.37 316.07,197.64 318.2,197.9 320.33,198.16 322.46,198.41 324.59,198.66 326.72,198.9 328.85,199.14 330.98,199.38 333.11,199.61 335.24,199.84 337.36,200.07 339.49,200.29 341.62,200.51 343.75,200.72 345.88,200.94 348.01,201.14 350.14,201.35 352.27,201.55 354.4,201.75 356.53,201.95 358.66,202.14 360.78,202.33\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"65.65\" y1=\"96.48\" x2=\"300.58\" y2=\"96.48\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"300.58\" y1=\"96.48\" x2=\"300.58\" y2=\"228.63\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"65.65\" y1=\"228.63\" x2=\"124.38\" y2=\"96.48\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"65.65\" y1=\"228.63\" x2=\"300.58\" y2=\"195.59\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"124.38\" y1=\"96.48\" x2=\"124.38\" y2=\"228.63\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"370\" y=\"246.63\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"73.65\" y=\"32\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"51.65\" y=\"244.63\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"124.38,220.63 132.38,220.63 132.38,228.63\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"65.65\" cy=\"96.48\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"49.65\" y=\"100.48\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"124.38\" cy=\"96.48\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"128.38\" y=\"88.48\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"300.58\" cy=\"96.48\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"306.58\" y=\"90.48\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"300.58\" cy=\"228.63\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"296.58\" y=\"246.63\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"300.58\" cy=\"195.59\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"307.58\" y=\"189.59\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"124.38\" cy=\"228.63\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"119.38\" y=\"246.63\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">G</text></svg>",
      "caption": "第（3）问：用矩形 $OCBA$ 面积减去 $\\triangle OCE$ 与 $\\triangle OAF$ 的面积",
      "legend": [
        {
          "color": "#e11d48",
          "style": "dash",
          "label": "垂线 $EG$，得 $S_{\\text{矩形}OCBA}=4S_{\\text{矩形}OCEG}=4$"
        },
        {
          "color": "#2563eb",
          "style": "fill",
          "label": "$\\triangle OCE$，面积为 $\\dfrac{1}{2}$"
        },
        {
          "color": "#16a34a",
          "style": "fill",
          "label": "$\\triangle OAF$，面积为 $\\dfrac{1}{2}$"
        },
        {
          "color": "#f59e0b",
          "style": "fill",
          "label": "阴影四边形 $OEBF$，面积为 $4-\\dfrac{1}{2}-\\dfrac{1}{2}=3$"
        }
      ]
    }
  ],
  "check": "第（3）问取具体矩形检验：取 $OC=1$，$OA=4$，则 $C(0,1)$、$B(4,1)$、$A(4,0)$，交点 $E(1,1)$、$F\\left(4,\\dfrac{1}{4}\\right)$；此时 $CE=1$，$BE=3$ 满足 $CE=\\dfrac{1}{3}BE$，$S_{\\text{矩形}OCBA}=4$，$S_{\\triangle OCE}=\\dfrac{1}{2}\\times1\\times1=\\dfrac{1}{2}$，$S_{\\triangle OAF}=\\dfrac{1}{2}\\times4\\times\\dfrac{1}{4}=\\dfrac{1}{2}$，阴影面积为 $4-\\dfrac{1}{2}-\\dfrac{1}{2}=3$，正确。",
  "pitfalls": [
    "把 $CE=\\dfrac{1}{2}BE$ 错看成 $CE=\\dfrac{1}{2}BC$，忘记整条边 $BC=CE+BE=3CE$。",
    "第（3）问把 $S_{\\triangle OCE}$ 错算成 $|k|=1$，漏乘 $\\dfrac{1}{2}$，会错填成 $2$。"
  ],
  "summary": "反比例函数阅读探究题：严格模仿材料的辅助线（向坐标轴作垂线），利用“两个小矩形面积都等于 $|k|$”建立比例；不规则阴影面积用矩形减直角三角形。"
},
"25": {
  "answer": "（1）猜想：$\\angle AFP=\\angle ACD$（证明见步骤）；（2）$\\dfrac{AP}{PC}=\\dfrac{2}{3}$；（3）$\\dfrac{AF}{AB}$ 的值为 $\\dfrac{5}{4}$ 或 $\\dfrac{5-\\sqrt{5}}{4}$ 或 $\\dfrac{5+\\sqrt{5}}{4}$",
  "knowledge": [
    {
      "name": "同角的余角相等与等角的余角相等",
      "content": "两个角与同一个角（或相等的角）的和都是 $90^\\circ$，则这两个角相等。矩形中过对角线作垂线时，反复用这一性质转移角、证等腰三角形。"
    },
    {
      "name": "八字型相似与中位线（A 字型相似）",
      "content": "矩形的对边平行，遇到对角线被一条直线截断时，常由平行线构造“A 字型”相似（求线段倍分）和“八字型”相似（直接得到对角线两段之比）。"
    },
    {
      "name": "动点相似分类讨论",
      "content": "当两三角形已有一对相等的内角（如平行线带来的内错角 $\\angle BAP=\\angle DCP$），要使两三角形相似，既要讨论这对等角互为对应角时的两种边比配对，也要检验这对等角不互为对应角时能否成立。"
    }
  ],
  "keys": [
    {
      "q": "矩形 $ABCD$ 中，$AD>AB$",
      "m": "矩形四个角都是 $90^\\circ$，$AD\\parallel BC$，$AB\\parallel CD$，$AD=BC$，$AB=CD$。",
      "at": [
        [
          1,
          "$\\because$ 四边形 $ABCD$ 是矩形"
        ],
        [
          3,
          "$\\because AD\\parallel BC$，$AD=BC$"
        ],
        [
          4,
          "$\\because AB\\parallel CD$"
        ]
      ]
    },
    {
      "q": "过点 $P$ 作 $EF\\perp AC$ 分别交射线 $AB$、射线 $AD$ 于点 $E, F$",
      "m": "得到 $\\angle APF=\\angle APE=90^\\circ$，不仅能证第（1）问角相等，还能得到 $\\triangle APF\\sim\\triangle ADC$ 把 $AF$ 与 $AP$ 联系起来。",
      "at": [
        [
          1,
          "$\\because EF\\perp AC$"
        ],
        [
          2,
          "$\\because EF\\perp AC$"
        ],
        [
          4,
          "$\\because\\angle APF=\\angle ADC=90^\\circ$"
        ]
      ]
    },
    {
      "q": "若 $BP=AB$，且 $F$ 为 $AD$ 中点",
      "m": "第（2）问中由 $BP=AB$ 和 $\\angle APE=90^\\circ$ 可证出 $BE=BP=AB$（点 $B$ 是 $AE$ 中点），再配合 $AF=\\dfrac{1}{2}AD$ 求 $BG$ 和 $CG$。",
      "at": [
        [
          2,
          "$\\because BP=AB$"
        ],
        [
          3,
          "$\\because F$ 为 $AD$ 中点"
        ]
      ]
    },
    {
      "q": "若 $AD=2AB$",
      "m": "第（3）问中设 $AB=a$，则 $AD=2a$、$CD=a$、$AC=\\sqrt{5}a$，进而 $AF=\\dfrac{\\sqrt{5}}{2}AP$。",
      "at": [
        [
          4,
          "设 $AB=a$（$a>0$），则 $CD=a$，$AD=2a$"
        ]
      ]
    },
    {
      "q": "使 $\\triangle ABP$ 与 $\\triangle CPD$ 相似",
      "m": "没有用符号 $\\sim$ 固定顶点顺序，需要全面分类讨论。",
      "at": [
        [
          5,
          "情况一：$\\triangle ABP\\sim\\triangle CDP$"
        ],
        [
          5,
          "情况二：$\\triangle ABP\\sim\\triangle CPD$"
        ]
      ]
    },
    {
      "goal": true,
      "q": "直接写出 $\\frac{AF}{AB}$ 的值",
      "m": "求出所有符合条件的 $AP$ 后，换算成 $\\dfrac{AF}{AB}$。"
    }
  ],
  "idea": "第（1）问用同角的余角相等证明；第（2）问由 $BP=AB$ 和 $\\angle APE=90^\\circ$ 证出 $BE=AB$，标出 $EF$ 与 $BC$ 的交点 $G$，先后用 $\\triangle EBG\\sim\\triangle EAF$ 和 $\\triangle AFP\\sim\\triangle CGP$ 求出 $\\dfrac{AP}{PC}$；第（3）问设 $AB=a$，先由 $\\triangle APF\\sim\\triangle ADC$ 把 $\\dfrac{AF}{AB}$ 化成用 $AP$ 表示，再利用内错角 $\\angle BAP=\\angle DCP$ 分类讨论求出所有 $AP$。",
  "steps": [
    {
      "title": "（1）猜想并证明 $\\angle AFP=\\angle ACD$",
      "work": [
        "猜想：$\\angle AFP=\\angle ACD$",
        "证明：$\\because$ 四边形 $ABCD$ 是矩形，$\\therefore\\angle ADC=90^\\circ$（矩形的四个角都是直角）",
        "$\\therefore\\angle DAC+\\angle ACD=90^\\circ$（直角三角形的两个锐角互余）",
        "$\\because EF\\perp AC$，$\\therefore\\angle APF=90^\\circ$（垂直的定义）",
        "$\\therefore\\angle PAF+\\angle AFP=90^\\circ$（直角三角形的两个锐角互余）",
        "$\\because$ 点 $P$ 在 $AC$ 上，点 $F$ 在射线 $AD$ 上，$\\therefore\\angle PAF$ 与 $\\angle DAC$ 是同一个角",
        "$\\therefore\\angle AFP=\\angle ACD$（同角的余角相等）"
      ],
      "why": "$\\angle AFP$ 和 $\\angle ACD$ 所在的两个直角三角形共用 $\\angle DAC$，用同角的余角相等一步就能证出。"
    },
    {
      "title": "（2）证出 $BE=AB$，确定点 $B$ 是 $AE$ 的中点",
      "work": [
        "$\\because BP=AB$，$\\therefore\\angle BAP=\\angle BPA$（等边对等角）",
        "$\\because EF\\perp AC$，$\\therefore\\angle APE=90^\\circ$（垂直的定义）",
        "在 $\\mathrm{Rt}\\triangle APE$ 中，$\\angle E+\\angle BAP=90^\\circ$（直角三角形的两个锐角互余）",
        "又 $\\because\\angle BPE+\\angle BPA=\\angle APE=90^\\circ$",
        "$\\therefore\\angle E=\\angle BPE$（等角的余角相等）",
        "$\\therefore BE=BP$（等角对等边）",
        "$\\therefore BE=BP=AB$（第一幅图中红色等长标记），即点 $B$ 是线段 $AE$ 的中点，$\\dfrac{EB}{EA}=\\dfrac{1}{2}$"
      ],
      "why": "在直角三角形 $APE$ 里，一旦有一点 $B$ 满足 $BA=BP$，用等角的余角相等立刻就能推出 $BE=BP$，从而把点 $B$ 变成斜边 $AE$ 的中点。"
    },
    {
      "title": "（2）设 $EF$ 交 $BC$ 于点 $G$，两次用相似求 $\\dfrac{AP}{PC}$",
      "work": [
        "设线段 $EF$ 与 $BC$ 相交于点 $G$（第一幅图中红色点 $G$）",
        "$\\because AD\\parallel BC$，$AD=BC$（矩形的对边平行且相等），$\\therefore BG\\parallel AF$",
        "$\\therefore\\triangle EBG\\sim\\triangle EAF$（平行于三角形一边的直线和其他两边相交，所构成的三角形与原三角形相似）",
        "$\\therefore\\dfrac{BG}{AF}=\\dfrac{EB}{EA}=\\dfrac{1}{2}$（相似三角形的对应边成比例），即 $BG=\\dfrac{1}{2}AF$",
        "$\\because F$ 为 $AD$ 中点，$\\therefore AF=\\dfrac{1}{2}AD=\\dfrac{1}{2}BC$",
        "$\\therefore BG=\\dfrac{1}{2}AF=\\dfrac{1}{4}BC$",
        "$\\therefore CG=BC-BG=BC-\\dfrac{1}{4}BC=\\dfrac{3}{4}BC$",
        "$\\because AF\\parallel CG$，$\\therefore\\angle FAP=\\angle GCP$，$\\angle AFP=\\angle CGP$（两直线平行，内错角相等）",
        "$\\therefore\\triangle AFP\\sim\\triangle CGP$（两角分别相等的两个三角形相似，第一幅图中红色区域与蓝色区域）",
        "$\\therefore\\dfrac{AP}{PC}=\\dfrac{AF}{CG}=\\dfrac{\\dfrac{1}{2}BC}{\\dfrac{3}{4}BC}=\\dfrac{2}{3}$（相似三角形的对应边成比例）"
      ],
      "why": "要求对角线两段之比 $\\dfrac{AP}{PC}$，看到 $AF\\parallel BC$ 就联想到八字型相似 $\\triangle AFP\\sim\\triangle CGP$，只要把 $AF$ 和 $CG$ 都用 $BC$ 表示出来就能消去 $BC$。"
    },
    {
      "title": "（3）建立 $AF$ 与 $AP$ 的关系，并找出公共内错角",
      "work": [
        "设 $AB=a$（$a>0$），则 $CD=a$，$AD=2a$",
        "在 $\\mathrm{Rt}\\triangle ADC$ 中，$AC=\\sqrt{AD^2+CD^2}=\\sqrt{(2a)^2+a^2}=\\sqrt{5}a$（勾股定理）",
        "$\\because\\angle APF=\\angle ADC=90^\\circ$，$\\angle PAF=\\angle DAC$（公共角）",
        "$\\therefore\\triangle APF\\sim\\triangle ADC$（两角分别相等的两个三角形相似）",
        "$\\therefore\\dfrac{AF}{AC}=\\dfrac{AP}{AD}$（相似三角形的对应边成比例）",
        "$\\therefore AF=\\dfrac{AC}{AD}\\cdot AP=\\dfrac{\\sqrt{5}a}{2a}\\cdot AP=\\dfrac{\\sqrt{5}}{2}AP$",
        "设 $AP=x$（$0<x<\\sqrt{5}a$），则 $CP=\\sqrt{5}a-x$，且 $\\dfrac{AF}{AB}=\\dfrac{\\sqrt{5}x}{2a}$",
        "$\\because AB\\parallel CD$，$\\therefore\\angle BAP=\\angle DCP$（两直线平行，内错角相等）"
      ],
      "why": "动点是 $P$，相似条件只涉及 $P$、不直接涉及 $F$，所以先用相似把 $\\dfrac{AF}{AB}$ 换算成 $AP$，再专心求 $AP$。"
    },
    {
      "title": "（3）分类讨论 $\\triangle ABP$ 与 $\\triangle CPD$ 相似，求 $\\dfrac{AF}{AB}$",
      "work": [
        "因为 $\\angle BAP=\\angle DCP$，先讨论 $\\angle BAP$ 与 $\\angle DCP$ 互为对应角的两种情形（第二幅图）",
        "情况一：$\\triangle ABP\\sim\\triangle CDP$，此时 $\\dfrac{AB}{CD}=\\dfrac{AP}{CP}$",
        "代入 $AB=CD=a$，得 $\\dfrac{a}{a}=\\dfrac{x}{\\sqrt{5}a-x}$，即 $x=\\sqrt{5}a-x$",
        "$2x=\\sqrt{5}a$，$x=\\dfrac{\\sqrt{5}}{2}a$（满足 $0<x<\\sqrt{5}a$，对应第二幅图中蓝色虚线 $P_2F_2$）",
        "此时 $\\dfrac{AF}{AB}=\\dfrac{\\sqrt{5}}{2a}\\cdot\\dfrac{\\sqrt{5}}{2}a=\\dfrac{5}{4}$",
        "情况二：$\\triangle ABP\\sim\\triangle CPD$，此时 $\\dfrac{AB}{CP}=\\dfrac{AP}{CD}$",
        "代入得 $\\dfrac{a}{\\sqrt{5}a-x}=\\dfrac{x}{a}$，交叉相乘得 $x(\\sqrt{5}a-x)=a^2$",
        "$x^2-\\sqrt{5}ax+a^2=0$（展开并移项）",
        "用求根公式解得 $x=\\dfrac{\\sqrt{5}a\\pm\\sqrt{5a^2-4a^2}}{2}=\\dfrac{\\sqrt{5}\\pm1}{2}a$",
        "① 当 $x=\\dfrac{\\sqrt{5}-1}{2}a$ 时（满足 $0<x<\\sqrt{5}a$，对应第二幅图中红色虚线 $P_1F_1$）：$\\dfrac{AF}{AB}=\\dfrac{\\sqrt{5}}{2a}\\cdot\\dfrac{\\sqrt{5}-1}{2}a=\\dfrac{5-\\sqrt{5}}{4}$",
        "② 当 $x=\\dfrac{\\sqrt{5}+1}{2}a$ 时（满足 $0<x<\\sqrt{5}a$，对应第二幅图中绿色虚线 $P_3F_3$）：$\\dfrac{AF}{AB}=\\dfrac{\\sqrt{5}}{2a}\\cdot\\dfrac{\\sqrt{5}+1}{2}a=\\dfrac{5+\\sqrt{5}}{4}$",
        "再检验 $\\angle BAP$ 与 $\\angle DCP$ 不互为对应角的情形：因为 $\\angle BAP=\\angle DCP$，若两角不互为对应角，则 $\\triangle ABP$ 中必有另一角等于 $\\angle BAP$，且 $\\triangle CPD$ 中必有另一角等于 $\\angle DCP$（两个三角形都以 $\\angle BAP$ 为底角成等腰三角形）",
        "在 $\\triangle ABP$ 中：若 $\\angle ABP=\\angle BAP$，则 $PA=PB$，结合 $\\angle ABC=90^\\circ$ 用等角的余角相等得 $PB=PC$，即 $P$ 为 $AC$ 中点，$x=\\dfrac{\\sqrt{5}}{2}a$（已包含在情况一中）；若 $\\angle APB=\\angle BAP$，则 $BP=AB=a$，过点 $B$ 作 $BM\\perp AC$ 于点 $M$，由 $\\triangle AMB\\sim\\triangle ABC$ 得 $\\dfrac{AM}{AB}=\\dfrac{AB}{AC}$，故 $AM=\\dfrac{a^2}{\\sqrt{5}a}=\\dfrac{a}{\\sqrt{5}}$，由等腰三角形三线合一得 $x=AP=2AM=\\dfrac{2}{\\sqrt{5}}a$",
        "在 $\\triangle CPD$ 中：若 $\\angle CDP=\\angle DCP$，则 $PC=PD$，结合 $\\angle ADC=90^\\circ$ 用等角的余角相等得 $PD=PA$，即 $P$ 为 $AC$ 中点，$x=\\dfrac{\\sqrt{5}}{2}a$（已包含在情况一中）；若 $\\angle CPD=\\angle DCP$，则 $DP=CD=a$，过点 $D$ 作 $DN\\perp AC$ 于点 $N$，由 $\\triangle CND\\sim\\triangle CDA$ 得 $CN=\\dfrac{CD^2}{AC}=\\dfrac{a}{\\sqrt{5}}$，由等腰三角形三线合一得 $CP=2CN=\\dfrac{2}{\\sqrt{5}}a$，故 $x=AC-CP=\\sqrt{5}a-\\dfrac{2}{\\sqrt{5}}a=\\dfrac{3}{\\sqrt{5}}a$",
        "比较两三角形所需的 $x$：公共值只有 $x=\\dfrac{\\sqrt{5}}{2}a$（情况一），而 $\\dfrac{2}{\\sqrt{5}}a\\ne\\dfrac{3}{\\sqrt{5}}a$，故不再产生新解",
        "综上，$\\dfrac{AF}{AB}$ 的值为 $\\dfrac{5}{4}$ 或 $\\dfrac{5-\\sqrt{5}}{4}$ 或 $\\dfrac{5+\\sqrt{5}}{4}$"
      ],
      "why": "先按等角 $\\angle BAP=\\angle DCP$ 对应写出两种比例式，得到三个解，再确认其他对应方式不会漏出第四个解，整个讨论才严密无遗漏。"
    }
  ],
  "crux": 2,
  "end": [
    5,
    "综上，$\\dfrac{AF}{AB}$ 的值为 $\\dfrac{5}{4}$ 或 $\\dfrac{5-\\sqrt{5}}{4}$ 或 $\\dfrac{5+\\sqrt{5}}{4}$"
  ],
  "figures": [
    {
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 403.12\"><polygon points=\"67.31,67.31 205,67.31 177.46,122.38\" fill=\"#e11d48\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"342.69,205 136.15,205 177.46,122.38\" fill=\"#2563eb\" fill-opacity=\"0.15\" stroke=\"none\"/><polygon points=\"67.31,67.31 67.31,205 342.69,205 342.69,67.31\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"67.31\" y1=\"67.31\" x2=\"342.69\" y2=\"205\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"67.31\" y1=\"205\" x2=\"67.31\" y2=\"342.69\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"67.31\" y1=\"342.69\" x2=\"205\" y2=\"67.31\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"67.31\" y1=\"205\" x2=\"177.46\" y2=\"122.38\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"72.31\" y1=\"136.15\" x2=\"62.31\" y2=\"136.15\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"72.31\" y1=\"273.85\" x2=\"62.31\" y2=\"273.85\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"119.38\" y1=\"159.69\" x2=\"125.38\" y2=\"167.69\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><polyline points=\"169.41,118.36 173.44,110.31 181.49,114.33\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"67.31\" cy=\"67.31\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"52.31\" y=\"61.31\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"67.31\" cy=\"205\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"51.31\" y=\"209\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"342.69\" cy=\"205\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"348.69\" y=\"219\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"342.69\" cy=\"67.31\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"348.69\" y=\"61.31\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"205\" cy=\"67.31\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"201\" y=\"59.31\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"177.46\" cy=\"122.38\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"185.46\" y=\"126.38\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text><circle cx=\"67.31\" cy=\"342.69\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"51.31\" y=\"348.69\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"136.15\" cy=\"205\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"142.15\" y=\"221\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">G</text></svg>",
      "caption": "第（2）问：证出 $BE=BP=AB$ 后，利用 $\\triangle AFP\\sim\\triangle CGP$ 求 $\\dfrac{AP}{PC}$",
      "legend": [
        {
          "color": "#e11d48",
          "style": "fill",
          "label": "$\\triangle AFP$；红色刻度标出相等线段 $AB=BP=BE$，红点 $G$ 为 $EF$ 与 $BC$ 的交点"
        },
        {
          "color": "#2563eb",
          "style": "fill",
          "label": "$\\triangle CGP$，与 $\\triangle AFP$ 相似"
        }
      ]
    },
    {
      "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 430 289.18\"><polygon points=\"63.06,77.88 63.06,226.12 359.53,226.12 359.53,77.88\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"63.06\" y1=\"77.88\" x2=\"359.53\" y2=\"226.12\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"145\" y1=\"118.85\" x2=\"165.49\" y2=\"77.88\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"211.29\" y1=\"152\" x2=\"248.35\" y2=\"77.88\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"277.59\" y1=\"185.15\" x2=\"331.22\" y2=\"77.88\" stroke=\"#16a34a\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"137.85,115.28 141.42,108.12 148.58,111.7\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"204.14,148.42 207.72,141.27 214.87,144.84\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"270.43,181.57 274.01,174.41 281.16,177.99\" stroke=\"#16a34a\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"63.06\" cy=\"77.88\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"48.06\" y=\"71.88\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"63.06\" cy=\"226.12\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"48.06\" y=\"240.12\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"359.53\" cy=\"226.12\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"365.53\" y=\"240.12\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"359.53\" cy=\"77.88\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"365.53\" y=\"71.88\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"145\" cy=\"118.85\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"131\" y=\"135.85\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">P<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"165.49\" cy=\"77.88\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"157.49\" y=\"68.88\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">F<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"211.29\" cy=\"152\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"197.29\" y=\"169\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">P<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"248.35\" cy=\"77.88\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"240.35\" y=\"68.88\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">F<tspan font-size=\"11\" dy=\"4\">2</tspan></text><circle cx=\"277.59\" cy=\"185.15\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"261.59\" y=\"202.15\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">P<tspan font-size=\"11\" dy=\"4\">3</tspan></text><circle cx=\"331.22\" cy=\"77.88\" r=\"2.4\" fill=\"#16a34a\"/><text x=\"323.22\" y=\"68.88\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#16a34a\">F<tspan font-size=\"11\" dy=\"4\">3</tspan></text></svg>",
      "caption": "第（3）问：使 $\\triangle ABP$ 与 $\\triangle CPD$ 相似的三个位置（均满足 $AF<AD$）",
      "legend": [
        {
          "color": "#e11d48",
          "style": "dash",
          "label": "$P_1F_1$：对应 $x=\\dfrac{\\sqrt{5}-1}{2}a$，$\\dfrac{AF_1}{AB}=\\dfrac{5-\\sqrt{5}}{4}$"
        },
        {
          "color": "#2563eb",
          "style": "dash",
          "label": "$P_2F_2$：$P_2$ 为 $AC$ 中点，$\\dfrac{AF_2}{AB}=\\dfrac{5}{4}$"
        },
        {
          "color": "#16a34a",
          "style": "dash",
          "label": "$P_3F_3$：对应 $x=\\dfrac{\\sqrt{5}+1}{2}a$，$\\dfrac{AF_3}{AB}=\\dfrac{5+\\sqrt{5}}{4}$"
        }
      ]
    }
  ],
  "check": "第（2）问换一种方法检验：过点 $B$ 作 $BM\\perp AC$ 于 $M$，因 $BA=BP$ 得 $AM=\\dfrac{1}{2}AP$；由 $\\triangle AMB\\sim\\triangle ABC$ 得 $AB^2=AM\\cdot AC=\\dfrac{1}{2}AP\\cdot AC$；由 $\\triangle APF\\sim\\triangle ADC$ 及 $AF=\\dfrac{1}{2}AD$ 得 $AD^2=2AP\\cdot AC$；从而 $AC^2=AD^2+AB^2=\\dfrac{5}{2}AP\\cdot AC$，即 $\\dfrac{AP}{AC}=\\dfrac{2}{5}$，故 $\\dfrac{AP}{PC}=\\dfrac{2}{3}$，完全一致。",
  "pitfalls": [
    "第（3）问只解出 $P$ 为 $AC$ 中点这一种全等情形，漏掉 $\\triangle ABP\\sim\\triangle CPD$ 推出的另外两个解。",
    "第（3）问把 $AF=\\dfrac{\\sqrt{5}}{2}AP$ 写反成 $AF=\\dfrac{2}{\\sqrt{5}}AP$，导致结果全部算错。在 $\\mathrm{Rt}\\triangle APF$ 中 $AF$ 是斜边，一定大于直角边 $AP$。"
  ],
  "summary": "矩形对角线垂线综合题：善用互余转移角、用等角余角证中点、用八字型相似求线段比；动点相似先把目标线段用动点位移表示，再按等角对应分类求解。"
}
} };
