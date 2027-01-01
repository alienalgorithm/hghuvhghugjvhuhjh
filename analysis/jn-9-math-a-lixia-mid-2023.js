/* 2023 年 11 月济南市历下区九年级（上）期中数学 · 逐题精讲 */
(window.QC_ANA = window.QC_ANA || {})["jn-9-math-a-lixia-mid-2023"] = {
  q: {
  "1": {
    "answer": "D",
    "knowledge": [
      {
        "name": "几何体的三视图与虚实线",
        "content": "俯视图是从几何体的正上方往下看得到的平面图形。画视图时，能直接看到的轮廓线画成实线，被挡住看不见的轮廓线画成虚线。根据立体图形判断俯视图时用。"
      }
    ],
    "keys": [
      {
        "q": "水平放置",
        "m": "保持几何体当前摆放方向不变，直接从正上方往下看。",
        "at": [
          [
            1,
            "从正上方往下看这个几何体"
          ]
        ]
      },
      {
        "q": "内部前后贯通的方形孔洞",
        "src": "题图",
        "m": "立体图正面的方形孔洞一直通到背面，上面的顶面挡住了孔洞，俯视图里孔洞的左右两侧边要画成贯穿前后的两条竖直虚线。",
        "at": [
          [
            2,
            "前后贯通的方形孔洞被顶面挡住"
          ]
        ]
      },
      {
        "goal": true,
        "q": "它的俯视图是",
        "m": "选出从正上方往下看到的平面图形。"
      }
    ],
    "idea": "先看几何体最外面的轮廓，再看内部孔洞的方向和是否被顶面挡住，确定里面的线是竖直虚线。",
    "steps": [
      {
        "title": "确定外轮廓的形状",
        "work": [
          "从正上方往下看这个几何体，顶面是一个长方形（或正方形），四条外边都能直接看到。",
          "因此俯视图的外轮廓是一个实线围成的矩形框。"
        ],
        "why": "先看外轮廓，再看内部结构，不容易漏线。"
      },
      {
        "title": "确定内部孔洞的虚实线",
        "work": [
          "立体图中，前后贯通的方形孔洞被顶面挡住，从正上方往下看看不到孔洞内部的边。",
          "孔洞左右两条内壁从前面一直延伸到后面，在俯视图中表现为两条贯通上下的竖直虚线。",
          "因此俯视图是外框内有两条竖直虚线的图形，答案是 D。"
        ],
        "why": "选项 A、B、C、D 的外框相同，差别全在内部孔洞的画法上。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "答案是 D"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "外框里面没有画任何线，漏掉了内部前后贯通的方形孔洞。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "中间画了一个实线小方框，这是从正面看到的主视图，不是从上面看到的俯视图。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "中间画了一个虚线小方框，把前后贯通的孔洞误画成了不贯通的封闭虚线框，且形状像后视图。"
      },
      {
        "key": "D",
        "correct": true,
        "reason": "外框是顶面的实线轮廓，里面的两条竖直虚线准确表示被顶面挡住、前后贯通的孔洞左右内壁。"
      }
    ],
    "pitfalls": [
      "没有分清“俯视图”和“主视图”，按正面看进去的方形孔洞去选，会错选 B。",
      "忘记孔洞是前后贯通的，或者忘记看不见的棱要画虚线，会错选 A 或 C。"
    ],
    "summary": "判断俯视图：从正上方往下看，先定外框，再看内部空腔的走向，被挡住的棱画成虚线。"
  },
  "2": {
    "answer": "C",
    "knowledge": [
      {
        "name": "锐角的正切定义",
        "content": "在直角三角形中，一个锐角的正切等于这个锐角的对边与邻边的比，记作 $\\tan A=\\dfrac{\\angle A\\text{的对边}}{\\angle A\\text{的邻边}}$。已知直角三角形两条直角边求正切值时用。"
      }
    ],
    "keys": [
      {
        "q": "$\\angle C=90^\\circ$",
        "m": "$\\triangle ABC$ 是直角三角形，斜边是 $AB$，两条直角边是 $AC$ 和 $BC$。",
        "at": [
          [
            1,
            "$\\because$ 在 $\\mathrm{Rt}\\triangle ABC$ 中，$\\angle C=90^\\circ$"
          ]
        ]
      },
      {
        "q": "$AC=4$",
        "m": "$AC$ 与 $\\angle A$ 相邻，是 $\\angle A$ 的邻边。",
        "at": [
          [
            1,
            "$\\angle A$ 的邻边是 $AC=4$"
          ]
        ]
      },
      {
        "q": "$BC=3$",
        "m": "$BC$ 正对着 $\\angle A$，是 $\\angle A$ 的对边。",
        "at": [
          [
            1,
            "$\\angle A$ 的对边是 $BC=3$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$\\angle A$ 的正切值是",
        "m": "用 $\\angle A$ 的对边除以 $\\angle A$ 的邻边。"
      }
    ],
    "idea": "先找出 $\\angle A$ 的对边和邻边，再直接代入正切定义计算。",
    "steps": [
      {
        "title": "找准对边和邻边，求 $\\tan A$",
        "work": [
          "$\\because$ 在 $\\mathrm{Rt}\\triangle ABC$ 中，$\\angle C=90^\\circ$",
          "$\\therefore$ $\\angle A$ 的对边是 $BC=3$，$\\angle A$ 的邻边是 $AC=4$",
          "$\\therefore\\tan A=\\dfrac{BC}{AC}=\\dfrac{3}{4}$（锐角正切的定义）"
        ],
        "why": "两条直角边都已经给出，不需要先求斜边 $AB$，直接比就能得出正切值。"
      }
    ],
    "end": [
      1,
      "$\\therefore\\tan A=\\dfrac{BC}{AC}=\\dfrac{3}{4}$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "由勾股定理得斜边 $AB=\\sqrt{4^2+3^2}=5$，$\\dfrac{3}{5}=\\dfrac{BC}{AB}$ 是 $\\sin A$（正弦值），不是正切值。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "$\\dfrac{4}{3}=\\dfrac{AC}{BC}$ 把对边和邻边写反了，算出来的是 $\\tan B$。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "$\\angle A$ 的对边 $BC=3$，邻边 $AC=4$，比值就是 $\\dfrac{3}{4}$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "$\\dfrac{4}{5}=\\dfrac{AC}{AB}$ 是 $\\cos A$（余弦值），不是正切值。"
      }
    ],
    "pitfalls": [
      "把正切记成“邻边比对边”，会错算成 $\\dfrac{4}{3}$ 而选 B。",
      "把正切和正弦、余弦混淆，先算出斜边 $AB=5$ 再去比，会错选 A 或 D。"
    ],
    "summary": "求锐角正切：先找直角定出两条直角边，再用该角的对边除以邻边。"
  },
  "3": {
    "answer": "B",
    "knowledge": [
      {
        "name": "平行线分线段成比例定理",
        "content": "两条直线被一组平行线所截，所得的对应线段成比例。图形中有三条平行线和两条截线，已知三段线段（或一组比和一段线段）求第四段时用。"
      }
    ],
    "keys": [
      {
        "q": "两条直线被三条平行线所截",
        "m": "满足平行线分线段成比例定理的条件，上段比下段在两条截线上相等。",
        "at": [
          [
            1,
            "$\\because$ 两条直线被三条平行线所截"
          ]
        ]
      },
      {
        "q": "$AB:BC=2:3$",
        "m": "左边截线上段 $AB$ 与下段 $BC$ 的比是 $2:3$，右边截线上段 $DE$ 与下段 $EF$ 的比也是 $2:3$。",
        "at": [
          [
            1,
            "$\\dfrac{2}{3}=\\dfrac{4}{EF}$"
          ]
        ]
      },
      {
        "q": "$DE=4$",
        "m": "$DE$ 与 $AB$ 对应，把 $DE=4$ 代入比例式就能求 $EF$。",
        "at": [
          [
            1,
            "$DE=4$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "则 $EF$ 为",
        "m": "解比例式求出 $EF$ 的长。"
      }
    ],
    "idea": "由三条平行线直接列出对应线段的比例式，代入已知数解方程。",
    "steps": [
      {
        "title": "列比例式求 $EF$",
        "work": [
          "$\\because$ 两条直线被三条平行线所截",
          "$\\therefore\\dfrac{AB}{BC}=\\dfrac{DE}{EF}$（两条直线被一组平行线所截，所得的对应线段成比例）",
          "$\\dfrac{2}{3}=\\dfrac{4}{EF}$（代入 $AB:BC=2:3$，$DE=4$）",
          "$2EF=12$（交叉相乘）",
          "$EF=6$（两边都除以 $2$）"
        ],
        "why": "题图中 $A$ 与 $D$、$B$ 与 $E$、$C$ 与 $F$ 分别在同一条平行线上，所以 $AB$ 对应 $DE$，$BC$ 对应 $EF$。"
      }
    ],
    "end": [
      1,
      "$EF=6$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "把比值差 $3-2=1$ 当成长度差，误用 $DE+1=4+1=5$，没有按比例计算。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "$DE:EF=4:6=2:3$，与 $AB:BC=2:3$ 相等。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "把比例里的 $3$ 直接加到 $DE$ 上，误算成 $4+3=7$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "误把 $EF$ 当成 $DE$ 的 $2$ 倍，算成 $4\\times2=8$，这时 $4:8=1:2\\ne2:3$。"
      }
    ],
    "pitfalls": [
      "把对应关系写反，写成 $\\dfrac{2}{3}=\\dfrac{EF}{4}$，会错算成 $EF=\\dfrac{8}{3}$。"
    ],
    "summary": "三条平行线截两条直线：找准同一层夹出的对应线段，写成“上比下等于上比下”再解比例。"
  },
  "4": {
    "answer": "D",
    "knowledge": [
      {
        "name": "两角分别相等的两个三角形相似",
        "content": "如果一个三角形的两个角分别等于另一个三角形的两个角，那么这两个三角形相似。同一时刻太阳光下的影长测高问题中，先证两个直角三角形相似。"
      },
      {
        "name": "相似三角形的对应边成比例",
        "content": "两个三角形相似时，对应边的比相等。同一时刻，物体高度与影长的比相等，用来求旗杆或建筑物的高度。"
      }
    ],
    "keys": [
      {
        "q": "木杆 $AB$ 长 $2\\text{m}$",
        "m": "$AB=2\\text{m}$ 是小直角三角形竖直的直角边。",
        "at": [
          [
            2,
            "$AB=2$"
          ]
        ]
      },
      {
        "q": "它的影长 $BC$ 为 $1\\text{m}$",
        "m": "$BC=1\\text{m}$ 是小直角三角形水平的直角边。",
        "at": [
          [
            2,
            "$BC=1$"
          ]
        ]
      },
      {
        "q": "旗杆 $DE$ 的影长 $EF$ 为 $6\\text{m}$",
        "m": "$EF=6\\text{m}$ 与木杆影长 $BC$ 对应。",
        "at": [
          [
            2,
            "$EF=6$"
          ]
        ]
      },
      {
        "q": "木杆 $AB$ 和旗杆 $DE$ 都垂直于地面，同一时刻太阳光线 $AC\\parallel DF$",
        "src": "题图",
        "m": "得到 $\\angle ABC=\\angle DEF=90^\\circ$ 和 $\\angle ACB=\\angle DFE$，可证两个三角形相似。",
        "at": [
          [
            1,
            "$\\because AB\\perp BC$，$DE\\perp EF$"
          ],
          [
            1,
            "$\\because$ 同一时刻太阳光线平行，$AC\\parallel DF$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "旗杆 $DE$ 的高度为",
        "m": "用相似比求出 $DE$ 的长。"
      }
    ],
    "idea": "先证明木杆与影子组成的 $\\triangle ABC$ 和旗杆与影子组成的 $\\triangle DEF$ 相似，再用物高与影长成比例求 $DE$。",
    "steps": [
      {
        "title": "证明 $\\triangle ABC\\sim\\triangle DEF$",
        "work": [
          "$\\because AB\\perp BC$，$DE\\perp EF$",
          "$\\therefore\\angle ABC=\\angle DEF=90^\\circ$（垂直的定义）",
          "$\\because$ 同一时刻太阳光线平行，$AC\\parallel DF$",
          "$\\therefore\\angle ACB=\\angle DFE$（两直线平行，同位角相等）",
          "$\\therefore\\triangle ABC\\sim\\triangle DEF$（两角分别相等的两个三角形相似）"
        ],
        "why": "太阳光看作平行光线，光线与地面的夹角相同，加上物体垂直地面，就得到两对相等的角。"
      },
      {
        "title": "列比例式求旗杆高度 $DE$",
        "work": [
          "$\\because\\triangle ABC\\sim\\triangle DEF$",
          "$\\therefore\\dfrac{AB}{DE}=\\dfrac{BC}{EF}$（相似三角形的对应边成比例）",
          "$\\dfrac{2}{DE}=\\dfrac{1}{6}$（代入 $AB=2$，$BC=1$，$EF=6$）",
          "$DE=2\\times6=12\\text{m}$（交叉相乘）"
        ],
        "why": "点 $A$ 对点 $D$、点 $B$ 对点 $E$、点 $C$ 对点 $F$，物高 $AB$ 对物高 $DE$，影长 $BC$ 对影长 $EF$。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$DE=2\\times6=12\\text{m}$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "若旗杆高 $9\\text{m}$，物高与影长之比是 $9:6=3:2$，与木杆的 $2:1$ 不相等。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "若旗杆高 $10\\text{m}$，物高与影长之比是 $10:6=5:3$，与木杆的 $2:1$ 不相等。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "若旗杆高 $11\\text{m}$，物高与影长之比是 $11:6$，与木杆的 $2:1$ 不相等。"
      },
      {
        "key": "D",
        "correct": true,
        "reason": "木杆高是影长的 $2$ 倍，旗杆影长 $6\\text{m}$，高就是 $6\\times2=12\\text{m}$。"
      }
    ],
    "pitfalls": [
      "把比例式分子分母配错，写成 $\\dfrac{DE}{2}=\\dfrac{1}{6}$，会错算成 $DE=\\dfrac{1}{3}\\text{m}$，比木杆还矮。"
    ],
    "summary": "太阳光测高：同一时刻物高与影长的比相等，按“甲物高比乙物高等于甲影长比乙影长”列式。"
  },
  "5": {
    "answer": "B",
    "knowledge": [
      {
        "name": "反比例函数图象上点的坐标特征",
        "content": "点 $(x,y)$ 在反比例函数 $y=\\dfrac{k}{x}$ 的图象上时，把 $x$ 代入表达式就能算出对应的 $y$ 值。已知几个点的具体横坐标、比较纵坐标大小时，直接代入算出来最稳妥。"
      }
    ],
    "keys": [
      {
        "q": "点 $A(-2, y_1)$，$B(2, y_2)$，$C(4, y_3)$",
        "m": "三个点的横坐标都是具体数字 $-2$、$2$、$4$，直接代入就能算出 $y_1$、$y_2$、$y_3$。",
        "at": [
          [
            1,
            "当 $x=-2$ 时，$y_1=\\dfrac{8}{-2}=-4$"
          ],
          [
            1,
            "当 $x=2$ 时，$y_2=\\dfrac{8}{2}=4$"
          ],
          [
            1,
            "当 $x=4$ 时，$y_3=\\dfrac{8}{4}=2$"
          ]
        ]
      },
      {
        "q": "反比例函数 $y=\\frac{8}{x}$",
        "m": "给出了具体的函数表达式，代入横坐标即可求纵坐标。",
        "at": [
          [
            1,
            "把三个点的横坐标分别代入 $y=\\dfrac{8}{x}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$y_1$，$y_2$，$y_3$ 的大小关系为",
        "m": "把算出的三个数从小到大排好顺序。"
      }
    ],
    "idea": "把三个点的横坐标分别代入 $y=\\dfrac{8}{x}$ 算出 $y_1$、$y_2$、$y_3$ 的值，再直接比较大小。",
    "steps": [
      {
        "title": "分别算出 $y_1$、$y_2$、$y_3$",
        "work": [
          "把三个点的横坐标分别代入 $y=\\dfrac{8}{x}$",
          "当 $x=-2$ 时，$y_1=\\dfrac{8}{-2}=-4$",
          "当 $x=2$ 时，$y_2=\\dfrac{8}{2}=4$",
          "当 $x=4$ 时，$y_3=\\dfrac{8}{4}=2$"
        ],
        "why": "三个横坐标都很简单，直接算出结果比凭增减性判断更不容易出错。"
      },
      {
        "title": "从小到大比较大小",
        "work": [
          "$\\because -4<2<4$",
          "$\\therefore y_1<y_3<y_2$"
        ],
        "why": "负数小于正数，两个正数里 $2$ 小于 $4$。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\therefore y_1<y_3<y_2$"
    ],
    "check": "用反比例函数性质再验一遍：$k=8>0$，图象在第一、三象限；点 $A$ 在第三象限，所以 $y_1<0$；点 $B$ 和点 $C$ 在第一象限，且在第一象限内 $y$ 随 $x$ 的增大而减小，因为 $2<4$，所以 $y_2>y_3>0$，合起来就是 $y_1<y_3<y_2$，正确。",
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "误以为 $k>0$ 时 $y$ 随 $x$ 增大而增大，直接按横坐标 $-2<2<4$ 排成了 $y_1<y_2<y_3$。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "$y_1=-4$，$y_3=2$，$y_2=4$，满足 $-4<2<4$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "没有分象限讨论，误以为在所有地方 $y$ 都随 $x$ 增大而减小，把负的 $y_1=-4$ 排到了最大。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "把负的 $y_1=-4$ 排到了最大，而且正数 $y_2=4$ 和 $y_3=2$ 的大小顺序也反了。"
      }
    ],
    "pitfalls": [
      "记成“$k>0$ 时 $y$ 随 $x$ 的增大而减小”却忘记加上“在每一个象限内”，直接跨象限比较 $-2<2<4$，会错选 C。"
    ],
    "summary": "反比例函数比较大小：给了具体横坐标就直接代入算出来；没给具体数时，一定要先分清各点在哪个象限。"
  },
  "6": {
    "answer": "C",
    "knowledge": [
      {
        "name": "用列表法求概率",
        "content": "两步随机试验中，每一种结果出现的可能性相同时，可以用表格列出所有等可能的结果，再用符合条件的结果数除以总结果数求概率。题中有相同颜色的球或棋子时，要给同色棋子编号，保证每个棋子被摸到的机会相同。"
      }
    ],
    "keys": [
      {
        "q": "$2$ 个黑色棋子和 $1$ 个白色棋子",
        "m": "共有 $3$ 个棋子，要把两个黑棋子记为黑$_1$、黑$_2$，和白棋子一起算作 $3$ 种等可能结果。",
        "at": [
          [
            1,
            "记两个黑色棋子为黑$_1$、黑$_2$，白色棋子为白"
          ]
        ]
      },
      {
        "q": "每个棋子除颜色外都相同",
        "m": "摸到每一个棋子的可能性一样，才能用结果数相除求概率。",
        "at": [
          [
            1,
            "共有 $9$ 种等可能的结果"
          ]
        ]
      },
      {
        "q": "记下颜色后放回",
        "m": "放回后盒子里还是 $3$ 个棋子，第二次仍可能摸到同一个棋子，所以列表是对角线不划掉的 $3\\times3$ 表格。",
        "at": [
          [
            1,
            "第一次摸出后放回，第二次仍有 $3$ 种结果"
          ]
        ]
      },
      {
        "goal": true,
        "q": "两次摸到相同颜色的棋子的概率是",
        "m": "数出两次都是黑色或两次都是白色的结果数，除以总结果数。"
      }
    ],
    "idea": "把两个黑棋子编号区分开，画 $3\\times3$ 表格列出全部 $9$ 种等可能结果，数出同色的结果数再相除。",
    "steps": [
      {
        "title": "编号并列表",
        "work": [
          "记两个黑色棋子为黑$_1$、黑$_2$，白色棋子为白",
          "第一次摸出后放回，第二次仍有 $3$ 种结果，列表见图解",
          "由表格可知，共有 $9$ 种等可能的结果"
        ],
        "why": "两个黑棋子都要单独占一行一列，这样表里 $9$ 个格子的可能性才完全相同。"
      },
      {
        "title": "数出同色结果并算概率",
        "work": [
          "两次摸到相同颜色的结果（图中红色底纹）有：（黑$_1$，黑$_1$）、（黑$_1$，黑$_2$）、（黑$_2$，黑$_1$）、（黑$_2$，黑$_2$）、（白，白），共 $5$ 种",
          "$\\therefore P(\\text{两次同色})=\\dfrac{5}{9}$"
        ],
        "why": "“相同颜色”包括“两黑”和“两白”两种情况，不能只算两黑。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\therefore P(\\text{两次同色})=\\dfrac{5}{9}$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "只算了两次都摸到黑棋子的 $4$ 种结果，漏掉了（白，白）这 $1$ 种，得到 $\\dfrac{4}{9}$。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "没有给两个黑棋子编号，把“黑”和“白”当成等可能的两种结果，列出 $4$ 种结果取 $2$ 种，错算成 $\\dfrac{2}{4}=\\dfrac{1}{2}$。"
      },
      {
        "key": "C",
        "correct": true,
        "reason": "共有 $9$ 种等可能结果，两黑有 $4$ 种、两白有 $1$ 种，合起来 $5$ 种，概率是 $\\dfrac{5}{9}$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "把无序组合“两黑、两白、一黑一白”误当成 $3$ 种等可能结果，取其中 $2$ 种，错算成 $\\dfrac{2}{3}$。"
      }
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 404 190\"><rect x=\"116\" y=\"58\" width=\"92\" height=\"40\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"208\" y=\"58\" width=\"92\" height=\"40\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"116\" y=\"98\" width=\"92\" height=\"40\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"208\" y=\"98\" width=\"92\" height=\"40\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"300\" y=\"138\" width=\"92\" height=\"40\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><line x1=\"12\" y1=\"12\" x2=\"12\" y2=\"178\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><line x1=\"116\" y1=\"12\" x2=\"116\" y2=\"178\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><line x1=\"208\" y1=\"12\" x2=\"208\" y2=\"178\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><line x1=\"300\" y1=\"12\" x2=\"300\" y2=\"178\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><line x1=\"392\" y1=\"12\" x2=\"392\" y2=\"178\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><line x1=\"12\" y1=\"12\" x2=\"392\" y2=\"12\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><line x1=\"12\" y1=\"58\" x2=\"392\" y2=\"58\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><line x1=\"12\" y1=\"98\" x2=\"392\" y2=\"98\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><line x1=\"12\" y1=\"138\" x2=\"392\" y2=\"138\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><line x1=\"12\" y1=\"178\" x2=\"392\" y2=\"178\" stroke=\"#1f2937\" stroke-width=\"1.3\"/><line x1=\"12\" y1=\"12\" x2=\"116\" y2=\"58\" stroke=\"#1f2937\" stroke-width=\"1.1\"/><text x=\"110\" y=\"29\" font-family=\"sans-serif\" font-size=\"12.5\" text-anchor=\"end\" fill=\"#1f2937\">第二次</text><text x=\"18\" y=\"51\" font-family=\"sans-serif\" font-size=\"12.5\" fill=\"#1f2937\">第一次</text><text x=\"162\" y=\"40\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">黑<tspan font-size=\"11\" dy=\"3\">1</tspan><tspan dy=\"-3\"></tspan></text><text x=\"64\" y=\"83\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">黑<tspan font-size=\"11\" dy=\"3\">1</tspan><tspan dy=\"-3\"></tspan></text><text x=\"254\" y=\"40\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">黑<tspan font-size=\"11\" dy=\"3\">2</tspan><tspan dy=\"-3\"></tspan></text><text x=\"64\" y=\"123\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">黑<tspan font-size=\"11\" dy=\"3\">2</tspan><tspan dy=\"-3\"></tspan></text><text x=\"346\" y=\"40\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">白</text><text x=\"64\" y=\"163\" font-family=\"sans-serif\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">白</text><text x=\"162\" y=\"83\" font-family=\"sans-serif\" font-size=\"13.5\" text-anchor=\"middle\" fill=\"#e11d48\">(黑<tspan font-size=\"11\" dy=\"3\">1</tspan><tspan dy=\"-3\"></tspan>，黑<tspan font-size=\"11\" dy=\"3\">1</tspan><tspan dy=\"-3\"></tspan>)</text><text x=\"254\" y=\"83\" font-family=\"sans-serif\" font-size=\"13.5\" text-anchor=\"middle\" fill=\"#e11d48\">(黑<tspan font-size=\"11\" dy=\"3\">1</tspan><tspan dy=\"-3\"></tspan>，黑<tspan font-size=\"11\" dy=\"3\">2</tspan><tspan dy=\"-3\"></tspan>)</text><text x=\"346\" y=\"83\" font-family=\"sans-serif\" font-size=\"13.5\" text-anchor=\"middle\" fill=\"#1f2937\">(黑<tspan font-size=\"11\" dy=\"3\">1</tspan><tspan dy=\"-3\"></tspan>，白)</text><text x=\"162\" y=\"123\" font-family=\"sans-serif\" font-size=\"13.5\" text-anchor=\"middle\" fill=\"#e11d48\">(黑<tspan font-size=\"11\" dy=\"3\">2</tspan><tspan dy=\"-3\"></tspan>，黑<tspan font-size=\"11\" dy=\"3\">1</tspan><tspan dy=\"-3\"></tspan>)</text><text x=\"254\" y=\"123\" font-family=\"sans-serif\" font-size=\"13.5\" text-anchor=\"middle\" fill=\"#e11d48\">(黑<tspan font-size=\"11\" dy=\"3\">2</tspan><tspan dy=\"-3\"></tspan>，黑<tspan font-size=\"11\" dy=\"3\">2</tspan><tspan dy=\"-3\"></tspan>)</text><text x=\"346\" y=\"123\" font-family=\"sans-serif\" font-size=\"13.5\" text-anchor=\"middle\" fill=\"#1f2937\">(黑<tspan font-size=\"11\" dy=\"3\">2</tspan><tspan dy=\"-3\"></tspan>，白)</text><text x=\"162\" y=\"163\" font-family=\"sans-serif\" font-size=\"13.5\" text-anchor=\"middle\" fill=\"#1f2937\">(白，黑<tspan font-size=\"11\" dy=\"3\">1</tspan><tspan dy=\"-3\"></tspan>)</text><text x=\"254\" y=\"163\" font-family=\"sans-serif\" font-size=\"13.5\" text-anchor=\"middle\" fill=\"#1f2937\">(白，黑<tspan font-size=\"11\" dy=\"3\">2</tspan><tspan dy=\"-3\"></tspan>)</text><text x=\"346\" y=\"163\" font-family=\"sans-serif\" font-size=\"13.5\" text-anchor=\"middle\" fill=\"#e11d48\">(白，白)</text></svg>",
        "caption": "放回摸两次棋子的 $3\\times3$ 结果列表",
        "legend": [
          {
            "color": "#e11d48",
            "style": "fill",
            "label": "两次摸到相同颜色的 $5$ 种结果（$4$ 种两黑和 $1$ 种两白）"
          }
        ]
      }
    ],
    "pitfalls": [
      "不给两个黑色棋子编号，直接用“黑、白”画 $2\\times2$ 表，会把黑棋子和白棋子当成一样多，错选 B。",
      "只数了两次都是黑色（$4$ 种），漏掉两次都是白色（$1$ 种），会错选 A。"
    ],
    "summary": "盒子里同色物体不止一个时，先编号再列表或画树状图，保证每个结果等可能，再区分放回与不放回。"
  },
  "7": {
    "answer": "D",
    "knowledge": [
      {
        "name": "反比例函数图象与系数符号",
        "content": "反比例函数 $y=\\dfrac{k}{x}$ 中，$k>0$ 时双曲线在第一、三象限；$k<0$ 时双曲线在第二、四象限。由系数符号判断双曲线位置时用。"
      },
      {
        "name": "一次函数图象与系数符号",
        "content": "一次函数 $y=kx+b$（$k\\ne0$）中，$k>0$ 时直线从左往右上升，$k<0$ 时直线从左往右下降；$b>0$ 时直线与 $y$ 轴交于正半轴，$b<0$ 时直线与 $y$ 轴交于负半轴。根据系数符号判断直线经过的象限时用。"
      }
    ],
    "keys": [
      {
        "q": "一次函数 $y=-ax+a$",
        "m": "一次项系数是 $-a$（注意前面的负号），常数项是 $a$，两者的正负号正好相反。",
        "at": [
          [
            1,
            "一次函数 $y=-ax+a$ 中，一次项系数 $-a<0$，常数项 $a>0$"
          ],
          [
            2,
            "一次函数 $y=-ax+a$ 中，一次项系数 $-a>0$，常数项 $a<0$"
          ]
        ]
      },
      {
        "q": "反比例函数 $y=\\frac{a}{x}$",
        "m": "与一次函数共用同一个字母 $a$，由 $a$ 的正负可同时确定双曲线和直线的位置。",
        "at": [
          [
            1,
            "反比例函数 $y=\\dfrac{a}{x}$ 的图象在第一、三象限"
          ],
          [
            2,
            "反比例函数 $y=\\dfrac{a}{x}$ 的图象在第二、四象限"
          ]
        ]
      },
      {
        "goal": true,
        "q": "图象可能是",
        "m": "分 $a>0$ 和 $a<0$ 两种情况，分别画出两个函数的大致位置，找出没有矛盾的一项。"
      }
    ],
    "idea": "两个函数共用系数 $a$，按 $a>0$ 和 $a<0$ 分类讨论，分别推出双曲线和直线经过的象限，再与四个选项核对。",
    "steps": [
      {
        "title": "情况一：当 $a>0$ 时",
        "work": [
          "$\\because a>0$",
          "$\\therefore$ 反比例函数 $y=\\dfrac{a}{x}$ 的图象在第一、三象限",
          "一次函数 $y=-ax+a$ 中，一次项系数 $-a<0$，常数项 $a>0$",
          "$\\therefore$ 直线从左往右下降，且与 $y$ 轴交于正半轴，经过第一、二、四象限",
          "四个选项中，双曲线在第一、三象限的是 A 和 B，但 A、B 中的直线都不经过第一、二、四象限，都不成立"
        ],
        "why": "$a$ 不能等于 $0$，先看 $a>0$ 时两个图象长什么样。"
      },
      {
        "title": "情况二：当 $a<0$ 时",
        "work": [
          "$\\because a<0$",
          "$\\therefore$ 反比例函数 $y=\\dfrac{a}{x}$ 的图象在第二、四象限",
          "一次函数 $y=-ax+a$ 中，一次项系数 $-a>0$，常数项 $a<0$",
          "$\\therefore$ 直线从左往右上升，且与 $y$ 轴交于负半轴，经过第一、三、四象限",
          "选项 D 中双曲线在第二、四象限，直线经过第一、三、四象限，两项都一致，答案是 D"
        ],
        "why": "$a>0$ 找不到匹配的图，再检验 $a<0$ 的情况。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "答案是 D"
    ],
    "check": "取 $a=-1$ 验一遍：反比例函数是 $y=-\\dfrac{1}{x}$，图象在第二、四象限；一次函数是 $y=x-1$，经过 $(0,-1)$ 和 $(1,0)$，从左往右上升且过第一、三、四象限，与选项 D 完全一致。",
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "双曲线在第一、三象限要求 $a>0$，但直线从左往右上升要求 $-a>0$ 即 $a<0$，两者矛盾。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "双曲线在第一、三象限要求 $a>0$，但直线与 $y$ 轴交于负半轴要求 $a<0$，两者矛盾。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "双曲线在第二、四象限要求 $a<0$，但直线下降且交 $y$ 轴正半轴要求 $-a<0$ 且 $a>0$，即 $a>0$，两者矛盾。"
      },
      {
        "key": "D",
        "correct": true,
        "reason": "双曲线在第二、四象限、直线上升且交 $y$ 轴负半轴，都对应 $a<0$，完全一致。"
      }
    ],
    "pitfalls": [
      "漏看 $y=-ax+a$ 里一次项系数 $-a$ 前面的负号，误以为 $a>0$ 时直线上升，会错选 A。"
    ],
    "summary": "两函数共存选图象：按公共字母的正负分两种情况，分别检查双曲线象限、直线升降和与 $y$ 轴交点位置。"
  },
  "8": {
    "answer": "D",
    "knowledge": [
      {
        "name": "两角分别相等的两个三角形相似",
        "content": "如果一个三角形的两个角分别等于另一个三角形的两个角，那么这两个三角形相似。方格纸上的水平格线互相平行，利用同位角相等常用来构造相似三角形。"
      },
      {
        "name": "相似三角形对应高的比等于相似比",
        "content": "两个三角形相似时，对应边上的高之比等于对应边之比。已知底边和两条高，求另一条底边时用。"
      }
    ],
    "keys": [
      {
        "q": "边长都为 $1$ 的方格纸上",
        "m": "每一小格的横、竖长度都是 $1$，可直接数格算出 $MN$ 和两条高的长度。",
        "at": [
          [
            2,
            "由方格纸数得"
          ]
        ]
      },
      {
        "q": "点 $O$，$M$，$N$ 都在格点上",
        "m": "点 $M$ 和点 $N$ 在同一条水平格线上，且相距 $2$ 格，点 $O$ 在 $MN$ 正上方 $3$ 格处。",
        "at": [
          [
            2,
            "$MN=2$，$OK=3$"
          ]
        ]
      },
      {
        "q": "点 $P$，$Q$ 在格线上",
        "m": "点 $P$ 和点 $Q$ 都在点 $O$ 下方第 $7$ 条水平格线上，所以 $PQ\\parallel MN$，且 $O$ 到 $PQ$ 的高是 $7$。",
        "at": [
          [
            1,
            "$\\because$ 线段 $MN$ 和线段 $PQ$ 分别在两条水平格线上"
          ],
          [
            2,
            "点 $O$ 到 $PQ$ 的距离 $OH=7$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "点 $P$ 与点 $Q$ 之间的距离为",
        "m": "即求线段 $PQ$ 的长，利用 $\\triangle OMN\\sim\\triangle OPQ$ 列比例式。"
      }
    ],
    "idea": "利用水平格线平行证明 $\\triangle OMN\\sim\\triangle OPQ$，再数出底边 $MN$ 与两条高 $OK$、$OH$ 的格数，由对应高的比等于相似比求出 $PQ$。",
    "steps": [
      {
        "title": "证明 $\\triangle OMN\\sim\\triangle OPQ$",
        "work": [
          "$\\because$ 线段 $MN$ 和线段 $PQ$ 分别在两条水平格线上",
          "$\\therefore MN\\parallel PQ$",
          "$\\therefore\\angle OMN=\\angle OPQ$，$\\angle ONM=\\angle OQP$（两直线平行，同位角相等）",
          "$\\therefore\\triangle OMN\\sim\\triangle OPQ$（两角分别相等的两个三角形相似）"
        ],
        "why": "点 $P$ 和点 $Q$ 不在格点上，不能直接数出 $PQ$ 的格数，必须靠格点三角形 $\\triangle OMN$ 与 $\\triangle OPQ$ 相似来算。"
      },
      {
        "title": "作高数格，列比例式求 $PQ$",
        "work": [
          "过点 $O$ 沿竖直格线作 $OH\\perp PQ$ 于点 $H$，交 $MN$ 于点 $K$（图中红色虚线）",
          "$\\because MN\\parallel PQ$，$OH\\perp PQ$",
          "$\\therefore OK\\perp MN$（垂直于两条平行线中的一条，必垂直于另一条）",
          "由方格纸数得 $MN=2$，$OK=3$，点 $O$ 到 $PQ$ 的距离 $OH=7$",
          "$\\because\\triangle OMN\\sim\\triangle OPQ$",
          "$\\therefore\\dfrac{MN}{PQ}=\\dfrac{OK}{OH}$（相似三角形对应高的比等于相似比）",
          "$\\dfrac{2}{PQ}=\\dfrac{3}{7}$（代入 $MN=2$，$OK=3$，$OH=7$）",
          "$3PQ=14$（交叉相乘）",
          "$PQ=\\dfrac{14}{3}$（两边都除以 $3$）"
        ],
        "why": "$OK$ 和 $OH$ 沿着竖直格线，长度能直接数出来，比先算斜边 $OM$ 和 $OP$ 简单得多。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$PQ=\\dfrac{14}{3}$"
    ],
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "看图凭感觉把 $P$、$Q$ 当成格线中点，或大概按整格数成 $5$，没有用相似精确计算。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "在网格里用勾股定理算出 $OM=\\sqrt{1^2+3^2}=\\sqrt{10}$，这是线段 $OM$ 的长，不是 $PQ$ 的长。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "若 $PQ=\\dfrac{9}{2}$，则 $\\dfrac{MN}{PQ}=\\dfrac{2}{9/2}=\\dfrac{4}{9}$，与高的比 $\\dfrac{3}{7}$ 不相等。"
      },
      {
        "key": "D",
        "correct": true,
        "reason": "由 $\\dfrac{2}{PQ}=\\dfrac{3}{7}$ 解得 $PQ=\\dfrac{14}{3}$。"
      }
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 400\"><polygon points=\"200,94.4 117.87,340.8 282.13,340.8\" fill=\"#2563eb\" fill-opacity=\"0.1\" stroke=\"none\"/><polygon points=\"200,94.4 164.8,200 235.2,200\" fill=\"#f59e0b\" fill-opacity=\"0.22\" stroke=\"none\"/><line x1=\"24\" y1=\"376\" x2=\"24\" y2=\"24\" stroke=\"#d1d5db\" stroke-width=\"0.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"24\" y1=\"376\" x2=\"376\" y2=\"376\" stroke=\"#d1d5db\" stroke-width=\"0.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"59.2\" y1=\"376\" x2=\"59.2\" y2=\"24\" stroke=\"#d1d5db\" stroke-width=\"0.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"24\" y1=\"340.8\" x2=\"376\" y2=\"340.8\" stroke=\"#d1d5db\" stroke-width=\"0.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"94.4\" y1=\"376\" x2=\"94.4\" y2=\"24\" stroke=\"#d1d5db\" stroke-width=\"0.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"24\" y1=\"305.6\" x2=\"376\" y2=\"305.6\" stroke=\"#d1d5db\" stroke-width=\"0.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"129.6\" y1=\"376\" x2=\"129.6\" y2=\"24\" stroke=\"#d1d5db\" stroke-width=\"0.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"24\" y1=\"270.4\" x2=\"376\" y2=\"270.4\" stroke=\"#d1d5db\" stroke-width=\"0.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"164.8\" y1=\"376\" x2=\"164.8\" y2=\"24\" stroke=\"#d1d5db\" stroke-width=\"0.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"24\" y1=\"235.2\" x2=\"376\" y2=\"235.2\" stroke=\"#d1d5db\" stroke-width=\"0.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"200\" y1=\"376\" x2=\"200\" y2=\"24\" stroke=\"#d1d5db\" stroke-width=\"0.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"24\" y1=\"200\" x2=\"376\" y2=\"200\" stroke=\"#d1d5db\" stroke-width=\"0.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"235.2\" y1=\"376\" x2=\"235.2\" y2=\"24\" stroke=\"#d1d5db\" stroke-width=\"0.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"24\" y1=\"164.8\" x2=\"376\" y2=\"164.8\" stroke=\"#d1d5db\" stroke-width=\"0.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"270.4\" y1=\"376\" x2=\"270.4\" y2=\"24\" stroke=\"#d1d5db\" stroke-width=\"0.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"24\" y1=\"129.6\" x2=\"376\" y2=\"129.6\" stroke=\"#d1d5db\" stroke-width=\"0.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"305.6\" y1=\"376\" x2=\"305.6\" y2=\"24\" stroke=\"#d1d5db\" stroke-width=\"0.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"24\" y1=\"94.4\" x2=\"376\" y2=\"94.4\" stroke=\"#d1d5db\" stroke-width=\"0.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"340.8\" y1=\"376\" x2=\"340.8\" y2=\"24\" stroke=\"#d1d5db\" stroke-width=\"0.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"24\" y1=\"59.2\" x2=\"376\" y2=\"59.2\" stroke=\"#d1d5db\" stroke-width=\"0.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"376\" y1=\"376\" x2=\"376\" y2=\"24\" stroke=\"#d1d5db\" stroke-width=\"0.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"24\" y1=\"24\" x2=\"376\" y2=\"24\" stroke=\"#d1d5db\" stroke-width=\"0.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"164.8\" y1=\"59.2\" x2=\"235.2\" y2=\"59.2\" stroke=\"#9ca3af\" stroke-width=\"1.2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"164.8\" y1=\"59.2\" x2=\"70.93\" y2=\"340.8\" stroke=\"#9ca3af\" stroke-width=\"1.2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"235.2\" y1=\"59.2\" x2=\"329.07\" y2=\"340.8\" stroke=\"#9ca3af\" stroke-width=\"1.2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"70.93\" y1=\"340.8\" x2=\"117.87\" y2=\"340.8\" stroke=\"#9ca3af\" stroke-width=\"1.2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"282.13\" y1=\"340.8\" x2=\"329.07\" y2=\"340.8\" stroke=\"#9ca3af\" stroke-width=\"1.2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"153.07\" y1=\"235.2\" x2=\"246.93\" y2=\"235.2\" stroke=\"#9ca3af\" stroke-width=\"1.2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"200\" y1=\"94.4\" x2=\"117.87\" y2=\"340.8\" stroke=\"#1f2937\" stroke-width=\"1.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"200\" y1=\"94.4\" x2=\"282.13\" y2=\"340.8\" stroke=\"#1f2937\" stroke-width=\"1.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"164.8\" y1=\"200\" x2=\"235.2\" y2=\"200\" stroke=\"#2563eb\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"117.87\" y1=\"340.8\" x2=\"282.13\" y2=\"340.8\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"200\" y1=\"94.4\" x2=\"200\" y2=\"340.8\" stroke=\"#e11d48\" stroke-width=\"1.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"200,192 208,192 208,200\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"200,332.8 208,332.8 208,340.8\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"200\" cy=\"94.4\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"184\" y=\"90.4\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"164.8\" cy=\"200\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"144.8\" y=\"204\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><circle cx=\"235.2\" cy=\"200\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"243.2\" y=\"204\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">N</text><circle cx=\"117.87\" cy=\"340.8\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"103.87\" y=\"358.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text><circle cx=\"282.13\" cy=\"340.8\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"286.13\" y=\"358.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">Q</text><circle cx=\"200\" cy=\"200\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"184\" y=\"194\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">K</text><circle cx=\"200\" cy=\"340.8\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"206\" y=\"357.8\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">H</text><text x=\"211.26\" y=\"156.00\" font-family=\"sans-serif\" font-size=\"14\" fill=\"#e11d48\" text-anchor=\"middle\">3</text><text x=\"215.84\" y=\"270.40\" font-family=\"sans-serif\" font-size=\"14\" fill=\"#e11d48\" text-anchor=\"middle\">4</text></svg>",
        "caption": "网格中的 $\\triangle OMN\\sim\\triangle OPQ$ 及竖直高 $OK$、$OH$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "过点 $O$ 的竖直高 $OH$，$OK=3$，$KH=4$，$OH=7$"
          },
          {
            "color": "#2563eb",
            "style": "solid",
            "label": "平行的对应底边 $MN=2$（实线）和 $PQ$（虚线）"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "格点三角形 $\\triangle OMN$，与淡蓝色 $\\triangle OPQ$ 相似"
          },
          {
            "color": "#9ca3af",
            "style": "solid",
            "label": "艺术字体“$A$”的外轮廓线"
          }
        ]
      }
    ],
    "pitfalls": [
      "把 $OH$ 的格数数成 $KH=4$，列成 $\\dfrac{2}{PQ}=\\dfrac{3}{4}$，会错算成 $\\dfrac{8}{3}$。高要从共同顶点 $O$ 一直数到 $PQ$，共 $7$ 格。",
      "把“点 $P$、$Q$ 在格线上”误看成“在格点上”，目测估成整数，会错选 A。"
    ],
    "summary": "方格纸上求非格点线段的长：利用横竖格线平行找相似三角形，数出两条高和已知底边，列比例式求解。"
  },
  "9": {
    "answer": "B",
    "knowledge": [
      {
        "name": "折叠的性质",
        "content": "图形沿一条直线折叠后，折痕两侧的图形全等，对应边相等，对应角相等。若折叠前后对应点落在同一条直线上，则折痕与这条直线垂直，且折痕平分对应点之间的线段。"
      },
      {
        "name": "两角分别相等的两个三角形相似",
        "content": "直角三角形斜边上的高把原直角三角形分成的两个小直角三角形，都与原直角三角形相似，用来建立边长方程。"
      }
    ],
    "keys": [
      {
        "q": "$\\angle ACB=90^\\circ$",
        "m": "$\\triangle ABC$ 是直角三角形，有了 $CD\\perp AB$ 后，就能证 $\\triangle CBD\\sim\\triangle ABC$。",
        "at": [
          [
            2,
            "$\\because\\angle CDB=\\angle ACB=90^\\circ$"
          ]
        ]
      },
      {
        "q": "$BC=\\sqrt{5}$",
        "m": "$BC$ 既是 $\\triangle CBD$ 的斜边，又是 $\\triangle ABC$ 的直角边，代入比例式会出现 $BC^2=5$。",
        "at": [
          [
            3,
            "$BC=\\sqrt{5}$"
          ]
        ]
      },
      {
        "q": "将 $\\triangle BCD$ 沿 $CD$ 折叠，点 $B$ 恰好落在边 $AB$ 上的点 $E$ 处",
        "m": "折叠后 $ED=BD$，且 $\\angle CDE=\\angle CDB$；又因为 $E$、$D$、$B$ 在同一直线 $AB$ 上，所以 $CD\\perp AB$。",
        "at": [
          [
            1,
            "$\\because\\triangle BCD$ 沿 $CD$ 折叠后点 $B$ 落在边 $AB$ 上的点 $E$ 处"
          ]
        ]
      },
      {
        "q": "$AE=3$",
        "m": "设 $BD=x$ 后，整条斜边 $AB=AE+ED+BD=3+2x$。",
        "at": [
          [
            3,
            "$AB=AE+ED+BD=3+x+x=3+2x$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "则 $BD$ 为",
        "m": "设 $BD=x$，列出关于 $x$ 的方程求解。"
      }
    ],
    "idea": "先由折叠和三点共线推出 $DE=BD$ 且 $CD\\perp AB$，再证 $\\triangle CBD\\sim\\triangle ABC$，用 $BC^2=BD\\cdot AB$ 列出关于 $BD$ 的一元二次方程求解。",
    "steps": [
      {
        "title": "由折叠推出 $ED=BD$ 和 $CD\\perp AB$",
        "work": [
          "$\\because\\triangle BCD$ 沿 $CD$ 折叠后点 $B$ 落在边 $AB$ 上的点 $E$ 处",
          "$\\therefore ED=BD$，$\\angle CDE=\\angle CDB$（折叠前后对应边相等，对应角相等）",
          "$\\because$ 点 $E$、$D$、$B$ 在同一条直线 $AB$ 上",
          "$\\therefore\\angle CDE+\\angle CDB=180^\\circ$（平角的定义）",
          "$\\therefore\\angle CDB=\\angle CDE=90^\\circ$（图中红色直角符号）"
        ],
        "why": "两个相等的角拼成平角，每个角一定是 $90^\\circ$，这是找到直角三角形相似的关键。"
      },
      {
        "title": "证明 $\\triangle CBD\\sim\\triangle ABC$",
        "work": [
          "$\\because\\angle CDB=\\angle ACB=90^\\circ$",
          "$\\angle B=\\angle B$（公共角，图中蓝色角弧）",
          "$\\therefore\\triangle CBD\\sim\\triangle ABC$（两角分别相等的两个三角形相似）",
          "$\\therefore\\dfrac{CB}{AB}=\\dfrac{BD}{BC}$（相似三角形的对应边成比例）",
          "$\\therefore BC^2=BD\\cdot AB$（交叉相乘）"
        ],
        "why": "按对应顶点顺序，$C$ 对 $A$、$B$ 对 $B$、$D$ 对 $C$，把已知的 $BC$ 和待求的 $BD$、$AB$ 联系起来。"
      },
      {
        "title": "设 $BD=x$，列方程求解",
        "work": [
          "设 $BD=x$（$x>0$），则 $ED=BD=x$",
          "$AB=AE+ED+BD=3+x+x=3+2x$",
          "$(\\sqrt{5})^2=x(3+2x)$（代入 $BC=\\sqrt{5}$，$BD=x$，$AB=3+2x$）",
          "$5=3x+2x^2$（去括号）",
          "$2x^2+3x-5=0$（移项整理）",
          "$(2x+5)(x-1)=0$（因式分解）",
          "$x_1=-\\dfrac{5}{2}$，$x_2=1$",
          "$\\because x>0$，$\\therefore x=-\\dfrac{5}{2}$ 舍去，$BD=1$"
        ],
        "why": "设 $BD=x$ 后，$AB$ 也能用 $x$ 表示，方程里只剩一个未知数。"
      }
    ],
    "crux": 1,
    "end": [
      3,
      "$BD=1$"
    ],
    "check": "用勾股定理验一遍：$BD=1$ 时，$ED=1$，$AD=AE+ED=4$，$AB=5$；在 $\\mathrm{Rt}\\triangle BCD$ 中，$CD=\\sqrt{BC^2-BD^2}=\\sqrt{5-1}=2$；在 $\\mathrm{Rt}\\triangle ACD$ 中，$AC=\\sqrt{AD^2+CD^2}=\\sqrt{16+4}=2\\sqrt{5}$；验 $AC^2+BC^2=20+5=25=AB^2$，完全成立。",
    "options": [
      {
        "key": "A",
        "correct": false,
        "reason": "若 $BD=\\dfrac{\\sqrt{5}}{3}$，则 $BD\\cdot AB=\\dfrac{\\sqrt{5}}{3}\\left(3+\\dfrac{2\\sqrt{5}}{3}\\right)=\\sqrt{5}+\\dfrac{10}{9}\\ne5$。"
      },
      {
        "key": "B",
        "correct": true,
        "reason": "$BD=1$ 时 $AB=3+2=5$，$BD\\cdot AB=1\\times5=5=BC^2$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "若 $BD=\\dfrac{\\sqrt{5}}{2}$，则 $BD\\cdot AB=\\dfrac{\\sqrt{5}}{2}(3+\\sqrt{5})=\\dfrac{3\\sqrt{5}+5}{2}\\ne5$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "若 $BD=\\dfrac{4}{3}$，则 $AB=3+2\\times\\dfrac{4}{3}=\\dfrac{17}{3}$，$BD\\cdot AB=\\dfrac{4}{3}\\times\\dfrac{17}{3}=\\dfrac{68}{9}\\ne5$。"
      }
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 248.76\"><polygon points=\"295.62,59.43 354.67,177.52 295.62,177.52\" fill=\"#f59e0b\" fill-opacity=\"0.18\" stroke=\"none\"/><line x1=\"59.43\" y1=\"177.52\" x2=\"295.62\" y2=\"177.52\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"59.43\" y1=\"177.52\" x2=\"295.62\" y2=\"59.43\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"295.62\" y1=\"59.43\" x2=\"236.57\" y2=\"177.52\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"295.62\" y1=\"59.43\" x2=\"295.62\" y2=\"177.52\" stroke=\"#e11d48\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"295.62\" y1=\"59.43\" x2=\"354.67\" y2=\"177.52\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"295.62\" y1=\"177.52\" x2=\"354.67\" y2=\"177.52\" stroke=\"#1f2937\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"286.67,63.9 291.15,72.84 300.09,68.37\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"295.62,167.52 305.62,167.52 305.62,177.52\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><line x1=\"266.1\" y1=\"172.52\" x2=\"266.1\" y2=\"182.52\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"325.14\" y1=\"172.52\" x2=\"325.14\" y2=\"182.52\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><path d=\"M336.67,177.52 A18,18 0 0,1 346.62,161.42\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"59.43\" cy=\"177.52\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"43.43\" y=\"191.52\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"236.57\" cy=\"177.52\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"230.57\" y=\"195.52\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"295.62\" cy=\"177.52\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"291.62\" y=\"195.52\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"354.67\" cy=\"177.52\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"362.67\" y=\"191.52\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"295.62\" cy=\"59.43\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"291.62\" y=\"49.43\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><text x=\"148.00\" y=\"198.19\" font-family=\"sans-serif\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">3</text><text x=\"266.10\" y=\"198.19\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#e11d48\" text-anchor=\"middle\">x</text><text x=\"325.14\" y=\"198.19\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"15\" fill=\"#e11d48\" text-anchor=\"middle\">x</text><text x=\"345.81\" y=\"109.62\" font-family=\"sans-serif\" font-size=\"14\" fill=\"#1f2937\" text-anchor=\"middle\">√5</text></svg>",
        "caption": "折叠后 $CD\\perp AB$ 且 $ED=BD=x$，$\\triangle CBD\\sim\\triangle ABC$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "solid",
            "label": "折痕 $CD$ 与 $AB$ 垂直，且红刻度线段 $ED=BD=x$"
          },
          {
            "color": "#2563eb",
            "style": "mark",
            "label": "公共角 $\\angle B$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "与 $\\triangle ABC$ 相似的小直角三角形 $\\triangle CBD$"
          }
        ]
      }
    ],
    "pitfalls": [
      "写 $AB$ 的长度时只写了 $AE+BD=3+x$，漏掉了折叠过来的 $ED=x$，导致方程列错。",
      "没有发现“点 $E$ 在边 $AB$ 上”能推出 $CD\\perp AB$，就会找不到相似三角形。"
    ],
    "summary": "点折叠后仍落在同一条边上，折痕必垂直于这条边且平分对应点的连线；再找直角三角形相似列方程。"
  },
  "10": {
    "answer": "A",
    "knowledge": [
      {
        "name": "反比例函数与一次函数的交点",
        "content": "求反比例函数与一次函数图象的交点坐标，只需联立两个函数表达式，消去 $y$ 解关于 $x$ 的方程，再代回求 $y$。"
      },
      {
        "name": "坐标系中用坐标轴割补求三角形面积",
        "content": "求顶点含原点的 $\\triangle OAB$ 的面积时，先求直线 $AB$ 与 $y$ 轴（或 $x$ 轴）的交点 $C$，把 $\\triangle OAB$ 分成以 $OC$ 为底的两个三角形，高分别是点 $A$、$B$ 到 $y$ 轴（或 $x$ 轴）的距离。"
      }
    ],
    "keys": [
      {
        "q": "$2(x_1+x_2)=y_1+y_2$",
        "m": "新定义给出了“倍增点”的坐标关系，把已知点代入就能得到一次函数关系式。",
        "at": [
          [
            1,
            "$2(1+x)=0+y$"
          ]
        ]
      },
      {
        "q": "点 $P_1(1, 0)$",
        "m": "在定义中取 $x_1=1$、$y_1=0$，算出所有“倍增点”都在直线 $y=2x+2$ 上。",
        "at": [
          [
            1,
            "把 $P_1(1,0)$ 即 $x_1=1$，$y_1=0$ 代入"
          ]
        ]
      },
      {
        "q": "反比例函数 $y=\\frac{4}{x}$ 图象上的点 $A$ 与点 $B$",
        "m": "点 $A$、$B$ 同时满足 $y=2x+2$ 和 $y=\\dfrac{4}{x}$，联立就能求出两点的坐标。",
        "at": [
          [
            2,
            "联立 $y=2x+2$ 与 $y=\\dfrac{4}{x}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "$\\triangle OAB$ 的面积为",
        "m": "用直线 $AB$ 与 $y$ 轴的交点把 $\\triangle OAB$ 分成两个三角形求和。"
      }
    ],
    "idea": "先按“倍增点”定义求出点 $A$、$B$ 所在直线的表达式，再与 $y=\\dfrac{4}{x}$ 联立求出 $A$、$B$ 坐标，最后用直线 $AB$ 与 $y$ 轴的交点分割 $\\triangle OAB$ 求面积。",
    "steps": [
      {
        "title": "由“倍增点”定义求出直线 $AB$ 的表达式",
        "work": [
          "设点 $P_1(1,0)$ 的任意一个“倍增点”为 $Q(x,y)$",
          "把 $P_1(1,0)$ 即 $x_1=1$，$y_1=0$ 代入 $2(x_1+x_2)=y_1+y_2$",
          "$2(1+x)=0+y$",
          "$y=2x+2$（去括号整理）",
          "$\\therefore$ 点 $A$ 与点 $B$ 都在直线 $y=2x+2$（图中红色虚线）上"
        ],
        "why": "新定义题第一步就是把已知点坐标代进定义式，把陌生定义翻译成学过的一次函数。"
      },
      {
        "title": "联立求点 $A$ 与点 $B$ 的坐标",
        "work": [
          "联立 $y=2x+2$ 与 $y=\\dfrac{4}{x}$，得 $2x+2=\\dfrac{4}{x}$",
          "$2x^2+2x=4$（两边都乘 $x$，$x\\ne0$）",
          "$2x^2+2x-4=0$（移项）",
          "$x^2+x-2=0$（两边都除以 $2$）",
          "$(x+2)(x-1)=0$（因式分解）",
          "$x_1=1$，$x_2=-2$（均满足 $x\\ne0$）",
          "当 $x=1$ 时，$y=\\dfrac{4}{1}=4$；当 $x=-2$ 时，$y=\\dfrac{4}{-2}=-2$",
          "$\\therefore$ 两个交点分别是 $A(1,4)$，$B(-2,-2)$（两点字母可互换，不影响面积）"
        ],
        "why": "同时在直线和双曲线上的点，坐标一定同时满足两个表达式。"
      },
      {
        "title": "用 $y$ 轴分割 $\\triangle OAB$ 求面积",
        "work": [
          "在直线 $y=2x+2$ 中令 $x=0$，得 $y=2$",
          "$\\therefore$ 直线 $AB$ 与 $y$ 轴的交点为 $C(0,2)$，$OC=2$（图中蓝色实线段）",
          "点 $A(1,4)$ 到 $y$ 轴的距离为 $|1|=1$，点 $B(-2,-2)$ 到 $y$ 轴的距离为 $|-2|=2$（图中绿色虚线）",
          "$S_{\\triangle OAC}=\\dfrac{1}{2}\\times OC\\times 1=\\dfrac{1}{2}\\times2\\times1=1$",
          "$S_{\\triangle OBC}=\\dfrac{1}{2}\\times OC\\times 2=\\dfrac{1}{2}\\times2\\times2=2$",
          "$\\therefore S_{\\triangle OAB}=S_{\\triangle OAC}+S_{\\triangle OBC}=1+2=3$"
        ],
        "why": "$\\triangle OAB$ 的三条边都不是水平或竖直的，用 $y$ 轴上的线段 $OC$ 当公共底，两条高就是两点的横坐标绝对值。"
      }
    ],
    "crux": 1,
    "end": [
      3,
      "$\\therefore S_{\\triangle OAB}=S_{\\triangle OAC}+S_{\\triangle OBC}=1+2=3$"
    ],
    "check": "改用 $x$ 轴分割验一遍：直线 $y=2x+2$ 与 $x$ 轴交于 $D(-1,0)$，$OD=1$，则 $S_{\\triangle OAB}=S_{\\triangle OAD}+S_{\\triangle OBD}=\\dfrac{1}{2}\\times1\\times|4|+\\dfrac{1}{2}\\times1\\times|-2|=2+1=3$，结果一致。",
    "options": [
      {
        "key": "A",
        "correct": true,
        "reason": "$S_{\\triangle OAC}=1$，$S_{\\triangle OBC}=2$，相加得 $3$。"
      },
      {
        "key": "B",
        "correct": false,
        "reason": "把反比例函数系数 $4$ 误当成 $\\triangle OAB$ 的面积，或把 $OC=2$ 误乘成 $2\\times2=4$。"
      },
      {
        "key": "C",
        "correct": false,
        "reason": "若把点 $B$ 到 $y$ 轴的距离 $|-2|=2$ 误代成点 $A$ 的纵坐标 $4$，会算出 $S_{\\triangle OBC}=\\dfrac{1}{2}\\times2\\times4=4$，再加 $S_{\\triangle OAC}=1$ 错得 $5$。"
      },
      {
        "key": "D",
        "correct": false,
        "reason": "求三角形面积时忘记乘 $\\dfrac{1}{2}$，直接算了 $OC\\times(|x_A|+|x_B|)=2\\times(1+2)=6$。"
      }
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 424.65\"><polygon points=\"205.35,251.85 251.85,65.85 112.35,344.85\" fill=\"#f59e0b\" fill-opacity=\"0.16\" stroke=\"none\"/><line x1=\"24\" y1=\"251.85\" x2=\"396\" y2=\"251.85\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"205.35\" y1=\"400.65\" x2=\"205.35\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M396,251.85 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M205.35,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"245.8,38.06 246.66,42.46 247.51,46.69 248.36,50.76 249.21,54.66 250.06,58.41 250.91,62.03 251.77,65.51 252.62,68.87 253.47,72.11 254.32,75.23 255.17,78.25 256.02,81.17 256.87,83.99 257.73,86.72 258.58,89.36 259.43,91.92 260.28,94.4 261.13,96.8 261.98,99.13 262.84,101.39 263.69,103.59 264.54,105.72 265.39,107.8 266.24,109.81 267.09,111.77 267.94,113.68 268.8,115.53 269.65,117.34 270.5,119.09 271.35,120.81 272.2,122.48 273.05,124.1 273.91,125.69 274.76,127.24 275.61,128.75 276.46,130.22 277.31,131.66 278.16,133.07 279.01,134.44 279.87,135.78 280.72,137.09 281.57,138.37 282.42,139.63 283.27,140.85 284.12,142.05 284.98,143.23 285.83,144.38 286.68,145.5 287.53,146.61 288.38,147.68 289.23,148.74 290.08,149.78 290.94,150.79 291.79,151.79 292.64,152.77 293.49,153.72 294.34,154.66 295.19,155.58 296.05,156.49 296.9,157.37 297.75,158.24 298.6,159.1 299.45,159.94 300.3,160.76 301.15,161.57 302.01,162.37 302.86,163.15 303.71,163.92 304.56,164.67 305.41,165.41 306.26,166.14 307.12,166.86 307.97,167.57 308.82,168.26 309.67,168.94 310.52,169.61 311.37,170.27 312.22,170.92 313.08,171.56 313.93,172.19 314.78,172.81 315.63,173.42 316.48,174.02 317.33,174.62 318.19,175.2 319.04,175.77 319.89,176.34 320.74,176.9 321.59,177.44 322.44,177.99 323.29,178.52 324.15,179.04 325,179.56 325.85,180.07 326.7,180.58 327.55,181.07 328.4,181.56 329.26,182.05 330.11,182.52 330.96,182.99 331.81,183.46 332.66,183.91 333.51,184.37 334.36,184.81 335.22,185.25 336.07,185.68 336.92,186.11 337.77,186.54 338.62,186.95 339.47,187.36 340.32,187.77 341.18,188.17 342.03,188.57 342.88,188.96 343.73,189.35 344.58,189.73 345.43,190.11 346.29,190.48 347.14,190.85 347.99,191.21 348.84,191.57 349.69,191.93 350.54,192.28 351.39,192.63 352.25,192.97 353.1,193.31 353.95,193.65 354.8,193.98 355.65,194.31 356.5,194.63 357.36,194.95 358.21,195.27 359.06,195.58 359.91,195.89 360.76,196.2 361.61,196.5 362.46,196.8 363.32,197.1 364.17,197.39 365.02,197.68 365.87,197.97 366.72,198.25 367.57,198.53 368.43,198.81 369.28,199.09 370.13,199.36 370.98,199.63 371.83,199.9 372.68,200.16 373.53,200.42 374.39,200.68 375.24,200.94 376.09,201.19 376.94,201.45 377.79,201.69 378.64,201.94 379.5,202.18 380.35,202.43 381.2,202.67 382.05,202.9\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"33.3,302.12 33.99,302.32 34.68,302.53 35.36,302.73 36.05,302.94 36.74,303.15 37.43,303.36 38.12,303.57 38.8,303.78 39.49,304 40.18,304.21 40.87,304.43 41.55,304.65 42.24,304.88 42.93,305.1 43.62,305.33 44.31,305.56 44.99,305.79 45.68,306.02 46.37,306.25 47.06,306.49 47.75,306.73 48.43,306.97 49.12,307.21 49.81,307.46 50.5,307.7 51.19,307.95 51.87,308.2 52.56,308.46 53.25,308.71 53.94,308.97 54.63,309.23 55.31,309.5 56,309.76 56.69,310.03 57.38,310.3 58.06,310.57 58.75,310.85 59.44,311.13 60.13,311.41 60.82,311.69 61.5,311.98 62.19,312.27 62.88,312.56 63.57,312.85 64.26,313.15 64.94,313.45 65.63,313.75 66.32,314.06 67.01,314.37 67.7,314.68 68.38,315 69.07,315.32 69.76,315.64 70.45,315.96 71.14,316.29 71.82,316.62 72.51,316.96 73.2,317.3 73.89,317.64 74.57,317.99 75.26,318.34 75.95,318.69 76.64,319.05 77.33,319.41 78.01,319.77 78.7,320.14 79.39,320.51 80.08,320.89 80.77,321.27 81.45,321.66 82.14,322.05 82.83,322.44 83.52,322.84 84.21,323.24 84.89,323.65 85.58,324.06 86.27,324.48 86.96,324.9 87.64,325.33 88.33,325.76 89.02,326.2 89.71,326.64 90.4,327.09 91.08,327.54 91.77,328 92.46,328.46 93.15,328.93 93.84,329.41 94.52,329.89 95.21,330.38 95.9,330.87 96.59,331.37 97.28,331.88 97.96,332.39 98.65,332.91 99.34,333.44 100.03,333.97 100.72,334.51 101.4,335.06 102.09,335.61 102.78,336.17 103.47,336.74 104.15,337.32 104.84,337.9 105.53,338.5 106.22,339.1 106.91,339.71 107.59,340.33 108.28,340.95 108.97,341.59 109.66,342.23 110.35,342.89 111.03,343.55 111.72,344.23 112.41,344.91 113.1,345.6 113.79,346.31 114.47,347.02 115.16,347.75 115.85,348.49 116.54,349.23 117.22,349.99 117.91,350.77 118.6,351.55 119.29,352.35 119.98,353.16 120.66,353.98 121.35,354.82 122.04,355.67 122.73,356.53 123.42,357.41 124.1,358.3 124.79,359.21 125.48,360.14 126.17,361.08 126.86,362.04 127.54,363.01 128.23,364 128.92,365.01 129.61,366.04 130.3,367.09 130.98,368.15 131.67,369.24 132.36,370.34 133.05,371.47 133.73,372.62 134.42,373.79 135.11,374.99 135.8,376.2 136.49,377.45 137.17,378.71 137.86,380.01 138.55,381.33 139.24,382.67 139.93,384.05 140.61,385.45 141.3,386.89 141.99,388.35 142.68,389.85 143.37,391.38\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"89.1\" y1=\"391.35\" x2=\"265.8\" y2=\"37.95\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"205.35\" y1=\"251.85\" x2=\"251.85\" y2=\"65.85\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"205.35\" y1=\"251.85\" x2=\"112.35\" y2=\"344.85\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"205.35\" y1=\"251.85\" x2=\"205.35\" y2=\"158.85\" stroke=\"#2563eb\" stroke-width=\"2.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"251.85\" y1=\"65.85\" x2=\"205.35\" y2=\"65.85\" stroke=\"#16a34a\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"112.35\" y1=\"344.85\" x2=\"205.35\" y2=\"344.85\" stroke=\"#16a34a\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"392\" y=\"269.85\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"213.35\" y=\"30\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><polyline points=\"212.35,65.85 212.35,72.85 205.35,72.85\" stroke=\"#16a34a\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"198.35,344.85 198.35,337.85 205.35,337.85\" stroke=\"#16a34a\" stroke-width=\"1.3\" fill=\"none\"/><text x=\"211.35\" y=\"267.85\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"251.85\" cy=\"65.85\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"261.85\" y=\"71.85\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\">A(1, 4)</text><circle cx=\"112.35\" cy=\"344.85\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"40.35\" y=\"359.85\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#e11d48\">B(-2, -2)</text><circle cx=\"205.35\" cy=\"158.85\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"153.35\" y=\"153.85\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" fill=\"#2563eb\">C(0, 2)</text><text x=\"228.60\" y=\"58.85\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#16a34a\" text-anchor=\"middle\">1</text><text x=\"158.85\" y=\"360.85\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#16a34a\" text-anchor=\"middle\">2</text><text x=\"326.25\" y=\"149.55\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13\" fill=\"#1f2937\" text-anchor=\"middle\">y = 4/x</text></svg>",
        "caption": "直线 $y=2x+2$ 与双曲线 $y=\\dfrac{4}{x}$ 交于 $A$、$B$，线段 $OC$ 分割 $\\triangle OAB$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "“倍增点”所在直线 $y=2x+2$ 及交点 $A(1,4)$、$B(-2,-2)$"
          },
          {
            "color": "#2563eb",
            "style": "solid",
            "label": "分割底边 $OC=2$"
          },
          {
            "color": "#16a34a",
            "style": "dash",
            "label": "点 $A$、$B$ 到 $y$ 轴的距离，分别为 $1$ 和 $2$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "所求面积的 $\\triangle OAB$"
          }
        ]
      }
    ],
    "pitfalls": [
      "把点 $B(-2,-2)$ 到 $y$ 轴的距离错代成负数 $-2$，算出 $1-2=-1$；距离一定要取绝对值。",
      "算 $\\triangle OAB$ 面积时忘记乘 $\\dfrac{1}{2}$，会错选 D。"
    ],
    "summary": "坐标系中求含原点三角形面积：先求出直线 $AB$ 与坐标轴的交点，再把三角形拆成以交点到原点为底的两个三角形相加。"
  },
  "11": {
    "answer": "$2$",
    "knowledge": [
      {
        "name": "待定系数法求反比例函数比例系数",
        "content": "点 $(x,y)$ 在反比例函数 $y=\\dfrac{k}{x}$ 的图象上时，满足 $k=xy$。已知图象上一个点的坐标求 $k$ 时，直接把横、纵坐标相乘。"
      }
    ],
    "keys": [
      {
        "q": "点 $(1, 2)$",
        "m": "横坐标 $x=1$，纵坐标 $y=2$。",
        "at": [
          [
            1,
            "$x=1$，$y=2$"
          ]
        ]
      },
      {
        "q": "反比例函数 $y=\\frac{k}{x}$",
        "m": "由 $y=\\dfrac{k}{x}$ 得 $k=xy$。",
        "at": [
          [
            1,
            "代入 $y=\\dfrac{k}{x}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "则 $k=$",
        "m": "代入算出 $k$ 的值。"
      }
    ],
    "idea": "把点 $(1,2)$ 的坐标直接代入 $y=\\dfrac{k}{x}$ 求出 $k$。",
    "steps": [
      {
        "title": "代入点的坐标求 $k$",
        "work": [
          "$\\because$ 点 $(1,2)$ 在反比例函数 $y=\\dfrac{k}{x}$ 的图象上",
          "把 $x=1$，$y=2$ 代入 $y=\\dfrac{k}{x}$，得 $2=\\dfrac{k}{1}$",
          "$\\therefore k=2$"
        ],
        "why": "点在函数图象上，点的坐标就一定满足函数表达式。"
      }
    ],
    "end": [
      1,
      "$\\therefore k=2$"
    ],
    "pitfalls": [
      "把 $k=xy$ 误记成 $k=\\dfrac{x}{y}$，算成 $\\dfrac{1}{2}$。"
    ],
    "summary": "已知反比例函数图象上一点 $(x,y)$ 求 $k$：直接计算 $k=xy$。"
  },
  "12": {
    "answer": "$\\dfrac{2}{3}$",
    "knowledge": [
      {
        "name": "比例的等比性质",
        "content": "如果 $\\dfrac{a}{b}=\\dfrac{c}{d}=k$，且 $b+d\\ne0$，那么 $\\dfrac{a+c}{b+d}=k$。也可以用 $a=kb$、$c=kd$ 代入约分推出。已知几个相等的比、求分子相加除以分母相加时用。"
      }
    ],
    "keys": [
      {
        "q": "$\\frac{a}{b}=\\frac{c}{d}=\\frac{2}{3}$",
        "m": "可以用 $b$ 表示 $a$、用 $d$ 表示 $c$，即 $a=\\dfrac{2}{3}b$，$c=\\dfrac{2}{3}d$。",
        "at": [
          [
            1,
            "$\\because\\dfrac{a}{b}=\\dfrac{c}{d}=\\dfrac{2}{3}$"
          ]
        ]
      },
      {
        "q": "$b+d\\ne 0$",
        "m": "保证了分母 $b+d$ 不为 $0$，分子分母可以同时除以 $b+d$ 进行约分。",
        "at": [
          [
            2,
            "$\\because b+d\\ne0$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "则 $\\frac{a+c}{b+d}=$",
        "m": "代入后提取公因式 $\\dfrac{2}{3}$ 并约分。"
      }
    ],
    "idea": "用分母表示分子，代入所求分式，提取公因式后约去 $b+d$。",
    "steps": [
      {
        "title": "用 $b$、$d$ 分别表示 $a$、$c$",
        "work": [
          "$\\because\\dfrac{a}{b}=\\dfrac{c}{d}=\\dfrac{2}{3}$",
          "$\\therefore a=\\dfrac{2}{3}b$，$c=\\dfrac{2}{3}d$（等式两边分别乘 $b$ 和乘 $d$）"
        ],
        "why": "把四个字母减少到只剩 $b$ 和 $d$ 两个字母，方便约分。"
      },
      {
        "title": "代入约分",
        "work": [
          "$\\dfrac{a+c}{b+d}=\\dfrac{\\dfrac{2}{3}b+\\dfrac{2}{3}d}{b+d}$",
          "$=\\dfrac{\\dfrac{2}{3}(b+d)}{b+d}$（分子提取公因式 $\\dfrac{2}{3}$）",
          "$\\because b+d\\ne0$",
          "$\\therefore\\dfrac{a+c}{b+d}=\\dfrac{2}{3}$（分子分母同时除以 $b+d$）"
        ],
        "why": "提取 $\\dfrac{2}{3}$ 后，分子里出现了和分母完全相同的因式 $b+d$。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\therefore\\dfrac{a+c}{b+d}=\\dfrac{2}{3}$"
    ],
    "check": "取特值验一遍：令 $a=2$，$b=3$，$c=4$，$d=6$，满足 $\\dfrac{2}{3}=\\dfrac{4}{6}=\\dfrac{2}{3}$ 且 $b+d=9\\ne0$，此时 $\\dfrac{a+c}{b+d}=\\dfrac{2+4}{3+6}=\\dfrac{6}{9}=\\dfrac{2}{3}$，正确。",
    "pitfalls": [
      "误以为两个 $\\dfrac{2}{3}$ 相加，把结果写成 $\\dfrac{4}{3}$ 或 $\\dfrac{4}{6}$ 未约分。"
    ],
    "summary": "已知多个相等的比且分母之和不为 $0$，分子之和与分母之和的比仍然等于原来的比值。"
  },
  "13": {
    "answer": "$1200$",
    "knowledge": [
      {
        "name": "用样本估计总体（捉放法）",
        "content": "如果从总体中随机抽取的样本里，带记号个体的比例约为 $\\dfrac{m}{n}$，那么可以认为总体中带记号个体的比例也约为 $\\dfrac{m}{n}$，即 $\\dfrac{\\text{带记号总数}}{\\text{总体总数}}=\\dfrac{\\text{样本中带记号数}}{\\text{样本总数}}$。估计鱼塘里的鱼数、林中鸟数时用。"
      }
    ],
    "keys": [
      {
        "q": "打捞 $30$ 条鱼，在每条鱼身上做好记号",
        "m": "整个鱼塘里做过记号的鱼一共有 $30$ 条。",
        "at": [
          [
            1,
            "总体中有记号的鱼有 $30$ 条"
          ]
        ]
      },
      {
        "q": "再从鱼塘中打捞 $200$ 条鱼",
        "m": "抽查的样本总数是 $200$ 条。",
        "at": [
          [
            1,
            "样本共有 $200$ 条鱼"
          ]
        ]
      },
      {
        "q": "有 $5$ 条鱼是有记号的",
        "m": "样本里有记号的鱼占 $\\dfrac{5}{200}$。",
        "at": [
          [
            1,
            "其中有记号的有 $5$ 条"
          ]
        ]
      },
      {
        "goal": true,
        "q": "估计鱼塘中鱼的条数为",
        "m": "设鱼塘里约有 $x$ 条鱼，列比例方程求 $x$。"
      }
    ],
    "idea": "用“鱼塘里有记号鱼的比例约等于样本里有记号鱼的比例”列方程求解。",
    "steps": [
      {
        "title": "列比例方程求鱼塘总鱼数",
        "work": [
          "设鱼塘中大约有 $x$ 条鱼，总体中有记号的鱼有 $30$ 条",
          "样本共有 $200$ 条鱼，其中有记号的有 $5$ 条",
          "$\\dfrac{30}{x}=\\dfrac{5}{200}$（用样本中有记号鱼的比例估计总体中有记号鱼的比例）",
          "$5x=30\\times200$（交叉相乘）",
          "$5x=6000$",
          "$x=1200$（两边都除以 $5$）"
        ],
        "why": "放回的 $30$ 条鱼在鱼塘中均匀分布后，随机捞出 $200$ 条里的占比就近似等于全塘里的占比。"
      }
    ],
    "end": [
      1,
      "$x=1200$"
    ],
    "check": "反推验一遍：鱼塘共有 $1200$ 条鱼，其中 $30$ 条有记号，每 $\\dfrac{1200}{30}=40$ 条鱼里有 $1$ 条有记号；捞出 $200$ 条鱼，大约有 $200\\div40=5$ 条有记号，与题意一致。",
    "pitfalls": [
      "把分子分母写反，列成 $\\dfrac{x}{30}=\\dfrac{5}{200}$，会算出 $x=0.75$，比 $30$ 条还少，明显不合理。"
    ],
    "summary": "捉放法估总数：记住“带记号总数 ÷ 鱼塘总数 = 样本中带记号数 ÷ 样本总数”。"
  },
  "14": {
    "answer": "$5\\sqrt{5}-5$",
    "knowledge": [
      {
        "name": "黄金分割与黄金比",
        "content": "把一条线段分成较长和较短两段，如果较长段与全长的比等于较短段与较长段的比，这个分点叫做线段的黄金分割点，这个比叫做黄金比，等于 $\\dfrac{\\sqrt{5}-1}{2}$。所以 $\\text{较长段}=\\dfrac{\\sqrt{5}-1}{2}\\times\\text{全长}$。"
      }
    ],
    "keys": [
      {
        "q": "线段 $AB$ 的黄金分割点",
        "m": "较长线段与全长 $AB$ 的比等于黄金比 $\\dfrac{\\sqrt{5}-1}{2}$。",
        "at": [
          [
            1,
            "$\\therefore BC=\\dfrac{\\sqrt{5}-1}{2}AB$"
          ]
        ]
      },
      {
        "q": "$AC<CB$",
        "m": "说明 $BC$ 是较长的那一段，直接用全长乘 $\\dfrac{\\sqrt{5}-1}{2}$，不是求较短段 $AC$。",
        "at": [
          [
            1,
            "$\\because$ 点 $C$ 是线段 $AB$ 的黄金分割点，且 $AC<CB$"
          ]
        ]
      },
      {
        "q": "$AB=10\\text{cm}$",
        "m": "把 $AB=10$ 代入即可求出 $BC$。",
        "at": [
          [
            1,
            "$=\\dfrac{\\sqrt{5}-1}{2}\\times10$"
          ]
        ]
      },
      {
        "q": "结果保留根号",
        "m": "不要把 $\\sqrt{5}$ 化成小数 $2.236$，保留带根号的最简结果。",
        "at": [
          [
            1,
            "结果保留根号，不化为小数"
          ]
        ]
      },
      {
        "goal": true,
        "q": "则 $BC=$",
        "m": "算出较长段 $BC$ 的长。"
      }
    ],
    "idea": "先由 $AC<CB$ 确认 $BC$ 是较长段，再用黄金比公式计算。",
    "steps": [
      {
        "title": "用黄金比求较长段 $BC$",
        "work": [
          "$\\because$ 点 $C$ 是线段 $AB$ 的黄金分割点，且 $AC<CB$",
          "$\\therefore BC$ 是较长线段",
          "$\\therefore BC=\\dfrac{\\sqrt{5}-1}{2}AB$（黄金分割的定义）",
          "$=\\dfrac{\\sqrt{5}-1}{2}\\times10$（代入 $AB=10$）",
          "$=5(\\sqrt{5}-1)$（$10$ 与分母 $2$ 约分得 $5$）",
          "$=5\\sqrt{5}-5$（去括号）"
        ],
        "why": "题目明确给出 $AC<CB$，直接把全长乘黄金比就能得到较长段 $BC$；结果保留根号，不化为小数。"
      }
    ],
    "end": [
      1,
      "$=5\\sqrt{5}-5$"
    ],
    "pitfalls": [
      "没看清 $AC<CB$，把 $BC$ 当成较短段，错算成 $10-(5\\sqrt{5}-5)=15-5\\sqrt{5}$。",
      "把黄金比记成 $\\dfrac{\\sqrt{5}+1}{2}$，算出的 $BC$ 比全长 $10$ 还大，一定不对。"
    ],
    "summary": "黄金分割求线段长：先看清要求的是较长段还是较短段，较长段直接乘 $\\dfrac{\\sqrt{5}-1}{2}$，较短段用全长减去较长段。"
  },
  "15": {
    "answer": "$\\left(\\dfrac{\\sqrt{3}}{2}, 2\\right)$",
    "knowledge": [
      {
        "name": "菱形的性质与等边三角形的判定",
        "content": "菱形的四条边相等，对角相等。有一个角是 $60^\\circ$ 的等腰三角形是等边三角形。菱形中出现 $60^\\circ$ 角时，连接较短对角线就能分成两个等边三角形。"
      },
      {
        "name": "含 $30^\\circ$ 角的直角三角形与反比例函数坐标特征",
        "content": "在直角三角形中，$30^\\circ$ 角所对的直角边等于斜边的一半，另一条直角边是斜边的 $\\dfrac{\\sqrt{3}}{2}$；点 $(x,y)$ 在 $y=\\dfrac{k}{x}$ 上时满足 $xy=k$。"
      }
    ],
    "keys": [
      {
        "q": "反比例函数 $y=\\frac{\\sqrt{3}}{x}$（$x>0$）的图象经过菱形 $OABC$ 的顶点 $C$",
        "m": "点 $C$ 在第一象限，且横、纵坐标之积 $x_C\\cdot y_C=\\sqrt{3}$，用来列方程求菱形边长。",
        "at": [
          [
            3,
            "$\\because$ 点 $C$ 在反比例函数 $y=\\dfrac{\\sqrt{3}}{x}$ 的图象上"
          ]
        ]
      },
      {
        "q": "点 $B$ 在 $y$ 轴上",
        "m": "对角线 $OB$ 在 $y$ 轴正半轴上，过点 $C$ 作 $y$ 轴的垂线就能直接得到点 $C$ 的横、纵坐标。",
        "at": [
          [
            2,
            "过点 $C$ 作 $CE\\perp OB$ 于点 $E$"
          ]
        ]
      },
      {
        "q": "过点 $B$ 作 $y$ 轴的垂线与反比例函数的图象相交于点 $D$",
        "m": "$BD\\perp y$ 轴说明点 $D$ 的纵坐标等于点 $B$ 的纵坐标，再代入 $y=\\dfrac{\\sqrt{3}}{x}$ 就能求出点 $D$ 的横坐标。",
        "at": [
          [
            4,
            "$\\because BD\\perp y$ 轴，点 $B$ 的坐标为 $(0,2)$"
          ]
        ]
      },
      {
        "q": "$\\angle A=60^\\circ$",
        "m": "菱形对角相等得 $\\angle C=60^\\circ$，从而 $\\triangle OBC$ 是等边三角形。",
        "at": [
          [
            1,
            "$\\because\\angle A=60^\\circ$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "点 $D$ 的坐标是",
        "m": "先求点 $B$ 的纵坐标，再由 $y=\\dfrac{\\sqrt{3}}{x}$ 算出点 $D$ 的横坐标。"
      }
    ],
    "idea": "先证 $\\triangle OBC$ 是等边三角形，设菱形边长为 $a$，作 $CE\\perp OB$ 用 $a$ 表示点 $C$ 坐标并代入反比例函数求出 $a$，从而得到点 $B$ 和点 $D$ 的纵坐标，最后求点 $D$ 的横坐标。",
    "steps": [
      {
        "title": "证明 $\\triangle OBC$ 是等边三角形",
        "work": [
          "$\\because$ 四边形 $OABC$ 是菱形",
          "$\\therefore OC=BC$，$\\angle OCB=\\angle A$（菱形的四条边相等，对角相等）",
          "$\\because\\angle A=60^\\circ$",
          "$\\therefore\\angle OCB=60^\\circ$",
          "$\\therefore\\triangle OBC$ 是等边三角形（有一个角是 $60^\\circ$ 的等腰三角形是等边三角形）",
          "$\\therefore OB=OC=BC$，$\\angle COB=60^\\circ$（等边三角形的三条边相等，三个角都是 $60^\\circ$）"
        ],
        "why": "看到菱形里出现 $60^\\circ$ 角，立刻想到等边三角形，这样对角线 $OB$ 就等于边长。"
      },
      {
        "title": "作垂线，用边长 $a$ 表示点 $C$ 的坐标",
        "work": [
          "设菱形的边长为 $a$（$a>0$），则 $OB=OC=a$",
          "过点 $C$ 作 $CE\\perp OB$ 于点 $E$（图中红色虚线）",
          "$\\because\\angle CEO=90^\\circ$，$\\angle COB=60^\\circ$",
          "$\\therefore\\angle OCE=90^\\circ-60^\\circ=30^\\circ$（直角三角形的两个锐角互余）",
          "$\\therefore OE=\\dfrac{1}{2}OC=\\dfrac{1}{2}a$（直角三角形中，$30^\\circ$ 角所对的直角边等于斜边的一半）",
          "$CE=\\sqrt{OC^2-OE^2}=\\sqrt{a^2-\\left(\\dfrac{1}{2}a\\right)^2}=\\sqrt{\\dfrac{3}{4}a^2}=\\dfrac{\\sqrt{3}}{2}a$（勾股定理，因 $a>0$）",
          "$\\because$ 点 $C$ 在第一象限，且 $OB$ 在 $y$ 轴正半轴上",
          "$\\therefore$ 点 $C$ 的坐标为 $\\left(\\dfrac{\\sqrt{3}}{2}a,\\ \\dfrac{1}{2}a\\right)$（$CE$ 为横坐标，$OE$ 为纵坐标）"
        ],
        "why": "点 $C$ 在反比例函数图象上，要求 $a$，就要先用 $a$ 写出点 $C$ 的横、纵坐标。"
      },
      {
        "title": "把点 $C$ 代入反比例函数，求 $a$",
        "work": [
          "$\\because$ 点 $C$ 在反比例函数 $y=\\dfrac{\\sqrt{3}}{x}$ 的图象上",
          "$\\therefore\\dfrac{\\sqrt{3}}{2}a\\cdot\\dfrac{1}{2}a=\\sqrt{3}$（反比例函数图象上点的横、纵坐标之积等于 $k$）",
          "$\\dfrac{\\sqrt{3}}{4}a^2=\\sqrt{3}$",
          "$a^2=4$（两边都除以 $\\dfrac{\\sqrt{3}}{4}$）",
          "$\\because a>0$，$\\therefore a=2$（负根舍去）",
          "$\\therefore OB=2$，点 $B$ 的坐标为 $(0,2)$"
        ],
        "why": "用一个字母 $a$ 表示出点 $C$ 坐标后，代入反比例函数表达式就能算出 $a$。"
      },
      {
        "title": "求点 $D$ 的坐标",
        "work": [
          "$\\because BD\\perp y$ 轴，点 $B$ 的坐标为 $(0,2)$",
          "$\\therefore$ 点 $D$ 的纵坐标为 $2$",
          "$\\because$ 点 $D$ 在反比例函数 $y=\\dfrac{\\sqrt{3}}{x}$ 的图象上",
          "把 $y=2$ 代入 $y=\\dfrac{\\sqrt{3}}{x}$，得 $2=\\dfrac{\\sqrt{3}}{x}$",
          "$x=\\dfrac{\\sqrt{3}}{2}$（两边都乘 $x$ 再除以 $2$）",
          "$\\therefore$ 点 $D$ 的坐标为 $\\left(\\dfrac{\\sqrt{3}}{2},\\ 2\\right)$"
        ],
        "why": "过 $y$ 轴上一点作 $y$ 轴的垂线，这条线上的所有点纵坐标都相同。"
      }
    ],
    "crux": 2,
    "end": [
      4,
      "$\\therefore$ 点 $D$ 的坐标为 $\\left(\\dfrac{\\sqrt{3}}{2},\\ 2\\right)$"
    ],
    "check": "验算点 $C$ 和点 $D$：$a=2$ 时 $C(\\sqrt{3},1)$，积 $\\sqrt{3}\\times1=\\sqrt{3}$；$D\\left(\\dfrac{\\sqrt{3}}{2},2\\right)$，积 $\\dfrac{\\sqrt{3}}{2}\\times2=\\sqrt{3}$；且 $OC=\\sqrt{(\\sqrt{3})^2+1^2}=2=OB$，全部吻合。",
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 289.11\"><polygon points=\"189.33,230.67 189.33,161.78 308.65,161.78\" fill=\"#f59e0b\" fill-opacity=\"0.2\" stroke=\"none\"/><line x1=\"24\" y1=\"230.67\" x2=\"396\" y2=\"230.67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"189.33\" y1=\"265.11\" x2=\"189.33\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M396,230.67 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M189.33,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polygon points=\"189.33,230.67 70.01,161.78 189.33,92.89 308.65,161.78\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"229.29,24.94 230.27,29.86 231.24,34.54 232.22,39.01 233.2,43.28 234.18,47.36 235.15,51.27 236.13,55.02 237.11,58.61 238.09,62.06 239.06,65.38 240.04,68.56 241.02,71.63 241.99,74.58 242.97,77.42 243.95,80.17 244.93,82.81 245.9,85.37 246.88,87.83 247.86,90.22 248.84,92.53 249.81,94.76 250.79,96.92 251.77,99.01 252.75,101.04 253.72,103.01 254.7,104.92 255.68,106.77 256.65,108.57 257.63,110.32 258.61,112.02 259.59,113.67 260.56,115.27 261.54,116.83 262.52,118.35 263.5,119.83 264.47,121.27 265.45,122.68 266.43,124.05 267.41,125.38 268.38,126.68 269.36,127.95 270.34,129.19 271.32,130.4 272.29,131.59 273.27,132.74 274.25,133.87 275.22,134.97 276.2,136.04 277.18,137.1 278.16,138.13 279.13,139.13 280.11,140.12 281.09,141.08 282.07,142.03 283.04,142.95 284.02,143.86 285,144.74 285.98,145.61 286.95,146.46 287.93,147.3 288.91,148.12 289.89,148.92 290.86,149.71 291.84,150.48 292.82,151.24 293.79,151.98 294.77,152.71 295.75,153.43 296.73,154.13 297.7,154.82 298.68,155.5 299.66,156.16 300.64,156.82 301.61,157.46 302.59,158.09 303.57,158.71 304.55,159.32 305.52,159.92 306.5,160.51 307.48,161.09 308.46,161.66 309.43,162.23 310.41,162.78 311.39,163.32 312.36,163.86 313.34,164.38 314.32,164.9 315.3,165.41 316.27,165.91 317.25,166.41 318.23,166.9 319.21,167.38 320.18,167.85 321.16,168.31 322.14,168.77 323.12,169.23 324.09,169.67 325.07,170.11 326.05,170.54 327.02,170.97 328,171.39 328.98,171.81 329.96,172.21 330.93,172.62 331.91,173.02 332.89,173.41 333.87,173.8 334.84,174.18 335.82,174.55 336.8,174.93 337.78,175.29 338.75,175.66 339.73,176.01 340.71,176.37 341.69,176.71 342.66,177.06 343.64,177.4 344.62,177.73 345.59,178.06 346.57,178.39 347.55,178.71 348.53,179.03 349.5,179.35 350.48,179.66 351.46,179.97 352.44,180.27 353.41,180.57 354.39,180.87 355.37,181.16 356.35,181.45 357.32,181.74 358.3,182.02 359.28,182.3 360.26,182.58 361.23,182.85 362.21,183.12 363.19,183.39 364.16,183.65 365.14,183.91 366.12,184.17 367.1,184.43 368.07,184.68 369.05,184.93 370.03,185.18 371.01,185.42 371.98,185.66 372.96,185.9 373.94,186.14 374.92,186.37 375.89,186.61 376.87,186.84 377.85,187.06 378.83,187.29 379.8,187.51 380.78,187.73 381.76,187.95 382.73,188.17 383.71,188.38 384.69,188.59 385.67,188.8\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"189.33\" y1=\"92.89\" x2=\"248.99\" y2=\"92.89\" stroke=\"#2563eb\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"308.65\" y1=\"161.78\" x2=\"189.33\" y2=\"161.78\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"392\" y=\"248.67\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"197.33\" y=\"30\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><polyline points=\"197.33,92.89 197.33,100.89 189.33,100.89\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"197.33,161.78 197.33,169.78 189.33,169.78\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M85.6,152.78 A18,18 0 0,1 85.6,170.78\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M189.33,212.67 A18,18 0 0,1 204.92,221.67\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><text x=\"173.33\" y=\"246.67\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"70.01\" cy=\"161.78\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"52.01\" y=\"166.78\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"189.33\" cy=\"92.89\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"173.33\" y=\"86.89\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"308.65\" cy=\"161.78\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"315.65\" y=\"157.78\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"248.99\" cy=\"92.89\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"256.99\" y=\"87.89\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">D</text><circle cx=\"189.33\" cy=\"161.78\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"173.33\" y=\"167.78\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">E</text><text x=\"110.11\" y=\"160.40\" font-family=\"sans-serif\" font-size=\"12.5\" fill=\"#16a34a\" text-anchor=\"middle\">60°</text><text x=\"211.38\" y=\"192.78\" font-family=\"sans-serif\" font-size=\"12.5\" fill=\"#16a34a\" text-anchor=\"middle\">60°</text></svg>",
        "caption": "作 $CE\\perp OB$ 构造含 $30^\\circ$ 角的直角三角形 $\\mathrm{Rt}\\triangle OCE$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "辅助线 $CE\\perp OB$，用来写出点 $C$ 的横、纵坐标"
          },
          {
            "color": "#2563eb",
            "style": "solid",
            "label": "已知线段 $BD\\perp y$ 轴，点 $D$ 与点 $B$ 纵坐标相等"
          },
          {
            "color": "#16a34a",
            "style": "mark",
            "label": "$\\angle A=\\angle COB=60^\\circ$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "含 $30^\\circ$ 角的 $\\mathrm{Rt}\\triangle OCE$"
          }
        ]
      }
    ],
    "pitfalls": [
      "把点 $C$ 的横、纵坐标写反，写成 $\\left(\\dfrac{1}{2}a,\\dfrac{\\sqrt{3}}{2}a\\right)$。$OE$ 在 $y$ 轴上是纵坐标，$CE$ 是点 $C$ 到 $y$ 轴的距离，是横坐标。",
      "算出 $OB=2$ 后，把 $2$ 错当成点 $D$ 的横坐标去算纵坐标，会错写成 $\\left(2,\\dfrac{\\sqrt{3}}{2}\\right)$。"
    ],
    "summary": "反比例函数与菱形结合：先用菱形特殊角构造直角三角形，设边长表示曲线上点的坐标，用 $xy=k$ 求出边长。"
  },
  "16": {
    "answer": "$2\\sqrt{3}$",
    "knowledge": [
      {
        "name": "全等三角形的判定（ASA）",
        "content": "两角和它们的夹边分别相等的两个三角形全等。图形中出现垂直和相等直角边时，常用“同角的余角相等”配合 ASA 证全等。"
      },
      {
        "name": "两角分别相等的两个三角形相似",
        "content": "一个三角形的两个角分别等于另一个三角形的两个角，这两个三角形相似。结合矩形的直角和同角的余角相等，可把待求线段 $AE$ 放在比例中项位置求出来。"
      }
    ],
    "keys": [
      {
        "q": "在矩形 $ABCD$ 中",
        "m": "四个角都是 $90^\\circ$，对边相等，所以 $AB=CD$，$\\angle DAB=\\angle B=\\angle C=\\angle ADC=90^\\circ$。",
        "at": [
          [
            1,
            "$\\because$ 四边形 $ABCD$ 是矩形"
          ]
        ]
      },
      {
        "q": "$DE$ 平分 $\\angle ADC$",
        "m": "$\\angle CDE=45^\\circ$，使 $\\triangle DCE$ 成为等腰直角三角形，从而 $CD=CE=3$，进而 $AB=3$。",
        "at": [
          [
            1,
            "$\\because DE$ 平分 $\\angle ADC$"
          ]
        ]
      },
      {
        "q": "$EF\\perp AE$",
        "m": "$\\angle AEF=90^\\circ$，与 $\\angle B=90^\\circ$ 配合构成“一线三垂直”，可得 $\\angle BAE=\\angle FEC$。",
        "at": [
          [
            2,
            "$\\because EF\\perp AE$"
          ]
        ]
      },
      {
        "q": "以 $AE$，$EF$ 为边，作矩形 $AEFG$",
        "m": "$AG=EF$ 且 $\\angle G=\\angle EAG=90^\\circ$；一旦证出 $AE=EF$，就有 $AG=AE$。",
        "at": [
          [
            3,
            "$\\because$ 四边形 $AEFG$ 是矩形"
          ]
        ]
      },
      {
        "q": "$CE=3$，$AH=4$",
        "m": "先由 $CE=3$ 得 $AB=3$，再把 $AB=3$、$AH=4$ 代入比例式求 $AE$。",
        "at": [
          [
            1,
            "$\\because CE=3$"
          ],
          [
            4,
            "代入 $AG=AE$，$AB=3$，$AH=4$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "则 $AE=$",
        "m": "通过 $\\triangle AGH\\sim\\triangle ABE$ 列出关于 $AE$ 的比例式。"
      }
    ],
    "idea": "先由角平分线求出 $AB=CD=CE=3$，再用“一线三垂直”证明 $\\triangle ABE\\cong\\triangle ECF$ 得到 $AE=EF=AG$，最后证明 $\\triangle AGH\\sim\\triangle ABE$，列出关于 $AE$ 的比例式求解。",
    "steps": [
      {
        "title": "求 $AB$ 的长",
        "work": [
          "$\\because$ 四边形 $ABCD$ 是矩形",
          "$\\therefore\\angle DAB=\\angle B=\\angle C=\\angle ADC=90^\\circ$，$AB=CD$（矩形的四个角都是直角，对边相等）",
          "$\\because DE$ 平分 $\\angle ADC$",
          "$\\therefore\\angle CDE=\\dfrac{1}{2}\\angle ADC=45^\\circ$（角平分线的定义）",
          "$\\therefore\\angle CED=90^\\circ-45^\\circ=45^\\circ$（直角三角形的两个锐角互余）",
          "$\\therefore\\angle CDE=\\angle CED$",
          "$\\therefore CD=CE$（等角对等边）",
          "$\\because CE=3$，$\\therefore AB=CD=CE=3$"
        ],
        "why": "矩形直角被平分出 $45^\\circ$，立刻把已知的 $CE=3$ 转化成矩形的宽 $AB=3$。"
      },
      {
        "title": "证明 $\\triangle ABE\\cong\\triangle ECF$，得到 $AE=EF$",
        "work": [
          "$\\because EF\\perp AE$，$\\therefore\\angle AEF=90^\\circ$",
          "$\\therefore\\angle AEB+\\angle FEC=180^\\circ-90^\\circ=90^\\circ$（平角的定义）",
          "$\\because\\angle B=90^\\circ$",
          "$\\therefore\\angle BAE+\\angle AEB=90^\\circ$（直角三角形的两个锐角互余）",
          "$\\therefore\\angle BAE=\\angle FEC$（同角的余角相等，图中蓝色角弧）",
          "在 $\\triangle ABE$ 和 $\\triangle ECF$ 中：$\\angle B=\\angle C=90^\\circ$，$AB=EC=3$，$\\angle BAE=\\angle FEC$",
          "$\\therefore\\triangle ABE\\cong\\triangle ECF$（ASA，图中橙色与绿色三角形）",
          "$\\therefore AE=EF$（全等三角形的对应边相等）"
        ],
        "why": "$B$、$E$、$C$ 三点共线上有三个直角，本来能证相似，加上 $AB=EC=3$ 就升级为全等，得出 $AE=EF$。"
      },
      {
        "title": "得出 $AG=AE$ 并证明 $\\triangle AGH\\sim\\triangle ABE$",
        "work": [
          "$\\because$ 四边形 $AEFG$ 是矩形",
          "$\\therefore AG=EF$，$\\angle G=\\angle EAG=90^\\circ$（矩形的对边相等，四个角都是直角）",
          "$\\because AE=EF$，$\\therefore AG=AE$（图中红色双刻度线段）",
          "$\\because\\angle DAB=90^\\circ$，$\\angle EAG=90^\\circ$",
          "$\\therefore\\angle GAH+\\angle HAE=90^\\circ$，$\\angle BAE+\\angle HAE=90^\\circ$",
          "$\\therefore\\angle GAH=\\angle BAE$（同角的余角相等，图中蓝色角弧）",
          "$\\because\\angle G=\\angle B=90^\\circ$",
          "$\\therefore\\triangle AGH\\sim\\triangle ABE$（两角分别相等的两个三角形相似，图中蓝色与橙色三角形）"
        ],
        "why": "已知的 $AH=4$ 在 $\\triangle AGH$ 里，要求的 $AE$ 和已知的 $AB=3$ 在 $\\triangle ABE$ 里，证这两个三角形相似就能把已知和未知连起来。"
      },
      {
        "title": "列比例式求 $AE$",
        "work": [
          "$\\because\\triangle AGH\\sim\\triangle ABE$",
          "$\\therefore\\dfrac{AG}{AB}=\\dfrac{AH}{AE}$（相似三角形的对应边成比例）",
          "$\\dfrac{AE}{3}=\\dfrac{4}{AE}$（代入 $AG=AE$，$AB=3$，$AH=4$）",
          "$AE^2=12$（交叉相乘）",
          "$\\because AE>0$，$\\therefore AE=\\sqrt{12}=2\\sqrt{3}$"
        ],
        "why": "按对应顶点 $A$ 对 $A$、$G$ 对 $B$、$H$ 对 $E$，把 $AG$ 换成 $AE$，恰好直接得出 $AE^2$。"
      }
    ],
    "crux": 2,
    "end": [
      4,
      "$\\because AE>0$，$\\therefore AE=\\sqrt{12}=2\\sqrt{3}$"
    ],
    "check": "换一条路验算：设 $BE=x$，由 $\\triangle ABE\\cong\\triangle ECF$ 得 $FC=x$，$AD=BC=x+3$，$HD=AD-AH=x-1$，$DF=3-x$；又 $\\triangle HDF\\sim\\triangle FCE$，所以 $\\dfrac{HD}{FC}=\\dfrac{DF}{CE}$，即 $\\dfrac{x-1}{x}=\\dfrac{3-x}{3}$，交叉相乘得 $3x-3=3x-x^2$，得 $x^2=3$，$x=\\sqrt{3}$；在 $\\mathrm{Rt}\\triangle ABE$ 中 $AE=\\sqrt{3^2+(\\sqrt{3})^2}=\\sqrt{12}=2\\sqrt{3}$，结果一致。",
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 400 378.09\"><polygon points=\"153.45,317.75 317.75,317.75 317.75,222.89\" fill=\"#f59e0b\" fill-opacity=\"0.22\" stroke=\"none\"/><polygon points=\"317.75,222.89 317.75,58.58 222.89,58.58\" fill=\"#16a34a\" fill-opacity=\"0.18\" stroke=\"none\"/><polygon points=\"153.45,317.75 58.58,153.45 153.45,98.68\" fill=\"#2563eb\" fill-opacity=\"0.18\" stroke=\"none\"/><polygon points=\"153.45,317.75 317.75,317.75 317.75,58.58 153.45,58.58\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"153.45\" y1=\"58.58\" x2=\"317.75\" y2=\"222.89\" stroke=\"#1f2937\" stroke-width=\"1.5\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"153.45,317.75 317.75,222.89 222.89,58.58 58.58,153.45\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"231.37\" y1=\"266.99\" x2=\"236.37\" y2=\"275.65\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"234.83\" y1=\"264.99\" x2=\"239.83\" y2=\"273.65\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"266.99\" y1=\"144.97\" x2=\"275.65\" y2=\"139.97\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"264.99\" y1=\"141.5\" x2=\"273.65\" y2=\"136.5\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"102.68\" y1=\"239.83\" x2=\"111.34\" y2=\"234.83\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"100.68\" y1=\"236.37\" x2=\"109.34\" y2=\"231.37\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"235.6\" y1=\"312.75\" x2=\"235.6\" y2=\"322.75\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><line x1=\"322.75\" y1=\"140.74\" x2=\"312.75\" y2=\"140.74\" stroke=\"#16a34a\" stroke-width=\"1.6\"/><polyline points=\"309.75,317.75 309.75,309.75 317.75,309.75\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"317.75,66.58 309.75,66.58 309.75,58.58\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"62.58,160.37 69.51,156.37 65.51,149.45\" stroke=\"#2563eb\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"310.83,226.89 306.83,219.96 313.75,215.96\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M142.45,298.7 A22,22 0 0,1 153.45,295.75\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M172.5,306.75 A22,22 0 0,1 175.45,317.75\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M306.75,203.84 A22,22 0 0,1 317.75,200.89\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"153.45\" cy=\"317.75\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"148.45\" y=\"335.75\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"317.75\" cy=\"317.75\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"323.75\" y=\"333.75\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"317.75\" cy=\"58.58\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"323.75\" y=\"52.58\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"153.45\" cy=\"58.58\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"139.45\" y=\"52.58\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"317.75\" cy=\"222.89\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"325.75\" y=\"227.89\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"222.89\" cy=\"58.58\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"218.89\" y=\"49.58\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"58.58\" cy=\"153.45\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"41.58\" y=\"157.45\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><circle cx=\"153.45\" cy=\"98.68\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"135.45\" y=\"96.68\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">H</text><text x=\"235.60\" y=\"336.92\" font-family=\"sans-serif\" font-size=\"13.5\" fill=\"#16a34a\" text-anchor=\"middle\">3</text><text x=\"336.92\" y=\"139.75\" font-family=\"sans-serif\" font-size=\"13.5\" fill=\"#16a34a\" text-anchor=\"middle\">3</text></svg>",
        "caption": "$\\triangle ABE\\cong\\triangle ECF$ 与 $\\triangle AGH\\sim\\triangle ABE$ 的对应关系",
        "legend": [
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\triangle ABE$，与绿色 $\\triangle ECF$ 全等，与蓝色 $\\triangle AGH$ 相似"
          },
          {
            "color": "#16a34a",
            "style": "solid",
            "label": "绿色单刻度边 $AB=CE=3$，以及绿色填充的 $\\triangle ECF$"
          },
          {
            "color": "#e11d48",
            "style": "mark",
            "label": "红色双刻度边 $AG=AE=EF$"
          },
          {
            "color": "#2563eb",
            "style": "mark",
            "label": "蓝色相等角 $\\angle GAH=\\angle BAE=\\angle FEC$，以及蓝色填充的 $\\triangle AGH$"
          }
        ]
      }
    ],
    "pitfalls": [
      "没有发现 $AB=CE=3$，只证出 $\\triangle ABE\\sim\\triangle ECF$ 而没证出全等，就得不到 $AG=AE$。",
      "写 $\\triangle AGH\\sim\\triangle ABE$ 的比例式时把斜边 $AH$ 和直角边 $AB$ 当成对应边，写成 $\\dfrac{AH}{AB}=\\dfrac{AG}{AE}$，会陷入恒等式算不出 $AE$。"
    ],
    "summary": "矩形中出现直角平分线和“一线三垂直”：先找 $45^\\circ$ 等腰直角三角形传递边长，再由全等得等边，最后用相似列比例式。"
  },
  "17": {
    "answer": "（1）$\\sqrt{3}+1$；（2）$\\dfrac{1}{4}$",
    "knowledge": [
      {
        "name": "特殊角的锐角三角函数值",
        "content": "$\\sin 60^\\circ=\\dfrac{\\sqrt{3}}{2}$，$\\tan 45^\\circ=1$，$\\cos 30^\\circ=\\dfrac{\\sqrt{3}}{2}$，$\\sin 45^\\circ=\\dfrac{\\sqrt{2}}{2}$。注意 $\\cos^2 30^\\circ$ 表示 $(\\cos 30^\\circ)^2$，不是 $\\cos(30^\\circ)^2$。"
      }
    ],
    "keys": [
      {
        "q": "$2\\sin 60^\\circ+\\tan 45^\\circ$",
        "m": "把 $\\sin 60^\\circ$ 换成 $\\dfrac{\\sqrt{3}}{2}$，把 $\\tan 45^\\circ$ 换成 $1$，再先乘后加。",
        "at": [
          [
            1,
            "$2\\sin 60^\\circ+\\tan 45^\\circ=2\\times\\dfrac{\\sqrt{3}}{2}+1$"
          ]
        ]
      },
      {
        "q": "$\\cos^2 30^\\circ-\\sin^2 45^\\circ$",
        "m": "先代入 $\\cos 30^\\circ=\\dfrac{\\sqrt{3}}{2}$ 和 $\\sin 45^\\circ=\\dfrac{\\sqrt{2}}{2}$，先算平方再相减。",
        "at": [
          [
            2,
            "$\\cos^2 30^\\circ-\\sin^2 45^\\circ=\\left(\\dfrac{\\sqrt{3}}{2}\\right)^2-\\left(\\dfrac{\\sqrt{2}}{2}\\right)^2$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "计算：",
        "m": "分两小题依次代入特殊角三角函数值并化简。"
      }
    ],
    "idea": "牢记 $30^\\circ$、$45^\\circ$、$60^\\circ$ 的三角函数值，先代入，再按先乘方、再乘除、后加减的顺序计算。",
    "steps": [
      {
        "title": "（1）代入求值并计算",
        "work": [
          "$2\\sin 60^\\circ+\\tan 45^\\circ=2\\times\\dfrac{\\sqrt{3}}{2}+1$（代入 $\\sin 60^\\circ=\\dfrac{\\sqrt{3}}{2}$，$\\tan 45^\\circ=1$）",
          "$=\\sqrt{3}+1$（$2$ 与分母 $2$ 约分）"
        ],
        "why": "直接替换成特殊角数值后，乘法的分母 $2$ 恰好约掉。"
      },
      {
        "title": "（2）先算平方，再同分母相减",
        "work": [
          "$\\cos^2 30^\\circ-\\sin^2 45^\\circ=\\left(\\dfrac{\\sqrt{3}}{2}\\right)^2-\\left(\\dfrac{\\sqrt{2}}{2}\\right)^2$（代入 $\\cos 30^\\circ=\\dfrac{\\sqrt{3}}{2}$，$\\sin 45^\\circ=\\dfrac{\\sqrt{2}}{2}$）",
          "$=\\dfrac{3}{4}-\\dfrac{2}{4}$（分子、分母分别平方）",
          "$=\\dfrac{1}{4}$"
        ],
        "why": "$\\dfrac{2}{4}$ 不必急着约成 $\\dfrac{1}{2}$，保持同分母 $4$ 可以直接相减。"
      }
    ],
    "crux": 2,
    "end": [
      2,
      "$=\\dfrac{1}{4}$"
    ],
    "pitfalls": [
      "把 $\\sin 60^\\circ$ 错记成 $\\dfrac{1}{2}$，把第（1）问算成 $2$。",
      "算 $\\left(\\dfrac{\\sqrt{3}}{2}\\right)^2$ 时忘记把分母 $2$ 也平方，错算成 $\\dfrac{3}{2}-\\dfrac{2}{2}=\\dfrac{1}{2}$。"
    ],
    "summary": "特殊角三角函数计算：先准确写出每个角的数值，遇到平方时分子和分母都要平方。"
  },
  "18": {
    "answer": "（1）中心投影；（2）$5\\text{m}$",
    "knowledge": [
      {
        "name": "平行投影与中心投影",
        "content": "由平行光线（如太阳光）形成的投影叫平行投影；由同一点（点光源，如路灯、手电筒）发出的光线形成的投影叫中心投影。"
      },
      {
        "name": "相似三角形的判定与性质",
        "content": "两角分别相等的两个三角形相似，相似三角形对应边的比相等。路灯投影测高问题中，树与灯杆都垂直地面，构成共顶点的“A 字型”相似三角形。"
      }
    ],
    "keys": [
      {
        "q": "在路灯 $O$ 的照射下",
        "m": "路灯 $O$ 是一个点光源，光线从点 $O$ 向四周发散，所以是中心投影。",
        "at": [
          [
            1,
            "路灯 $O$ 是点光源，光线从同一点 $O$ 发出"
          ]
        ]
      },
      {
        "q": "树高 $AB$ 为 $2\\text{m}$，树影 $BC$ 为 $3\\text{m}$",
        "m": "小直角三角形 $\\triangle CAB$ 的两条直角边分别是 $AB=2\\text{m}$ 和 $BC=3\\text{m}$。",
        "at": [
          [
            3,
            "$AB=2$，$BC=3$"
          ]
        ]
      },
      {
        "q": "水平距离 $BP$ 为 $4.5\\text{m}$",
        "m": "$BP$ 不是大三角形的底边，大三角形的底边是 $PC=BP+BC=4.5+3=7.5\\text{m}$。",
        "at": [
          [
            3,
            "$PC=BP+BC=4.5+3=7.5\\text{m}$"
          ]
        ]
      },
      {
        "q": "路灯柱 $OP\\perp PC$，小树 $AB\\perp PC$，点 $O$、$A$、$C$ 共线",
        "src": "题图",
        "m": "得到 $\\angle CBA=\\angle CPO=90^\\circ$ 且公共角 $\\angle ACB=\\angle OCP$，可证 $\\triangle CAB\\sim\\triangle COP$。",
        "at": [
          [
            2,
            "$\\because AB\\perp PC$，$OP\\perp PC$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求路灯的高度 $OP$",
        "m": "利用 $\\triangle CAB\\sim\\triangle COP$ 列比例式求出 $OP$。"
      }
    ],
    "idea": "第（1）问根据路灯是点光源判断投影类型；第（2）问证明 $\\triangle CAB\\sim\\triangle COP$，注意先算出总底边 $PC=BP+BC$，再列比例式求 $OP$。",
    "steps": [
      {
        "title": "（1）判断投影类型",
        "work": [
          "路灯 $O$ 是点光源，光线从同一点 $O$ 发出",
          "$\\therefore$ 此光源下形成的投影属于中心投影"
        ],
        "why": "区分中心投影和平行投影，只看光线是从一个点发出还是互相平行。"
      },
      {
        "title": "（2）证明 $\\triangle CAB\\sim\\triangle COP$",
        "work": [
          "$\\because AB\\perp PC$，$OP\\perp PC$",
          "$\\therefore\\angle CBA=\\angle CPO=90^\\circ$（垂直的定义）",
          "又 $\\angle ACB=\\angle OCP$（公共角）",
          "$\\therefore\\triangle CAB\\sim\\triangle COP$（两角分别相等的两个三角形相似）"
        ],
        "why": "小树、树影与光线围成的 $\\triangle CAB$ 套在大直角三角形 $\\triangle COP$ 里面，共用 $\\angle C$。"
      },
      {
        "title": "（2）列比例式求路灯高度 $OP$",
        "work": [
          "$PC=BP+BC=4.5+3=7.5\\text{m}$",
          "$\\because\\triangle CAB\\sim\\triangle COP$",
          "$\\therefore\\dfrac{AB}{OP}=\\dfrac{BC}{PC}$（相似三角形的对应边成比例）",
          "$\\dfrac{2}{OP}=\\dfrac{3}{7.5}$（代入 $AB=2$，$BC=3$，$PC=7.5$）",
          "$3OP=15$（交叉相乘）",
          "$OP=5\\text{m}$（两边都除以 $3$）",
          "答：路灯的高度 $OP$ 为 $5\\text{m}$。"
        ],
        "why": "对应顶点是 $C$ 对 $C$、$A$ 对 $O$、$B$ 对 $P$，所以 $BC$ 对应的整条底边是 $PC$，不是 $BP$。"
      }
    ],
    "crux": 3,
    "end": [
      3,
      "$OP=5\\text{m}$"
    ],
    "pitfalls": [
      "把 $BP=4.5$ 直接当成大三角形的底边，列成 $\\dfrac{2}{OP}=\\dfrac{3}{4.5}$，会错算成 $OP=3\\text{m}$。一定要用 $PC=BP+BC=7.5\\text{m}$。"
    ],
    "summary": "路灯测高“A 字型”相似：大三角形的水平直角边是“影长加物距”，不能只用物距。"
  },
  "19": {
    "answer": "$\\angle B=\\angle D$（证明见步骤）",
    "knowledge": [
      {
        "name": "两边成比例且夹角相等的两个三角形相似",
        "content": "如果两个三角形的两组对应边成比例，且它们的夹角相等，那么这两个三角形相似。已知相交线形成对顶角且给出了四条线段长度时用。"
      },
      {
        "name": "相似三角形的对应角相等",
        "content": "证明两个三角形相似后，按对应顶点顺序就能得出对应角相等。"
      }
    ],
    "keys": [
      {
        "q": "$AB$、$CD$ 相交于点 $O$",
        "m": "两直线相交产生对顶角 $\\angle AOD=\\angle COB$，这是两组边的夹角。",
        "at": [
          [
            1,
            "$\\because AB$、$CD$ 相交于点 $O$"
          ]
        ]
      },
      {
        "q": "$OA=6$，$OD=8$，$OB=4$，$OC=3$",
        "m": "先算两组边的比：$\\dfrac{OA}{OC}=\\dfrac{6}{3}=2$，$\\dfrac{OD}{OB}=\\dfrac{8}{4}=2$，注意 $OA$ 配 $OC$、$OD$ 配 $OB$。",
        "at": [
          [
            1,
            "$\\dfrac{OA}{OC}=\\dfrac{6}{3}=2$，$\\dfrac{OD}{OB}=\\dfrac{8}{4}=2$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求证：$\\angle B=\\angle D$",
        "m": "证出 $\\triangle AOD\\sim\\triangle COB$，点 $D$ 与点 $B$ 对应，立即得 $\\angle B=\\angle D$。"
      }
    ],
    "idea": "先把两组夹边配对算比值，发现 $\\dfrac{OA}{OC}=\\dfrac{OD}{OB}=2$，再结合对顶角相等证明 $\\triangle AOD\\sim\\triangle COB$，从而得到对应角 $\\angle B=\\angle D$。",
    "steps": [
      {
        "title": "计算边比，证明 $\\triangle AOD\\sim\\triangle COB$",
        "work": [
          "$\\because OA=6$，$OC=3$，$OD=8$，$OB=4$",
          "$\\therefore$ $\\dfrac{OA}{OC}=\\dfrac{6}{3}=2$，$\\dfrac{OD}{OB}=\\dfrac{8}{4}=2$",
          "$\\therefore\\dfrac{OA}{OC}=\\dfrac{OD}{OB}$",
          "$\\because AB$、$CD$ 相交于点 $O$",
          "$\\therefore\\angle AOD=\\angle COB$（对顶角相等）",
          "$\\therefore\\triangle AOD\\sim\\triangle COB$（两边成比例且夹角相等的两个三角形相似）"
        ],
        "why": "在 $\\triangle AOD$ 中短边 $OA=6$、长边 $OD=8$，在 $\\triangle COB$ 中短边 $OC=3$、长边 $OB=4$，短边配短边、长边配长边才能比值相等。"
      },
      {
        "title": "由相似得出 $\\angle B=\\angle D$",
        "work": [
          "$\\because\\triangle AOD\\sim\\triangle COB$",
          "$\\therefore\\angle B=\\angle D$（相似三角形的对应角相等）"
        ],
        "why": "$A$ 对 $C$、$O$ 对 $O$、$D$ 对 $B$，$\\angle D$ 和 $\\angle B$ 正好是对应角。"
      }
    ],
    "crux": 1,
    "end": [
      2,
      "$\\therefore\\angle B=\\angle D$"
    ],
    "pitfalls": [
      "顺着同一直线乱配对，去算 $\\dfrac{OA}{OB}=\\dfrac{6}{4}=\\dfrac{3}{2}$ 和 $\\dfrac{OD}{OC}=\\dfrac{8}{3}$，发现不相等就卡住了。两边配对应按“短比短、长比长”配对。",
      "写相似符号时顶点顺序写成 $\\triangle AOD\\sim\\triangle BOC$，虽然看似用了同样的字母，但对应关系写错了。"
    ],
    "summary": "对顶角型三角形证相似：先按“短边对短边、长边对长边”算比值，再用两边成比例且夹角相等证明。"
  },
  "20": {
    "answer": "（1）作图见下方图解，$A_1(-2,6)$，$B_1(2,8)$，$C_1(8,4)$，$D_1(6,0)$；（2）$(8,4)$；（3）$54$",
    "knowledge": [
      {
        "name": "以原点为位似中心的坐标变化规律",
        "content": "在平面直角坐标系中，以原点 $O$ 为位似中心，新图形与原图形的相似比为 $k$ 时，若在原点同侧，对应点的横、纵坐标都乘 $k$；若在原点异侧，横、纵坐标都乘 $-k$。"
      },
      {
        "name": "相似多边形面积的比等于相似比的平方",
        "content": "两个相似多边形的相似比是 $k:1$，则它们的面积比是 $k^2:1$。已知原多边形面积和相似比求新多边形面积时用。"
      }
    ],
    "keys": [
      {
        "q": "$O(0, 0)$，$A(-1, 3)$，$B(1, 4)$，$C(4, 2)$，$D(3, 0)$",
        "m": "依次把这五个顶点的横、纵坐标乘 $2$，就能精确描出放大后的五边形。",
        "at": [
          [
            1,
            "由 $A(-1,3)$ 得 $A_1(-2,6)$"
          ],
          [
            1,
            "由 $C(4,2)$ 得 $C_1(8,4)$"
          ]
        ]
      },
      {
        "q": "以原点 $O$ 为位似中心，在原点 $O$ 的同侧",
        "m": "位似中心是原点且在同侧，坐标变化直接乘正数，不改变正负号。",
        "at": [
          [
            1,
            "在原点 $O$ 的同侧"
          ]
        ]
      },
      {
        "q": "相似比为 $2:1$",
        "m": "新图形与原图形的相似比是 $2:1$，所以坐标乘 $2$，面积乘 $2^2=4$。",
        "at": [
          [
            1,
            "相似比为 $2:1$"
          ],
          [
            3,
            "相似比为 $2:1$"
          ]
        ]
      },
      {
        "q": "五边形 $OABCD$ 的面积为 $13.5$",
        "m": "用原面积 $13.5$ 乘面积比 $4$ 即得新五边形面积。",
        "at": [
          [
            3,
            "五边形 $OABCD$ 的面积为 $13.5$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "写出 $C_1$ 的坐标",
        "m": "写出放大后点 $C$ 对应点的坐标。"
      },
      {
        "goal": true,
        "q": "五边形 $OA_1B_1C_1D_1$ 的面积为",
        "m": "用相似比的平方乘原面积。"
      }
    ],
    "idea": "先把原五边形各顶点的横、纵坐标都乘 $2$ 算出新顶点坐标并描点连线，再直接写出 $C_1$ 的坐标，最后用相似比的平方 $2^2=4$ 乘原面积。",
    "steps": [
      {
        "title": "（1）算出对应顶点坐标并作图",
        "work": [
          "在原点 $O$ 的同侧，相似比为 $2:1$，各顶点横、纵坐标都乘 $2$",
          "点 $O(0,0)$ 对应自身 $O(0,0)$",
          "由 $A(-1,3)$ 得 $A_1(-2,6)$",
          "由 $B(1,4)$ 得 $B_1(2,8)$",
          "由 $C(4,2)$ 得 $C_1(8,4)$",
          "由 $D(3,0)$ 得 $D_1(6,0)$",
          "在坐标系中依次描出点 $O$、$A_1$、$B_1$、$C_1$、$D_1$ 并顺次连接，五边形 $OA_1B_1C_1D_1$（图中红色实线五边形）即为所求"
        ],
        "why": "先算准每个对应顶点的坐标再连线，比只靠延长射线目测画得更准。"
      },
      {
        "title": "（2）写出 $C_1$ 的坐标",
        "work": [
          "由第 1 步的计算，点 $C_1$ 的坐标为 $(8,4)$"
        ],
        "why": "点 $C(4,2)$ 的横、纵坐标都乘 $2$ 就得到 $C_1(8,4)$。"
      },
      {
        "title": "（3）求五边形 $OA_1B_1C_1D_1$ 的面积",
        "work": [
          "$\\because$ 五边形 $OA_1B_1C_1D_1$ 与五边形 $OABCD$ 的相似比为 $2:1$",
          "$\\therefore$ 它们的面积比为 $2^2:1^2=4:1$（相似多边形面积的比等于相似比的平方）",
          "$\\because$ 五边形 $OABCD$ 的面积为 $13.5$",
          "$\\therefore S_{\\text{五边形}OA_1B_1C_1D_1}=4\\times13.5=54$"
        ],
        "why": "位似图形一定是相似图形，直接用相似多边形面积比等于相似比的平方计算最快。"
      }
    ],
    "crux": 1,
    "end": [
      3,
      "$\\therefore S_{\\text{五边形}OA_1B_1C_1D_1}=4\\times13.5=54$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 364.89\"><polygon points=\"134.22,285.78 79.11,120.44 189.33,65.33 354.67,175.56 299.56,285.78\" fill=\"#e11d48\" fill-opacity=\"0.12\" stroke=\"none\"/><line x1=\"24\" y1=\"340.89\" x2=\"24\" y2=\"37.78\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"51.56\" y1=\"340.89\" x2=\"51.56\" y2=\"37.78\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"79.11\" y1=\"340.89\" x2=\"79.11\" y2=\"37.78\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"106.67\" y1=\"340.89\" x2=\"106.67\" y2=\"37.78\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"134.22\" y1=\"340.89\" x2=\"134.22\" y2=\"37.78\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"161.78\" y1=\"340.89\" x2=\"161.78\" y2=\"37.78\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"189.33\" y1=\"340.89\" x2=\"189.33\" y2=\"37.78\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"216.89\" y1=\"340.89\" x2=\"216.89\" y2=\"37.78\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"244.44\" y1=\"340.89\" x2=\"244.44\" y2=\"37.78\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"272\" y1=\"340.89\" x2=\"272\" y2=\"37.78\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"299.56\" y1=\"340.89\" x2=\"299.56\" y2=\"37.78\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"327.11\" y1=\"340.89\" x2=\"327.11\" y2=\"37.78\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"354.67\" y1=\"340.89\" x2=\"354.67\" y2=\"37.78\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"382.22\" y1=\"340.89\" x2=\"382.22\" y2=\"37.78\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"24\" y1=\"340.89\" x2=\"382.22\" y2=\"340.89\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"24\" y1=\"313.33\" x2=\"382.22\" y2=\"313.33\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"24\" y1=\"285.78\" x2=\"382.22\" y2=\"285.78\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"24\" y1=\"258.22\" x2=\"382.22\" y2=\"258.22\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"24\" y1=\"230.67\" x2=\"382.22\" y2=\"230.67\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"24\" y1=\"203.11\" x2=\"382.22\" y2=\"203.11\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"24\" y1=\"175.56\" x2=\"382.22\" y2=\"175.56\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"24\" y1=\"148\" x2=\"382.22\" y2=\"148\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"24\" y1=\"120.44\" x2=\"382.22\" y2=\"120.44\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"24\" y1=\"92.89\" x2=\"382.22\" y2=\"92.89\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"24\" y1=\"65.33\" x2=\"382.22\" y2=\"65.33\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"24\" y1=\"37.78\" x2=\"382.22\" y2=\"37.78\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"24\" y1=\"285.78\" x2=\"396\" y2=\"285.78\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"134.22\" y1=\"340.89\" x2=\"134.22\" y2=\"24\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M396,285.78 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M134.22,24 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"24\" y1=\"282.78\" x2=\"24\" y2=\"288.78\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"79.11\" y1=\"282.78\" x2=\"79.11\" y2=\"288.78\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"189.33\" y1=\"282.78\" x2=\"189.33\" y2=\"288.78\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"244.44\" y1=\"282.78\" x2=\"244.44\" y2=\"288.78\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"299.56\" y1=\"282.78\" x2=\"299.56\" y2=\"288.78\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"354.67\" y1=\"282.78\" x2=\"354.67\" y2=\"288.78\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"131.22\" y1=\"340.89\" x2=\"137.22\" y2=\"340.89\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"131.22\" y1=\"230.67\" x2=\"137.22\" y2=\"230.67\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"131.22\" y1=\"175.56\" x2=\"137.22\" y2=\"175.56\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"131.22\" y1=\"120.44\" x2=\"137.22\" y2=\"120.44\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"131.22\" y1=\"65.33\" x2=\"137.22\" y2=\"65.33\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"134.22\" y1=\"285.78\" x2=\"79.11\" y2=\"120.44\" stroke=\"#2563eb\" stroke-width=\"1.4\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"134.22\" y1=\"285.78\" x2=\"189.33\" y2=\"65.33\" stroke=\"#2563eb\" stroke-width=\"1.4\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"134.22\" y1=\"285.78\" x2=\"354.67\" y2=\"175.56\" stroke=\"#2563eb\" stroke-width=\"1.4\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"134.22,285.78 106.67,203.11 161.78,175.56 244.44,230.67 216.89,285.78\" stroke=\"#1f2937\" stroke-width=\"1.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"134.22,285.78 79.11,120.44 189.33,65.33 354.67,175.56 299.56,285.78\" stroke=\"#e11d48\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"392\" y=\"303.78\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"142.22\" y=\"30\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"20\" y=\"301.78\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-4</text><text x=\"75.11\" y=\"301.78\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-2</text><text x=\"185.33\" y=\"301.78\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">2</text><text x=\"240.44\" y=\"301.78\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">4</text><text x=\"295.56\" y=\"301.78\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">6</text><text x=\"350.67\" y=\"301.78\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">8</text><text x=\"116.22\" y=\"344.89\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">-2</text><text x=\"116.22\" y=\"234.67\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">2</text><text x=\"116.22\" y=\"179.56\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">4</text><text x=\"116.22\" y=\"124.44\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">6</text><text x=\"116.22\" y=\"69.33\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">8</text><text x=\"119.22\" y=\"301.78\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"106.67\" cy=\"203.11\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"90.67\" y=\"208.11\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"161.78\" cy=\"175.56\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"147.78\" y=\"170.56\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"244.44\" cy=\"230.67\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"250.44\" y=\"234.67\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"216.89\" cy=\"285.78\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"224.89\" y=\"279.78\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"79.11\" cy=\"120.44\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"57.11\" y=\"116.44\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">A<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"189.33\" cy=\"65.33\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"195.33\" y=\"60.33\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">B<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"354.67\" cy=\"175.56\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"360.67\" y=\"171.56\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">C<tspan font-size=\"11\" dy=\"4\">1</tspan></text><circle cx=\"299.56\" cy=\"285.78\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"308.56\" y=\"279.78\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">D<tspan font-size=\"11\" dy=\"4\">1</tspan></text></svg>",
        "caption": "原五边形 $OABCD$ 与同侧放大 $2$ 倍后的五边形 $OA_1B_1C_1D_1$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "solid",
            "label": "同侧相似比为 $2:1$ 的位似五边形 $OA_1B_1C_1D_1$"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "从位似中心 $O$ 出发经过对应顶点的射线"
          }
        ]
      }
    ],
    "pitfalls": [
      "作图时没看清“同侧”，把坐标乘了 $-2$，画到了原点的另一侧。",
      "第（3）问忘记把相似比平方，直接算成 $13.5\\times2=27$。"
    ],
    "summary": "原点为位似中心作图与求面积：同侧坐标乘 $k$、异侧乘 $-k$；面积要乘相似比的平方 $k^2$。"
  },
  "21": {
    "answer": "（1）$120$；（2）$120$；（3）$\\dfrac{3}{5}$",
    "knowledge": [
      {
        "name": "条形统计图与扇形统计图的联合读图",
        "content": "总体（样本容量）等于某一组的人数除以这一组所占的百分比；由样本估计总体中某类人数时，用总体总数乘该类在样本中所占的比例。"
      },
      {
        "name": "不放回抽样的列表法求概率",
        "content": "从 $n$ 个不同个体中随机挑选 $2$ 个，不能重复选同一个人，列表时要划掉主对角线上的 $n$ 格，共有 $n(n-1)$ 种等可能结果，再用符合条件的结果数除以总结果数。"
      }
    ],
    "keys": [
      {
        "q": "条形图中“优秀”$24$ 人、“一般”$30$ 人、“较差”$18$ 人；扇形图中“较差”占 $15\\%$、“良好”占 $40\\%$",
        "src": "题图",
        "m": "“较差”这一组同时知道人数 $18$ 和占比 $15\\%$，相除就能求出样本容量 $m$。",
        "at": [
          [
            1,
            "“较差”等级有 $18$ 人，占样本的 $15\\%$"
          ],
          [
            2,
            "样本中“优秀”的有 $24$ 人"
          ]
        ]
      },
      {
        "q": "九年级共有 $600$ 名学生",
        "m": "用 $600$ 乘样本中“优秀”的比例，就能估计全年级“优秀”的人数。",
        "at": [
          [
            2,
            "$600\\times\\dfrac{24}{120}=120$"
          ]
        ]
      },
      {
        "q": "三名女生和两名男生",
        "m": "把五名同学分别记为 $A$、$B$、$C$（女）和 $D$、$E$（男），再画 $5\\times5$ 表格。",
        "at": [
          [
            3,
            "把三名女生记为 $A$、$B$、$C$，两名男生记为 $D$、$E$"
          ]
        ]
      },
      {
        "q": "随机挑选两名同学",
        "m": "一次选出两人属于不放回抽样，同一个人不能被选两次，列表对角线上的 $5$ 格要去掉。",
        "at": [
          [
            3,
            "同一名同学不能重复选中"
          ]
        ]
      },
      {
        "goal": true,
        "q": "选中的两名同学恰好是一男一女的概率",
        "m": "在全部 $20$ 种结果里数出一男一女的结果数，再相除约分。"
      }
    ],
    "idea": "第（1）问用“较差”等级的人数除以所占百分比得 $m$；第（2）问用 $600$ 乘样本优秀率；第（3）问给五人编号，列不放回的 $5\\times5$ 表格数出一男一女的结果数再算概率。",
    "steps": [
      {
        "title": "（1）求抽取的总人数 $m$",
        "work": [
          "由条形统计图和扇形统计图可知，“较差”等级有 $18$ 人，占样本的 $15\\%$",
          "$\\therefore m=18\\div15\\%=18\\div0.15=120$"
        ],
        "why": "四个等级里只有“较差”同时给出了具体人数和百分比，从这里入手就能算出总人数。"
      },
      {
        "title": "（2）估计全年级“优秀”的人数",
        "work": [
          "样本中“优秀”的有 $24$ 人，样本容量 $m=120$",
          "$600\\times\\dfrac{24}{120}=120$（人）",
          "$\\therefore$ 估计竞赛成绩为“优秀”的学生有 $120$ 人"
        ],
        "why": "用样本中“优秀”所占的比例 $\\dfrac{24}{120}$ 来估计全年级 $600$ 人里“优秀”的比例。"
      },
      {
        "title": "（3）列表求恰好是一男一女的概率",
        "work": [
          "把三名女生记为 $A$、$B$、$C$，两名男生记为 $D$、$E$",
          "同一名同学不能重复选中，列出所有可能结果见下方图解",
          "由表格可知，共有 $5\\times4=20$ 种等可能的结果",
          "其中恰好是一男一女的结果（图中红色底纹）有：$(A,D)$，$(A,E)$，$(B,D)$，$(B,E)$，$(C,D)$，$(C,E)$，$(D,A)$，$(D,B)$，$(D,C)$，$(E,A)$，$(E,B)$，$(E,C)$，共 $12$ 种",
          "$\\therefore P(\\text{恰好是一男一女})=\\dfrac{12}{20}=\\dfrac{3}{5}$"
        ],
        "why": "列表能把所有 $20$ 种结果排整齐，一男一女刚好集中在右上角 $3\\times2$ 和左下角 $2\\times3$ 两块区域，一眼数清。"
      }
    ],
    "crux": 3,
    "end": [
      3,
      "$\\therefore P(\\text{恰好是一男一女})=\\dfrac{12}{20}=\\dfrac{3}{5}$"
    ],
    "check": "验第（1）问：样本中“良好”人数为 $120\\times40\\%=48$ 人，四个等级人数之和为 $24+48+30+18=120$ 人，完全吻合。",
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 426 232\"><rect x=\"96\" y=\"52\" width=\"64\" height=\"34\" fill=\"#9ca3af\" fill-opacity=\"0.22\"/><rect x=\"288\" y=\"52\" width=\"64\" height=\"34\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"352\" y=\"52\" width=\"64\" height=\"34\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"160\" y=\"86\" width=\"64\" height=\"34\" fill=\"#9ca3af\" fill-opacity=\"0.22\"/><rect x=\"288\" y=\"86\" width=\"64\" height=\"34\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"352\" y=\"86\" width=\"64\" height=\"34\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"224\" y=\"120\" width=\"64\" height=\"34\" fill=\"#9ca3af\" fill-opacity=\"0.22\"/><rect x=\"288\" y=\"120\" width=\"64\" height=\"34\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"352\" y=\"120\" width=\"64\" height=\"34\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"96\" y=\"154\" width=\"64\" height=\"34\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"160\" y=\"154\" width=\"64\" height=\"34\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"224\" y=\"154\" width=\"64\" height=\"34\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"288\" y=\"154\" width=\"64\" height=\"34\" fill=\"#9ca3af\" fill-opacity=\"0.22\"/><rect x=\"96\" y=\"188\" width=\"64\" height=\"34\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"160\" y=\"188\" width=\"64\" height=\"34\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"224\" y=\"188\" width=\"64\" height=\"34\" fill=\"#e11d48\" fill-opacity=\"0.16\"/><rect x=\"352\" y=\"188\" width=\"64\" height=\"34\" fill=\"#9ca3af\" fill-opacity=\"0.22\"/><line x1=\"10\" y1=\"10\" x2=\"10\" y2=\"222\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"96\" y1=\"10\" x2=\"96\" y2=\"222\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"160\" y1=\"10\" x2=\"160\" y2=\"222\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"224\" y1=\"10\" x2=\"224\" y2=\"222\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"288\" y1=\"10\" x2=\"288\" y2=\"222\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"352\" y1=\"10\" x2=\"352\" y2=\"222\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"416\" y1=\"10\" x2=\"416\" y2=\"222\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"10\" y1=\"10\" x2=\"416\" y2=\"10\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"10\" y1=\"52\" x2=\"416\" y2=\"52\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"10\" y1=\"86\" x2=\"416\" y2=\"86\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"10\" y1=\"120\" x2=\"416\" y2=\"120\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"10\" y1=\"154\" x2=\"416\" y2=\"154\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"10\" y1=\"188\" x2=\"416\" y2=\"188\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"10\" y1=\"222\" x2=\"416\" y2=\"222\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"10\" y1=\"10\" x2=\"96\" y2=\"52\" stroke=\"#1f2937\" stroke-width=\"1.0\"/><text x=\"92\" y=\"25\" font-family=\"sans-serif\" font-size=\"11.5\" text-anchor=\"end\" fill=\"#1f2937\">第2人</text><text x=\"15\" y=\"46\" font-family=\"sans-serif\" font-size=\"11.5\" fill=\"#1f2937\">第1人</text><text x=\"128\" y=\"36\" font-family=\"sans-serif\" font-size=\"12.5\" text-anchor=\"middle\" fill=\"#2563eb\">A(女)</text><text x=\"53\" y=\"74\" font-family=\"sans-serif\" font-size=\"12.5\" text-anchor=\"middle\" fill=\"#2563eb\">A(女)</text><text x=\"192\" y=\"36\" font-family=\"sans-serif\" font-size=\"12.5\" text-anchor=\"middle\" fill=\"#2563eb\">B(女)</text><text x=\"53\" y=\"108\" font-family=\"sans-serif\" font-size=\"12.5\" text-anchor=\"middle\" fill=\"#2563eb\">B(女)</text><text x=\"256\" y=\"36\" font-family=\"sans-serif\" font-size=\"12.5\" text-anchor=\"middle\" fill=\"#2563eb\">C(女)</text><text x=\"53\" y=\"142\" font-family=\"sans-serif\" font-size=\"12.5\" text-anchor=\"middle\" fill=\"#2563eb\">C(女)</text><text x=\"320\" y=\"36\" font-family=\"sans-serif\" font-size=\"12.5\" text-anchor=\"middle\" fill=\"#16a34a\">D(男)</text><text x=\"53\" y=\"176\" font-family=\"sans-serif\" font-size=\"12.5\" text-anchor=\"middle\" fill=\"#16a34a\">D(男)</text><text x=\"384\" y=\"36\" font-family=\"sans-serif\" font-size=\"12.5\" text-anchor=\"middle\" fill=\"#16a34a\">E(男)</text><text x=\"53\" y=\"210\" font-family=\"sans-serif\" font-size=\"12.5\" text-anchor=\"middle\" fill=\"#16a34a\">E(男)</text><text x=\"128\" y=\"74\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#9ca3af\">—</text><text x=\"192\" y=\"74\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">(A, B)</text><text x=\"256\" y=\"74\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">(A, C)</text><text x=\"320\" y=\"74\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#e11d48\">(A, D)</text><text x=\"384\" y=\"74\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#e11d48\">(A, E)</text><text x=\"128\" y=\"108\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">(B, A)</text><text x=\"192\" y=\"108\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#9ca3af\">—</text><text x=\"256\" y=\"108\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">(B, C)</text><text x=\"320\" y=\"108\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#e11d48\">(B, D)</text><text x=\"384\" y=\"108\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#e11d48\">(B, E)</text><text x=\"128\" y=\"142\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">(C, A)</text><text x=\"192\" y=\"142\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">(C, B)</text><text x=\"256\" y=\"142\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#9ca3af\">—</text><text x=\"320\" y=\"142\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#e11d48\">(C, D)</text><text x=\"384\" y=\"142\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#e11d48\">(C, E)</text><text x=\"128\" y=\"176\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#e11d48\">(D, A)</text><text x=\"192\" y=\"176\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#e11d48\">(D, B)</text><text x=\"256\" y=\"176\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#e11d48\">(D, C)</text><text x=\"320\" y=\"176\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#9ca3af\">—</text><text x=\"384\" y=\"176\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">(D, E)</text><text x=\"128\" y=\"210\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#e11d48\">(E, A)</text><text x=\"192\" y=\"210\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#e11d48\">(E, B)</text><text x=\"256\" y=\"210\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#e11d48\">(E, C)</text><text x=\"320\" y=\"210\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" text-anchor=\"middle\" fill=\"#1f2937\">(E, D)</text><text x=\"384\" y=\"210\" font-family=\"sans-serif\" font-size=\"13\" text-anchor=\"middle\" fill=\"#9ca3af\">—</text></svg>",
        "caption": "五名同学（女 $A,B,C$；男 $D,E$）不放回任选两人的结果列表",
        "legend": [
          {
            "color": "#e11d48",
            "style": "fill",
            "label": "恰好是一男一女的 $12$ 种结果"
          },
          {
            "color": "#2563eb",
            "style": "mark",
            "label": "三名女生 $A$、$B$、$C$"
          },
          {
            "color": "#16a34a",
            "style": "mark",
            "label": "两名男生 $D$、$E$"
          },
          {
            "color": "#9ca3af",
            "style": "fill",
            "label": "同一名同学不能重复选中，对角线 $5$ 格划去"
          }
        ]
      }
    ],
    "pitfalls": [
      "第（3）问忘记“选两名同学”不能选同一个人，没有去掉对角线，把分母错算成 $25$，错得 $\\dfrac{12}{25}$。",
      "第（3）问只数了“先女后男”的 $6$ 种，漏掉了“先男后女”的 $6$ 种，错得 $\\dfrac{6}{20}=\\dfrac{3}{10}$。"
    ],
    "summary": "统计图表先找“人数和百分比都知道”的那一组求总数；任选两人是不放回抽样，列表务必划掉对角线。"
  },
  "22": {
    "answer": "（1）$4$，$y=20x+20(0\\le x\\le 4)$；（2）反比例，$y=\\dfrac{400}{x}(x\\ge 4)$；（3）从加入自来水开始，需要等待 $10$ 分钟才可以接水冲泡奶粉",
    "knowledge": [
      {
        "name": "待定系数法求一次函数解析式",
        "content": "图象是一条线段时为一次函数 $y=kx+b$（$k\\ne0$），代入线段上两个已知点的坐标列方程组求出 $k$ 和 $b$，并写明自变量 $x$ 的取值范围。"
      },
      {
        "name": "反比例函数的判定与待定系数法",
        "content": "当曲线上几个已知点的横、纵坐标之积 $xy$ 都是同一个非零常数 $k$ 时，$y$ 与 $x$ 是反比例函数关系 $y=\\dfrac{k}{x}$。实际问题中代入目标函数值前，要先确认处在哪个阶段。"
      }
    ],
    "keys": [
      {
        "q": "自来水最好烧开（加热到 $100^\\circ\\text{C}$）后再饮用",
        "m": "第（3）问不能在刚加热到 $40^\\circ\\text{C}$ 时接水，必须先烧开到 $100^\\circ\\text{C}$，再等水温降到 $40^\\circ\\text{C}$。",
        "at": [
          [
            3,
            "必须先加热烧开到 $100^\\circ\\text{C}$，再下降到 $40^\\circ\\text{C}$"
          ]
        ]
      },
      {
        "q": "加热阶段线段经过 $(0,20)$ 和 $(4,100)$；降温阶段曲线经过 $(4,100)$、$(5,80)$、$(8,50)$",
        "src": "题图",
        "m": "由加热终点 $(4,100)$ 读出加热时间 $4\\text{min}$ 并求一次函数；由降温段三点乘积都等于 $400$ 确定反比例函数。",
        "at": [
          [
            1,
            "加热过程图象是连接 $(0,20)$ 和 $(4,100)$ 的线段"
          ],
          [
            2,
            "降温过程曲线经过 $(4,100)$、$(5,80)$、$(8,50)$"
          ]
        ]
      },
      {
        "q": "将饮用温度设置为 $40^\\circ\\text{C}$",
        "m": "把 $y=40$ 代入降温阶段的反比例函数解析式，算出对应的通电时间 $x$。",
        "at": [
          [
            3,
            "把 $y=40$ 代入 $y=\\dfrac{400}{x}$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "需要等待多长时间才可以接水冲泡奶粉",
        "m": "求出水温烧开后降到 $40^\\circ\\text{C}$ 时的 $x$ 值，并写答句。"
      }
    ],
    "idea": "第（1）问从图上读出加热段两端点求一次函数；第（2）问检验降温段各点横纵坐标的乘积都是 $400$，得出反比例函数；第（3）问把 $y=40$ 代入降温段解析式求时间。",
    "steps": [
      {
        "title": "（1）读出加热时间，求加热过程的函数关系式",
        "work": [
          "加热过程图象是连接 $(0,20)$ 和 $(4,100)$ 的线段",
          "$\\therefore$ 水温从 $20^\\circ\\text{C}$ 加热到 $100^\\circ\\text{C}$，需要 $4\\text{min}$",
          "设加热过程中 $y$ 与 $x$ 的函数关系式为 $y=kx+b$（$k\\ne0$）",
          "把 $(0,20)$ 代入得 $b=20$",
          "把 $(4,100)$ 和 $b=20$ 代入得 $4k+20=100$",
          "$4k=80$（移项）",
          "$k=20$（两边都除以 $4$）",
          "$\\therefore$ 加热过程的函数关系式为 $y=20x+20(0\\le x\\le 4)$"
        ],
        "why": "加热段的图象是一条线段，用一次函数 $y=kx+b$ 表示，两点就能定出 $k$ 和 $b$。"
      },
      {
        "title": "（2）判断函数类型并求降温过程解析式",
        "work": [
          "降温过程曲线经过 $(4,100)$、$(5,80)$、$(8,50)$",
          "计算各点横、纵坐标之积：$4\\times100=400$，$5\\times80=400$，$8\\times50=400$",
          "$\\therefore$ 在水温下降过程中，$y$ 与 $x$ 的函数关系是反比例函数",
          "设 $y=\\dfrac{m}{x}$（$m\\ne0$），把 $(4,100)$ 代入得 $100=\\dfrac{m}{4}$，解得 $m=400$",
          "$\\therefore$ 该函数的解析式为 $y=\\dfrac{400}{x}(x\\ge 4)$（当设定不同饮用温度时，达到保温前都按此规律降温）"
        ],
        "why": "图上设定 $50^\\circ\\text{C}$ 只是举例，水烧开后（$x\\ge 4$）在降到设定温度前都遵循 $y=\\dfrac{400}{x}$。"
      },
      {
        "title": "（3）求降到 $40^\\circ\\text{C}$ 所需的总时间",
        "work": [
          "为了确保自来水烧开再饮用，必须先加热烧开到 $100^\\circ\\text{C}$，再下降到 $40^\\circ\\text{C}$（图中红色虚线延伸到 $(10,40)$）",
          "把 $y=40$ 代入 $y=\\dfrac{400}{x}$，得 $40=\\dfrac{400}{x}$",
          "$40x=400$（两边都乘 $x$）",
          "$x=10$（两边都除以 $40$，满足 $x\\ge 4$）",
          "答：从加入自来水开始，需要等待 $10$ 分钟才可以接水冲泡奶粉。"
        ],
        "why": "横坐标 $x$ 本身就是从加入自来水通电开始计算的总时间，所以求出的 $x=10$ 直接就是等待总时间，不用再加 $4$ 分钟。"
      }
    ],
    "crux": 2,
    "end": [
      3,
      "$x=10$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 376.72\"><line x1=\"78.81\" y1=\"324.96\" x2=\"78.81\" y2=\"54.46\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"105.86\" y1=\"324.96\" x2=\"105.86\" y2=\"54.46\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"132.91\" y1=\"324.96\" x2=\"132.91\" y2=\"54.46\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"159.96\" y1=\"324.96\" x2=\"159.96\" y2=\"54.46\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"187.01\" y1=\"324.96\" x2=\"187.01\" y2=\"54.46\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"214.06\" y1=\"324.96\" x2=\"214.06\" y2=\"54.46\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"241.11\" y1=\"324.96\" x2=\"241.11\" y2=\"54.46\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"268.16\" y1=\"324.96\" x2=\"268.16\" y2=\"54.46\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"295.21\" y1=\"324.96\" x2=\"295.21\" y2=\"54.46\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"322.26\" y1=\"324.96\" x2=\"322.26\" y2=\"54.46\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"349.31\" y1=\"324.96\" x2=\"349.31\" y2=\"54.46\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"51.76\" y1=\"297.91\" x2=\"349.31\" y2=\"297.91\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"51.76\" y1=\"270.86\" x2=\"349.31\" y2=\"270.86\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"51.76\" y1=\"243.81\" x2=\"349.31\" y2=\"243.81\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"51.76\" y1=\"216.76\" x2=\"349.31\" y2=\"216.76\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"51.76\" y1=\"189.71\" x2=\"349.31\" y2=\"189.71\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"51.76\" y1=\"162.66\" x2=\"349.31\" y2=\"162.66\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"51.76\" y1=\"135.61\" x2=\"349.31\" y2=\"135.61\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"51.76\" y1=\"108.56\" x2=\"349.31\" y2=\"108.56\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"51.76\" y1=\"81.51\" x2=\"349.31\" y2=\"81.51\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"51.76\" y1=\"54.46\" x2=\"349.31\" y2=\"54.46\" stroke=\"#e5e7eb\" stroke-width=\"0.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"22\" y1=\"324.96\" x2=\"398\" y2=\"324.96\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"51.76\" y1=\"354.72\" x2=\"51.76\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M398,324.96 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M51.76,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"78.81\" y1=\"321.96\" x2=\"78.81\" y2=\"327.96\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"105.86\" y1=\"321.96\" x2=\"105.86\" y2=\"327.96\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"159.96\" y1=\"321.96\" x2=\"159.96\" y2=\"327.96\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"187.01\" y1=\"321.96\" x2=\"187.01\" y2=\"327.96\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"268.16\" y1=\"321.96\" x2=\"268.16\" y2=\"327.96\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"322.26\" y1=\"321.96\" x2=\"322.26\" y2=\"327.96\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"48.76\" y1=\"270.86\" x2=\"54.76\" y2=\"270.86\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"48.76\" y1=\"216.76\" x2=\"54.76\" y2=\"216.76\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"48.76\" y1=\"189.71\" x2=\"54.76\" y2=\"189.71\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"48.76\" y1=\"108.56\" x2=\"54.76\" y2=\"108.56\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"48.76\" y1=\"54.46\" x2=\"54.76\" y2=\"54.46\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"51.76\" y1=\"270.86\" x2=\"159.96\" y2=\"54.46\" stroke=\"#1f2937\" stroke-width=\"1.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"159.96,54.46 160.63,56.14 161.31,57.8 161.99,59.44 162.66,61.06 163.34,62.66 164.01,64.24 164.69,65.8 165.37,67.34 166.04,68.87 166.72,70.37 167.4,71.86 168.07,73.33 168.75,74.79 169.42,76.23 170.1,77.65 170.78,79.05 171.45,80.44 172.13,81.81 172.81,83.17 173.48,84.52 174.16,85.84 174.83,87.16 175.51,88.46 176.19,89.74 176.86,91.01 177.54,92.27 178.22,93.52 178.89,94.75 179.57,95.97 180.24,97.17 180.92,98.36 181.6,99.54 182.27,100.71 182.95,101.87 183.63,103.01 184.3,104.14 184.98,105.27 185.65,106.38 186.33,107.47 187.01,108.56 187.68,109.64 188.36,110.7 189.04,111.76 189.71,112.8 190.39,113.84 191.06,114.86 191.74,115.88 192.42,116.88 193.09,117.88 193.77,118.87 194.45,119.84 195.12,120.81 195.8,121.77 196.47,122.72 197.15,123.66 197.83,124.59 198.5,125.51 199.18,126.43 199.86,127.34 200.53,128.23 201.21,129.12 201.88,130.01 202.56,130.88 203.24,131.75 203.91,132.61 204.59,133.46 205.27,134.3 205.94,135.14 206.62,135.97 207.29,136.79 207.97,137.6 208.65,138.41 209.32,139.21 210,140 210.68,140.79 211.35,141.57 212.03,142.35 212.71,143.11 213.38,143.87 214.06,144.63 214.73,145.38 215.41,146.12 216.09,146.85 216.76,147.58 217.44,148.31 218.12,149.03 218.79,149.74 219.47,150.45 220.14,151.15 220.82,151.84 221.5,152.53 222.17,153.22 222.85,153.89 223.53,154.57 224.2,155.24 224.88,155.9 225.55,156.56 226.23,157.21 226.91,157.86 227.58,158.5 228.26,159.14 228.94,159.77 229.61,160.4 230.29,161.02 230.96,161.64 231.64,162.26 232.32,162.86 232.99,163.47 233.67,164.07 234.35,164.67 235.02,165.26 235.7,165.84 236.37,166.43 237.05,167.01 237.73,167.58 238.4,168.15 239.08,168.72 239.76,169.28 240.43,169.84 241.11,170.39 241.78,170.94 242.46,171.49 243.14,172.03 243.81,172.57 244.49,173.1 245.17,173.63 245.84,174.16 246.52,174.68 247.19,175.2 247.87,175.72 248.55,176.23 249.22,176.74 249.9,177.25 250.58,177.75 251.25,178.25 251.93,178.75 252.6,179.24 253.28,179.73 253.96,180.21 254.63,180.7 255.31,181.17 255.99,181.65 256.66,182.12 257.34,182.59 258.01,183.06 258.69,183.52 259.37,183.98 260.04,184.44 260.72,184.9 261.4,185.35 262.07,185.8 262.75,186.24 263.42,186.69 264.1,187.13 264.78,187.57 265.45,188 266.13,188.43 266.81,188.86 267.48,189.29 268.16,189.71\" stroke=\"#1f2937\" stroke-width=\"1.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"268.16\" y1=\"189.71\" x2=\"354.72\" y2=\"189.71\" stroke=\"#9ca3af\" stroke-width=\"1.4\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"268.16,189.71 268.5,189.92 268.83,190.13 269.17,190.34 269.51,190.55 269.85,190.76 270.19,190.97 270.53,191.18 270.86,191.38 271.2,191.59 271.54,191.79 271.88,192 272.22,192.2 272.55,192.4 272.89,192.61 273.23,192.81 273.57,193.01 273.91,193.21 274.24,193.41 274.58,193.61 274.92,193.81 275.26,194.01 275.6,194.21 275.94,194.4 276.27,194.6 276.61,194.8 276.95,194.99 277.29,195.19 277.63,195.38 277.96,195.58 278.3,195.77 278.64,195.96 278.98,196.15 279.32,196.34 279.65,196.54 279.99,196.73 280.33,196.91 280.67,197.1 281.01,197.29 281.35,197.48 281.68,197.67 282.02,197.86 282.36,198.04 282.7,198.23 283.04,198.41 283.37,198.6 283.71,198.78 284.05,198.97 284.39,199.15 284.73,199.33 285.06,199.51 285.4,199.69 285.74,199.88 286.08,200.06 286.42,200.24 286.76,200.42 287.09,200.59 287.43,200.77 287.77,200.95 288.11,201.13 288.45,201.31 288.78,201.48 289.12,201.66 289.46,201.83 289.8,202.01 290.14,202.18 290.47,202.36 290.81,202.53 291.15,202.7 291.49,202.87 291.83,203.05 292.17,203.22 292.5,203.39 292.84,203.56 293.18,203.73 293.52,203.9 293.86,204.07 294.19,204.24 294.53,204.41 294.87,204.57 295.21,204.74 295.55,204.91 295.88,205.07 296.22,205.24 296.56,205.4 296.9,205.57 297.24,205.73 297.58,205.9 297.91,206.06 298.25,206.22 298.59,206.39 298.93,206.55 299.27,206.71 299.6,206.87 299.94,207.03 300.28,207.19 300.62,207.35 300.96,207.51 301.29,207.67 301.63,207.83 301.97,207.99 302.31,208.15 302.65,208.3 302.99,208.46 303.32,208.62 303.66,208.77 304,208.93 304.34,209.09 304.68,209.24 305.01,209.4 305.35,209.55 305.69,209.7 306.03,209.86 306.37,210.01 306.71,210.16 307.04,210.31 307.38,210.47 307.72,210.62 308.06,210.77 308.4,210.92 308.73,211.07 309.07,211.22 309.41,211.37 309.75,211.52 310.09,211.66 310.42,211.81 310.76,211.96 311.1,212.11 311.44,212.25 311.78,212.4 312.12,212.55 312.45,212.69 312.79,212.84 313.13,212.98 313.47,213.13 313.81,213.27 314.14,213.42 314.48,213.56 314.82,213.7 315.16,213.85 315.5,213.99 315.83,214.13 316.17,214.27 316.51,214.41 316.85,214.55 317.19,214.7 317.53,214.84 317.86,214.98 318.2,215.11 318.54,215.25 318.88,215.39 319.22,215.53 319.55,215.67 319.89,215.81 320.23,215.94 320.57,216.08 320.91,216.22 321.24,216.36 321.58,216.49 321.92,216.63 322.26,216.76\" stroke=\"#e11d48\" stroke-width=\"2\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"322.26\" y1=\"216.76\" x2=\"362.83\" y2=\"216.76\" stroke=\"#e11d48\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"51.76\" y1=\"216.76\" x2=\"322.26\" y2=\"216.76\" stroke=\"#2563eb\" stroke-width=\"1.4\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"322.26\" y1=\"324.96\" x2=\"322.26\" y2=\"216.76\" stroke=\"#e11d48\" stroke-width=\"1.5\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"393.29\" y=\"341.96\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13.5\" fill=\"#1f2937\" text-anchor=\"end\">x/min</text><text x=\"59.76\" y=\"28.00\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13.5\" fill=\"#1f2937\" text-anchor=\"start\">y/℃</text><text x=\"36.76\" y=\"340.96\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><text x=\"74.81\" y=\"340.96\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">1</text><text x=\"101.86\" y=\"340.96\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">2</text><text x=\"155.96\" y=\"340.96\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">4</text><text x=\"183.01\" y=\"340.96\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">5</text><text x=\"264.16\" y=\"340.96\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">8</text><text x=\"318.26\" y=\"340.96\" font-family=\"Times New Roman, serif\" font-size=\"13\" fill=\"#1f2937\">10</text><text x=\"45.76\" y=\"274.86\" font-family=\"Times New Roman, serif\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">20</text><text x=\"45.76\" y=\"220.76\" font-family=\"Times New Roman, serif\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">40</text><text x=\"45.76\" y=\"193.71\" font-family=\"Times New Roman, serif\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">50</text><text x=\"45.76\" y=\"112.56\" font-family=\"Times New Roman, serif\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">80</text><text x=\"45.76\" y=\"58.46\" font-family=\"Times New Roman, serif\" font-size=\"12\" text-anchor=\"end\" fill=\"#1f2937\">100</text><circle cx=\"51.76\" cy=\"270.86\" r=\"2.4\" fill=\"#1f2937\"/><circle cx=\"159.96\" cy=\"54.46\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"165.96\" y=\"50.46\" font-family=\"Times New Roman, serif\" font-size=\"12.5\" fill=\"#1f2937\">(4, 100)</text><circle cx=\"187.01\" cy=\"108.56\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"194.01\" y=\"104.56\" font-family=\"Times New Roman, serif\" font-size=\"12.5\" fill=\"#1f2937\">(5, 80)</text><circle cx=\"268.16\" cy=\"189.71\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"274.16\" y=\"183.71\" font-family=\"Times New Roman, serif\" font-size=\"12.5\" fill=\"#1f2937\">(8, 50)</text><circle cx=\"78.81\" cy=\"216.76\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"322.26\" cy=\"216.76\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"328.26\" y=\"210.76\" font-family=\"Times New Roman, serif\" font-size=\"12.5\" fill=\"#e11d48\">(10, 40)</text><text x=\"108.56\" y=\"241.11\" font-family=\"sans-serif\" font-size=\"11.5\" fill=\"#2563eb\" text-anchor=\"middle\">未烧开</text></svg>",
        "caption": "设定饮用温度为 $40^\\circ\\text{C}$ 时，降温曲线沿 $y=\\dfrac{400}{x}$ 延伸至 $(10,40)$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "继续降温至 $40^\\circ\\text{C}$ 的反比例曲线段与对应时间 $x=10$"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "水温 $40^\\circ\\text{C}$ 水平线（加热段 $x=1$ 处水未烧开，不能饮用）"
          },
          {
            "color": "#9ca3af",
            "style": "dash",
            "label": "原例中设定 $50^\\circ\\text{C}$ 时的保温水平线"
          }
        ]
      }
    ],
    "pitfalls": [
      "第（3）问把 $y=40$ 错代进加热段 $y=20x+20$ 算出 $x=1$ 分钟，忘记自来水必须先烧开到 $100^\\circ\\text{C}$。",
      "第（3）问算出 $x=10$ 后又多加了前面的加热时间 $4$ 分钟错答 $14$ 分钟。注意 $x$ 是从 $0$ 时刻开始计的总通电时间。"
    ],
    "summary": "分段函数实际应用：先看清每个阶段对应的图象和自变量范围，代入目标值时一定要找准所处阶段。"
  },
  "23": {
    "answer": "（1）点 $B$ 到 $AD$ 的水平距离约为 $0.48$ 米；（2）线段 $DA$ 的长约为 $1.12$ 米；（3）匾额上点 $A$ 到地面的距离 $AM$ 的长约为 $3.8$ 米",
    "knowledge": [
      {
        "name": "解直角三角形（正弦、余弦、正切）",
        "content": "在直角三角形中，已知斜边和一锐角，用 $\\text{对边}=\\text{斜边}\\times\\sin\\alpha$、$\\text{邻边}=\\text{斜边}\\times\\cos\\alpha$ 求直角边；已知一锐角和一直角边，用 $\\tan\\alpha=\\dfrac{\\text{对边}}{\\text{邻边}}$ 建立两条直角边的关系。"
      },
      {
        "name": "等腰直角三角形的性质",
        "content": "有一个角是 $45^\\circ$ 的直角三角形是等腰直角三角形，两条直角边相等。出现 $45^\\circ$ 仰角时，竖直高度与水平距离相等。"
      }
    ],
    "keys": [
      {
        "q": "$AB=0.8$ 米，$\\angle DAB=37^\\circ$",
        "m": "过点 $B$ 作 $BF\\perp AD$ 后，$\\mathrm{Rt}\\triangle ABF$ 已知斜边和 $37^\\circ$ 角，能一次算出 $BF$ 和 $AF$。",
        "at": [
          [
            1,
            "在 $\\mathrm{Rt}\\triangle ABF$ 中，$AB=0.8$，$\\angle BAF=\\angle DAB=37^\\circ$"
          ]
        ]
      },
      {
        "q": "仰角 $\\angle MCD=45^\\circ$",
        "m": "既让大直角三角形 $\\triangle DMC$ 中 $MC=MD$，又让小直角三角形 $\\triangle BDF$ 中 $DF=BF$。",
        "at": [
          [
            2,
            "$\\angle MCD=45^\\circ$"
          ],
          [
            3,
            "$\\angle MCD=45^\\circ$"
          ]
        ]
      },
      {
        "q": "$\\angle AEM=53^\\circ$",
        "m": "参考数据给的是 $37^\\circ$，先由互余算出 $\\angle EAM=90^\\circ-53^\\circ=37^\\circ$，就能用 $\\tan 37^\\circ\\approx\\dfrac{3}{4}$。",
        "at": [
          [
            3,
            "$\\angle AEM=53^\\circ$"
          ]
        ]
      },
      {
        "q": "$MD\\perp MC$（点 $M$ 处为直角）",
        "src": "题图",
        "m": "竖直墙线 $MD$ 垂直于水平地面 $MC$，得到 $\\mathrm{Rt}\\triangle DMC$ 和 $\\mathrm{Rt}\\triangle AME$。",
        "at": [
          [
            2,
            "$\\because\\angle DMC=90^\\circ$"
          ],
          [
            3,
            "$\\because\\angle AME=90^\\circ$"
          ]
        ]
      },
      {
        "q": "$CE=2.07$ 米",
        "m": "$CE=MC-EM$，把 $MC$ 和 $EM$ 都用未知数表示后就能列方程。",
        "at": [
          [
            3,
            "$\\because MC-EM=CE=2.07$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求点 $B$ 到 $AD$ 的水平距离",
        "m": "过点 $B$ 作 $BF\\perp AD$，求垂线段 $BF$ 的长。"
      },
      {
        "goal": true,
        "q": "求匾额上点 $A$ 到地面的距离 $AM$ 的长",
        "m": "设 $AM$ 为未知数，利用 $MC-EM=CE$ 列方程求 $AM$。"
      }
    ],
    "idea": "过点 $B$ 作 $BF\\perp AD$ 构造两个直角三角形，第（1）问在 $\\mathrm{Rt}\\triangle ABF$ 中用正弦求 $BF$；第（2）问求 $AF$ 再由 $45^\\circ$ 得 $DF=BF$，相加得 $DA$；第（3）问在 $\\mathrm{Rt}\\triangle AME$ 中用 $37^\\circ$ 正切表示 $EM$，结合 $MC=MD$ 和 $MC-EM=CE$ 列方程求 $AM$。",
    "steps": [
      {
        "title": "（1）作垂线 $BF\\perp AD$，求水平距离 $BF$",
        "work": [
          "过点 $B$ 作 $BF\\perp AD$ 于点 $F$（图中红色虚线），则垂线段 $BF$ 的长就是点 $B$ 到 $AD$ 的水平距离",
          "在 $\\mathrm{Rt}\\triangle ABF$ 中，$AB=0.8$，$\\angle BAF=\\angle DAB=37^\\circ$",
          "$\\because\\sin\\angle BAF=\\dfrac{BF}{AB}$（锐角正弦的定义）",
          "$\\therefore BF=AB\\cdot\\sin 37^\\circ\\approx 0.8\\times\\dfrac{3}{5}=0.48$（米）",
          "答：点 $B$ 到 $AD$ 的水平距离约为 $0.48$ 米。"
        ],
        "why": "匾额 $AB$ 是倾斜的，把 $B$ 到竖直线 $AD$ 的水平距离画出来，正好造出包含已知边 $AB$ 和 $37^\\circ$ 角的直角三角形。"
      },
      {
        "title": "（2）分别求 $AF$ 和 $DF$，相加得 $DA$",
        "work": [
          "在 $\\mathrm{Rt}\\triangle ABF$ 中，$\\cos\\angle BAF=\\dfrac{AF}{AB}$（锐角余弦的定义）",
          "$\\therefore AF=AB\\cdot\\cos 37^\\circ\\approx 0.8\\times\\dfrac{4}{5}=0.64$（米）",
          "$\\because\\angle DMC=90^\\circ$，$\\angle MCD=45^\\circ$",
          "$\\therefore\\angle MDC=90^\\circ-45^\\circ=45^\\circ$（直角三角形的两个锐角互余）",
          "在 $\\mathrm{Rt}\\triangle BDF$ 中，$\\angle BFD=90^\\circ$，$\\angle BDF=45^\\circ$",
          "$\\therefore\\angle DBF=90^\\circ-45^\\circ=45^\\circ$（直角三角形的两个锐角互余），$\\angle BDF=\\angle DBF$",
          "$\\therefore DF=BF\\approx 0.48$（米，等角对等边）",
          "$\\therefore DA=DF+AF\\approx 0.48+0.64=1.12$（米）",
          "答：线段 $DA$ 的长约为 $1.12$ 米。"
        ],
        "why": "点 $F$ 把 $DA$ 分成了 $DF$ 和 $AF$ 两段，一段在 $45^\\circ$ 直角三角形里，一段在 $37^\\circ$ 直角三角形里。"
      },
      {
        "title": "（3）设未知数列方程求 $AM$",
        "work": [
          "$\\because\\angle AME=90^\\circ$，$\\angle AEM=53^\\circ$",
          "$\\therefore\\angle EAM=90^\\circ-53^\\circ=37^\\circ$（直角三角形的两个锐角互余）",
          "在 $\\mathrm{Rt}\\triangle AME$ 中，$\\tan\\angle EAM=\\dfrac{EM}{AM}$（锐角正切的定义）",
          "设 $AM=4x$ 米（$x>0$），由 $\\tan 37^\\circ\\approx\\dfrac{3}{4}$ 得 $EM=AM\\cdot\\tan 37^\\circ\\approx 3x$ 米",
          "$\\because\\angle DMC=90^\\circ$，$\\angle MCD=45^\\circ$，$\\angle MDC=45^\\circ$",
          "$\\therefore MC=MD$（等角对等边）",
          "$\\because MD=AM+DA\\approx 4x+1.12$",
          "$\\therefore MC\\approx 4x+1.12$",
          "$\\because MC-EM=CE=2.07$",
          "$\\therefore(4x+1.12)-3x=2.07$",
          "$x+1.12=2.07$（合并同类项）",
          "$x=0.95$（移项相减）",
          "$\\therefore AM=4x=4\\times0.95=3.8$（米）",
          "答：匾额上点 $A$ 到地面的距离 $AM$ 的长约为 $3.8$ 米。"
        ],
        "why": "因为 $\\tan 37^\\circ\\approx\\dfrac{3}{4}$，设 $AM=4x$、$EM=3x$ 可以避开分数运算，算起来最利索。"
      }
    ],
    "crux": 1,
    "end": [
      3,
      "$\\therefore AM=4x=4\\times0.95=3.8$（米）"
    ],
    "check": "代回验一遍：$AM=3.8$ 米时，$MD=3.8+1.12=4.92$ 米，所以 $MC=4.92$ 米；$EM=3.8\\times\\dfrac{3}{4}=2.85$ 米；验 $CE=MC-EM=4.92-2.85=2.07$ 米，正好等于题中给的 $2.07$ 米。",
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 410 415.72\"><polygon points=\"73.47,136.38 73.47,99.77 100.92,99.77\" fill=\"#f59e0b\" fill-opacity=\"0.22\" stroke=\"none\"/><polygon points=\"73.47,72.32 73.47,99.77 100.92,99.77\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><line x1=\"73.47\" y1=\"353.69\" x2=\"73.47\" y2=\"39.16\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"73.47\" y1=\"353.69\" x2=\"354.83\" y2=\"353.69\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"73.47\" y1=\"136.38\" x2=\"236.45\" y2=\"353.69\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"354.83\" y1=\"353.69\" x2=\"100.92\" y2=\"99.77\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"100.92\" y1=\"99.77\" x2=\"73.47\" y2=\"72.32\" stroke=\"#1f2937\" stroke-width=\"1.5\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"73.47\" y1=\"136.38\" x2=\"100.92\" y2=\"99.77\" stroke=\"#1f2937\" stroke-width=\"1.9\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"100.92\" y1=\"99.77\" x2=\"73.47\" y2=\"99.77\" stroke=\"#e11d48\" stroke-width=\"1.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"73.47,343.69 83.47,343.69 83.47,353.69\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"73.47,107.77 81.47,107.77 81.47,99.77\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M332.83,353.69 A22,22 0 0,1 339.27,338.13\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M216.45,353.69 A20,20 0 0,1 224.45,337.69\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"73.47\" cy=\"353.69\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"57.47\" y=\"369.69\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><circle cx=\"236.45\" cy=\"353.69\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"231.45\" y=\"371.69\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"354.83\" cy=\"353.69\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"360.83\" y=\"369.69\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"73.47\" cy=\"136.38\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"56.47\" y=\"142.38\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"73.47\" cy=\"72.32\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"56.47\" y=\"76.32\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"73.47\" cy=\"99.77\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"56.47\" y=\"104.77\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">F</text><circle cx=\"100.92\" cy=\"99.77\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"108.92\" y=\"99.77\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"316.52\" y=\"337.67\" font-family=\"sans-serif\" font-size=\"12.5\" fill=\"#16a34a\" text-anchor=\"middle\">45°</text><text x=\"200.43\" y=\"337.67\" font-family=\"sans-serif\" font-size=\"12.5\" fill=\"#2563eb\" text-anchor=\"middle\">53°</text><text x=\"295.36\" y=\"373.70\" font-family=\"sans-serif\" font-size=\"12.5\" fill=\"#1f2937\" text-anchor=\"middle\">2.07</text></svg>",
        "caption": "作 $BF\\perp AD$ 构造 $\\mathrm{Rt}\\triangle ABF$（$37^\\circ$）和等腰 $\\mathrm{Rt}\\triangle BDF$（$45^\\circ$）",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "辅助线 $BF\\perp AD$，长约 $0.48$ 米"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\mathrm{Rt}\\triangle ABF$，用来求 $BF$ 和 $AF$"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "等腰 $\\mathrm{Rt}\\triangle BDF$（$DF=BF$）及 $\\angle AEM=53^\\circ$"
          },
          {
            "color": "#16a34a",
            "style": "mark",
            "label": "仰角 $\\angle MCD=45^\\circ$"
          }
        ]
      }
    ],
    "pitfalls": [
      "第（3）问看到 $\\angle AEM=53^\\circ$，找不到 $53^\\circ$ 的参考数据就卡住了；用 $90^\\circ-53^\\circ=37^\\circ$ 转到 $\\angle EAM$ 就能用 $\\tan 37^\\circ$。",
      "设 $AM=4x$ 算出 $x=0.95$ 后忘记再乘 $4$，误把 $0.95$ 当成 $AM$。"
    ],
    "summary": "解直角三角形测高：先作垂线把斜线段放进直角三角形，遇 $53^\\circ$ 互余转 $37^\\circ$，遇 $45^\\circ$ 用两直角边相等列方程。"
  },
  "24": {
    "answer": "（1）$k=-\\dfrac{3}{4}$，$m=-12$；（2）$-4\\le x<0$ 或 $x\\ge 4$；（3）点 $C$ 的坐标为 $(0,4)$ 或 $(0,-4)$",
    "knowledge": [
      {
        "name": "正比例函数与反比例函数交点的对称性",
        "content": "正比例函数 $y=kx$ 与反比例函数 $y=\\dfrac{m}{x}$ 的图象都关于原点中心对称，它们的两个交点 $A$、$B$ 也关于原点对称，即横、纵坐标都互为相反数。"
      },
      {
        "name": "用函数图象解不等式",
        "content": "解 $kx-\\dfrac{m}{x}\\le0$ 就是找 $kx\\le\\dfrac{m}{x}$，即直线在双曲线下方或重合时对应的 $x$ 取值范围。要以两个交点的横坐标和 $y$ 轴（$x\\ne0$）为分界线分区间查看。"
      }
    ],
    "keys": [
      {
        "q": "正比例函数 $y=kx$ 的图象与反比例函数 $y=\\frac{m}{x}$ 的图象交于 $A$，$B$ 两点",
        "m": "点 $A$ 同时在两个函数图象上；且点 $B$ 与点 $A$ 关于原点对称。",
        "at": [
          [
            1,
            "$\\because$ 点 $A(-4,3)$ 在正比例函数 $y=kx$ 与反比例函数 $y=\\dfrac{m}{x}$ 的图象上"
          ],
          [
            2,
            "$\\because$ 正比例函数与反比例函数的图象都关于原点对称"
          ]
        ]
      },
      {
        "q": "$A(-4, 3)$",
        "m": "代入两式求出 $k$ 和 $m$，并由对称性得出 $B(4,-3)$。",
        "at": [
          [
            1,
            "把 $x=-4$，$y=3$ 代入 $y=kx$"
          ],
          [
            2,
            "$\\therefore$ 另一个交点为 $B(4,-3)$"
          ]
        ]
      },
      {
        "q": "不等式 $kx-\\frac{m}{x}\\le 0$",
        "m": "移项得 $kx\\le\\dfrac{m}{x}$，即看直线的纵坐标小于或等于双曲线的纵坐标的区域，切记 $x\\ne0$。",
        "at": [
          [
            2,
            "不等式 $kx-\\dfrac{m}{x}\\le0$ 即 $kx\\le\\dfrac{m}{x}$"
          ]
        ]
      },
      {
        "q": "点 $C$ 在 $y$ 轴上",
        "m": "点 $C$ 可能在 $y$ 轴正半轴，也可能在 $y$ 轴负半轴，有两个答案，不要漏解。",
        "at": [
          [
            3,
            "$\\because$ 点 $C$ 在 $y$ 轴上，可能在正半轴也可能在负半轴"
          ]
        ]
      },
      {
        "q": "$\\triangle ABC$ 的面积为 $16$",
        "m": "用 $OC$ 把 $\\triangle ABC$ 分成 $\\triangle AOC$ 和 $\\triangle BOC$，列出关于 $OC$ 的方程。",
        "at": [
          [
            3,
            "$\\because S_{\\triangle ABC}=16$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求点 $C$ 的坐标",
        "m": "求出 $OC=4$ 后写出正、负半轴上两个点的坐标。"
      }
    ],
    "idea": "第（1）问把点 $A$ 代入两解析式求 $k$、$m$；第（2）问由对称性得 $B(4,-3)$，以 $x=-4$、$x=0$、$x=4$ 分区观察直线不高于双曲线的范围；第（3）问用 $OC$ 分割 $\\triangle ABC$ 求出 $OC=4$，分正、负半轴写两点坐标。",
    "steps": [
      {
        "title": "（1）把点 $A(-4,3)$ 分别代入两函数求 $k$、$m$",
        "work": [
          "$\\because$ 点 $A(-4,3)$ 在正比例函数 $y=kx$ 与反比例函数 $y=\\dfrac{m}{x}$ 的图象上",
          "把 $x=-4$，$y=3$ 代入 $y=kx$，得 $3=-4k$",
          "$k=-\\dfrac{3}{4}$（两边都除以 $-4$）",
          "把 $x=-4$，$y=3$ 代入 $y=\\dfrac{m}{x}$，得 $3=\\dfrac{m}{-4}$",
          "$m=-12$（两边都乘 $-4$）"
        ],
        "why": "两个解析式各只有一个未知系数，代入一个交点就足够全部求出。"
      },
      {
        "title": "（2）看图象写出不等式的解集",
        "work": [
          "$\\because$ 正比例函数与反比例函数的图象都关于原点对称，$A(-4,3)$",
          "$\\therefore$ 另一个交点为 $B(4,-3)$",
          "不等式 $kx-\\dfrac{m}{x}\\le0$ 即 $kx\\le\\dfrac{m}{x}$，表示在相同 $x$ 值下，直线 $y=kx$（第一幅图中蓝色实线）在双曲线 $y=\\dfrac{m}{x}$ 的下方或与双曲线相交",
          "过 $A$、$B$ 作竖直线 $x=-4$ 和 $x=4$（第一幅图中红色虚线），与 $y$ 轴（$x=0$）一起把横轴分成四段：",
          "当 $x<-4$ 时，直线在双曲线上方；当 $-4\\le x<0$ 时，直线在双曲线下方或在点 $A$ 相交",
          "当 $0<x<4$ 时，直线在双曲线上方；当 $x\\ge4$ 时，直线在双曲线下方或在点 $B$ 相交",
          "$\\therefore$ 不等式 $kx-\\dfrac{m}{x}\\le0$ 的解集为 $-4\\le x<0$ 或 $x\\ge4$"
        ],
        "why": "分母 $x$ 不能为 $0$，所以 $y$ 轴也是分界线，必须在 $-4\\le x<0$ 这里写严格小于 $0$。"
      },
      {
        "title": "（3）用 $OC$ 分割面积，分两种情况求点 $C$ 坐标",
        "work": [
          "线段 $AB$ 经过原点 $O$，线段 $OC$ 把 $\\triangle ABC$ 分成 $\\triangle AOC$ 和 $\\triangle BOC$",
          "点 $A(-4,3)$ 到 $y$ 轴的距离为 $|-4|=4$，点 $B(4,-3)$ 到 $y$ 轴的距离为 $|4|=4$（第二幅图中绿色虚线）",
          "$S_{\\triangle AOC}=\\dfrac{1}{2}\\times OC\\times4=2OC$",
          "$S_{\\triangle BOC}=\\dfrac{1}{2}\\times OC\\times4=2OC$",
          "$\\therefore S_{\\triangle ABC}=S_{\\triangle AOC}+S_{\\triangle BOC}=2OC+2OC=4OC$",
          "$\\because S_{\\triangle ABC}=16$",
          "$\\therefore 4OC=16$",
          "$OC=4$（两边都除以 $4$）",
          "$\\because$ 点 $C$ 在 $y$ 轴上，可能在正半轴也可能在负半轴",
          "第二幅图中，红色点为 $C_1(0,4)$，蓝色点为 $C_2(0,-4)$",
          "$\\therefore$ 点 $C$ 的坐标为 $(0,4)$ 或 $(0,-4)$"
        ],
        "why": "题干只说点 $C$ 在 $y$ 轴上，没有限制在正半轴，虽然原题图把点 $C$ 画在了 $x$ 轴上方，但负半轴上的 $(0,-4)$ 同样围出面积为 $16$ 的三角形。"
      }
    ],
    "crux": 2,
    "end": [
      3,
      "$\\therefore$ 点 $C$ 的坐标为 $(0,4)$ 或 $(0,-4)$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 331.22\"><polygon points=\"105.56,301.39 210,301.39 210,29.83 105.56,29.83\" fill=\"#16a34a\" fill-opacity=\"0.13\" stroke=\"none\"/><polygon points=\"314.44,301.39 387.56,301.39 387.56,29.83 314.44,29.83\" fill=\"#16a34a\" fill-opacity=\"0.13\" stroke=\"none\"/><line x1=\"22\" y1=\"165.61\" x2=\"398\" y2=\"165.61\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"210\" y1=\"309.22\" x2=\"210\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M398,165.61 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M210,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><line x1=\"105.56\" y1=\"301.39\" x2=\"105.56\" y2=\"29.83\" stroke=\"#e11d48\" stroke-width=\"1.7\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"314.44\" y1=\"301.39\" x2=\"314.44\" y2=\"29.83\" stroke=\"#e11d48\" stroke-width=\"1.7\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"32.44,119.53 33.19,119.34 33.93,119.14 34.67,118.95 35.41,118.75 36.16,118.55 36.9,118.35 37.64,118.14 38.38,117.94 39.13,117.73 39.87,117.52 40.61,117.31 41.35,117.1 42.1,116.88 42.84,116.67 43.58,116.45 44.33,116.23 45.07,116.01 45.81,115.78 46.55,115.56 47.3,115.33 48.04,115.1 48.78,114.86 49.52,114.63 50.27,114.39 51.01,114.15 51.75,113.91 52.49,113.67 53.24,113.42 53.98,113.17 54.72,112.92 55.46,112.67 56.21,112.41 56.95,112.16 57.69,111.89 58.43,111.63 59.18,111.37 59.92,111.1 60.66,110.83 61.4,110.55 62.15,110.28 62.89,110 63.63,109.71 64.37,109.43 65.12,109.14 65.86,108.85 66.6,108.56 67.34,108.26 68.09,107.96 68.83,107.66 69.57,107.35 70.31,107.04 71.06,106.73 71.8,106.41 72.54,106.09 73.28,105.77 74.03,105.44 74.77,105.11 75.51,104.78 76.25,104.44 77,104.1 77.74,103.75 78.48,103.4 79.22,103.05 79.97,102.69 80.71,102.33 81.45,101.97 82.19,101.6 82.94,101.22 83.68,100.84 84.42,100.46 85.16,100.07 85.91,99.68 86.65,99.28 87.39,98.88 88.13,98.48 88.88,98.06 89.62,97.65 90.36,97.23 91.1,96.8 91.85,96.37 92.59,95.93 93.33,95.48 94.07,95.04 94.82,94.58 95.56,94.12 96.3,93.65 97.04,93.18 97.79,92.7 98.53,92.21 99.27,91.72 100.02,91.22 100.76,90.72 101.5,90.21 102.24,89.69 102.99,89.16 103.73,88.63 104.47,88.08 105.21,87.53 105.96,86.98 106.7,86.41 107.44,85.84 108.18,85.26 108.93,84.67 109.67,84.07 110.41,83.46 111.15,82.84 111.9,82.22 112.64,81.58 113.38,80.93 114.12,80.28 114.87,79.61 115.61,78.94 116.35,78.25 117.09,77.55 117.84,76.84 118.58,76.12 119.32,75.39 120.06,74.64 120.81,73.88 121.55,73.11 122.29,72.33 123.03,71.53 123.78,70.72 124.52,69.9 125.26,69.06 126,68.21 126.75,67.34 127.49,66.45 128.23,65.55 128.97,64.64 129.72,63.7 130.46,62.75 131.2,61.78 131.94,60.8 132.69,59.79 133.43,58.76 134.17,57.72 134.91,56.65 135.66,55.56 136.4,54.45 137.14,53.32 137.88,52.16 138.63,50.98 139.37,49.78 140.11,48.55 140.85,47.29 141.6,46 142.34,44.69 143.08,43.35 143.82,41.98 144.57,40.57 145.31,39.14 146.05,37.67 146.79,36.17 147.54,34.63 148.28,33.05 149.02,31.44 149.76,29.79 150.51,28.09 151.25,26.35\" stroke=\"#1f2937\" stroke-width=\"1.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"268.75,304.87 269.49,303.13 270.24,301.44 270.98,299.78 271.72,298.17 272.46,296.59 273.21,295.05 273.95,293.55 274.69,292.08 275.43,290.65 276.18,289.24 276.92,287.87 277.66,286.53 278.4,285.22 279.15,283.93 279.89,282.68 280.63,281.45 281.37,280.24 282.12,279.06 282.86,277.9 283.6,276.77 284.34,275.66 285.09,274.57 285.83,273.51 286.57,272.46 287.31,271.43 288.06,270.43 288.8,269.44 289.54,268.47 290.28,267.52 291.03,266.58 291.77,265.67 292.51,264.77 293.25,263.88 294,263.01 294.74,262.16 295.48,261.32 296.22,260.5 296.97,259.69 297.71,258.89 298.45,258.11 299.19,257.34 299.94,256.58 300.68,255.84 301.42,255.1 302.16,254.38 302.91,253.67 303.65,252.97 304.39,252.29 305.13,251.61 305.88,250.94 306.62,250.29 307.36,249.64 308.1,249.01 308.85,248.38 309.59,247.76 310.33,247.16 311.07,246.56 311.82,245.97 312.56,245.38 313.3,244.81 314.04,244.25 314.79,243.69 315.53,243.14 316.27,242.6 317.01,242.06 317.76,241.54 318.5,241.02 319.24,240.5 319.98,240 320.73,239.5 321.47,239.01 322.21,238.52 322.96,238.04 323.7,237.57 324.44,237.1 325.18,236.64 325.93,236.19 326.67,235.74 327.41,235.29 328.15,234.86 328.9,234.42 329.64,234 330.38,233.57 331.12,233.16 331.87,232.75 332.61,232.34 333.35,231.94 334.09,231.54 334.84,231.15 335.58,230.76 336.32,230.38 337.06,230 337.81,229.63 338.55,229.26 339.29,228.89 340.03,228.53 340.78,228.17 341.52,227.82 342.26,227.47 343,227.12 343.75,226.78 344.49,226.45 345.23,226.11 345.97,225.78 346.72,225.45 347.46,225.13 348.2,224.81 348.94,224.49 349.69,224.18 350.43,223.87 351.17,223.57 351.91,223.26 352.66,222.96 353.4,222.67 354.14,222.37 354.88,222.08 355.63,221.79 356.37,221.51 357.11,221.23 357.85,220.95 358.6,220.67 359.34,220.4 360.08,220.12 360.82,219.86 361.57,219.59 362.31,219.33 363.05,219.07 363.79,218.81 364.54,218.55 365.28,218.3 366.02,218.05 366.76,217.8 367.51,217.55 368.25,217.31 368.99,217.07 369.73,216.83 370.48,216.59 371.22,216.36 371.96,216.13 372.7,215.9 373.45,215.67 374.19,215.44 374.93,215.22 375.68,214.99 376.42,214.77 377.16,214.56 377.9,214.34 378.65,214.12 379.39,213.91 380.13,213.7 380.87,213.49 381.62,213.28 382.36,213.08 383.1,212.88 383.84,212.67 384.59,212.47 385.33,212.27 386.07,212.08 386.81,211.88 387.56,211.69\" stroke=\"#1f2937\" stroke-width=\"1.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"32.44\" y1=\"32.44\" x2=\"387.56\" y2=\"298.78\" stroke=\"#2563eb\" stroke-width=\"1.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"394\" y=\"183.61\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"218\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"195\" y=\"180.61\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><circle cx=\"105.56\" cy=\"87.28\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"41.56\" y=\"81.28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13.5\" fill=\"#e11d48\">A(-4, 3)</text><circle cx=\"314.44\" cy=\"243.94\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"286.00\" y=\"258.00\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13.5\" fill=\"#e11d48\" text-anchor=\"end\">B(4, -3)</text><text x=\"91.98\" y=\"180.76\" font-family=\"sans-serif\" font-size=\"12.5\" fill=\"#e11d48\" text-anchor=\"middle\">-4</text><text x=\"326.19\" y=\"150.47\" font-family=\"sans-serif\" font-size=\"12.5\" fill=\"#e11d48\" text-anchor=\"middle\">4</text><text x=\"157.78\" y=\"277.89\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"12.5\" fill=\"#16a34a\" text-anchor=\"middle\">-4≤x&lt;0</text><text x=\"351.00\" y=\"49.42\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"12.5\" fill=\"#16a34a\" text-anchor=\"middle\">x≥4</text></svg>",
        "caption": "第（2）问：以 $x=-4$、$x=0$、$x=4$ 分区观察直线不高于双曲线的范围",
        "legend": [
          {
            "color": "#2563eb",
            "style": "solid",
            "label": "正比例函数直线 $y=-\\dfrac{3}{4}x$"
          },
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "分界线 $x=-4$ 和 $x=4$，交点 $A(-4,3)$、$B(4,-3)$"
          },
          {
            "color": "#16a34a",
            "style": "fill",
            "label": "直线在双曲线下方（含交点）的解集区域：$-4\\le x<0$ 或 $x\\ge4$"
          }
        ]
      },
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 359.35\"><polygon points=\"88.71,88.71 331.29,270.65 210,58.39\" fill=\"#e11d48\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"88.71,88.71 331.29,270.65 210,300.97\" fill=\"#2563eb\" fill-opacity=\"0.12\" stroke=\"none\"/><line x1=\"22\" y1=\"179.68\" x2=\"398\" y2=\"179.68\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"210\" y1=\"337.35\" x2=\"210\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M398,179.68 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M210,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"34.13,116.94 34.78,116.71 35.44,116.47 36.09,116.23 36.74,115.99 37.4,115.75 38.05,115.51 38.71,115.26 39.36,115.02 40.01,114.77 40.67,114.52 41.32,114.27 41.98,114.01 42.63,113.76 43.28,113.5 43.94,113.24 44.59,112.97 45.24,112.71 45.9,112.44 46.55,112.17 47.21,111.9 47.86,111.63 48.51,111.35 49.17,111.08 49.82,110.8 50.47,110.51 51.13,110.23 51.78,109.94 52.44,109.65 53.09,109.36 53.74,109.07 54.4,108.77 55.05,108.47 55.71,108.17 56.36,107.86 57.01,107.56 57.67,107.25 58.32,106.94 58.97,106.62 59.63,106.3 60.28,105.98 60.94,105.66 61.59,105.33 62.24,105 62.9,104.67 63.55,104.34 64.21,104 64.86,103.66 65.51,103.31 66.17,102.97 66.82,102.62 67.47,102.26 68.13,101.91 68.78,101.55 69.44,101.18 70.09,100.82 70.74,100.45 71.4,100.07 72.05,99.69 72.71,99.31 73.36,98.93 74.01,98.54 74.67,98.15 75.32,97.75 75.97,97.35 76.63,96.95 77.28,96.54 77.94,96.13 78.59,95.72 79.24,95.3 79.9,94.87 80.55,94.44 81.2,94.01 81.86,93.57 82.51,93.13 83.17,92.69 83.82,92.23 84.47,91.78 85.13,91.32 85.78,90.85 86.44,90.38 87.09,89.91 87.74,89.43 88.4,88.94 89.05,88.45 89.7,87.96 90.36,87.46 91.01,86.95 91.67,86.44 92.32,85.92 92.97,85.4 93.63,84.87 94.28,84.33 94.94,83.79 95.59,83.24 96.24,82.69 96.9,82.12 97.55,81.56 98.2,80.98 98.86,80.4 99.51,79.82 100.17,79.22 100.82,78.62 101.47,78.01 102.13,77.39 102.78,76.77 103.44,76.14 104.09,75.5 104.74,74.85 105.4,74.2 106.05,73.53 106.7,72.86 107.36,72.18 108.01,71.49 108.67,70.8 109.32,70.09 109.97,69.37 110.63,68.65 111.28,67.91 111.93,67.17 112.59,66.41 113.24,65.64 113.9,64.87 114.55,64.08 115.2,63.29 115.86,62.48 116.51,61.66 117.17,60.83 117.82,59.98 118.47,59.13 119.13,58.26 119.78,57.38 120.43,56.49 121.09,55.58 121.74,54.66 122.4,53.73 123.05,52.78 123.7,51.82 124.36,50.85 125.01,49.85 125.67,48.85 126.32,47.83 126.97,46.79 127.63,45.73 128.28,44.66 128.93,43.57 129.59,42.46 130.24,41.34 130.9,40.2 131.55,39.03 132.2,37.85 132.86,36.65 133.51,35.43 134.17,34.18 134.82,32.92 135.47,31.63 136.13,30.32 136.78,28.99 137.43,27.63 138.09,26.25 138.74,24.84\" stroke=\"#1f2937\" stroke-width=\"1.4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"281.26,334.52 281.91,333.11 282.57,331.73 283.22,330.37 283.87,329.03 284.53,327.72 285.18,326.44 285.83,325.17 286.49,323.93 287.14,322.7 287.8,321.5 288.45,320.32 289.1,319.16 289.76,318.01 290.41,316.89 291.07,315.78 291.72,314.69 292.37,313.62 293.03,312.57 293.68,311.53 294.33,310.51 294.99,309.5 295.64,308.51 296.3,307.53 296.95,306.57 297.6,305.63 298.26,304.69 298.91,303.77 299.57,302.87 300.22,301.97 300.87,301.09 301.53,300.23 302.18,299.37 302.83,298.53 303.49,297.7 304.14,296.88 304.8,296.07 305.45,295.27 306.1,294.49 306.76,293.71 307.41,292.94 308.07,292.19 308.72,291.44 309.37,290.71 310.03,289.98 310.68,289.27 311.33,288.56 311.99,287.86 312.64,287.17 313.3,286.49 313.95,285.82 314.6,285.16 315.26,284.5 315.91,283.85 316.56,283.22 317.22,282.58 317.87,281.96 318.53,281.34 319.18,280.74 319.83,280.13 320.49,279.54 321.14,278.95 321.8,278.37 322.45,277.8 323.1,277.23 323.76,276.67 324.41,276.11 325.06,275.57 325.72,275.03 326.37,274.49 327.03,273.96 327.68,273.44 328.33,272.92 328.99,272.41 329.64,271.9 330.3,271.4 330.95,270.9 331.6,270.41 332.26,269.93 332.91,269.45 333.56,268.97 334.22,268.5 334.87,268.04 335.53,267.58 336.18,267.12 336.83,266.67 337.49,266.22 338.14,265.78 338.8,265.34 339.45,264.91 340.1,264.48 340.76,264.06 341.41,263.64 342.06,263.22 342.72,262.81 343.37,262.4 344.03,262 344.68,261.6 345.33,261.21 345.99,260.81 346.64,260.43 347.29,260.04 347.95,259.66 348.6,259.28 349.26,258.91 349.91,258.54 350.56,258.17 351.22,257.81 351.87,257.45 352.53,257.09 353.18,256.74 353.83,256.39 354.49,256.04 355.14,255.7 355.79,255.36 356.45,255.02 357.1,254.68 357.76,254.35 358.41,254.02 359.06,253.7 359.72,253.37 360.37,253.05 361.03,252.73 361.68,252.42 362.33,252.11 362.99,251.8 363.64,251.49 364.29,251.19 364.95,250.89 365.6,250.59 366.26,250.29 366.91,249.99 367.56,249.7 368.22,249.41 368.87,249.13 369.53,248.84 370.18,248.56 370.83,248.28 371.49,248 372.14,247.73 372.79,247.45 373.45,247.18 374.1,246.91 374.76,246.65 375.41,246.38 376.06,246.12 376.72,245.86 377.37,245.6 378.02,245.34 378.68,245.09 379.33,244.84 379.99,244.59 380.64,244.34 381.29,244.09 381.95,243.85 382.6,243.6 383.26,243.36 383.91,243.12 384.56,242.88 385.22,242.65 385.87,242.41\" stroke=\"#1f2937\" stroke-width=\"1.4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"88.71\" y1=\"88.71\" x2=\"331.29\" y2=\"270.65\" stroke=\"#1f2937\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"88.71\" y1=\"88.71\" x2=\"210\" y2=\"58.39\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"331.29\" y1=\"270.65\" x2=\"210\" y2=\"58.39\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"88.71\" y1=\"88.71\" x2=\"210\" y2=\"300.97\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"331.29\" y1=\"270.65\" x2=\"210\" y2=\"300.97\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"88.71\" y1=\"88.71\" x2=\"210\" y2=\"88.71\" stroke=\"#16a34a\" stroke-width=\"1.4\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"331.29\" y1=\"270.65\" x2=\"210\" y2=\"270.65\" stroke=\"#16a34a\" stroke-width=\"1.4\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"394\" y=\"197.68\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"218\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"195\" y=\"194.68\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><polyline points=\"203,88.71 203,95.71 210,95.71\" stroke=\"#16a34a\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"217,270.65 217,263.65 210,263.65\" stroke=\"#16a34a\" stroke-width=\"1.3\" fill=\"none\"/><circle cx=\"88.71\" cy=\"88.71\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"30.71\" y=\"80.71\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13.5\" fill=\"#1f2937\">A(-4, 3)</text><circle cx=\"331.29\" cy=\"270.65\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"339.29\" y=\"286.65\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13.5\" fill=\"#1f2937\">B(4, -3)</text><circle cx=\"210\" cy=\"58.39\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"218.00\" y=\"54.39\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13.5\" fill=\"#e11d48\" text-anchor=\"start\">C<tspan font-size=\"11\" dy=\"3\">1</tspan><tspan dy=\"-3\">&#8203;</tspan>(0, 4)</text><circle cx=\"210\" cy=\"300.97\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"202.00\" y=\"312.97\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"13.5\" fill=\"#2563eb\" text-anchor=\"end\">C<tspan font-size=\"11\" dy=\"3\">2</tspan><tspan dy=\"-3\">&#8203;</tspan>(0, -4)</text><text x=\"149.35\" y=\"103.26\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#16a34a\" text-anchor=\"middle\">4</text><text x=\"270.65\" y=\"253.06\" font-family=\"sans-serif\" font-size=\"13\" fill=\"#16a34a\" text-anchor=\"middle\">4</text></svg>",
        "caption": "第（3）问：点 $C$ 在 $y$ 轴上的两个位置 $C_1(0,4)$ 和 $C_2(0,-4)$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "点 $C$ 在 $y$ 轴正半轴时的 $\\triangle ABC_1$，$C_1(0,4)$"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "点 $C$ 在 $y$ 轴负半轴时的 $\\triangle ABC_2$，$C_2(0,-4)$"
          },
          {
            "color": "#16a34a",
            "style": "dash",
            "label": "点 $A$、$B$ 到 $y$ 轴的距离，都是 $4$"
          }
        ]
      }
    ],
    "pitfalls": [
      "第（2）问忘记 $x$ 不能等于 $0$，写成 $-4\\le x\\le 0$，或者把两段范围错用“且”连接。",
      "第（3）问只看原图把点 $C$ 留在正半轴，漏掉了负半轴上的 $(0,-4)$。"
    ],
    "summary": "正反比例综合题：交点关于原点对称；解不等式以两交点和 $y$ 轴分区；坐标轴上的动点求面积一定别漏正负两个方向。"
  },
  "25": {
    "answer": "【问题情境】$DE=\\sqrt{3}AG$（或 $ED=\\sqrt{3}AG$）；【变式探究】$BG=6\\sqrt{3}-4$；【拓展应用】$\\dfrac{EG}{EF}=\\dfrac{3}{8}$",
    "knowledge": [
      {
        "name": "“一线三垂直”与“一线三等角”相似模型",
        "content": "一条直线上有三个相等的角（三个直角或三个等角 $\\alpha$）时，利用三角形外角或平角与三角形内角和，可以推得另一对角相等，从而证明直线两侧的两个三角形相似。"
      },
      {
        "name": "矩形与平行四边形的性质",
        "content": "矩形的对边相等且四个角都是直角；平行四边形的对边平行且相等。构造辅助线把斜放的线段或高转化到已知边长上时用。"
      }
    ],
    "keys": [
      {
        "q": "三角板 $EFG$（$\\angle GFE=30^\\circ$）",
        "m": "结合题图中的直角标记 $\\angle GEF=90^\\circ$，得 $\\dfrac{EG}{EF}=\\tan 30^\\circ=\\dfrac{\\sqrt{3}}{3}$，即 $EF=\\sqrt{3}EG$。",
        "at": [
          [
            1,
            "$\\because$ 在 $\\mathrm{Rt}\\triangle EFG$ 中，$\\angle GEF=90^\\circ$，$\\angle GFE=30^\\circ$"
          ],
          [
            2,
            "$\\therefore\\dfrac{AE}{FH}=\\dfrac{EG}{EF}=\\dfrac{\\sqrt{3}}{3}$"
          ]
        ]
      },
      {
        "q": "顶点 $E$、$F$、$G$ 分别落在 $AD$、$CD$、$AB$ 上",
        "m": "图 1 中直线 $AD$ 上有 $\\angle A=\\angle GEF=\\angle D=90^\\circ$，直接构成“一线三垂直”相似。",
        "at": [
          [
            1,
            "$\\therefore\\triangle AEG\\sim\\triangle DFE$"
          ]
        ]
      },
      {
        "q": "$GA=4$，$AE=6$",
        "m": "图 2 中先用 $AE=6$ 求出 $AB=FH=6\\sqrt{3}$，再减去 $GA=4$ 得 $BG$。",
        "at": [
          [
            2,
            "代入 $AE=6$"
          ],
          [
            2,
            "$\\therefore BG=AB-GA=6\\sqrt{3}-4$"
          ]
        ]
      },
      {
        "q": "$\\frac{AB}{AD}=\\frac{4}{5}$，$\\frac{AE}{AD}=\\frac{3}{10}$",
        "m": "设 $AD=10t$（$t>0$），就能把 $AB$ 表示成 $8t$、$AE$ 表示成 $3t$，比值 $\\dfrac{AE}{AB}$ 立刻算出。",
        "at": [
          [
            4,
            "设 $AD=10t$（$t>0$），则 $AB=\\dfrac{4}{5}\\times10t=8t$，$AE=\\dfrac{3}{10}\\times10t=3t$"
          ]
        ]
      },
      {
        "q": "$\\angle FEG=\\angle BAD$",
        "m": "与图 2 的 $90^\\circ$ 对应，在射线 $AD$ 上再造第三个等于 $\\angle BAD$ 的角 $\\angle FHE$，就从“一线三垂直”升级为“一线三等角”。",
        "at": [
          [
            3,
            "在射线 $AD$ 上点 $E$ 的右侧取点 $H$，使 $\\angle FHE=\\angle BAD$"
          ]
        ]
      },
      {
        "goal": true,
        "q": "求出 $\\frac{EG}{EF}$ 的值",
        "m": "先由相似得出 $\\dfrac{EG}{EF}=\\dfrac{AE}{FH}$，再证 $FH=AB$，代入边长比计算。"
      }
    ],
    "idea": "三问一脉相承：【问题情境】直接用“一线三垂直”证 $\\triangle AEG\\sim\\triangle DFE$；【变式探究】作 $FH\\perp AD$ 补出第三个直角，把 $FH$ 转化为 $AB$；【拓展应用】仿照上一问，在射线 $AD$ 上造 $\\angle FHE=\\angle BAD$ 构成“一线三等角”证 $\\triangle AEG\\sim\\triangle HFE$，再作 $FK\\parallel AB$ 证 $FH=FK=AB$。",
    "steps": [
      {
        "title": "【问题情境】由“一线三垂直”得出 $ED$ 与 $AG$ 的关系",
        "work": [
          "$\\because$ 四边形 $ABCD$ 是矩形，$\\therefore\\angle A=\\angle D=90^\\circ$",
          "$\\because$ 在 $\\mathrm{Rt}\\triangle EFG$ 中，$\\angle GEF=90^\\circ$，$\\angle GFE=30^\\circ$",
          "$\\therefore\\dfrac{EG}{EF}=\\tan 30^\\circ=\\dfrac{\\sqrt{3}}{3}$（锐角正切的定义）",
          "$\\because\\angle AEG+\\angle DEF=180^\\circ-\\angle GEF=90^\\circ$，$\\angle AEG+\\angle AGE=90^\\circ$",
          "$\\therefore\\angle AGE=\\angle DEF$（同角的余角相等）",
          "$\\therefore\\triangle AEG\\sim\\triangle DFE$（两角分别相等的两个三角形相似）",
          "$\\therefore\\dfrac{AG}{DE}=\\dfrac{EG}{EF}=\\dfrac{\\sqrt{3}}{3}$（相似三角形的对应边成比例）",
          "$\\therefore DE=\\sqrt{3}AG$（交叉相乘并整理，也可写成 $ED=\\sqrt{3}AG$）"
        ],
        "why": "填空不用写证明，但把相似比理清才能看清后面两问的变形方向。"
      },
      {
        "title": "【变式探究】作 $FH\\perp AD$，由相似求出 $AB$ 和 $BG$",
        "work": [
          "过点 $F$ 作 $FH\\perp AD$ 于点 $H$（第一幅图中红色虚线）",
          "$\\because$ 四边形 $ABCD$ 是矩形，$\\therefore\\angle A=\\angle B=90^\\circ$，$BC\\parallel AD$",
          "$\\because FH\\perp AD$，$\\therefore\\angle FHE=\\angle FHA=90^\\circ$（垂直的定义）",
          "$\\therefore$ 四边形 $ABFH$ 是矩形（有三个角是直角的四边形是矩形），$AB=FH$（矩形的对边相等）",
          "$\\because\\angle GEF=90^\\circ$，$\\therefore\\angle AEG+\\angle FEH=180^\\circ-90^\\circ=90^\\circ$",
          "$\\because\\angle A=90^\\circ$，$\\therefore\\angle AEG+\\angle AGE=90^\\circ$",
          "$\\therefore\\angle AGE=\\angle FEH$（同角的余角相等）",
          "$\\because\\angle A=\\angle FHE=90^\\circ$",
          "$\\therefore\\triangle AEG\\sim\\triangle HFE$（两角分别相等的两个三角形相似，第一幅图中橙色与蓝色三角形）",
          "$\\therefore\\dfrac{AE}{FH}=\\dfrac{EG}{EF}=\\dfrac{\\sqrt{3}}{3}$（相似三角形的对应边成比例）",
          "$\\dfrac{6}{FH}=\\dfrac{\\sqrt{3}}{3}$（代入 $AE=6$）",
          "$\\sqrt{3}FH=18$（交叉相乘）",
          "$FH=\\dfrac{18}{\\sqrt{3}}=\\dfrac{18\\sqrt{3}}{3}=6\\sqrt{3}$（分子分母都乘 $\\sqrt{3}$ 化简）",
          "$\\therefore AB=FH=6\\sqrt{3}$",
          "$\\therefore BG=AB-GA=6\\sqrt{3}-4$"
        ],
        "why": "点 $F$ 从 $CD$ 移到了 $BC$，右边的直角没了，过 $F$ 向 $AD$ 作垂线，就把图 2 还原成了图 1 的“一线三垂直”。"
      },
      {
        "title": "【拓展应用】构造“一线三等角”，证明 $\\triangle AEG\\sim\\triangle HFE$",
        "work": [
          "在射线 $AD$ 上点 $E$ 的右侧取点 $H$，使 $\\angle FHE=\\angle BAD$，连接 $FH$（第二幅图中红色虚线）",
          "$\\because\\angle GED$ 是 $\\triangle AEG$ 的外角",
          "$\\therefore\\angle GED=\\angle BAD+\\angle AGE$（三角形的外角等于与它不相邻的两个内角的和）",
          "又 $\\angle GED=\\angle FEG+\\angle FED$，且 $\\angle FEG=\\angle BAD$",
          "$\\therefore\\angle AGE=\\angle FED$（等量代换；又点 $H$ 在射线 $ED$ 上，即 $\\angle AGE=\\angle FEH$）",
          "$\\because\\angle A=\\angle FHE$（所作相等角，第二幅图中红色角弧）",
          "$\\therefore\\triangle AEG\\sim\\triangle HFE$（两角分别相等的两个三角形相似，第二幅图中橙色与绿色三角形）",
          "$\\therefore\\dfrac{EG}{EF}=\\dfrac{AE}{FH}$（相似三角形的对应边成比例）"
        ],
        "why": "图 2 中三个角都是 $90^\\circ$，图 3 变成了 $\\angle BAD=\\angle FEG$，所以在射线 $AD$ 上补出第三个等角 $\\angle FHE=\\angle BAD$，就能照搬上一问证相似。"
      },
      {
        "title": "【拓展应用】作 $FK\\parallel AB$ 证 $FH=AB$，求出 $\\dfrac{EG}{EF}$",
        "work": [
          "过点 $F$ 作 $FK\\parallel AB$，交线段 $AD$ 于点 $K$（第二幅图中蓝色虚线）",
          "$\\because$ 四边形 $ABCD$ 是平行四边形，$\\therefore BC\\parallel AD$",
          "$\\because FK\\parallel AB$，$BF\\parallel AK$",
          "$\\therefore$ 四边形 $ABFK$ 是平行四边形（两组对边分别平行的四边形是平行四边形）",
          "$\\therefore FK=AB$（平行四边形的对边相等）",
          "$\\because FK\\parallel AB$，$\\therefore\\angle FKD=\\angle BAD$（两直线平行，同位角相等）",
          "当 $\\angle BAD<90^\\circ$（第二幅图情形）时，点 $H$ 在射线 $KD$ 上，$\\angle FKH=\\angle FKD=\\angle BAD=\\angle FHE=\\angle FHK$",
          "$\\therefore FH=FK=AB$（等角对等边，图中红、蓝单刻度边；若 $\\angle BAD=90^\\circ$ 则 $H$ 与 $K$ 重合，若 $\\angle BAD>90^\\circ$ 则点 $H$ 在 $E$、$K$ 之间且 $\\angle FHK=\\angle FKH=180^\\circ-\\angle BAD$，同样有 $FH=FK=AB$）",
          "设 $AD=10t$（$t>0$），则 $AB=\\dfrac{4}{5}\\times10t=8t$，$AE=\\dfrac{3}{10}\\times10t=3t$",
          "$\\therefore\\dfrac{EG}{EF}=\\dfrac{AE}{FH}=\\dfrac{AE}{AB}=\\dfrac{3t}{8t}=\\dfrac{3}{8}$"
        ],
        "why": "通过 $FK\\parallel AB$ 把已知边 $AB$ 搬到点 $F$ 旁边，再用等腰三角形 $\\triangle FKH$ 把 $FH$ 换成 $FK$，于是 $FH=AB$。"
      }
    ],
    "crux": 3,
    "end": [
      4,
      "$\\therefore\\dfrac{EG}{EF}=\\dfrac{AE}{FH}=\\dfrac{AE}{AB}=\\dfrac{3t}{8t}=\\dfrac{3}{8}$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 331.91\"><polygon points=\"54.23,275.53 183.14,275.53 54.23,189.59\" fill=\"#f59e0b\" fill-opacity=\"0.22\" stroke=\"none\"/><polygon points=\"332,275.53 332,52.25 183.14,275.53\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><polygon points=\"54.23,275.53 54.23,52.25 365.77,52.25 365.77,275.53\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"183.14,275.53 332,52.25 54.23,189.59\" stroke=\"#1f2937\" stroke-width=\"1.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"332\" y1=\"52.25\" x2=\"332\" y2=\"275.53\" stroke=\"#e11d48\" stroke-width=\"1.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"54.23,266.53 63.23,266.53 63.23,275.53\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"175.65,270.54 180.65,263.05 188.14,268.04\" stroke=\"#1f2937\" stroke-width=\"1.3\" fill=\"none\"/><polyline points=\"332,266.53 323,266.53 323,275.53\" stroke=\"#e11d48\" stroke-width=\"1.3\" fill=\"none\"/><path d=\"M319.8,70.55 A22,22 0 0,1 312.28,62\" stroke=\"#16a34a\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"54.23\" cy=\"275.53\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"39.23\" y=\"289.53\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"54.23\" cy=\"52.25\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"39.23\" y=\"48.25\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"365.77\" cy=\"52.25\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"371.77\" y=\"48.25\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"365.77\" cy=\"275.53\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"371.77\" y=\"289.53\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"54.23\" cy=\"189.59\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"38.23\" y=\"194.59\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><circle cx=\"183.14\" cy=\"275.53\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"178.14\" y=\"293.53\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"332\" cy=\"52.25\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"327\" y=\"44.25\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"332\" cy=\"275.53\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"327\" y=\"293.53\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">H</text><text x=\"40.26\" y=\"232.56\" font-family=\"sans-serif\" font-size=\"13.5\" fill=\"#1f2937\" text-anchor=\"middle\">4</text><text x=\"118.69\" y=\"291.65\" font-family=\"sans-serif\" font-size=\"13.5\" fill=\"#1f2937\" text-anchor=\"middle\">6</text><text x=\"277.68\" y=\"99.35\" font-family=\"sans-serif\" font-size=\"12.5\" fill=\"#16a34a\" text-anchor=\"middle\">30°</text></svg>",
        "caption": "【变式探究】作 $FH\\perp AD$ 还原“一线三垂直”，得 $\\triangle AEG\\sim\\triangle HFE$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "辅助线 $FH\\perp AD$，与矩形边 $AB$ 相等"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\triangle AEG$，与蓝色 $\\triangle HFE$ 相似"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "构造出的 $\\triangle HFE$"
          },
          {
            "color": "#16a34a",
            "style": "mark",
            "label": "$\\angle GFE=30^\\circ$"
          }
        ]
      },
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 313.45\"><polygon points=\"47.05,252.87 128.21,252.87 85.78,165.88\" fill=\"#f59e0b\" fill-opacity=\"0.22\" stroke=\"none\"/><polygon points=\"128.21,252.87 382.13,252.87 294.11,55.17\" fill=\"#16a34a\" fill-opacity=\"0.14\" stroke=\"none\"/><polygon points=\"47.05,252.87 135.07,55.17 405.59,55.17 317.57,252.87\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"317.57\" y1=\"252.87\" x2=\"382.13\" y2=\"252.87\" stroke=\"#e11d48\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"128.21,252.87 294.11,55.17 85.78,165.88\" stroke=\"#1f2937\" stroke-width=\"1.7\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"294.11\" y1=\"55.17\" x2=\"382.13\" y2=\"252.87\" stroke=\"#e11d48\" stroke-width=\"1.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"294.11\" y1=\"55.17\" x2=\"206.08\" y2=\"252.87\" stroke=\"#2563eb\" stroke-width=\"1.9\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M53.56,238.25 A16,16 0 0,1 63.05,252.87\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M121.19,238.49 A16,16 0 0,1 138.49,240.61\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M212.59,238.25 A16,16 0 0,1 222.08,252.87\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M366.13,252.87 A16,16 0 0,1 375.62,238.25\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><line x1=\"254.66\" y1=\"156.05\" x2=\"245.53\" y2=\"151.98\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><line x1=\"342.68\" y1=\"151.98\" x2=\"333.55\" y2=\"156.05\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><circle cx=\"47.05\" cy=\"252.87\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"33.05\" y=\"266.87\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><circle cx=\"135.07\" cy=\"55.17\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"123.07\" y=\"48.17\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><circle cx=\"405.59\" cy=\"55.17\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"411.59\" y=\"49.17\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">C</text><circle cx=\"317.57\" cy=\"252.87\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"313.57\" y=\"270.87\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">D</text><circle cx=\"128.21\" cy=\"252.87\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"124.21\" y=\"270.87\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">E</text><circle cx=\"85.78\" cy=\"165.88\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"69.78\" y=\"169.88\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">G</text><circle cx=\"294.11\" cy=\"55.17\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"290.11\" y=\"47.17\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">F</text><circle cx=\"206.08\" cy=\"252.87\" r=\"2.4\" fill=\"#2563eb\"/><text x=\"201.08\" y=\"270.87\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#2563eb\">K</text><circle cx=\"382.13\" cy=\"252.87\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"386.13\" y=\"268.87\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">H</text></svg>",
        "caption": "【拓展应用】作 $\\angle FHE=\\angle BAD$ 与 $FK\\parallel AB$，构成“一线三等角”与等腰 $\\triangle FKH$",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "辅助线 $FH$ 及延长线 $DH$，红角弧为相等角，红单刻度边为 $FH$"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "辅助线 $FK\\parallel AB$，蓝角弧 $\\angle FKH=\\angle BAD$，蓝单刻度边 $FK=AB$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "$\\triangle AEG$，与绿色 $\\triangle HFE$ 相似"
          },
          {
            "color": "#16a34a",
            "style": "fill",
            "label": "构造出的 $\\triangle HFE$，其中 $FH=FK=AB$"
          }
        ]
      }
    ],
    "pitfalls": [
      "【变式探究】求出 $AB=6\\sqrt{3}$ 就停笔，忘记题目问的是 $BG=AB-GA=6\\sqrt{3}-4$。",
      "【拓展应用】只作 $FK\\parallel AB$ 后，误以为 $\\angle FKE=\\angle BAD$，其实 $\\angle FKD=\\angle BAD$，而 $\\angle FKE=180^\\circ-\\angle BAD$，两者互补不相等。"
    ],
    "summary": "几何探究题后一问往往是前一问的推广：从直角“一线三垂直”推广到一般角“一线三等角”，照着上一问缺什么角就补什么角。"
  },
  "26": {
    "answer": "（1）$C$、$D$、$E$ 三点共线；（2）$O$、$Q$、$M$ 三点共线；（3）$\\angle MOB=\\dfrac{1}{3}\\angle AOB$（证明均见步骤）",
    "knowledge": [
      {
        "name": "在坐标系中证明三点共线",
        "content": "先用其中两个点的坐标求出经过这两点的直线表达式，再把第三个点的横坐标代入这条直线表达式，若算出的纵坐标等于第三个点的纵坐标，则第三点在这条直线上，三点共线。"
      },
      {
        "name": "矩形的对角线性质与等腰三角形性质",
        "content": "矩形的对角线相等且互相平分；等边对等角；三角形的外角等于与它不相邻的两个内角的和。本题用这三条性质把 $\\angle AOB$ 一步步化成 $3\\angle MOB$。"
      }
    ],
    "keys": [
      {
        "q": "先用两点确定一条直线的表达式，再证明第三点在这条直线上",
        "m": "第（1）问和第（2）问都严格按老师给出的这两步思路来证三点共线。",
        "at": [
          [
            1,
            "设直线 $CD$ 的表达式为 $y=kx+b$（$k\\ne0$）"
          ],
          [
            2,
            "设直线 $OM$ 的表达式为 $y=kx$"
          ]
        ]
      },
      {
        "q": "绘制函数 $y=\\frac{1}{x}$ 的图象，图象与已知角的另一边 $OA$ 交于点 $P$",
        "m": "点 $P$ 和点 $R$ 都在第一象限双曲线 $y=\\dfrac{1}{x}$ 上，可设 $P\\left(a,\\dfrac{1}{a}\\right)$、$R\\left(b,\\dfrac{1}{b}\\right)$。",
        "at": [
          [
            2,
            "设 $P\\left(a,\\dfrac{1}{a}\\right)$，$R\\left(b,\\dfrac{1}{b}\\right)$"
          ]
        ]
      },
      {
        "q": "以 $P$ 为圆心、以 $2OP$ 为半径作弧，交函数 $y=\\frac{1}{x}$ 的图象于点 $R$",
        "m": "给出关键线段关系 $PR=2OP$，矩形对角线的一半 $NP=NM=\\dfrac{1}{2}PR$ 就正好等于 $OP$。",
        "at": [
          [
            3,
            "$\\because$ 以 $P$ 为圆心、$2OP$ 为半径作弧交图象于点 $R$，$\\therefore PR=2OP$"
          ]
        ]
      },
      {
        "q": "分别过点 $P$ 和 $R$ 作 $x$ 轴和 $y$ 轴的平行线，两线相交于点 $M$",
        "m": "说明 $PM\\parallel x$ 轴、$RM\\parallel y$ 轴，既确定 $M\\left(b,\\dfrac{1}{a}\\right)$，又与 $PQ$、$RQ$ 围成矩形 $PMRQ$。",
        "at": [
          [
            2,
            "$\\because PM\\parallel x$ 轴，$RM\\parallel y$ 轴"
          ],
          [
            3,
            "$\\because PM\\parallel x$ 轴，$RQ\\parallel x$ 轴，$PQ\\parallel y$ 轴，$RM\\parallel y$ 轴"
          ]
        ]
      },
      {
        "q": "$C(-1, 0)$，$D(0, 2)$，$E(1, 4)$",
        "m": "第（1）问先由 $C$、$D$ 求直线表达式，再代入 $E$ 的横坐标验证。",
        "at": [
          [
            1,
            "把 $C(-1,0)$ 和 $D(0,2)$ 代入"
          ]
        ]
      },
      {
        "goal": true,
        "q": "证明 $\\angle MOB=\\frac{1}{3}\\angle AOB$",
        "m": "取矩形 $PMRQ$ 对角线交点 $N$，用两个等腰三角形 $\\triangle PNM$ 和 $\\triangle OPN$ 导角。"
      }
    ],
    "idea": "第（1）问由 $C$、$D$ 求直线 $y=2x+2$，代入 $E$ 验证；第（2）问设 $P\\left(a,\\dfrac{1}{a}\\right)$、$R\\left(b,\\dfrac{1}{b}\\right)$ 写出 $M$、$Q$ 坐标，求出直线 $OM$ 为 $y=\\dfrac{1}{ab}x$，代入 $Q$ 验证；第（3）问设矩形 $PMRQ$ 对角线交于点 $N$，利用 $OP=NP=NM$ 及 $O$、$Q$、$N$、$M$ 共线两次使用等边对等角与外角定理导角。",
    "steps": [
      {
        "title": "（1）求直线 $CD$ 的表达式，验证点 $E$ 在直线上",
        "work": [
          "设直线 $CD$ 的表达式为 $y=kx+b$（$k\\ne0$）",
          "把 $C(-1,0)$ 和 $D(0,2)$ 代入，得 $-k+b=0$，$b=2$",
          "把 $b=2$ 代入 $-k+b=0$，得 $-k+2=0$，$k=2$",
          "$\\therefore$ 直线 $CD$ 的表达式为 $y=2x+2$",
          "把 $x=1$ 代入 $y=2x+2$，得 $y=2\\times1+2=4$",
          "$\\therefore$ 点 $E(1,4)$ 在直线 $CD$ 上",
          "$\\therefore C$、$D$、$E$ 三点共线"
        ],
        "why": "这一问是给第（2）问做示范，练熟“两点定直线、第三点代入验”的套路。"
      },
      {
        "title": "（2）设 $P$、$R$ 坐标，证明 $O$、$Q$、$M$ 三点共线",
        "work": [
          "$\\because$ 点 $P$、$R$ 都在第一象限的反比例函数 $y=\\dfrac{1}{x}$ 图象上",
          "设 $P\\left(a,\\dfrac{1}{a}\\right)$，$R\\left(b,\\dfrac{1}{b}\\right)$（$a>0$，$b>0$，且图 2 中点 $R$ 在点 $P$ 右下方，故 $a<b$）",
          "$\\because PM\\parallel x$ 轴，$RM\\parallel y$ 轴",
          "$\\therefore$ 点 $M$ 与点 $P$ 纵坐标相同，与点 $R$ 横坐标相同，即 $M\\left(b,\\dfrac{1}{a}\\right)$",
          "$\\because PQ\\parallel y$ 轴，$RQ\\parallel x$ 轴",
          "$\\therefore$ 点 $Q$ 与点 $P$ 横坐标相同，与点 $R$ 纵坐标相同，即 $Q\\left(a,\\dfrac{1}{b}\\right)$",
          "设直线 $OM$ 的表达式为 $y=kx$（$k\\ne0$，因为直线经过原点 $O(0,0)$）",
          "把 $M\\left(b,\\dfrac{1}{a}\\right)$ 代入，得 $\\dfrac{1}{a}=kb$，解得 $k=\\dfrac{1}{ab}$",
          "$\\therefore$ 直线 $OM$ 的表达式为 $y=\\dfrac{1}{ab}x$",
          "把点 $Q$ 的横坐标 $x=a$ 代入 $y=\\dfrac{1}{ab}x$，得 $y=\\dfrac{1}{ab}\\times a=\\dfrac{1}{b}$",
          "$\\therefore$ 点 $Q\\left(a,\\dfrac{1}{b}\\right)$ 在直线 $OM$ 上",
          "$\\therefore O$、$Q$、$M$ 三点共线（图中红色虚线）"
        ],
        "why": "平行于 $x$ 轴的直线上各点纵坐标相等，平行于 $y$ 轴的直线上各点横坐标相等，用参数 $a$、$b$ 就能精确写出 $M$ 和 $Q$ 的坐标。"
      },
      {
        "title": "（3）取矩形 $PMRQ$ 对角线交点 $N$，证明 $OP=NP=NM$",
        "work": [
          "$\\because PM\\parallel x$ 轴，$RQ\\parallel x$ 轴，$PQ\\parallel y$ 轴，$RM\\parallel y$ 轴",
          "$\\therefore PM\\parallel RQ$，$PQ\\parallel RM$，且 $PM\\perp RM$（$x$ 轴与 $y$ 轴互相垂直）",
          "$\\therefore$ 四边形 $PMRQ$ 是矩形（有一个角是直角的平行四边形是矩形）",
          "连接 $PR$（图中蓝色虚线）交 $QM$ 于点 $N$",
          "$\\therefore NP=NM=\\dfrac{1}{2}PR$（矩形的对角线相等且互相平分）",
          "$\\because$ 以 $P$ 为圆心、$2OP$ 为半径作弧交图象于点 $R$，$\\therefore PR=2OP$",
          "$\\therefore NP=NM=OP$（图中红色单刻度线段）"
        ],
        "why": "题目给出了 $PR=2OP$，恰好取 $PR$ 的中点 $N$（也就是矩形对角线交点），马上把 $2$ 倍关系变成三条相等线段 $OP=NP=NM$。"
      },
      {
        "title": "（3）利用等腰三角形和外角定理证明 $\\angle MOB=\\dfrac{1}{3}\\angle AOB$",
        "work": [
          "$\\because O$、$Q$、$M$ 三点共线，且点 $N$ 是 $QM$ 的中点，又 $0<a<b$ 使点 $Q$、$N$ 均在线段 $OM$ 上",
          "$\\therefore O$、$Q$、$N$、$M$ 四点共线",
          "$\\because PM\\parallel OB$（$PM\\parallel x$ 轴，$OB$ 在 $x$ 轴正半轴上）",
          "$\\therefore\\angle PMN=\\angle PMO=\\angle MOB$（两直线平行，内错角相等，图中蓝色单弧角）",
          "$\\because NP=NM$，$\\therefore\\angle MPN=\\angle PMN=\\angle MOB$（等边对等角，图中蓝色单弧角）",
          "$\\because\\angle ONP$ 是 $\\triangle PNM$ 的外角",
          "$\\therefore\\angle ONP=\\angle MPN+\\angle PMN=\\angle MOB+\\angle MOB=2\\angle MOB$（三角形的外角等于与它不相邻的两个内角的和，图中红色双弧角）",
          "$\\because OP=NP$，$\\therefore\\angle NOP=\\angle ONP=2\\angle MOB$（等边对等角，图中红色双弧角）",
          "$\\because$ 点 $P$ 在射线 $OA$ 上，点 $N$ 在射线 $OM$ 上，$\\therefore\\angle AOM=\\angle NOP=2\\angle MOB$",
          "$\\therefore\\angle AOB=\\angle AOM+\\angle MOB=2\\angle MOB+\\angle MOB=3\\angle MOB$",
          "$\\therefore\\angle MOB=\\dfrac{1}{3}\\angle AOB$"
        ],
        "why": "第（2）问证的 $O$、$Q$、$M$ 三点共线，在这一步保证了点 $N$ 落在线段 $OM$ 上，这样 $\\angle ONP$ 才是 $\\triangle PNM$ 的外角，等腰三角形导角链才能接通。"
      }
    ],
    "crux": 3,
    "end": [
      4,
      "$\\therefore\\angle MOB=\\dfrac{1}{3}\\angle AOB$"
    ],
    "figures": [
      {
        "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 440 313.44\"><polygon points=\"62.82,254.7 124.86,147.24 241.46,189.68\" fill=\"#f59e0b\" fill-opacity=\"0.2\" stroke=\"none\"/><polygon points=\"124.86,147.24 241.46,189.68 358.06,147.24\" fill=\"#2563eb\" fill-opacity=\"0.16\" stroke=\"none\"/><line x1=\"22\" y1=\"254.7\" x2=\"418\" y2=\"254.7\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><line x1=\"62.82\" y1=\"291.44\" x2=\"62.82\" y2=\"22\" stroke=\"#1f2937\" stroke-width=\"1.2\"/><path d=\"M418,254.7 l-8,-4 l0,8 z\" fill=\"#1f2937\"/><path d=\"M62.82,22 l-4,8 l8,0 z\" fill=\"#1f2937\"/><polyline points=\"92.22,27.9 94.15,41.9 96.09,54.27 98.02,65.29 99.95,75.15 101.89,84.04 103.82,92.09 105.76,99.42 107.69,106.11 109.63,112.25 111.56,117.91 113.49,123.13 115.43,127.97 117.36,132.46 119.3,136.65 121.23,140.56 123.16,144.21 125.1,147.65 127.03,150.87 128.97,153.91 130.9,156.77 132.83,159.48 134.77,162.04 136.7,164.46 138.64,166.76 140.57,168.95 142.5,171.03 144.44,173.02 146.37,174.91 148.31,176.71 150.24,178.44 152.17,180.09 154.11,181.67 156.04,183.18 157.98,184.64 159.91,186.03 161.85,187.38 163.78,188.66 165.71,189.91 167.65,191.1 169.58,192.25 171.52,193.37 173.45,194.44 175.38,195.47 177.32,196.47 179.25,197.44 181.19,198.38 183.12,199.28 185.05,200.16 186.99,201.01 188.92,201.83 190.86,202.63 192.79,203.41 194.72,204.16 196.66,204.89 198.59,205.6 200.53,206.29 202.46,206.96 204.39,207.61 206.33,208.24 208.26,208.86 210.2,209.46 212.13,210.05 214.07,210.62 216,211.18 217.93,211.72 219.87,212.25 221.8,212.77 223.74,213.27 225.67,213.76 227.6,214.24 229.54,214.71 231.47,215.17 233.41,215.62 235.34,216.06 237.27,216.49 239.21,216.9 241.14,217.31 243.08,217.72 245.01,218.11 246.94,218.49 248.88,218.87 250.81,219.24 252.75,219.6 254.68,219.95 256.61,220.3 258.55,220.64 260.48,220.97 262.42,221.3 264.35,221.62 266.29,221.93 268.22,222.24 270.15,222.55 272.09,222.84 274.02,223.14 275.96,223.42 277.89,223.7 279.82,223.98 281.76,224.25 283.69,224.52 285.63,224.78 287.56,225.04 289.49,225.29 291.43,225.54 293.36,225.78 295.3,226.02 297.23,226.26 299.16,226.49 301.1,226.72 303.03,226.95 304.97,227.17 306.9,227.39 308.83,227.6 310.77,227.81 312.7,228.02 314.64,228.23 316.57,228.43 318.51,228.63 320.44,228.82 322.37,229.02 324.31,229.21 326.24,229.39 328.18,229.58 330.11,229.76 332.04,229.94 333.98,230.11 335.91,230.29 337.85,230.46 339.78,230.63 341.71,230.8 343.65,230.96 345.58,231.12 347.52,231.28 349.45,231.44 351.38,231.6 353.32,231.75 355.25,231.9 357.19,232.05 359.12,232.2 361.05,232.35 362.99,232.49 364.92,232.63 366.86,232.77 368.79,232.91 370.72,233.05 372.66,233.18 374.59,233.32 376.53,233.45 378.46,233.58 380.4,233.71 382.33,233.84 384.26,233.96 386.2,234.09 388.13,234.21 390.07,234.33 392,234.45 393.93,234.57 395.87,234.68 397.8,234.8 399.74,234.91 401.67,235.03\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"62.82\" y1=\"254.7\" x2=\"181.22\" y2=\"49.64\" stroke=\"#1f2937\" stroke-width=\"1.6\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"124.86\" y1=\"147.24\" x2=\"358.06\" y2=\"147.24\" stroke=\"#1f2937\" stroke-width=\"1.4\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"358.06\" y1=\"232.12\" x2=\"358.06\" y2=\"147.24\" stroke=\"#1f2937\" stroke-width=\"1.4\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"124.86\" y1=\"147.24\" x2=\"124.86\" y2=\"232.12\" stroke=\"#1f2937\" stroke-width=\"1.4\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"358.06\" y1=\"232.12\" x2=\"124.86\" y2=\"232.12\" stroke=\"#1f2937\" stroke-width=\"1.4\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"62.82\" y1=\"254.7\" x2=\"358.06\" y2=\"147.24\" stroke=\"#e11d48\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"124.86\" y1=\"147.24\" x2=\"358.06\" y2=\"232.12\" stroke=\"#2563eb\" stroke-width=\"1.8\" stroke-dasharray=\"6 4\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"414\" y=\"272.7\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">x</text><text x=\"70.82\" y=\"28\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">y</text><text x=\"46.82\" y=\"270.7\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">O</text><text x=\"381.34\" y=\"271.7\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">B</text><text x=\"187.22\" y=\"53.64\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">A</text><line x1=\"89.51\" y1=\"198.47\" x2=\"98.17\" y2=\"203.47\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"184.87\" y1=\"163.76\" x2=\"181.45\" y2=\"173.16\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><line x1=\"298.05\" y1=\"163.76\" x2=\"301.47\" y2=\"173.16\" stroke=\"#e11d48\" stroke-width=\"1.6\"/><path d=\"M91.02,244.44 A30,30 0 0,1 92.82,254.7\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M333.63,156.14 A26,26 0 0,1 332.06,147.24\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M150.86,147.24 A26,26 0 0,1 149.3,156.14\" stroke=\"#2563eb\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M224.55,195.84 A18,18 0 0,1 224.55,183.53\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M220.79,197.21 A22,22 0 0,1 220.79,182.16\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M73.82,235.65 A22,22 0 0,1 83.5,247.18\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><path d=\"M75.82,232.18 A26,26 0 0,1 87.26,245.81\" stroke=\"#e11d48\" stroke-width=\"1.6\" fill=\"none\"/><circle cx=\"124.86\" cy=\"147.24\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"108.86\" y=\"143.24\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">P</text><circle cx=\"358.06\" cy=\"232.12\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"365.06\" y=\"246.12\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">R</text><circle cx=\"358.06\" cy=\"147.24\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"364.06\" y=\"142.24\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">M</text><circle cx=\"124.86\" cy=\"232.12\" r=\"2.4\" fill=\"#1f2937\"/><text x=\"106.00\" y=\"224.00\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#1f2937\">Q</text><circle cx=\"241.46\" cy=\"189.68\" r=\"2.4\" fill=\"#e11d48\"/><text x=\"245.46\" y=\"205.68\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"16\" fill=\"#e11d48\">N</text></svg>",
        "caption": "设矩形 $PMRQ$ 对角线交于点 $N$，得 $OP=NP=NM$，两次用等腰三角形导角",
        "legend": [
          {
            "color": "#e11d48",
            "style": "dash",
            "label": "共线线段 $OM$（依次经过 $O$、$Q$、$N$、$M$），红单刻度 $OP=NP=NM$，红双弧角为 $2\\angle MOB$"
          },
          {
            "color": "#2563eb",
            "style": "dash",
            "label": "矩形对角线 $PR=2OP$，蓝单弧角均为 $\\angle MOB$"
          },
          {
            "color": "#f59e0b",
            "style": "fill",
            "label": "等腰 $\\triangle OPN$（$OP=NP$），两底角都是 $2\\angle MOB$"
          },
          {
            "color": "#2563eb",
            "style": "fill",
            "label": "等腰 $\\triangle PNM$（$NP=NM$），两底角都是 $\\angle MOB$"
          }
        ]
      }
    ],
    "pitfalls": [
      "第（2）问把点 $M$ 和点 $Q$ 的坐标写反，写成 $M\\left(a,\\dfrac{1}{b}\\right)$、$Q\\left(b,\\dfrac{1}{a}\\right)$。一定要看清谁和谁平行于 $x$ 轴、谁和谁平行于 $y$ 轴。",
      "第（3）问不说明 $O$、$Q$、$N$、$M$ 四点共线，直接把 $\\angle ONP$ 当成 $\\triangle PNM$ 的外角，缺少关键前提会扣分。"
    ],
    "summary": "反比例函数与几何压轴证明：先用参数表示双曲线上点的坐标证三点共线，再抓住矩形对角线中点构造连环等腰三角形导角。"
  }
}
};
