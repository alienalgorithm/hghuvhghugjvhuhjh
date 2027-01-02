/* 2025年山东省实验中学推荐生自主招生数学样题 · 推荐生专属题库 */
(window.QC_ZP_PAPERS = window.QC_ZP_PAPERS || {})["zp-ssy-math-sample-2025"] = {
  id: "zp-ssy-math-sample-2025",
  title: "2025年山东省实验中学推荐生自主招生数学样题",
  shortTitle: "2025省实验自主招生数学样题",
  grade: "九年级",
  subject: "数学",
  year: "2025",
  district: "山东省实验中学",
  sourceOrg: "山东省实验中学推荐生自主招生",
  examDate: "2025年 · 推荐生自主招生样题",
  examType: "样题",
  totalScore: 150,
  duration: 120,
  summary: "全卷共 2 大题 12 小题（填空 8 题 64 分、解答 4 题 86 分，满分 150 分），覆盖均值不等式配凑、黄金三角形、3 的幂次分拆递推、外接圆切线与调和四边形、二次函数最值嵌套、重心与旋转相似、埃及分数最值、质数与丢番图方程、根式配对化简、二次函数与外接圆综合及等腰三角形轴对称相似等典型自招压轴考点。",
  sections: [
    {
      id: "sec-1",
      title: "一、填空题（本大题共 8 小题，每小题 8 分，满分 64 分）",
      type: "fill",
      instruction: "请直接将最简结果填入横线上。",
      questions: [
        {
          num: 1,
          points: 8,
          stem: "设 $m>0$，$n>0$，且 $2m+n=2$，则 $\\dfrac{2}{m}+\\dfrac{2m}{m+n}$ 的最小值为________。",
          answer: "1+2√2",
          accept: ["2√2+1", "1 + 2√2", "2√2 + 1", "1+2根号2", "2根号2+1"],
          keyPoint: "用 $2=m+(m+n)$ 代换分子裂项，再对互为倒数结构的两项用基本不等式求最小值。"
        },
        {
          num: 2,
          points: 8,
          stem: "已知：点 $A$ 不在直线 $l$ 上，在直线 $l$ 上依次排列的三点 $B,C,D$ 满足：$AB=AC=CD$，$\\dfrac{1}{CD}=\\dfrac{1}{BD}+\\dfrac{1}{CD+BD}$，那么 $\\angle BAC=$ ________。",
          answer: "36°",
          accept: ["36", "36度"],
          keyPoint: "由分式等式导出 $BC/AC=(\\sqrt{5}-1)/2$（黄金比例），构造黄金三角形相似得顶角 $36^\\circ$。"
        },
        {
          num: 3,
          points: 8,
          stem: "把 $100$ 表示为 $3$ 的非负整数次幂的和，比如 $100=3^4+3^2+3^2+3^0$；像这样的不同的表示方法的总数是________。",
          answer: "402",
          accept: ["402种"],
          keyPoint: "按是否含 $3^0=1$ 建立递推 $f(3k+1)=f(3k+2)=f(3k)$ 且 $f(3k)=f(3k-3)+f(k)$，只需算到 $f(33)$ 累加即得 $402$。"
        },
        {
          num: 4,
          points: 8,
          stem: "$\\triangle ABC$ 中，$AB=AC$，过 $B$ 作 $\\triangle ABC$ 的外接圆的切线，这条切线与边 $CA$ 的延长线交于 $K$，过 $K$ 作 $\\triangle ABC$ 的外接圆的另一条切线，切点为 $P$，则 $\\dfrac{PB}{PC}$ 的值是________。",
          answer: "2",
          accept: ["2.0"],
          keyPoint: "由弦切角相似与切线长相等得 $PA\\cdot BC=PC\\cdot AB$（调和四边形），再结合托勒密定理与 $AB=AC$ 立得 $PB/PC=2$。"
        },
        {
          num: 5,
          points: 8,
          stem: "函数 $y=x^2-2(2k-1)x+3k^2-2k+6$ 的最小值为 $m$，则当 $m$ 达到最大时，$x=$ ________。",
          answer: "1",
          accept: ["1.0"],
          keyPoint: "两次配方：先对 $x$ 配方得 $m=-k^2+2k+5$（在 $x=2k-1$ 处取到），再对 $k$ 配方求 $m$ 最大时的 $k=1$，最后代回求 $x=1$。"
        },
        {
          num: 6,
          points: 8,
          stem: "设 $\\triangle ABC$ 的重心为 $G$，作两个正方形 $GBKL$ 和 $GCMN$（顶点字母均按逆时针排列）分别位于射线 $GB$ 和 $GC$ 的左侧。边 $BC$ 中点为 $A_1$，正方形 $GBKL$ 的中心与正方形 $GCMN$ 的中心连线的中点为 $A_2$，则 $\\dfrac{AG}{A_1A_2}$ 的值是________。",
          answer: "2√2",
          accept: ["2根号2", "√8", "2*√2"],
          keyPoint: "旋转位似（手拉手相似）：两中心连线由 $BC$ 绕 $G$ 逆时针旋转 $45^\\circ$ 并缩放 $\\frac{\\sqrt{2}}{2}$ 倍得到，故 $\\triangle GA_2A_1$ 为等腰直角三角形，结合重心 $AG=2GA_1$ 得 $2\\sqrt{2}$。"
        },
        {
          num: 7,
          points: 8,
          stem: "设正整数 $x,y,z$ 满足：$\\dfrac{1}{x}+\\dfrac{1}{y}+\\dfrac{1}{z}<1$，则 $\\dfrac{1}{x}+\\dfrac{1}{y}+\\dfrac{1}{z}$ 的最大值是________。",
          answer: "41/42",
          accept: ["41 / 42"],
          keyPoint: "设 $1\\le x\\le y\\le z$ 逐层收紧范围，在 $(2,3,7)$ 处取到最大埃及分数和 $\\frac{41}{42}$。"
        },
        {
          num: 8,
          points: 8,
          stem: "已知当 $s,t$ 都是质数时，关于 $x$ 的方程 $x^2+sx+t^4=0$ 有整数解，则质数 $s=$ ________。",
          answer: "17",
          accept: ["17"],
          keyPoint: "利用韦达定理将两负整数根转化为 $uv=t^4$、$u+v=s$，枚举 $t^4$ 的因数分解并结合奇偶性与质数条件唯一锁定 $t=2,s=17$。"
        }
      ]
    },
    {
      id: "sec-2",
      title: "二、解答题（本大题共 4 小题，满分 86 分）",
      type: "fill",
      instruction: "解答应写出文字说明、证明过程或演算步骤。（原卷标注本大题共 4 小题满分 86 分、未单列小题分值，此处按 20、22、22、22 分分配以便自评计分。）",
      questions: [
        {
          num: 9,
          points: 20,
          mode: "self",
          stem: "计算：$\\dfrac{\\sum_{n=1}^{99}\\sqrt{10+\\sqrt{n}}}{\\sum_{n=1}^{99}\\sqrt{10-\\sqrt{n}}}$ 的值。",
          answer: "$\\sqrt{2}+1$",
          keyPoint: "首尾配对 $n$ 与 $100-n$：利用 $x^2+y^2=100$ 将 $2(10\\pm x)(10\\pm y)$ 化为完全平方，证得每对之和的比恒为 $\\sqrt{2}+1$。"
        },
        {
          num: 10,
          points: 22,
          mode: "self",
          stem: "已知抛物线 $y=-\\dfrac{1}{6}x^2+bx+c$ 的顶点为 $P$，与 $x$ 轴的正半轴交于 $A(x_1,0)$、$B(x_2,0)$（$x_1<x_2$）两点，与 $y$ 轴交于点 $C$，$PA$ 是 $\\triangle ABC$ 的外接圆的切线。设 $M\\left(0,-\\dfrac{3}{2}\\right)$，若 $AM\\parallel BC$，求抛物线的解析式。",
          answer: "$y=-\\dfrac{1}{6}x^2+\\dfrac{5}{2}x-6$",
          keyPoint: "由 $AM\\parallel BC$ 得 $x_1=3$；设外接圆圆心在对称轴上，由 $DA^2=DC^2$ 与 $\\mathrm{Rt}\\triangle PAD$ 射影定理立得 $c=-6$，进而解得 $x_2=12$。"
        },
        {
          num: 11,
          points: 22,
          mode: "self",
          stem: "设 $a$ 为质数，$b$ 为正整数，且 $9(2a+b)^2=509(4a+511b)$，求 $a,b$ 的值。",
          answer: "$a=251$，$b=7$",
          keyPoint: "利用质数 $509\\mid(2a+b)$ 设 $2a+b=509k$，消去 $509^2$ 得 $b=9k^2-2k$ 与 $2a=k(511-9k)$，由 $a$ 为质数仅需检验四类因数并排除合数 $493=17\\times 29$。"
        },
        {
          num: 12,
          points: 22,
          mode: "self",
          imageId: "zp_zp-ssy-math-sample-2025_q12",
          stem: "如图，在等腰 $\\triangle ABC$ 中，$AB=AC=\\sqrt{5}$，$D$ 为 $BC$ 边上异于中点的点，点 $C$ 关于直线 $AD$ 的对称点为点 $E$，$EB$ 的延长线与 $AD$ 的延长线交于点 $F$，求 $AD\\cdot AF$ 的值。",
          answer: "$5$",
          keyPoint: "连 $AE$ 得 $AE=AC=AB=\\sqrt{5}$，用等腰三角形导角证 $\\angle AFB=\\angle ABD$，从而 $\\triangle ABD\\sim\\triangle AFB$，立得 $AD\\cdot AF=AB^2=5$。"
        }
      ]
    }
  ]
};
