/* 2026年8月济南振声高中部选拔数学素养真题卷 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-9-math-a-zhensheng-aug-2026"] = {
  "q": {
    "1": {
      "answer": "定理叙述：直角三角形两条直角边长的平方和等于斜边长的平方，即若直角三角形的两条直角边长分别为 $a$、$b$，斜边长为 $c$，则 $a^2+b^2=c^2$。证明见步骤（赵爽弦图法）。",
      "knowledge": [
        {
          "name": "勾股定理",
          "content": "如果直角三角形的两条直角边长分别为 $a$、$b$，斜边长为 $c$，那么 $a^2+b^2=c^2$。已知直角三角形两边求第三边，或建立三边平方关系时用。"
        },
        {
          "name": "正方形的判定与面积",
          "content": "四条边都相等且四个角都是直角的四边形是正方形，边长为 $m$ 的正方形面积为 $m^2$。用拼图面积法证明几何恒等式时，必须先证明拼出的四边形确实是正方形。"
        },
        {
          "name": "完全平方公式",
          "content": "$(b-a)^2=b^2-2ab+a^2$。展开小正方形面积表达式、与四个直角三角形面积相加化简时用。"
        }
      ],
      "keys": [
        {
          "q": "勾股定理",
          "m": "说明直角三角形两条直角边长与斜边长之间的数量关系：两直角边长的平方和等于斜边长的平方。",
          "at": [
            [
              1,
              "两条直角边长的平方和等于斜边长的平方"
            ]
          ]
        },
        {
          "goal": true,
          "q": "叙述并证明",
          "m": "既要完整准确写出定理文字与字母表达式，又要借助拼图（赵爽弦图）通过面积关系严密证明。"
        }
      ],
      "idea": "先用文字和字母式准确叙述勾股定理，再从边长为 $b-a$ 的小正方形出发延长四条边构造赵爽弦图，依次证出外围四个三角形全等于原直角三角形、外框是边长为 $c$ 的正方形，最后用两种方法表示大正方形的面积，列等式化简即得结论。",
      "steps": [
        {
          "title": "准确叙述勾股定理",
          "work": [
            "文字叙述：直角三角形两条直角边长的平方和等于斜边长的平方",
            "字母表述：如果直角三角形的两条直角边长分别为 $a$、$b$，斜边长为 $c$，那么 $a^2+b^2=c^2$"
          ],
          "why": "叙述定理要先交代前提条件“直角三角形”，再明确哪两条边是直角边、哪条边是斜边，最后写出等量关系。"
        },
        {
          "title": "情形一（$a<b$）：构造赵爽弦图，证明外围四个三角形全等于原直角三角形",
          "work": [
            "不妨设原直角三角形的两条直角边满足 $a\\le b$（若 $a>b$，交换两条直角边的字母名称即可）；先讨论 $a<b$ 的情形",
            "作一个边长为 $b-a$ 的小正方形 $EFGH$（图中红色实线围成的淡红色区域），则 $EF=FG=GH=HE=b-a$，且 $\\angle HEF=\\angle EFG=\\angle FGH=\\angle GHE=90^\\circ$",
            "顺次延长小正方形 $EFGH$ 的四条边：延长 $HE$ 到点 $A$ 使 $EA=a$，延长 $EF$ 到点 $B$ 使 $FB=a$，延长 $FG$ 到点 $C$ 使 $GC=a$，延长 $GH$ 到点 $D$ 使 $HD=a$（这四条延长段为图中蓝色虚线），再连接 $AB$、$BC$、$CD$、$DA$",
            "在 $\\triangle AEB$（图中淡蓝色填充区域）中，$\\because$ 点 $E$ 在线段 $HA$ 上，$\\angle HEF=90^\\circ$，$\\therefore\\angle AEB=180^\\circ-\\angle HEF=90^\\circ$（邻补角互补）",
            "$\\because$ 点 $F$ 在线段 $EB$ 上，$EF=b-a$，$FB=a$，$\\therefore EB=EF+FB=(b-a)+a=b$；又 $AE=a$",
            "$\\therefore\\triangle AEB$ 的两条直角边长分别为 $a$、$b$，与原直角三角形全等（SAS），$\\therefore AB=c$（全等三角形的对应边相等）",
            "在 $\\triangle BFC$、$\\triangle CGD$、$\\triangle DHA$ 中，分别由邻补角互补得 $\\angle BFC=\\angle CGD=\\angle DHA=90^\\circ$，较短直角边 $BF=CG=DH=a$，较长直角边 $FC=FG+GC=(b-a)+a=b$、$GD=GH+HD=(b-a)+a=b$、$HA=HE+EA=(b-a)+a=b$",
            "$\\therefore\\triangle AEB\\cong\\triangle BFC\\cong\\triangle CGD\\cong\\triangle DHA$（SAS），四个三角形均与原直角三角形全等，$\\therefore AB=BC=CD=DA=c$（全等三角形的对应边相等）"
          ],
          "why": "若直接把四个直角三角形硬拼在一起，容易漏掉“各点是否共线、外框能否严密闭合”的论证；先从边长为 $b-a$ 的小正方形出发顺次延长四条边，各点共线自动成立，再反推外围四个三角形全等于原直角三角形，逻辑严密无漏洞。"
        },
        {
          "title": "证明外框四边形 $ABCD$ 是边长为 $c$ 的正方形",
          "work": [
            "$\\because\\triangle AEB$ 中 $\\angle AEB=90^\\circ$，$\\therefore\\angle BAE+\\angle ABE=90^\\circ$（直角三角形的两个锐角互余）",
            "$\\because\\triangle BFC\\cong\\triangle AEB$（对应顶点：$B$ 对 $A$，$F$ 对 $E$，$C$ 对 $B$），$\\therefore\\angle CBF=\\angle BAE$（全等三角形的对应角相等，图中两个绿色弧标出的角）",
            "$\\because$ 点 $F$ 在线段 $BE$ 上，$\\therefore\\angle ABC=\\angle ABE+\\angle CBF=\\angle ABE+\\angle BAE=90^\\circ$",
            "$\\because\\triangle CGD\\cong\\triangle BFC$，$\\therefore\\angle DCG=\\angle CBF$；又点 $G$ 在线段 $CF$ 上，$\\therefore\\angle BCD=\\angle BCF+\\angle DCG=\\angle BCF+\\angle CBF=90^\\circ$",
            "$\\because\\triangle DHA\\cong\\triangle CGD$，$\\therefore\\angle ADH=\\angle DCG$；又点 $H$ 在线段 $DG$ 上，$\\therefore\\angle CDA=\\angle CDG+\\angle ADH=\\angle CDG+\\angle DCG=90^\\circ$",
            "$\\because\\triangle AEB\\cong\\triangle DHA$，$\\therefore\\angle BAE=\\angle ADH$；又点 $E$ 在线段 $HA$ 上，$\\therefore\\angle DAB=\\angle DAH+\\angle BAE=\\angle DAH+\\angle ADH=90^\\circ$",
            "$\\because AB=BC=CD=DA=c$，且 $\\angle ABC=\\angle BCD=\\angle CDA=\\angle DAB=90^\\circ$",
            "$\\therefore$ 四边形 $ABCD$ 是边长为 $c$ 的正方形（四条边相等且四个角都是直角的四边形是正方形）"
          ],
          "why": "不能只凭图形外观就说外框是大正方形；只有证出四个内角都是 $90^\\circ$ 且四边均为 $c$，大正方形的面积才确实等于 $c^2$。"
        },
        {
          "title": "用两种方式表示大正方形面积（并补全 $a=b$ 的情形），推导出结论",
          "work": [
            "当 $a<b$ 时，方法一（直接按大正方形边长算）：$S_{\\text{正方形}ABCD}=c^2$",
            "方法二（按内部拼块相加算）：$S_{\\text{正方形}ABCD}=4S_{\\triangle AEB}+S_{\\text{正方形}EFGH}$",
            "$=4\\times\\dfrac{1}{2}ab+(b-a)^2$（每个直角三角形的面积为 $\\dfrac{1}{2}ab$，中间小正方形的面积为 $(b-a)^2$）",
            "$=2ab+(b^2-2ab+a^2)$（化简 $4\\times\\dfrac{1}{2}ab=2ab$，并用完全平方公式展开 $(b-a)^2$）",
            "$=a^2+b^2$（合并同类项，$2ab$ 与 $-2ab$ 抵消）",
            "两种方法表示的是同一个大正方形的面积，故 $c^2=a^2+b^2$",
            "情形二（$a=b$，即等腰直角三角形）：作互相垂直且交于点 $O$ 的两条线段 $AC$、$BD$，使 $OA=OB=OC=OD=a$，顺次连接 $AB$、$BC$、$CD$、$DA$，则 $\\triangle AOB$、$\\triangle BOC$、$\\triangle COD$、$\\triangle DOA$ 均与原直角三角形全等（SAS），得 $AB=BC=CD=DA=c$，且每个内角均为 $45^\\circ+45^\\circ=90^\\circ$；大正方形 $ABCD$ 的面积 $c^2=4\\times\\dfrac{1}{2}a^2=2a^2=a^2+b^2$",
            "结合情形一与情形二，$\\therefore$ 对任意直角三角形均有 $a^2+b^2=c^2$，勾股定理得证"
          ],
          "why": "同一个图形的面积无论怎么分割计算结果都相同，把两种面积式子划等号就能自然消去交叉项 $2ab$；再补上 $a=b$ 的等腰直角三角形情形，就覆盖了所有直角三角形。"
        }
      ],
      "crux": 2,
      "end": [
        4,
        "$a^2+b^2=c^2$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 380 382.36\"><polygon points=\"52.63,325.02 125.35,203.81 327.37,325.02\" fill=\"#2563eb\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"125.35,203.81 206.16,252.29 254.65,171.48 173.84,123\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"52.63,325.02 327.37,325.02 327.37,50.27 52.63,50.27\" stroke=\"#1f2937\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"52.63\" y1=\"325.02\" x2=\"125.35\" y2=\"203.81\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"327.37\" y1=\"325.02\" x2=\"206.16\" y2=\"252.29\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"327.37\" y1=\"50.27\" x2=\"254.65\" y2=\"171.48\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"52.63\" y1=\"50.27\" x2=\"173.84\" y2=\"123\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"125.35,203.81 206.16,252.29 254.65,171.48 173.84,123\" stroke=\"#e11d48\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"120.72,211.52 128.44,216.15 133.07,208.44\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"213.88,256.92 218.51,249.2 210.79,244.57\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"259.28,163.77 251.56,159.13 246.93,166.85\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"166.12,118.37 161.49,126.08 169.21,130.72\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M63.95,306.15 A22,22 0 0,1 74.63,325.02\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M308.51,313.7 A22,22 0 0,1 327.37,303.02\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"52.63\" cy=\"325.02\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"36.63\" y=\"339.02\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"327.37\" cy=\"325.02\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"333.37\" y=\"339.02\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"327.37\" cy=\"50.27\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"333.37\" y=\"44.27\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"52.63\" cy=\"50.27\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"36.63\" y=\"44.27\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"125.35\" cy=\"203.81\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"107.35\" y=\"207.81\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"206.16\" cy=\"252.29\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"200.16\" y=\"271.29\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"254.65\" cy=\"171.48\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"262.65\" y=\"176.48\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><circle cx=\"173.84\" cy=\"123\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"176.84\" y=\"113\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">H</text><text x=\"96.99\" y=\"270.41\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#2563eb\">a</text><text x=\"262.77\" y=\"281.65\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#2563eb\">a</text><text x=\"186\" y=\"344.02\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">c</text><text x=\"172\" y=\"192.64\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\">b − a</text></svg>",
          "caption": "赵爽弦图：由边长为 $b-a$ 的小正方形 $EFGH$ 延长四条边得到四个全等直角三角形与边长为 $c$ 的大正方形 $ABCD$",
          "legend": [
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "淡蓝色为其中一个直角三角形 $\\triangle AEB$，蓝色虚线为四条延长段 $EA$、$FB$、$GC$、$HD$（长均为 $a$）"
            },
            {
              "color": "#e11d48",
              "style": "solid",
              "label": "中间的小正方形 $EFGH$（边长为 $b-a$，淡红色填充）"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "相等的锐角 $\\angle BAE$ 与 $\\angle CBF$，用来证明 $\\angle ABC=90^\\circ$"
            }
          ]
        }
      ],
      "check": "代入常见直角三角形边长检验：当 $a=3$、$b=4$、$c=5$ 时，大正方形面积为 $5^2=25$；四个直角三角形面积和为 $4\\times\\dfrac{1}{2}\\times3\\times4=24$，中间小正方形边长为 $4-3=1$、面积为 $1^2=1$，$24+1=25$，两种算法完全一致。",
      "pitfalls": [
        "只写出“四个直角三角形拼成大正方形”而不证明 $\\angle ABC=90^\\circ$ 等四个直角，或漏掉等腰直角三角形（$a=b$）的情形，会因缺少正方形判定依据或分类不全而被扣步骤分。",
        "叙述定理时漏写“直角三角形”这个前提，写成“任意三角形两边的平方和等于第三边的平方”，这是错误的。"
      ],
      "summary": "证明勾股定理的赵爽弦图法：拼出四个全等直角三角形，先证外框和内框都是正方形，再用大正方形面积的两种算法列等式化简。"
    },
    "2": {
      "answer": "证明见步骤，可证得 $BC=BD+AD$。",
      "knowledge": [
        {
          "name": "截长补短法",
          "content": "要证明一条长线段等于两条短线段之和（如 $BC=BD+AD$）时，可以在长线段上截取一段等于其中一条短线段，再证明剩下的那一段等于另一条短线段。"
        },
        {
          "name": "等腰三角形的性质与判定",
          "content": "等边对等角：三角形中两条边相等，这两条边所对的角也相等。等角对等边：三角形中两个角相等，这两个角所对的边也相等。用来在边相等和角相等之间互相转换。"
        },
        {
          "name": "全等三角形的判定（SAS）",
          "content": "两边和它们的夹角分别相等的两个三角形全等。遇到角平分线时，常在角的两边上截取相等线段，与角平分线上的公共边一起构造 SAS 全等。"
        }
      ],
      "keys": [
        {
          "q": "$AB = AC$",
          "m": "$\\triangle ABC$ 是等腰三角形，两个底角 $\\angle ABC$ 与 $\\angle C$ 相等。",
          "at": [
            [
              1,
              "$\\because AB=AC$"
            ]
          ]
        },
        {
          "q": "$\\angle BAC = 100^{\\circ}$",
          "m": "等腰三角形的顶角是 $100^\\circ$，能求出底角都是 $40^\\circ$；又因为 $100^\\circ$ 是钝角，能判断出对边 $BD$ 比 $BA$ 长。",
          "at": [
            [
              1,
              "$\\angle BAC=100^\\circ$"
            ],
            [
              2,
              "$\\because\\angle BAD=100^\\circ>90^\\circ$"
            ]
          ]
        },
        {
          "q": "$BD$ 平分 $\\angle ABC$",
          "m": "把 $40^\\circ$ 的 $\\angle ABC$ 分成两个 $20^\\circ$ 的角，还提示我们沿角平分线 $BD$ 两侧截取 $BF=BA$ 构造全等三角形。",
          "at": [
            [
              1,
              "$\\because BD$ 平分 $\\angle ABC$"
            ],
            [
              4,
              "$\\angle ABD=\\angle FBD=20^\\circ$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求证：$BC = BD + AD$",
          "m": "要在长线段 $BC$ 上截取 $BE=BD$，再把证明目标转化为 $EC=AD$。"
        }
      ],
      "idea": "先算出各已知角的度数；再用截长法在 $BC$ 上截取 $BE=BD$ 证出 $DE=EC$，并借助角平分线 $BD$ 在 $BC$ 上截取 $BF=BA$ 证 $\\triangle ABD\\cong\\triangle FBD$，最后利用角度关系证出 $AD=FD=DE=EC$。",
      "steps": [
        {
          "title": "算出已知各角的度数",
          "work": [
            "$\\because AB=AC$，$\\angle BAC=100^\\circ$",
            "$\\therefore\\angle ABC=\\angle C=\\dfrac{180^\\circ-100^\\circ}{2}=40^\\circ$（等边对等角；三角形内角和为 $180^\\circ$）",
            "$\\because BD$ 平分 $\\angle ABC$",
            "$\\therefore\\angle ABD=\\angle CBD=\\dfrac{1}{2}\\angle ABC=\\dfrac{1}{2}\\times40^\\circ=20^\\circ$（角平分线的定义，图中绿色弧标出的两个角）",
            "在 $\\triangle ABD$ 中，$\\because$ 点 $D$ 在线段 $AC$ 上，$\\therefore\\angle BAD=\\angle BAC=100^\\circ$，故 $\\angle ADB=180^\\circ-\\angle BAD-\\angle ABD=180^\\circ-100^\\circ-20^\\circ=60^\\circ$（三角形内角和为 $180^\\circ$）",
            "$\\because$ 点 $D$ 在线段 $AC$ 上，$\\therefore\\angle BDC=180^\\circ-\\angle ADB=180^\\circ-60^\\circ=120^\\circ$（邻补角互补）"
          ],
          "why": "题目给出了等腰、$100^\\circ$ 和角平分线，先把能算的角全部算出来，后面作辅助线才能准确判断线段长短和等腰关系。"
        },
        {
          "title": "在 $BC$ 上截取 $BE=BD$ 与 $BF=BA$，确定点的排列顺序",
          "work": [
            "在 $\\triangle ABD$ 中，$\\because\\angle BAD=100^\\circ>90^\\circ$，$\\therefore BD>BA$（钝角三角形中钝角所对的边最长）",
            "在 $\\triangle BDC$ 中，$\\because\\angle BDC=120^\\circ>90^\\circ$，$\\therefore BC>BD$（钝角三角形中钝角所对的边最长）",
            "$\\therefore BA<BD<BC$",
            "在线段 $BC$ 上截取 $BE=BD$，连接 $DE$（图中红色虚线）；再在线段 $BC$ 上截取 $BF=BA$，连接 $DF$（图中蓝色虚线）",
            "由 $BF=BA<BD=BE<BC$ 可知，点 $F$ 在线段 $BE$ 上，点 $E$ 在线段 $FC$ 上（$B$、$F$、$E$、$C$ 依次排在线段 $BC$ 上）"
          ],
          "why": "要证 $BC=BD+AD$，先截 $BE=BD$ 把目标转为证 $EC=AD$；而 $BD$ 是角平分线，再截 $BF=BA$ 能把 $AD$ 通过全等搬到线段 $BC$ 附近。"
        },
        {
          "title": "利用角度关系证明 $DE=EC$",
          "work": [
            "在 $\\triangle BDE$ 中，$\\because BE=BD$，且点 $E$ 在线段 $BC$ 上，$\\angle DBE=\\angle CBD=20^\\circ$",
            "$\\therefore\\angle BED=\\angle BDE=\\dfrac{180^\\circ-20^\\circ}{2}=80^\\circ$（等边对等角；三角形内角和为 $180^\\circ$）",
            "$\\because\\angle BED$ 是 $\\triangle CDE$ 的外角",
            "$\\therefore\\angle EDC=\\angle BED-\\angle C=80^\\circ-40^\\circ=40^\\circ$（三角形的一个外角等于与该外角不相邻的两个内角的和）",
            "$\\because\\angle EDC=\\angle C=40^\\circ$",
            "$\\therefore DE=EC$（等角对等边）"
          ],
          "why": "截出 $BE=BD$ 后得到等腰 $\\triangle BDE$，算出底角 $80^\\circ$ 后正好能用外角推出 $\\angle EDC=\\angle C=40^\\circ$，把 $EC$ 转化为 $DE$。"
        },
        {
          "title": "证明 $\\triangle ABD\\cong\\triangle FBD$，得到 $AD=FD$ 和 $\\angle DFE=80^\\circ$",
          "work": [
            "在 $\\triangle ABD$ 和 $\\triangle FBD$ 中（对应顶点：$A$ 对 $F$，$B$ 对 $B$，$D$ 对 $D$）：",
            "$BA=BF$（所作），$\\angle ABD=\\angle FBD=20^\\circ$（第 1 步已证，点 $F$ 在线段 $BC$ 上），$BD=BD$（公共边）",
            "$\\therefore\\triangle ABD\\cong\\triangle FBD$（SAS，图中两个淡蓝色阴影三角形）",
            "$\\therefore AD=FD$，$\\angle BFD=\\angle BAD=100^\\circ$（全等三角形的对应边相等、对应角相等）",
            "$\\because$ 点 $F$ 在线段 $BE$ 上",
            "$\\therefore\\angle DFE=180^\\circ-\\angle BFD=180^\\circ-100^\\circ=80^\\circ$（邻补角互补）"
          ],
          "why": "把 $AD$ 通过全等换成 $FD$，同时得到 $\\angle DFE=80^\\circ$，正好和第 3 步算出的 $\\angle DEF=80^\\circ$ 相等。"
        },
        {
          "title": "证明 $FD=DE$，合并得到 $BC=BD+AD$",
          "work": [
            "在 $\\triangle DFE$（图中淡橙色阴影三角形）中，$\\because\\angle DFE=80^\\circ$，且点 $F$ 在线段 $BE$ 上，$\\angle DEF=\\angle BED=80^\\circ$（第 3 步已证）",
            "$\\therefore\\angle DFE=\\angle DEF$",
            "$\\therefore FD=DE$（等角对等边）",
            "结合第 4 步的 $AD=FD$ 与第 3 步的 $DE=EC$，得 $AD=FD=DE=EC$（图中 $AD$、$EC$ 用红色短刻度标出）",
            "$\\because$ 点 $E$ 在线段 $BC$ 上，且 $BE=BD$",
            "$\\therefore BC=BE+EC=BD+AD$"
          ],
          "why": "等腰 $\\triangle DFE$ 像一座桥梁，把左边全等得到的 $FD$ 与右边等腰得到的 $DE$ 连成相等的一串线段。"
        }
      ],
      "crux": 2,
      "end": [
        5,
        "$\\therefore BC=BE+EC=BD+AD$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 383.43\"><polygon points=\"101.2,327.49 52.08,48.93 212.91,327.49\" fill=\"#2563eb\" fill-opacity=\"0.11\" stroke=\"none\"/><polygon points=\"268.76,230.74 52.08,48.93 212.91,327.49\" fill=\"#2563eb\" fill-opacity=\"0.11\" stroke=\"none\"/><polygon points=\"212.91,327.49 268.76,230.74 298.48,255.68\" fill=\"#f59e0b\" fill-opacity=\"0.22\" stroke=\"none\"/><polygon points=\"101.2,327.49 52.08,48.93 384.06,327.49\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"52.08\" y1=\"48.93\" x2=\"212.91\" y2=\"327.49\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"212.91\" y1=\"327.49\" x2=\"298.48\" y2=\"255.68\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"212.91\" y1=\"327.49\" x2=\"268.76\" y2=\"230.74\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M67.08,74.91 A30,30 0 0,1 57.29,78.47\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M79.66,72.07 A36,36 0 0,1 70.08,80.1\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M98.42,311.73 A16,16 0 0,1 117.2,327.49\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\"/><text x=\"113.2\" y=\"311.49\" font-family=\"Times New Roman, serif\" font-size=\"12\" fill=\"#1f2937\">100°</text><line x1=\"157.05\" y1=\"322.49\" x2=\"157.05\" y2=\"332.49\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"344.48\" y1=\"287.75\" x2=\"338.06\" y2=\"295.41\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><circle cx=\"101.2\" cy=\"327.49\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"87.2\" y=\"343.49\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"52.08\" cy=\"48.93\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"38.08\" y=\"42.93\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"384.06\" cy=\"327.49\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"390.06\" y=\"343.49\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"212.91\" cy=\"327.49\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"207.91\" y=\"345.49\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"268.76\" cy=\"230.74\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"275.76\" y=\"223.74\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">F</text><circle cx=\"298.48\" cy=\"255.68\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"306.48\" y=\"251.68\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">E</text></svg>",
          "caption": "在 $BC$ 上截取 $BF=BA$、$BE=BD$，通过 $\\triangle ABD\\cong\\triangle FBD$ 与等腰 $\\triangle DFE$ 连接 $AD$ 与 $EC$",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "红色虚线为新添线段 $DE$（截取 $BE=BD$ 后连接），红色短刻度标出最终相等的 $AD$ 与 $EC$"
            },
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "蓝色虚线为新添线段 $DF$（截取 $BF=BA$ 后连接），淡蓝色区域为全等三角形 $\\triangle ABD$ 与 $\\triangle FBD$"
            },
            {
              "color": "#f59e0b",
              "style": "fill",
              "label": "淡橙色区域为等腰三角形 $\\triangle DFE$（两个底角均为 $80^\\circ$，得 $FD=DE$）"
            },
            {
              "color": "#16a34a",
              "style": "mark",
              "label": "绿色角弧标出角平分线分出的两个相等角 $\\angle ABD=\\angle CBD=20^\\circ$"
            }
          ]
        }
      ],
      "check": "检验点 $D$ 周围的四个角之和是否构成平角：由全等得 $\\angle BDF=\\angle ADB=60^\\circ$，在等腰 $\\triangle DFE$ 中 $\\angle FDE=180^\\circ-80^\\circ-80^\\circ=20^\\circ$，而 $\\angle EDC=40^\\circ$，因此 $\\angle ADB+\\angle BDF+\\angle FDE+\\angle EDC=60^\\circ+60^\\circ+20^\\circ+40^\\circ=180^\\circ$，正好是线段 $AC$ 上的平角，各角度完全自洽。",
      "pitfalls": [
        "没有说明 $BA<BD<BC$ 就直接写出 $\\angle DFE=180^\\circ-\\angle BFD$，缺少点 $F$ 落在线段 $BE$ 上（即点 $B$ 与点 $E$ 之间）的依据；先用钝角所对的边最长说明 $BF<BE<BC$，逻辑才严密。",
        "写全等三角形时顶点顺序不对应，误写成 $\\triangle ABD\\cong\\triangle BFD$；顶点 $A$ 对 $F$、$B$ 对 $B$、$D$ 对 $D$，应写成 $\\triangle ABD\\cong\\triangle FBD$。"
      ],
      "summary": "证明“长线段等于两短线段之和”且题中有角平分线时，先在长线段上截长，再沿角平分线对称截等构造全等，用等腰三角形把各段串联起来。"
    },
    "3": {
      "answer": "证明见步骤，可严格证得 $0.\\dot{9}=1$。",
      "knowledge": [
        {
          "name": "无限循环小数的截断近似",
          "content": "无限循环小数 $0.\\dot{9}=0.999\\cdots$ 小数点后有无穷多个 $9$。取小数点后前 $n$ 位得到的有限小数 $a_n=0.\\underbrace{99\\cdots9}_{n\\text{个}9}$ 满足 $a_n=1-\\dfrac{1}{10^n}$，且对任意正整数 $n$ 都有 $a_n<0.\\dot{9}\\le1$。"
        },
        {
          "name": "反证法",
          "content": "要证明一个结论成立时，先假设结论不成立，经过严密推理导出与已知事实矛盾的结果，从而否定假设、肯定原结论。证明两个实数相等（即它们的差不能是任何正数）时常用。"
        }
      ],
      "keys": [
        {
          "q": "无限循环小数",
          "m": "$0.999\\cdots$ 小数点后有无穷多个 $9$，没有“最后一位”，截取前 $n$ 位得到的有限小数 $a_n$ 永远小于 $0.\\dot{9}$。",
          "at": [
            [
              1,
              "截取 $0.\\dot{9}$ 小数点后的前 $n$ 位"
            ],
            [
              1,
              "第 $n+1$ 位数字仍为 $9$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "证明：$0.\\dot{9} = 1$",
          "m": "说明 $0.\\dot{9}$ 与 $1$ 之间的差只能是 $0$，不存在任何大于 $0$ 的空隙。"
        }
      ],
      "idea": "先取 $0.\\dot{9}$ 小数点后的前 $n$ 位记作 $a_n=1-\\dfrac{1}{10^n}$，把 $0.\\dot{9}$ 夹在 $1-\\dfrac{1}{10^n}$ 和 $1$ 之间，从而得到 $0\\le1-0.\\dot{9}<\\dfrac{1}{10^n}$ 对任意正整数 $n$ 成立；再用反证法说明任何正数 $d$ 都大于某个 $\\dfrac{1}{10^n}$，因此 $1-0.\\dot{9}$ 只能是 $0$。",
      "steps": [
        {
          "title": "用前 $n$ 位截断小数 $a_n$ 夹住 $0.\\dot{9}$",
          "work": [
            "设 $n$ 为任意正整数，截取 $0.\\dot{9}$ 小数点后的前 $n$ 位，记作有限小数 $a_n=0.\\underbrace{99\\cdots9}_{n\\text{个}9}$",
            "把 $a_n$ 与 $\\dfrac{1}{10^n}=0.\\underbrace{00\\cdots0}_{n-1\\text{个}0}1$ 相加：竖式计算时，从小数点后第 $n$ 位起 $9+1=10$ 逐位向前进 $1$，一直进到个位，得 $a_n+\\dfrac{1}{10^n}=1$（例如 $0.9+0.1=1$，$0.99+0.01=1$）",
            "$\\therefore a_n=1-\\dfrac{1}{10^n}$（移项）",
            "$\\because$ 对任意正整数 $n$，截断所得的有限小数 $a_n=1-\\dfrac{1}{10^n}$ 都小于 $1$，没有任何有限截断超过 $1$",
            "$\\therefore 0.\\dot{9}\\le1$（注意不能仅凭整数部分是 $0$ 就断言 $0.\\dot{9}<1$，$0.\\dot{9}$ 与 $1$ 是否相等正是要证明的）",
            "$\\because 0.\\dot{9}$ 的第 $n+1$ 位数字仍为 $9$，故 $0.\\dot{9}\\ge a_{n+1}=a_n+\\dfrac{9}{10^{n+1}}>a_n$",
            "$\\therefore a_n<0.\\dot{9}\\le1$，即 $1-\\dfrac{1}{10^n}<0.\\dot{9}\\le1$"
          ],
          "why": "不能直接对无穷多位小数做竖式加减，先把前 $n$ 位单独截出来，就能用熟悉的有限小数运算把 $0.\\dot{9}$ 夹在明确的不等式里。"
        },
        {
          "title": "推出 $1-0.\\dot{9}$ 小于任意 $\\dfrac{1}{10^n}$",
          "work": [
            "把不等式 $1-\\dfrac{1}{10^n}<0.\\dot{9}\\le1$ 的三部分都乘 $-1$，不等号方向反转：",
            "$-1\\le-0.\\dot{9}<\\dfrac{1}{10^n}-1$",
            "三部分同时加 $1$，得 $0\\le1-0.\\dot{9}<\\dfrac{1}{10^n}$",
            "上述不等式对每一个正整数 $n$ 都成立"
          ],
          "why": "把 $0.\\dot{9}$ 与 $1$ 的大小比较，转化为判断它们的差 $1-0.\\dot{9}$ 有多大。"
        },
        {
          "title": "用反证法证明 $1-0.\\dot{9}=0$，即 $0.\\dot{9}=1$",
          "work": [
            "假设 $0.\\dot{9}\\ne1$，结合第 1 步的 $0.\\dot{9}\\le1$，则 $0.\\dot{9}<1$",
            "记 $d=1-0.\\dot{9}$，则 $d$ 是一个确定的正数（$d>0$），从而 $\\dfrac{1}{d}$ 也是一个确定的正数",
            "取一个大于 $\\dfrac{1}{d}$ 的正整数 $n$（例如把 $\\dfrac{1}{d}$ 的整数部分加 $1$），则 $n>\\dfrac{1}{d}$",
            "$\\because$ 对任意正整数 $n$，都有 $10^n>n$（当 $n=1$ 时 $10^1=10>1$；之后 $n$ 每增加 $1$，右边只增加 $1$，而左边 $10^n$ 变成原来的 $10$ 倍、增量为 $9\\times10^n\\ge90>1$，左边始终大于右边）",
            "$\\therefore 10^n>\\dfrac{1}{d}$（由 $10^n>n$ 且 $n>\\dfrac{1}{d}$ 传递得到）",
            "$\\because 10^n>0$，$d>0$，不等式 $10^n>\\dfrac{1}{d}$ 两边都乘正数 $\\dfrac{d}{10^n}$，得 $d>\\dfrac{1}{10^n}$，即 $\\dfrac{1}{10^n}<d$",
            "$\\dfrac{1}{10^n}<d$ 与第 2 步中“对每一个正整数 $n$ 都有 $d=1-0.\\dot{9}<\\dfrac{1}{10^n}$”矛盾",
            "$\\therefore$ 假设 $0.\\dot{9}\\ne1$ 不成立",
            "$\\therefore 0.\\dot{9}=1$"
          ],
          "why": "如果两个数不相等，它们之间就必须有一个正的差值 $d$；只要找到一个足够大的 $n$ 让 $\\dfrac{1}{10^n}$ 比 $d$ 还小，就能彻底堵死 $d>0$ 的可能。"
        }
      ],
      "crux": 3,
      "end": [
        3,
        "$\\therefore 0.\\dot{9}=1$"
      ],
      "check": "用分数直觉检验：把 $1$ 除以 $3$ 得 $\\dfrac{1}{3}=0.333\\cdots$，等式两边同乘 $3$ 得 $1=0.999\\cdots$；也可设 $x=0.999\\cdots$，则 $10x=9.999\\cdots=9+x$，解得 $9x=9$、$x=1$。上述两种常见算法都与 $0.\\dot{9}=1$ 一致，而正文中的反证法则无需预先假设无限小数能直接乘 $10$ 相减，推理更严密。",
      "pitfalls": [
        "以为 $0.\\dot{9}$ 有“最后一位 $9$”，误认为 $1-0.\\dot{9}=0.000\\cdots01>0$。无限循环小数的小数位数无穷多，不存在“最后一位”，所以不存在一个排在无穷位之后的 $1$。",
        "在证明题中只写“设 $x=0.\\dot{9}$，$10x-x=9$”而未说明无限小数乘法与减法的合理性，容易在严格证明要求下失分。"
      ],
      "summary": "证明两个实数相等且涉及无限小数时，先用前 $n$ 位有限截断写出 $0\\le1-0.\\dot{9}<\\dfrac{1}{10^n}$，再用反证法说明差值不能为任何正数。"
    },
    "4": {
      "answer": "当底面半径与杯高相等，即 $r=h=\\sqrt[3]{\\dfrac{V}{\\pi}}$ 时，制作茶杯的用料最省。",
      "knowledge": [
        {
          "name": "无盖圆柱的表面积与容积",
          "content": "底面半径为 $r$、高为 $h$ 的无盖圆柱，底面积为 $\\pi r^2$，侧面展开是长为 $2\\pi r$、宽为 $h$ 的长方形（侧面积为 $2\\pi rh$），所以无盖表面积 $S=\\pi r^2+2\\pi rh$，容积 $V=\\pi r^2h$。把立体用料问题化成代数式时用。"
        },
        {
          "name": "用因式分解证明不等式 $x^3+2y^3\\ge3xy^2$",
          "content": "对任意正数 $x$、$y$，有 $x^3+2y^3-3xy^2=(x-y)^2(x+2y)\\ge0$，因此 $x^3+2y^3\\ge3xy^2$，当且仅当 $x=y$ 时等号成立。求形如 $Ar^2+\\dfrac{B}{r}$（$r>0$）的最小值时，令 $x^3=Ar^2$、$2y^3=\\dfrac{B}{r}$ 可使右边的 $xy^2$ 消去 $r$。"
        }
      ],
      "keys": [
        {
          "q": "无盖圆柱形茶杯",
          "m": "“无盖”表示只有一个底面圆，没有顶盖，表面积是 $1$ 个底面积加侧面积，不要多算一个底面。",
          "at": [
            [
              1,
              "$S=\\pi r^2+2\\pi rh$"
            ]
          ]
        },
        {
          "q": "容积 $V$ 为定值",
          "m": "$V=\\pi r^2h$ 是固定不变的量，可以借这个等式把高 $h$ 用半径 $r$ 表示出来，消去未知数 $h$。",
          "at": [
            [
              2,
              "$\\because V=\\pi r^2h$"
            ]
          ]
        },
        {
          "q": "底面半径 $r$ 与杯高 $h$",
          "m": "半径和高都是实际长度，因此 $r>0$、$h>0$，保证式子中的分母不为 $0$，且后续代换得到的正数满足不等式条件。",
          "at": [
            [
              1,
              "底面半径 $r>0$，杯高 $h>0$"
            ],
            [
              2,
              "两边都除以正数 $\\pi r^2$"
            ],
            [
              4,
              "由 $r>0$、$V>0$，得 $x>0$、$y>0$"
            ]
          ]
        },
        {
          "goal": true,
          "q": "制作茶杯的用料最省",
          "m": "用料最省等价于无盖圆柱的表面积 $S$ 最小，要求出使 $S$ 取最小值的 $r$ 和 $h$。"
        }
      ],
      "idea": "先写出无盖圆柱的表面积 $S=\\pi r^2+2\\pi rh$，利用定容积 $V=\\pi r^2h$ 消去 $h$ 得到 $S=\\pi r^2+\\dfrac{2V}{r}$；再用因式分解证明 $x^3+2y^3\\ge3xy^2$（$x>0,y>0$），代换后让 $r$ 在乘积中消去，由取等条件求出 $r$ 和 $h$。",
      "steps": [
        {
          "title": "写出无盖圆柱的表面积 $S$",
          "work": [
            "底面半径 $r>0$，杯高 $h>0$",
            "把无盖圆柱展开（见图解）：底面是半径为 $r$ 的圆（图中淡红色区域，半径为红色虚线），面积为 $\\pi r^2$",
            "侧面沿高剪开展平后是一个长方形（图中淡蓝色区域），长等于底面圆周长 $2\\pi r$（图中蓝色实线），宽等于杯高 $h$（图中绿色实线），面积为 $2\\pi rh$",
            "$\\because$ 茶杯无盖，只有一个底面圆",
            "$\\therefore$ 制作茶杯的用料面积（表面积）为 $S=\\pi r^2+2\\pi rh$"
          ],
          "why": "用料最省就是做这个茶杯所需的金属总面积最小，先把表面积用 $r$ 和 $h$ 写出来。"
        },
        {
          "title": "利用定容积 $V$ 消去 $h$",
          "work": [
            "$\\because V=\\pi r^2h$（圆柱容积等于底面积乘高）",
            "$\\therefore h=\\dfrac{V}{\\pi r^2}$（两边都除以正数 $\\pi r^2$）",
            "把 $h=\\dfrac{V}{\\pi r^2}$ 代入 $S=\\pi r^2+2\\pi rh$：",
            "$S=\\pi r^2+2\\pi r\\cdot\\dfrac{V}{\\pi r^2}$",
            "$S=\\pi r^2+\\dfrac{2V}{r}$（分子与分母约去 $\\pi r$）"
          ],
          "why": "表面积里同时有 $r$ 和 $h$ 两个变量，借助固定容积 $V$ 消掉 $h$，只剩一个未知数 $r$ 才能求最小值。"
        },
        {
          "title": "用因式分解证明辅助不等式 $x^3+2y^3\\ge3xy^2$（$x>0$，$y>0$）",
          "work": [
            "对任意正数 $x$、$y$，计算 $x^3+2y^3-3xy^2$ 并因式分解：",
            "$x^3+2y^3-3xy^2=(x^3-xy^2)+(2y^3-2xy^2)$（把 $-3xy^2$ 拆成 $-xy^2-2xy^2$）",
            "$=x(x^2-y^2)-2y^2(x-y)$（两组分别提取公因式）",
            "$=x(x-y)(x+y)-2y^2(x-y)$（用平方差公式分解 $x^2-y^2$）",
            "$=(x-y)(x^2+xy-2y^2)$（提取公因式 $(x-y)$）",
            "$=(x-y)(x-y)(x+2y)$（把 $x^2+xy-2y^2$ 分解为 $(x-y)(x+2y)$）",
            "$=(x-y)^2(x+2y)$",
            "$\\because x>0$，$y>0$，$\\therefore x+2y>0$；又 $(x-y)^2\\ge0$（任何实数的平方都非负）",
            "$\\therefore (x-y)^2(x+2y)\\ge0$，即 $x^3+2y^3\\ge3xy^2$",
            "$\\because x+2y>0$，等号成立当且仅当 $(x-y)^2=0$，即 $x=y$"
          ],
          "why": "在 $S=\\pi r^2+\\dfrac{2V}{r}$ 中，前一项含 $r^2$，后一项含 $2$ 个 $\\dfrac{V}{r}$；一份 $r^2$ 乘两份 $\\dfrac{1}{r}$ 恰好把 $r$ 全部约掉，所以想到先证明 $x^3+2y^3\\ge3xy^2$。"
        },
        {
          "title": "代入不等式，求出表面积最小时的 $r$ 与 $h$",
          "work": [
            "在 $S=\\pi r^2+\\dfrac{2V}{r}$ 中，令 $x=\\sqrt[3]{\\pi r^2}$，$y=\\sqrt[3]{\\dfrac{V}{r}}$（由 $r>0$、$V>0$，得 $x>0$、$y>0$）",
            "则 $x^3=\\pi r^2$，$2y^3=\\dfrac{2V}{r}$，于是 $S=x^3+2y^3$",
            "由第 3 步的结论 $x^3+2y^3\\ge3xy^2$，得",
            "$S\\ge 3\\sqrt[3]{\\pi r^2}\\cdot\\left(\\sqrt[3]{\\dfrac{V}{r}}\\right)^2$",
            "$=3\\sqrt[3]{\\pi r^2}\\cdot\\sqrt[3]{\\dfrac{V^2}{r^2}}=3\\sqrt[3]{\\pi r^2\\cdot\\dfrac{V^2}{r^2}}=3\\sqrt[3]{\\pi V^2}$（合并立方根并约去 $r^2$，右边是只与定值 $V$ 有关的常数）",
            "等号成立当且仅当 $x=y$，两边同时立方得 $x^3=y^3$，即 $\\pi r^2=\\dfrac{V}{r}$",
            "$\\because r>0$，两边都乘 $r$，得 $\\pi r^3=V$",
            "两边都除以 $\\pi$，得 $r^3=\\dfrac{V}{\\pi}$，开立方得 $r=\\sqrt[3]{\\dfrac{V}{\\pi}}$",
            "把 $V=\\pi r^3$ 代入第 2 步的 $h=\\dfrac{V}{\\pi r^2}$，得 $h=\\dfrac{\\pi r^3}{\\pi r^2}=r=\\sqrt[3]{\\dfrac{V}{\\pi}}$",
            "$\\therefore$ 当 $r=h=\\sqrt[3]{\\dfrac{V}{\\pi}}$ 时，制作茶杯的用料最省（最小表面积为 $3\\sqrt[3]{\\pi V^2}$）"
          ],
          "why": "右侧 $3\\sqrt[3]{\\pi V^2}$ 不含 $r$，是一个固定下界；只要取等条件能解出正数 $r$，这个下界就是真正的最小值。"
        }
      ],
      "crux": 3,
      "end": [
        4,
        "$r=h=\\sqrt[3]{\\dfrac{V}{\\pi}}$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 168.48\"><polygon points=\"138.44,124.39 390.69,124.39 390.69,40.08 138.44,40.08\" fill=\"#2563eb\" fill-opacity=\"0.12\" stroke=\"none\"/><circle cx=\"70.19\" cy=\"82.23\" r=\"40.15\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"#e11d48\" fill-opacity=\"0.12\"/><polygon points=\"138.44,124.39 390.69,124.39 390.69,40.08 138.44,40.08\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"70.19\" y1=\"82.23\" x2=\"110.34\" y2=\"82.23\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"138.44\" y1=\"124.39\" x2=\"390.69\" y2=\"124.39\" stroke=\"#2563eb\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"390.69\" y1=\"124.39\" x2=\"390.69\" y2=\"40.08\" stroke=\"#16a34a\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"70.19\" cy=\"82.23\" r=\"2.5\" fill=\"#1f2937\"/><text x=\"87.26\" y=\"76.23\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#e11d48\">r</text><text x=\"50.19\" y=\"140.38\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">底面圆</text><text x=\"252.56\" y=\"142.39\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#2563eb\">2πr</text><text x=\"398.69\" y=\"87.23\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#16a34a\">h</text><text x=\"218.56\" y=\"87.23\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">侧面展开长方形</text></svg>",
          "caption": "无盖圆柱形茶杯的平面展开图：由一个底面圆和一个侧面展开长方形组成",
          "legend": [
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "底面圆（淡红色填充）与底面半径 $r$（红色虚线），面积为 $\\pi r^2$"
            },
            {
              "color": "#2563eb",
              "style": "solid",
              "label": "侧面展开长方形（淡蓝色填充）的底边长 $2\\pi r$（蓝色实线，等于底面圆周长）"
            },
            {
              "color": "#16a34a",
              "style": "solid",
              "label": "侧面展开长方形的宽，即茶杯的高 $h$（绿色实线）"
            }
          ]
        }
      ],
      "check": "取定容积 $V=\\pi$ 检验：此时公式给出最优解 $r=h=1$，最小表面积为 $S=\\pi\\times1^2+2\\pi\\times1\\times1=3\\pi$。若改取 $r=\\dfrac{1}{2}$，则 $h=\\dfrac{\\pi}{\\pi\\times\\frac{1}{4}}=4$，$S=\\dfrac{1}{4}\\pi+4\\pi=4.25\\pi>3\\pi$；若改取 $r=2$，则 $h=\\dfrac{\\pi}{4\\pi}=\\dfrac{1}{4}$，$S=4\\pi+\\pi=5\\pi>3\\pi$。无论半径变小还是变大，表面积都大于 $3\\pi$，验证正确。",
      "pitfalls": [
        "没有看清“无盖”，把表面积错写成 $S=2\\pi r^2+2\\pi rh$，会错算出 $h=2r$（这是有盖圆柱的最省料比例，不是无盖茶杯的比例）。",
        "只求出了半径 $r=\\sqrt[3]{\\dfrac{V}{\\pi}}$ 就停笔，忘记回答题目同时问的杯高 $h$，或者忘记说明取等号的条件。"
      ],
      "summary": "定容积求最小表面积：先用容积式消去高 $h$，再按 $r$ 的次数拆项配凑定值乘积，用因式分解证明不等式并检查取等条件。"
    },
    "5": {
      "answer": "证明见步骤，可证得 $S=\\dfrac{1}{3}$。",
      "knowledge": [
        {
          "name": "二次函数 $y=x^2$ 在 $x\\ge0$ 时的增减性",
          "content": "在 $y$ 轴右侧（$x\\ge0$），抛物线 $y=x^2$ 的函数值 $y$ 随 $x$ 的增大而增大。因此把一段分成许多小段后，每一小段上左端点最低、右端点最高。"
        },
        {
          "name": "自然数平方和公式",
          "content": "对任意正整数 $m$，有 $1^2+2^2+\\cdots+m^2=\\dfrac{m(m+1)(2m+1)}{6}$，可由 $(k+1)^3-k^3=3k^2+3k+1$ 逐项相加推得。把 $n$ 个小矩形的面积和化简成含 $n$ 的整式时用。"
        },
        {
          "name": "用内接与外切图形夹逼面积（穷竭法思想）",
          "content": "把曲边图形面积 $S$ 夹在可算的内接矩形面积和 $s_n$ 与外切矩形面积和 $S_n$ 之间，即 $s_n<S<S_n$。当分割份数 $n$ 无限增大时，若 $s_n$ 与 $S_n$ 都无限接近同一个数 $A$，则 $S=A$。"
        }
      ],
      "keys": [
        {
          "q": "抛物线 $y = x^{2}$",
          "m": "在 $x\\ge0$ 这一侧，$y=x^2$ 随 $x$ 的增大而增大，所以每一小段上左端点最低、右端点最高。",
          "at": [
            [
              1,
              "抛物线 $y=x^2$ 的 $y$ 随 $x$ 的增大而增大"
            ]
          ]
        },
        {
          "q": "将区间 $[0, 1]$ 等分为若干份",
          "m": "区间 $[0,1]$ 指 $x$ 从 $0$ 到 $1$ 这一段线段（含两端点 $0$ 和 $1$），等分成 $n$ 份后每份宽度都是 $\\dfrac{1}{n}$。",
          "at": [
            [
              1,
              "等分成 $n$ 份"
            ]
          ]
        },
        {
          "q": "用内接小矩形的面积和逼近曲边三角形面积",
          "m": "在每一小段同时构造内接小矩形和外切小矩形，把曲边三角形的面积 $S$ 夹在两个面积和之间。",
          "at": [
            [
              1,
              "内接小矩形的面积和 $s_n$"
            ]
          ]
        },
        {
          "q": "通过取极限完成证明",
          "m": "取极限就是让等分的份数 $n$ 无限增大，此时 $\\dfrac{1}{n}$ 无限接近 $0$，夹住 $S$ 的两边都无限接近 $\\dfrac{1}{3}$。",
          "at": [
            [
              4,
              "当等分的份数 $n$ 无限增大（取极限）时"
            ]
          ]
        },
        {
          "goal": true,
          "q": "求证：$S = \\frac{1}{3}$",
          "m": "分别化简 $s_n$ 与 $S_n$，证明当 $n$ 无限增大时 $s_n$ 与 $S_n$ 都无限接近 $\\dfrac{1}{3}$，从而确定 $S=\\dfrac{1}{3}$。"
        }
      ],
      "idea": "先把 $[0,1]$ 等分成 $n$ 份，在每份上作内接和外切小矩形，得到 $s_n<S<S_n$；再推导自然数平方和公式并化简 $s_n$ 与 $S_n$；最后让 $n$ 无限增大，由 $\\left|S-\\dfrac{1}{3}\\right|<\\dfrac{1}{n}$ 推出 $S=\\dfrac{1}{3}$。",
      "steps": [
        {
          "title": "等分区间 $[0,1]$，用内接与外切小矩形夹住 $S$",
          "work": [
            "设 $n$ 为任意正整数，将 $x$ 从 $0$ 到 $1$ 这一段（即区间 $[0,1]$）等分成 $n$ 份，每一小段的宽度均为 $\\dfrac{1}{n}$",
            "第 $k$ 小段（$k=1,2,\\cdots,n$）的左端点横坐标是 $\\dfrac{k-1}{n}$，右端点横坐标是 $\\dfrac{k}{n}$",
            "$\\because$ 当 $x\\ge0$ 时，抛物线 $y=x^2$ 的 $y$ 随 $x$ 的增大而增大",
            "$\\therefore$ 在第 $k$ 小段上，抛物线的最低点高度是左端点的纵坐标 $\\left(\\dfrac{k-1}{n}\\right)^2$，最高点高度是右端点的纵坐标 $\\left(\\dfrac{k}{n}\\right)^2$",
            "以 $\\dfrac{1}{n}$ 为宽、$\\left(\\dfrac{k-1}{n}\\right)^2$ 为高作内接小矩形（图中蓝色虚线框与蓝色阴影，完全在曲边三角形内部；其中第 $1$ 小段左端点高为 $0^2=0$、面积为 $0$，因此图解的 $5$ 等分中可见 $4$ 个蓝色小矩形），面积为 $\\dfrac{1}{n}\\cdot\\left(\\dfrac{k-1}{n}\\right)^2$",
            "以 $\\dfrac{1}{n}$ 为宽、$\\left(\\dfrac{k}{n}\\right)^2$ 为高作外切小矩形（图中蓝色阴影加上方红色虚线框与红色阴影，完全盖住这一小段），面积为 $\\dfrac{1}{n}\\cdot\\left(\\dfrac{k}{n}\\right)^2$",
            "在每一小段上，该段曲边区域的面积都严格大于内接小矩形面积、严格小于外切小矩形面积",
            "将这 $n$ 小段全部相加，记内接小矩形的面积和 $s_n$、外切小矩形的面积和 $S_n$，则 $s_n<S<S_n$"
          ],
          "why": "曲边三角形的上边界是曲线，不能直接用“底乘高除以 $2$”算面积；切成 $n$ 条后用直边小矩形从里面和外面夹住曲边三角形，就能转化为矩形面积之和。"
        },
        {
          "title": "推导自然数平方和公式 $1^2+2^2+\\cdots+m^2=\\dfrac{m(m+1)(2m+1)}{6}$",
          "work": [
            "对任意正整数 $k$，先展开 $(k+1)^3=(k+1)(k^2+2k+1)=k^3+3k^2+3k+1$，再算 $(k+1)^3-k^3$：",
            "$(k+1)^3-k^3=(k^3+3k^2+3k+1)-k^3=3k^2+3k+1$",
            "依次取 $k=1,2,\\cdots,m$，写出 $m$ 个等式：",
            "$2^3-1^3=3\\times1^2+3\\times1+1$",
            "$3^3-2^3=3\\times2^2+3\\times2+1$",
            "$\\cdots\\cdots$",
            "$(m+1)^3-m^3=3\\times m^2+3\\times m+1$",
            "把这 $m$ 个等式的左边相加、右边相加，左边相邻的立方项两两抵消，得",
            "$(m+1)^3-1^3=3(1^2+2^2+\\cdots+m^2)+3(1+2+\\cdots+m)+m$",
            "代入正整数求和公式 $1+2+\\cdots+m=\\dfrac{m(m+1)}{2}$（首尾配对求和），移项得",
            "$3(1^2+2^2+\\cdots+m^2)=(m+1)^3-(m+1)-\\dfrac{3m(m+1)}{2}$（把 $-1-m$ 合并为 $-(m+1)$）",
            "$=(m+1)\\left[(m+1)^2-1\\right]-\\dfrac{3m(m+1)}{2}$（前两项提取公因式 $(m+1)$）",
            "$=(m+1)(m^2+2m)-\\dfrac{3m(m+1)}{2}$（展开 $(m+1)^2-1=m^2+2m$）",
            "$=m(m+1)(m+2)-\\dfrac{3m(m+1)}{2}$（把 $m^2+2m$ 写成 $m(m+2)$）",
            "$=m(m+1)\\left(m+2-\\dfrac{3}{2}\\right)=\\dfrac{m(m+1)(2m+1)}{2}$（提取公因式 $m(m+1)$ 并通分）",
            "两边都除以 $3$，得 $1^2+2^2+\\cdots+m^2=\\dfrac{m(m+1)(2m+1)}{6}$"
          ],
          "why": "每个小矩形的高度都是平方，求和时会遇到 $1^2+2^2+\\cdots+m^2$，先用立方差相消推导出公式，后面代入才清清楚楚。"
        },
        {
          "title": "分别化简 $S_n$ 和 $s_n$",
          "work": [
            "计算外切小矩形的面积和 $S_n$：",
            "$S_n=\\dfrac{1}{n}\\cdot\\left(\\dfrac{1}{n}\\right)^2+\\dfrac{1}{n}\\cdot\\left(\\dfrac{2}{n}\\right)^2+\\cdots+\\dfrac{1}{n}\\cdot\\left(\\dfrac{n}{n}\\right)^2=\\dfrac{1^2+2^2+\\cdots+n^2}{n^3}$（每项分母均为 $n\\cdot n^2=n^3$）",
            "把第 2 步的平方和公式取 $m=n$ 代入，得",
            "$S_n=\\dfrac{n(n+1)(2n+1)}{6n^3}=\\dfrac{1}{6}\\cdot\\dfrac{n+1}{n}\\cdot\\dfrac{2n+1}{n}$（约去一个 $n$，把分母的 $n^2$ 拆给两个括号）",
            "$S_n=\\dfrac{1}{6}\\left(1+\\dfrac{1}{n}\\right)\\left(2+\\dfrac{1}{n}\\right)=\\dfrac{1}{3}+\\dfrac{1}{2n}+\\dfrac{1}{6n^2}$（展开乘积）",
            "计算内接小矩形的面积和 $s_n$：",
            "$s_n=\\dfrac{1}{n}\\cdot0^2+\\dfrac{1}{n}\\cdot\\left(\\dfrac{1}{n}\\right)^2+\\cdots+\\dfrac{1}{n}\\cdot\\left(\\dfrac{n-1}{n}\\right)^2=\\dfrac{1^2+2^2+\\cdots+(n-1)^2}{n^3}$",
            "当 $n\\ge2$ 时把平方和公式取 $m=n-1$ 代入（当 $n=1$ 时 $s_1=0$，代入下式也等于 $0$），得",
            "$s_n=\\dfrac{(n-1)n(2n-1)}{6n^3}=\\dfrac{1}{6}\\cdot\\dfrac{n-1}{n}\\cdot\\dfrac{2n-1}{n}$",
            "$s_n=\\dfrac{1}{6}\\left(1-\\dfrac{1}{n}\\right)\\left(2-\\dfrac{1}{n}\\right)=\\dfrac{1}{3}-\\dfrac{1}{2n}+\\dfrac{1}{6n^2}$（展开乘积）"
          ],
          "why": "把 $n^3$ 拆开约分后，$n$ 全都落到了分母上，方便下一步看 $n$ 无限增大时的变化趋势。"
        },
        {
          "title": "取极限并严密推出 $S=\\dfrac{1}{3}$",
          "work": [
            "把第 3 步的结果代入 $s_n<S<S_n$，得",
            "$\\dfrac{1}{3}-\\dfrac{1}{2n}+\\dfrac{1}{6n^2}<S<\\dfrac{1}{3}+\\dfrac{1}{2n}+\\dfrac{1}{6n^2}$",
            "当等分的份数 $n$ 无限增大（取极限）时，$\\dfrac{1}{n}$ 和 $\\dfrac{1}{n^2}$ 都无限接近 $0$，于是 $s_n$ 和 $S_n$ 都无限接近 $\\dfrac{1}{6}\\times1\\times2=\\dfrac{1}{3}$",
            "下面严格说明 $S$ 只能等于 $\\dfrac{1}{3}$：对任意正整数 $n$，$\\because\\dfrac{1}{6n^2}>0$ 且 $\\dfrac{1}{2n}<\\dfrac{1}{n}$，$\\therefore\\dfrac{1}{3}-\\dfrac{1}{n}<\\dfrac{1}{3}-\\dfrac{1}{2n}<\\dfrac{1}{3}-\\dfrac{1}{2n}+\\dfrac{1}{6n^2}=s_n$",
            "又 $\\because n^2\\ge n$，$\\therefore\\dfrac{1}{6n^2}\\le\\dfrac{1}{6n}$，故 $S_n=\\dfrac{1}{3}+\\dfrac{1}{2n}+\\dfrac{1}{6n^2}\\le\\dfrac{1}{3}+\\dfrac{1}{2n}+\\dfrac{1}{6n}=\\dfrac{1}{3}+\\dfrac{2}{3n}<\\dfrac{1}{3}+\\dfrac{1}{n}$",
            "结合 $s_n<S<S_n$，得 $\\dfrac{1}{3}-\\dfrac{1}{n}<S<\\dfrac{1}{3}+\\dfrac{1}{n}$，即 $\\left|S-\\dfrac{1}{3}\\right|<\\dfrac{1}{n}$ 对每一个正整数 $n$ 都成立",
            "若 $S\\ne\\dfrac{1}{3}$，记正数 $d=\\left|S-\\dfrac{1}{3}\\right|>0$，取大于 $\\dfrac{1}{d}$ 的正整数 $n$（例如把 $\\dfrac{1}{d}$ 的整数部分加 $1$），由 $n>\\dfrac{1}{d}$ 两边同乘正数 $\\dfrac{d}{n}$ 得 $\\dfrac{1}{n}<d$，与 $\\left|S-\\dfrac{1}{3}\\right|<\\dfrac{1}{n}$ 矛盾",
            "$\\therefore S=\\dfrac{1}{3}$"
          ],
          "why": "只说“$s_n$ 接近 $\\dfrac{1}{3}$”还不够，把 $S$ 同时用 $s_n$ 和 $S_n$ 从两边夹住，并用反证法说明 $\\left|S-\\dfrac{1}{3}\\right|$ 不能为任何正数，才能严密定出 $S=\\dfrac{1}{3}$。"
        }
      ],
      "crux": 1,
      "end": [
        4,
        "$\\therefore S=\\dfrac{1}{3}$"
      ],
      "figures": [
        {
          "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 403.94\"><polygon points=\"68.17,335.77 121.69,335.77 121.69,325.07 68.17,325.07\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"121.69,325.07 175.21,325.07 175.21,292.96 121.69,292.96\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"121.69,335.77 175.21,335.77 175.21,325.07 121.69,325.07\" fill=\"#2563eb\" fill-opacity=\"0.2\" stroke=\"none\"/><polygon points=\"175.21,292.96 228.73,292.96 228.73,239.44 175.21,239.44\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"175.21,335.77 228.73,335.77 228.73,292.96 175.21,292.96\" fill=\"#2563eb\" fill-opacity=\"0.2\" stroke=\"none\"/><polygon points=\"228.73,239.44 282.25,239.44 282.25,164.51 228.73,164.51\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"228.73,335.77 282.25,335.77 282.25,239.44 228.73,239.44\" fill=\"#2563eb\" fill-opacity=\"0.2\" stroke=\"none\"/><polygon points=\"282.25,164.51 335.77,164.51 335.77,68.17 282.25,68.17\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"282.25,335.77 335.77,335.77 335.77,164.51 282.25,164.51\" fill=\"#2563eb\" fill-opacity=\"0.2\" stroke=\"none\"/><polyline points=\"68.17,335.77 68.17,325.07 121.69,325.07 121.69,335.77\" stroke=\"#e11d48\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"121.69,325.07 121.69,292.96 175.21,292.96 175.21,325.07\" stroke=\"#e11d48\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"121.69,335.77 121.69,325.07 175.21,325.07 175.21,335.77\" stroke=\"#2563eb\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"175.21,292.96 175.21,239.44 228.73,239.44 228.73,292.96\" stroke=\"#e11d48\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"175.21,335.77 175.21,292.96 228.73,292.96 228.73,335.77\" stroke=\"#2563eb\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"228.73,239.44 228.73,164.51 282.25,164.51 282.25,239.44\" stroke=\"#e11d48\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"228.73,335.77 228.73,239.44 282.25,239.44 282.25,335.77\" stroke=\"#2563eb\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"282.25,164.51 282.25,68.17 335.77,68.17 335.77,164.51\" stroke=\"#e11d48\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"282.25,335.77 282.25,164.51 335.77,164.51 335.77,335.77\" stroke=\"#2563eb\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"20\" y1=\"335.77\" x2=\"400\" y2=\"335.77\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"68.17\" y1=\"383.94\" x2=\"68.17\" y2=\"20\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M400,335.77 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M68.17,20 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"68.17,335.77 70.4,335.76 72.63,335.7 74.86,335.61 77.09,335.48 79.32,335.31 81.55,335.11 83.78,334.86 86.01,334.59 88.24,334.27 90.47,333.92 92.7,333.53 94.93,333.1 97.16,332.63 99.39,332.13 101.62,331.59 103.85,331.02 106.08,330.4 108.31,329.75 110.54,329.07 112.77,328.34 115,327.58 117.23,326.78 119.46,325.94 121.69,325.07 123.92,324.16 126.15,323.21 128.38,322.23 130.61,321.21 132.84,320.15 135.07,319.05 137.3,317.92 139.53,316.74 141.76,315.54 143.99,314.29 146.22,313.01 148.45,311.69 150.68,310.33 152.91,308.94 155.14,307.51 157.37,306.04 159.6,304.54 161.83,302.99 164.06,301.41 166.29,299.8 168.52,298.14 170.75,296.45 172.98,294.72 175.21,292.96 177.44,291.16 179.67,289.32 181.9,287.44 184.13,285.52 186.36,283.57 188.59,281.58 190.82,279.56 193.05,277.5 195.28,275.4 197.51,273.26 199.74,271.08 201.97,268.87 204.2,266.62 206.43,264.34 208.66,262.02 210.89,259.66 213.12,257.26 215.35,254.82 217.58,252.35 219.81,249.84 222.04,247.3 224.27,244.71 226.5,242.09 228.73,239.44 230.96,236.74 233.19,234.01 235.42,231.24 237.65,228.44 239.88,225.59 242.11,222.71 244.34,219.79 246.57,216.84 248.8,213.85 251.03,210.82 253.26,207.75 255.49,204.65 257.72,201.51 259.95,198.33 262.18,195.11 264.41,191.86 266.64,188.57 268.87,185.25 271.1,181.88 273.33,178.48 275.56,175.04 277.79,171.57 280.02,168.06 282.25,164.51 284.48,160.92 286.71,157.3 288.94,153.64 291.17,149.94 293.4,146.2 295.63,142.43 297.86,138.62 300.09,134.77 302.32,130.89 304.55,126.97 306.78,123.01 309.01,119.01 311.24,114.98 313.47,110.91 315.7,106.8 317.93,102.66 320.16,98.48 322.39,94.26 324.62,90 326.85,85.71 329.08,81.38 331.31,77.01 333.54,72.61 335.77,68.17\" stroke=\"#1f2937\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"335.77\" y1=\"335.77\" x2=\"335.77\" y2=\"68.17\" stroke=\"#1f2937\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"121.69\" y1=\"332.77\" x2=\"121.69\" y2=\"338.77\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"175.21\" y1=\"332.77\" x2=\"175.21\" y2=\"338.77\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"228.73\" y1=\"332.77\" x2=\"228.73\" y2=\"338.77\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"282.25\" y1=\"332.77\" x2=\"282.25\" y2=\"338.77\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"335.77\" y1=\"332.77\" x2=\"335.77\" y2=\"338.77\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"65.17\" y1=\"68.17\" x2=\"71.17\" y2=\"68.17\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><text x=\"396\" y=\"353.77\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"76.17\" y=\"26\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"54.17\" y=\"351.77\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><text x=\"113.19\" y=\"351.77\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">0.2</text><text x=\"166.71\" y=\"351.77\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">0.4</text><text x=\"220.23\" y=\"351.77\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">0.6</text><text x=\"273.75\" y=\"351.77\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">0.8</text><text x=\"332.27\" y=\"351.77\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">1</text><text x=\"50.17\" y=\"72.17\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">1</text><text x=\"153.8\" y=\"148.45\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#1f2937\">y = x²</text><text x=\"343.77\" y=\"205.97\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#1f2937\">x = 1</text></svg>",
          "caption": "将区间 $[0,1]$ 等分为 $5$ 份时的内接小矩形与外切小矩形（$s_5<S<S_5$）",
          "legend": [
            {
              "color": "#2563eb",
              "style": "dash",
              "label": "内接小矩形（蓝色虚线框与蓝色阴影），完全在曲边三角形内，面积和为 $s_5$"
            },
            {
              "color": "#e11d48",
              "style": "dash",
              "label": "外切小矩形高出内接小矩形的部分（红色虚线框与红色阴影），蓝红合起来的面积和为 $S_5$"
            }
          ]
        }
      ],
      "check": "取 $n=10$ 代入检验：$s_{10}=\\dfrac{1}{6}\\times\\dfrac{9}{10}\\times\\dfrac{19}{10}=0.285$，$S_{10}=\\dfrac{1}{6}\\times\\dfrac{11}{10}\\times\\dfrac{21}{10}=0.385$，确实满足 $0.285<\\dfrac{1}{3}<0.385$；另外，顶点为 $(0,0)$、$(1,0)$、$(1,1)$ 的直角三角形面积为 $\\dfrac{1}{2}\\times1\\times1=0.5$，由于在 $0<x<1$ 时 $x^2<x$，曲边三角形完全在该直角三角形下方，所以面积应小于 $0.5$，该估计与 $S=\\dfrac{1}{3}$ 吻合。",
      "pitfalls": [
        "只算了内接小矩形面积和 $s_n$，没有同时构造外切小矩形面积和 $S_n$ 来夹住 $S$，只能说明 $S\\ge\\dfrac{1}{3}$，不能严格排除 $S>\\dfrac{1}{3}$。",
        "求内接小矩形面积和 $s_n$ 时误把最后一个高写成 $\\left(\\dfrac{n}{n}\\right)^2$。内接小矩形取的是每一小段的左端点高度，最后一块的高是 $\\left(\\dfrac{n-1}{n}\\right)^2$，求和只到 $(n-1)^2$。"
      ],
      "summary": "用穷竭法求曲边图形面积：等分区间，用增减性构造内接与外切小矩形夹住面积，借助求和公式化简，再令等分份数无限增大夹出唯一结果。"
    },
    "6": {
      "answer": "（1）哥德巴赫猜想（现代等价表述为偶数哥德巴赫猜想，简称“$1+1$”）是指：任一大于 $2$ 的偶数都可以表示为两个素数（质数）之和。（2）我国数学家华罗庚、王元、潘承洞、陈景润等作出了世界公认的杰出贡献，其中陈景润完整证明的“$1+2$”（陈氏定理）是迄今最接近“$1+1$”的成果。",
      "knowledge": [
        {
          "name": "素数（质数）与哥德巴赫猜想",
          "content": "素数（又称质数）是指大于 $1$ 且只有 $1$ 和它本身两个正因数的自然数（如 $2$、$3$、$5$、$7$、$11$ 等）。1742 年哥德巴赫在与欧拉通信中提出猜想，现代标准表述为：任一大于 $2$ 的偶数都可写成两个素数之和，简称“$1+1$”。"
        },
        {
          "name": "哥德巴赫猜想中的“$a+b$”记号",
          "content": "研究哥德巴赫猜想时，“$a+b$”不是普通加法算式，而是指：每一个充分大的偶数，都可以表示成一个不超过 $a$ 个素数乘积的数，与一个不超过 $b$ 个素数乘积的数之和。正整数 $a$、$b$ 越小，越接近最终目标“$1+1$”。"
        }
      ],
      "keys": [
        {
          "q": "什么是哥德巴赫猜想",
          "m": "回答时要抓住两个核心限定条件：“任一大于 $2$ 的偶数”和“两个素数（质数）之和”，并说明“$1+1$”的含义。",
          "at": [
            [
              1,
              "任一大于 $2$ 的偶数都可以表示为两个素数（质数）之和"
            ]
          ]
        },
        {
          "q": "举例说明我国数学家",
          "m": "按研究推进的时间脉络列举华罗庚、王元、潘承洞、陈景润四位代表数学家及其具体成果。",
          "at": [
            [
              2,
              "① 华罗庚"
            ],
            [
              2,
              "② 王元"
            ],
            [
              2,
              "③ 潘承洞"
            ],
            [
              2,
              "④ 陈景润"
            ]
          ]
        },
        {
          "goal": true,
          "q": "对哥德巴赫猜想作出了哪些贡献",
          "m": "既要写清每位数学家推进到的具体结果，也要点明陈氏定理“$1+2$”在国际上的里程碑地位。"
        }
      ],
      "idea": "第（1）问先交代猜想的提出背景，再准确写出偶数哥德巴赫猜想的完整定义，并举小偶数例子帮助理解；第（2）问按从奠基到突破的顺序，依次说明华罗庚、王元、潘承洞、陈景润的代表性贡献。",
      "steps": [
        {
          "title": "（1）准确阐述哥德巴赫猜想的内容与现状",
          "work": [
            "提出背景：1742 年，德国数学家哥德巴赫在给瑞士数学家欧拉的信中提出了哥德巴赫猜想，经欧拉整理后形成现代通用的等价表述",
            "核心内容（偶数哥德巴赫猜想，简称“$1+1$”）：任一大于 $2$ 的偶数都可以表示为两个素数（质数）之和",
            "举例说明：$4=2+2$，$6=3+3$，$8=3+5$，$10=3+7=5+5$（其中 $2$、$3$、$5$、$7$ 都是素数）",
            "补充说明：由偶数哥德巴赫猜想可直接推得奇数哥德巴赫猜想（任一大于 $5$ 的奇数都可表示为三个素数之和）；奇数哥德巴赫猜想已于 2013 年被完全证明，而偶数哥德巴赫猜想“$1+1$”至今尚未完全证明"
          ],
          "why": "答题要分清“大于 $2$ 的偶数”和“两个素数”，同时解释简称“$1+1$”的意思，避免被误解成算术题“$1+1=2$”。"
        },
        {
          "title": "（2）按推进脉络列举我国数学家的杰出贡献",
          "work": [
            "① 华罗庚：在堆垒素数论（研究把整数写成素数之和的数论分支）与三素数定理（关于大奇数可写成三个素数之和的定理）研究中作出奠基性工作，并培养和带领了王元、陈景润等学者，开创了我国的哥德巴赫猜想研究学派",
            "② 王元：1956 年证明了“$3+4$”，1957 年证明了“$2+3$”，是我国最早系统运用筛法（逐步筛去合数、估计素数分布的数论方法）推进哥德巴赫猜想并取得国际领先成果的数学家",
            "③ 潘承洞：1962 年证明了“$1+5$”，1963 年进一步证明了“$1+4$”，在推进大偶数表为一个素数与少数几个素数乘积之和的方向上迈出关键一步",
            "④ 陈景润：1966 年宣布、1973 年发表完整证明了“$1+2$”（称为陈氏定理），即任何充分大的偶数都可以表示为一个素数与一个不超过两个素数乘积的数之和",
            "在以上成果中，陈氏定理“$1+2$”是迄今最接近哥德巴赫猜想“$1+1$”的里程碑式成果"
          ],
          "why": "把数字推进轨迹（$3+4 \\to 2+3 \\to 1+5 \\to 1+4 \\to 1+2$）和对应数学家按年代串起来，既清晰完整又不容易把各位数学家的成果记混。"
        }
      ],
      "crux": 2,
      "end": [
        2,
        "陈氏定理“$1+2$”是迄今最接近哥德巴赫猜想“$1+1$”的里程碑式成果"
      ],
      "pitfalls": [
        "把哥德巴赫猜想的简称“$1+1$”误解为证明“$1+1=2$”；“$1+1$”指的是“$1$ 个素数加 $1$ 个素数”。",
        "叙述定义时漏掉“大于 $2$”，误写成“任意偶数都能写成两个素数之和”；偶数 $2$ 不能写成两个素数之和（最小的素数是 $2$，两个素数之和至少为 $4$）。"
      ],
      "summary": "回答数学文化与猜想类题目：定义抓住关键限定词（大于 $2$ 的偶数、两个素数之和），贡献按年代与推进成果（如 $3+4$ 到 $1+2$）准确对应数学家。"
    }
  }
};
