/* 2024年山东省实验中学推荐生招生考试数学试题（含数学面试真题） · 推荐生专属题库 */
(window.QC_ZP_PAPERS = window.QC_ZP_PAPERS || {})["zp-ssy-math-2024"] = {
  id: "zp-ssy-math-2024",
  title: "2024年山东省实验中学推荐生招生考试数学试题（含数学面试真题）",
  shortTitle: "2024省实验推荐生数学",
  grade: "九年级",
  subject: "数学",
  year: "2024",
  district: "山东省实验中学",
  sourceOrg: "山东省实验中学推荐生招生考试",
  examDate: "2024年5月 · 推荐生招生考试",
  examType: "真题",
  totalScore: 150,
  duration: 120,
  summary: "笔试部分含选择 6 题、填空 8 题、解答 4 题（共 18 题，满分 150 分），涵盖函数性质与抽象函数、数列与裂项求和、三角恒等变换、错位排列、不定方程及圆内接四边形切线综合证明；另附 6 道数学面试真题（立体几何外接球、棱切球、正四面体同位素计数与自由转动最值），全卷共 24 题。",
  sections: [
    {
      id: "sec-1",
      title: "一、选择题（本题共 6 小题，每小题 5 分，共 30 分）",
      type: "mcq",
      instruction: "每小题只有一个选项符合题目要求。",
      questions: [
        {
          num: 1,
          points: 5,
          stem: "一串数：$1, 3, 9, 27, \\cdots$，从第二项开始，每一项都是前一项的三倍．$X_n$ 表示数串中小于等于 $n$ 的个数，则 $X_1 + X_2 + \\cdots + X_{99} + X_{100} = (\\quad)$．",
          options: ["A. $280$", "B. $284$", "C. $380$", "D. $384$"],
          answer: "D",
          keyPoint: "等比数列计数与分段求和（或换序求和）"
        },
        {
          num: 2,
          points: 5,
          stem: "若函数 $y = f(x)$ 的解析式为 $f(x) = \\dfrac{3}{\\sqrt{1 + x^2} + 1 - x}$，则 $f(-2024) + f(-2022) + \\cdots + f(-4) + f(-2) + f(2) + f(4) + \\cdots + f(2022) + f(2024) = (\\quad)$．",
          options: ["A. $3036$", "B. $3032$", "C. $2024$", "D. $1012$"],
          answer: "A",
          keyPoint: "函数对称性（$f(x) + f(-x)$ 为定值）与倒序配对求和"
        },
        {
          num: 3,
          points: 5,
          stem: "已知函数 $f(x)$ 满足 $f(x + y) = f(x) + f(y) + 1$（$x, y \\in \\mathbb{R}$），当 $x > 0$ 时，$f(x) > -1$ 且 $f(1) = 2$，若当 $x \\in [1, 2]$ 时，$f(tx^2 + 2x) + f(x) < 1$ 有解，则 $t$ 的取值范围为（　　）．",
          options: [
            "A. $(-\\infty, -2)$",
            "B. $\\left(-2, -\\dfrac{5}{4}\\right)$",
            "C. $(-2, +\\infty)$",
            "D. $\\left(-\\infty, -\\dfrac{5}{4}\\right)$"
          ],
          answer: "D",
          keyPoint: "抽象函数单调性判定与区间能成立（参变分离）"
        },
        {
          num: 4,
          points: 5,
          stem: "在坐标平面内，到点 $A(1, -2)$ 和点 $B(5, 1)$ 的距离都为 $2$ 的直线共有（　　）条．",
          options: ["A. $4$", "B. $3$", "C. $2$", "D. $1$"],
          answer: "A",
          keyPoint: "两点间距离公式与两圆公切线条数"
        },
        {
          num: 5,
          points: 5,
          stem: "使不等式 $x^2 + px > 5x + 2p - 6$ 对任意 $p \\in [0, 4]$ 都成立的 $x$ 的取值范围为（　　）．",
          options: [
            "A. $(-\\infty, 2) \\cup (3, +\\infty)$",
            "B. $(-\\infty, -1) \\cup (2, +\\infty)$",
            "C. $(-\\infty, 2) \\cup (2, +\\infty)$",
            "D. $(-\\infty, -1) \\cup (3, +\\infty)$"
          ],
          answer: "D",
          keyPoint: "主元变换法与一次函数在闭区间上恒正的条件"
        },
        {
          num: 6,
          points: 5,
          stem: "直线 $y = -\\dfrac{k}{k + 1}x + \\dfrac{1}{k + 1}$ 与 $x$ 轴、$y$ 轴分别交于点 $A$、$B$（$k \\in \\mathbb{Z}_+$），记 $S_k$ 为 $\\triangle AOB$ 在对应 $k$ 时的面积大小，则 $S_1 + S_2 + \\cdots + S_{2024} = (\\quad)$．",
          options: [
            "A. $\\dfrac{1013}{2024}$",
            "B. $\\dfrac{1012}{2025}$",
            "C. $\\dfrac{2023}{4048}$",
            "D. $\\dfrac{2025}{4048}$"
          ],
          answer: "B",
          keyPoint: "一次函数坐标轴截距面积与裂项相消求和"
        }
      ]
    },
    {
      id: "sec-2",
      title: "二、填空题（本题共 8 小题，每小题 5 分，共 40 分）",
      type: "fill",
      instruction: "请将最简结果填入横线处。",
      questions: [
        {
          num: 7,
          points: 5,
          stem: "$\\cos 20^\\circ \\cdot \\cos 40^\\circ \\cdot \\cos 100^\\circ =$ ________．",
          answer: "-1/8",
          accept: ["-1/8", "-0.125", "$-\\frac{1}{8}$", "-\\frac{1}{8}"],
          keyPoint: "诱导公式与二倍角正弦公式连乘化简"
        },
        {
          num: 8,
          points: 5,
          stem: "若 $x = \\dfrac{1}{\\dfrac{1}{2000} + \\dfrac{1}{2001} + \\dfrac{1}{2002} + \\cdots + \\dfrac{1}{2024}}$，则 $x$ 的整数部分是 ________．",
          answer: "80",
          accept: ["80"],
          keyPoint: "不等式放缩法求调和级数片段倒数的整数部分"
        },
        {
          num: 9,
          points: 5,
          stem: "已知 $\\triangle ABC$ 的两条中线的长分别为 $10$，$20$．若第三条中线的长也是整数，则第三条中线的最大值为 ________．",
          answer: "29",
          accept: ["29"],
          keyPoint: "三角形三条中线构成三角形与三边不等关系"
        },
        {
          num: 10,
          points: 5,
          stem: "已知 $a + \\dfrac{1}{b} = -3$，$b + \\dfrac{1}{c} = -17$，$c + \\dfrac{1}{a} = -\\dfrac{11}{25}$，则 $abc =$ ________．",
          answer: "-1",
          accept: ["-1"],
          keyPoint: "三式连乘构造 $abc + \\frac{1}{abc}$ 对称结构求值"
        },
        {
          num: 11,
          points: 5,
          stem: "某校高一年级有五个班，五位老师各教一个班的数学．在某次数学考试中，要求每位数学老师均不在本班监考，则不同的监考安排有 ________ 种．",
          answer: "44",
          accept: ["44"],
          keyPoint: "五个元素的错位排列（错排递推与容斥原理）"
        },
        {
          num: 12,
          points: 5,
          stem: "代数式 $\\sqrt{x^2 + 1} + \\sqrt{x^2 - 8x + 25}$（$0 \\le x \\le 4$）的最小值为 ________．",
          answer: "4√2",
          accept: ["4√2", "$4\\sqrt{2}$", "4\\sqrt{2}", "4sqrt(2)"],
          keyPoint: "配方转化为动点到两定点距离之和（将军饮马模型）"
        },
        {
          num: 13,
          points: 5,
          stem: "若 $x, y, z$ 都为正数，且 $x^2 + y^2 = 4z^2$，则 $\\dfrac{x + y}{z}$ 的最大值为 ________．",
          answer: "2√2",
          accept: ["2√2", "$2\\sqrt{2}$", "2\\sqrt{2}", "2sqrt(2)"],
          keyPoint: "柯西不等式（或基本不等式）求齐次分式最大值"
        },
        {
          num: 14,
          points: 5,
          stem: "已知 $M, n \\in \\mathbb{N}$，且 $M = (n + 5)(n + 10) - 24$，若 $M$ 是一个完全平方数，那么 $n =$ ________．",
          answer: "23",
          accept: ["23"],
          keyPoint: "配方法与平方差因式分解解完全平方不定方程"
        }
      ]
    },
    {
      id: "sec-3",
      title: "三、解答题（本题共 4 小题，每小题 20 分，共 80 分）",
      type: "fill",
      instruction: "请在草稿纸上写出完整的文字说明、证明过程或演算步骤，完成后对照逐题精讲自评。",
      questions: [
        {
          num: 15,
          points: 20,
          mode: "self",
          stem: "已知 $6\\sin^2\\alpha + \\sin\\alpha\\cos\\alpha - 2\\cos^2\\alpha = 0$，$\\alpha \\in \\left(\\dfrac{\\pi}{2}, \\pi\\right)$．\n求 $\\tan\\alpha$ 和 $\\sin\\left(2\\alpha - \\dfrac{\\pi}{3}\\right)$．",
          answer: "$\\tan\\alpha = -\\dfrac{2}{3}$；$\\sin\\left(2\\alpha - \\dfrac{\\pi}{3}\\right) = -\\dfrac{12 + 5\\sqrt{3}}{26}$",
          keyPoint: "齐次三角方程求正切、二倍角万能公式与两角差正弦公式"
        },
        {
          num: 16,
          points: 20,
          mode: "self",
          stem: "若函数 $f(x)$ 的定义域为 $D$，如果 $\\forall x \\in D$，都有 $-x \\in D$，且 $f(-x) = -f(x)$，那么函数 $f(x)$ 就叫做奇函数．已知函数 $f(x) = 3x + \\dfrac{2a}{x} + b$（$a, b \\in \\mathbb{R}$）为奇函数．\n（1）若 $f(2) = 7$，求函数 $f(x)$ 的解析式；\n（2）当 $a = -2$ 时，对任意 $x \\in [1, 4]$，函数 $y = f(x)$ 的图象在函数 $y = t$ 的图象的下方，求实数 $t$ 的范围．",
          answer: "（1）$f(x) = 3x + \\dfrac{2}{x}$（$x \\ne 0$）；（2）$t > 11$",
          keyPoint: "奇函数定义求参、函数单调性与区间恒成立"
        },
        {
          num: 17,
          points: 20,
          mode: "self",
          stem: "对于函数 $f(x)$，若 $f(x_0) = x_0$，则称 $x_0$ 为 $f(x)$ 的“不动点”；若 $f[f(x_0)] = x_0$，则称 $x_0$ 为 $f(x)$ 的“稳定点”．满足函数 $f(x)$ 的“不动点”和“稳定点”的集合分别记为 $A$ 和 $B$，即 $A = \\{x \\mid f(x) = x\\}$，$B = \\{x \\mid f[f(x)] = x\\}$．\n（1）求函数 $f(x) = 3x - 2$ 的“稳定点”；\n（2）设 $f(x) = x^2 - 6$，求集合 $A$ 和 $B$；\n（3）若 $f(x) = x^2 - 2a$，且满足 $A = B \\ne \\varnothing$，求实数 $a$ 的取值范围．",
          answer: "（1）$x = 1$；（2）$A = \\{-2, 3\\}$，$B = \\left\\{\\dfrac{-1 - \\sqrt{21}}{2}, -2, \\dfrac{-1 + \\sqrt{21}}{2}, 3\\right\\}$；（3）$a \\in \\left[-\\dfrac{1}{8}, \\dfrac{3}{8}\\right]$",
          keyPoint: "函数不动点与稳定点、高次方程因式分解与重根判别"
        },
        {
          num: 18,
          points: 20,
          mode: "self",
          imageId: "zp_ssy_math_2024_q18",
          stem: "已知凸四边形 $ABCD$ 有一个外接圆，并且存在一个圆心在边 $AB$ 上，且与该四边形其余三边都相切的圆．某同学认为，当 $AB$ 的长为定值时，$AD$ 与 $BC$ 的和不会随着四边形 $ABCD$ 形状的改变而改变，即 $AD$ 与 $BC$ 的和也为定值．你同意他的观点吗？若同意，请证明；若不同意，请说明理由．",
          answer: "同意，且 $AD + BC = AB$（定值），证明见精讲。",
          keyPoint: "圆内接四边形对角互补、切线长定理与旋转构造全等证明"
        }
      ]
    },
    {
      id: "sec-4",
      title: "四、数学面试真题（本题共 6 小题，思维推演与口述作答）",
      type: "fill",
      instruction: "以下为同年度数学面试真题，侧重立体几何空间想象、组合计数与逻辑表达。请先独立推演并尝试条理清晰地口述思路，再对照逐题精讲自评。",
      questions: [
        {
          num: 19,
          mode: "self",
          stem: "若一个球，其表面积与其体积数值相等，求这个球的半径．",
          answer: "$R = 3$",
          keyPoint: "球的表面积与体积公式"
        },
        {
          num: 20,
          mode: "self",
          imageId: "zp_ssy_math_2024_q20",
          stem: "有一个棱长为 $1$ 的正四面体，求这个正四面体的外接球半径．",
          answer: "$R = \\dfrac{\\sqrt{6}}{4}$",
          keyPoint: "正四面体补形为正方体求外接球半径"
        },
        {
          num: 21,
          mode: "self",
          imageId: "zp_ssy_math_2024_q21",
          stem: "用铁丝围成一个长方体框架，三条棱 $a = 1$，$b = 2$，$c = 3$，求在这个框架中能放入的最大球的半径．",
          answer: "$R = \\dfrac{\\sqrt{5}}{2}$",
          keyPoint: "长方体铁丝框架的棱切球与截面外接圆"
        },
        {
          num: 22,
          mode: "self",
          stem: "$\\text{CH}_4$ 的分子结构是一个正四面体，$\\text{C}$ 在四面体的中心处，$4$ 个 $\\text{H}$ 位于四面体的四个顶点，$\\text{H}$ 的同位素存在 ${}^1_1\\text{H}$、${}^2_1\\text{H}$、${}^3_1\\text{H}$ 三种形式．固定 $\\text{C}$ 不变，那么 $\\text{CH}_4$ 有多少种组合？",
          answer: "$15$ 种",
          keyPoint: "正四面体空间旋转对称染色计数（分类计数 / Burnside 引理）"
        },
        {
          num: 23,
          mode: "self",
          imageId: "zp_ssy_math_2024_q23",
          stem: "若三角形以它的中点三角形三边为折痕，能折成四面体，则称其为“可折三角形”．\n（1）小美说：“边长为 $3, 4, 5$ 的三角形 $ABC$ 是可折三角形，我算出了它的外接球半径”，小美说得对吗？\n（2）求一个周长为 $12$ 的可折三角形，折出的四面体的外接球半径最小值．",
          answer: "（1）不对，边长为 $3, 4, 5$ 的直角三角形不能折成四面体；（2）外接球半径最小值为 $\\dfrac{\\sqrt{6}}{2}$",
          keyPoint: "对棱相等四面体的构成条件、长方体补形与柯西不等式求最值"
        },
        {
          num: 24,
          mode: "self",
          imageId: "zp_ssy_math_2024_q24",
          stem: "现有一长方体，其棱长之和的数值为体积的两倍，其长、宽、高均为整数．\n（1）求此长方体体积的最小值；\n（2）对于上一问中的长方体，存在正四面体可以在其中自由转动，求符合条件的正四面体的棱长最大值．",
          answer: "（1）体积最小值为 $16$（此时长、宽、高为 $2, 2, 4$）；（2）正四面体的棱长最大值为 $2$",
          keyPoint: "对称不定方程排序枚举与空间几何体自由转动的投影宽度极值"
        }
      ]
    }
  ]
};
