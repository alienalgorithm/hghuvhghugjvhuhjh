/* 2025年山东省实验中学推荐生自主招生化学样题 · 逐题精讲 */
(window.QC_ZP_ANA = window.QC_ZP_ANA || {})["zp-ssy-chem-sample-2025"] = {
  q: {
    "1": {
      answer: "C",
      knowledge: [
        {
          name: "氧化还原反应中的氧化产物与电子转移",
          content: "化合价升高的元素被氧化，对应的生成物叫氧化产物。转移电子数等于还原剂失电子总数（或氧化剂得电子总数），用“元素变价幅度 × 该元素原子物质的量”即可快速准确求算。"
        },
        {
          name: "阿伏加德罗常数常见四大陷阱",
          content: "① 只有溶液浓度而无体积，不能求溶质或原子数目；② 弱酸根水解可能改变阴离子总数（如 $\\mathrm{S^{2-} + H_2O \\rightleftharpoons HS^- + OH^-}$，每水解 $1$ 个 $\\mathrm{S^{2-}}$ 会多出 $1$ 个阴离子）；③ 气体体积换算物质的量必须确认是否处于标准状况（$0^\\circ\\mathrm{C}$、$101\\text{ kPa}$，$V_m = 22.4\\text{ L}\\cdot\\text{mol}^{-1}$）；④ 溶液中的氧原子除溶质外还包含溶剂水。"
        }
      ],
      keys: [
        {
          q: "$\\mathrm{Na_2SO_4 + 2C \\xlongequal{\\text{高温}} Na_2S + 2CO_2\\uparrow}$",
          m: "标出变价元素：$\\mathrm{S}$ 由 $+6$ 价降至 $-2$ 价（得 $8e^-$），$\\mathrm{C}$ 由 $0$ 价升至 $+4$ 价（每个 $\\mathrm{C}$ 失 $4e^-$），从而确定氧化产物为 $\\mathrm{CO_2}$。",
          at: [[1, "氧化产物为 $\\mathrm{CO_2}$"], [1, "转移 $4\\text{ mol }e^-$"]]
        },
        {
          goal: true,
          q: "下列有关说法正确的是",
          m: "逐项核查溶液体积、盐类水解、氧化还原电子数及气体状态条件，找出唯一无漏洞的一项。"
        }
      ],
      idea: "先标定制备反应中各元素的化合价升降，明确氧化产物和电子转移数；再逐一排查 A（缺溶液体积）、B（$\\mathrm{S^{2-}}$ 水解使阴离子总数增多）和 D（“通常状况”非标准状况）三个典型陷阱。",
      steps: [
        {
          title: "分析氧化还原电子转移（检验 C 项）",
          work: [
            "反应 $\\mathrm{Na_2SO_4 + 2C \\xlongequal{\\text{高温}} Na_2S + 2CO_2\\uparrow}$ 中：",
            "$\\mathrm{S}$ 元素由 $+6$ 价降至 $-2$ 价，$\\mathrm{C}$ 元素由 $0$ 价升至 $+4$ 价，故氧化产物为 $\\mathrm{CO_2}$",
            "每生成 $2\\text{ mol }\\mathrm{CO_2}$ 转移 $8\\text{ mol }e^-$，因此生成 $1\\text{ mol }\\mathrm{CO_2}$ 时转移 $4\\text{ mol }e^-$，即 $4N_A$"
          ],
          why: "看到化学方程式与“氧化产物”“转移电子数”，第一时间标出元素化合价升降即可确定定量关系。"
        },
        {
          title: "排查其余选项的隐蔽陷阱",
          work: [
            "A 项未给出 $\\mathrm{Na_2SO_4}$ 溶液的体积，无法确定氧原子数目，错误",
            "B 项中 $1\\text{ L }0.1\\text{ mol}\\cdot\\text{L}^{-1}\\ \\mathrm{Na_2S}$ 溶液初始含 $0.1\\text{ mol }\\mathrm{S^{2-}}$，由于 $\\mathrm{S^{2-} + H_2O \\rightleftharpoons HS^- + OH^-}$（$1$ 个阴离子变为 $2$ 个阴离子），加上水的电离，阴离子总数大于 $0.1N_A$，错误",
            "D 项中“通常状况”（约 $25^\\circ\\mathrm{C}$、$101\\text{ kPa}$）下 $V_m \\approx 24.5\\text{ L}\\cdot\\text{mol}^{-1} \\ne 22.4\\text{ L}\\cdot\\text{mol}^{-1}$，$11.2\\text{ L }\\mathrm{CO_2}$ 物质的量小于 $0.5\\text{ mol}$，质子数小于 $11N_A$，错误",
            "综上，唯一正确的选项为 C"
          ],
          why: "阿伏加德罗常数选择题常把“缺体积”“水解增减离子”“通常状况冒充标况”组合命题，必须逐项验证。"
        }
      ],
      crux: 1,
      end: [2, "唯一正确的选项为 C"],
      options: [
        { key: "A", correct: false, reason: "未给出溶液体积，无法计算溶质及溶剂水中氧原子的具体数目（如体积很小时氧原子数可远小于 $4N_A$）。" },
        { key: "B", correct: false, reason: "$\\mathrm{S^{2-}}$ 第一步水解 $\\mathrm{S^{2-} + H_2O \\rightleftharpoons HS^- + OH^-}$ 使阴离子数“$1$ 变 $2$”，第二步水解 $\\mathrm{HS^- + H_2O \\rightleftharpoons H_2S + OH^-}$ 阴离子数不变，且水也会电离出 $\\mathrm{OH^-}$，故阴离子总数一定大于 $0.1N_A$（也可由电荷守恒 $n(\\mathrm{S^{2-}}) + n(\\mathrm{HS^-}) + n(\\mathrm{OH^-}) = 0.2 + n(\\mathrm{H^+}) - n(\\mathrm{S^{2-}}) > 0.1\\text{ mol}$ 严格证明）。" },
        { key: "C", correct: true, reason: "碳单质被氧化为 $\\mathrm{CO_2}$（$+4$ 价），每生成 $1\\text{ mol}$ 氧化产物 $\\mathrm{CO_2}$ 失去 $4\\text{ mol}$ 电子，转移电子数为 $4N_A$。" },
        { key: "D", correct: false, reason: "题干写的是“通常状况下”而非“标准状况下”，$11.2\\text{ L }\\mathrm{CO_2}$ 的物质的量不是 $0.5\\text{ mol}$，不能直接按 $0.5 \\times 22N_A = 11N_A$ 计算质子数。" }
      ],
      pitfalls: [
        "看到 A 项想到“水里也有氧原子，肯定大于 $4N_A$”而漏看“未给溶液体积”。",
        "看到 B 项以为 $\\mathrm{S^{2-}}$ 水解会消耗阴离子，忽略了每消耗 $1$ 个 $\\mathrm{S^{2-}}$ 同时生成了 $1$ 个 $\\mathrm{HS^-}$ 和 $1$ 个 $\\mathrm{OH^-}$，阴离子总数反而增加。"
      ],
      summary: "做 $N_A$ 题按“看状态（标况/常况）→ 看体积 → 看水解/电离 → 算变价电子”四步核查，即可避开所有高频陷阱。"
    },

    "2": {
      answer: "B",
      knowledge: [
        {
          name: "循环工艺流程图的“箭头读法”与总反应消元",
          content: "指向反应框的箭头是反应物，指离反应框的箭头是生成物；在循环中反复生成又消耗的物质是中间产物（催化剂性质），将各步反应配平相加消去中间产物即得总反应。"
        },
        {
          name: "水分解的质量比与氧化还原判定",
          content: "水分解总反应 $\\mathrm{2H_2O \\xlongequal{\\text{太阳能}} 2H_2\\uparrow + O_2\\uparrow}$ 中，生成 $\\mathrm{H_2}$ 与 $\\mathrm{O_2}$ 的物质的量之比为 $2:1$，质量之比为 $(2\\times 2):32 = 1:8$；反应前后有元素化合价升降的即为氧化还原反应。"
        }
      ],
      keys: [
        {
          q: "一种利用太阳能分解水的原理如图所示",
          m: "整个循环的净输入只有 $\\mathrm{H_2O}$ 与太阳能，净输出只有 $\\mathrm{H_2}$ 和 $\\mathrm{O_2}$，说明总反应就是水分解生成氢气和氧气。",
          at: [[2, "总反应为 $\\mathrm{2H_2O \\xlongequal{\\text{太阳能}} 2H_2\\uparrow + O_2\\uparrow}$"]]
        },
        {
          src: "题图",
          q: "反应Ⅰ、Ⅱ、Ⅲ之间的物质流向箭头",
          m: "反应Ⅰ输入 $\\mathrm{I_2}$、$\\mathrm{SO_2}$、$\\mathrm{H_2O}$，输出 $\\mathrm{HI}$、$\\mathrm{H_2SO_4}$；反应Ⅱ将 $\\mathrm{HI}$ 分解为 $\\mathrm{H_2}$ 和 $\\mathrm{I_2}$；反应Ⅲ将 $\\mathrm{H_2SO_4}$ 分解为 $\\mathrm{SO_2}$、$\\mathrm{O_2}$ 和 $\\mathrm{H_2O}$。",
          at: [[1, "反应Ⅰ：$\\mathrm{I_2 + SO_2 + 2H_2O = 2HI + H_2SO_4}$"], [1, "反应Ⅲ：$\\mathrm{2H_2SO_4 \\xlongequal{\\text{太阳能}} 2SO_2\\uparrow + O_2\\uparrow + 2H_2O}$"]]
        },
        {
          goal: true,
          q: "下列说法不正确的是",
          m: "注意本题选错误的说法，切勿误选正确项。"
        }
      ],
      idea: "先根据流程图箭头写出反应Ⅰ、Ⅱ、Ⅲ的配平方程式，核对 A、C 的计量比与 D 的化合价变化；再由水分解总反应的质量守恒计算生成 $2\\text{ g }\\mathrm{H_2}$ 对应的 $\\mathrm{O_2}$ 质量，直接发现 B 的错误。",
      steps: [
        {
          title: "由流程图写出三步反应方程式并核对化合价",
          work: [
            "反应Ⅰ：$\\mathrm{I_2 + SO_2 + 2H_2O = 2HI + H_2SO_4}$（$\\mathrm{I}: 0\\to -1$，$\\mathrm{S}: +4\\to +6$），A 正确",
            "反应Ⅱ：$\\mathrm{2HI \\xlongequal{\\text{太阳能}} H_2\\uparrow + I_2}$（$\\mathrm{H}: +1\\to 0$，$\\mathrm{I}: -1\\to 0$）",
            "反应Ⅲ：$\\mathrm{2H_2SO_4 \\xlongequal{\\text{太阳能}} 2SO_2\\uparrow + O_2\\uparrow + 2H_2O}$（$\\mathrm{S}: +6\\to +4$，$\\mathrm{O}: -2\\to 0$），生成 $\\mathrm{SO_2}$ 与 $\\mathrm{O_2}$ 分子个数比为 $2:1$，C、D 均正确"
          ],
          why: "读准各反应框的进出箭头并按电子得失配平，就能同时检验 A、C、D 三项。"
        },
        {
          title: "利用总反应定量关系检验 B 项",
          work: [
            "将 $2\\times$反应Ⅰ $+ 2\\times$反应Ⅱ $+$ 反应Ⅲ 相加消去中间产物，得总反应为 $\\mathrm{2H_2O \\xlongequal{\\text{太阳能}} 2H_2\\uparrow + O_2\\uparrow}$",
            "生成 $2\\text{ g }\\mathrm{H_2}$ 即 $n(\\mathrm{H_2}) = \\frac{2\\text{ g}}{2\\text{ g}\\cdot\\text{mol}^{-1}} = 1\\text{ mol}$",
            "对应生成 $n(\\mathrm{O_2}) = \\frac{1}{2}n(\\mathrm{H_2}) = 0.5\\text{ mol}$，质量 $m(\\mathrm{O_2}) = 0.5\\text{ mol} \\times 32\\text{ g}\\cdot\\text{mol}^{-1} = 16\\text{ g} \\ne 32\\text{ g}$",
            "故 B 项说法错误，选 B"
          ],
          why: "循环反应中中间体不消耗也不积累，净产物的质量比严格由总反应 $\\mathrm{2H_2O \\to 2H_2 + O_2}$ 决定。"
        }
      ],
      crux: 2,
      end: [2, "故 B 项说法错误，选 B"],
      options: [
        { key: "A", correct: true, reason: "由图知反应Ⅰ的反应物为 $\\mathrm{I_2}$、$\\mathrm{SO_2}$、$\\mathrm{H_2O}$，生成物为 $\\mathrm{HI}$ 和 $\\mathrm{H_2SO_4}$，方程式原子和得失电子均守恒。" },
        { key: "B", correct: false, reason: "由总反应 $\\mathrm{2H_2O \\xlongequal{\\text{太阳能}} 2H_2\\uparrow + O_2\\uparrow}$ 可知，生成 $\\mathrm{H_2}$ 与 $\\mathrm{O_2}$ 的质量比为 $4:32 = 1:8$，每生成 $2\\text{ g }\\mathrm{H_2}$ 理论上同时生成 $16\\text{ g }\\mathrm{O_2}$，而非 $32\\text{ g}$。" },
        { key: "C", correct: true, reason: "反应Ⅲ为 $\\mathrm{2H_2SO_4 \\xlongequal{\\text{太阳能}} 2SO_2\\uparrow + O_2\\uparrow + 2H_2O}$，生成 $\\mathrm{SO_2}$ 和 $\\mathrm{O_2}$ 的分子个数比为 $2:1$。" },
        { key: "D", correct: true, reason: "三步反应中均有单质参与或生成（Ⅰ有 $\\mathrm{I_2}$，Ⅱ有 $\\mathrm{H_2}$、$\\mathrm{I_2}$，Ⅲ有 $\\mathrm{O_2}$），因此均有元素化合价改变。" }
      ],
      pitfalls: [
        "把 $2\\text{ g }\\mathrm{H_2}$ 误当成化学方程式里的“$2\\text{ mol }\\mathrm{H_2}$”去配 $1\\text{ mol }\\mathrm{O_2}$（$32\\text{ g}$），忽略了 $2\\text{ mol }\\mathrm{H_2}$ 的质量是 $4\\text{ g}$ 而非 $2\\text{ g}$。"
      ],
      summary: "循环流程题抓住“中间体循环再生、净结果看总反应”，即可秒算产物质量比并准确写出分步方程式。"
    },

    "3": {
      answer: "C",
      knowledge: [
        {
          name: "酸雨的定义标准",
          content: "空气中的 $\\mathrm{CO_2}$ 溶于雨水形成碳酸，使正常雨水的 $\\mathrm{pH}$ 约为 $5.6$，因此只有 $\\mathrm{pH} < 5.6$ 的降雨才称为酸雨。"
        },
        {
          name: "化学变化的本质与能量伴随",
          content: "一切化学变化（包括剧烈燃烧和缓慢氧化如食物腐烂、金属锈蚀）都伴随着旧键断裂与新键形成，因此必然伴随能量变化。"
        }
      ],
      keys: [
        {
          q: "逻辑推理是化学学习中常用的一种思维方法",
          m: "检验化学推理类题目最有效的方法是“找反例”：只要存在一个反例，逆命题式的类推就不成立。",
          at: [[1, "逐项寻找反例排除错误推理"]]
        },
        {
          goal: true,
          q: "以下推理正确的是",
          m: "选出逻辑严密、无反例的推理。"
        }
      ],
      idea: "A、B、D 均把“若 $p$ 则 $q$”错误地倒推为“若 $q$ 则 $p$”，只需各举出一个初中/高中化学常见反例即可排除；C 项利用“食物腐烂属于化学反应”的三段论直接得证。",
      steps: [
        {
          title: "用典型反例排除 A、B、D 三项",
          work: [
            "逐项寻找反例排除错误推理：",
            "A 项反例：正常雨水溶有 $\\mathrm{CO_2}$ 呈弱酸性，$\\mathrm{pH} \\approx 5.6 < 7$，但不是酸雨（酸雨需 $\\mathrm{pH} < 5.6$）",
            "B 项反例：电子（$e^-$）带负电荷，但它属于亚原子粒子而非阴离子",
            "D 项反例：$\\mathrm{CaCO_3}$、$\\mathrm{Na_2CO_3}$ 等碳酸盐也能与稀盐酸反应放出 $\\mathrm{CO_2}$ 气体，但它们不是活泼金属"
          ],
          why: "“$A \\Rightarrow B$”成立绝不代表“$B \\Rightarrow A$”成立，A、B、D 都犯了逆命题误用的逻辑错误。"
        },
        {
          title: "验证 C 项的正向三段论推理",
          work: [
            "食物腐烂是食物与氧气等发生缓慢氧化生成新物质的过程，属于化学反应",
            "因为所有化学反应都伴随能量变化，所以食物的腐烂过程一定伴随能量变化",
            "故推理正确的是 C"
          ],
          why: "C 项是从普遍规律（所有化学反应伴随能量变化）推及具体特例（食物腐烂是化学反应），属于正确的演绎推理。"
        }
      ],
      crux: 1,
      end: [2, "故推理正确的是 C"],
      options: [
        { key: "A", correct: false, reason: "正常雨水因溶解空气中的 $\\mathrm{CO_2}$ 生成 $\\mathrm{H_2CO_3}$，其 $\\mathrm{pH} \\approx 5.6 < 7$，但并非酸雨；仅 $\\mathrm{pH} < 5.6$ 的降雨才是酸雨。" },
        { key: "B", correct: false, reason: "带负电荷的粒子还可以是电子（$e^-$），不一定是阴离子。" },
        { key: "C", correct: true, reason: "食物腐烂属于缓慢氧化，是化学变化，而一切化学反应都一定伴随能量变化。" },
        { key: "D", correct: false, reason: "碳酸盐（如 $\\mathrm{Na_2CO_3}$）、碳酸氢盐（如 $\\mathrm{NaHCO_3}$）、亚硫酸盐等也能与稀盐酸反应产生气体，不一定是活泼金属。" }
      ],
      pitfalls: [
        "容易忘记正常雨水的 $\\mathrm{pH}$ 本身就小于 $7$（约 $5.6$）而误选 A。",
        "误以为“缓慢氧化看不见发光发热就没有能量变化”，其实缓慢氧化同样放热（如堆肥发热）。"
      ],
      summary: "化学推理题牢记“逆推必找反例，演绎看属种关系”，特别警惕酸雨 $5.6$、电子带电、碳酸盐产气三大高频反例。"
    },

    "4": {
      answer: "D",
      knowledge: [
        {
          name: "离子大量共存的判断条件",
          content: "若溶液中的离子之间能发生复分解反应（生成沉淀、气体或难电离的弱电解质如水）、氧化还原反应或相互促进水解反应，则不能大量共存。"
        },
        {
          name: "隐含条件的翻译",
          content: "题干给出“$\\mathrm{pH}$ 大于 $7$ 的溶液”意味着溶液中隐含大量 $\\mathrm{OH^-}$，检验共存时必须把 $\\mathrm{OH^-}$ 加入每一组离子中一起排查！"
        }
      ],
      keys: [
        {
          q: "$\\mathrm{pH}$ 大于 $7$ 的溶液中",
          m: "说明溶液显碱性，存在大量 $\\mathrm{OH^-}$，凡是能与 $\\mathrm{OH^-}$ 反应的离子（如 $\\mathrm{H^+}$、$\\mathrm{Mg^{2+}}$、$\\mathrm{HCO_3^-}$）均不能大量存在。",
          at: [[1, "隐含大量 $\\mathrm{OH^-}$"]]
        },
        {
          goal: true,
          q: "能大量共存的是",
          m: "找出一组既不与 $\\mathrm{OH^-}$ 反应、组内各离子之间也不发生反应的选项。"
        }
      ],
      idea: "先把“$\\mathrm{pH} > 7$”翻译为溶液中隐含大量 $\\mathrm{OH^-}$，再把 $\\mathrm{OH^-}$ 分别放入四个选项中逐一排查是否产生沉淀、气体或水。",
      steps: [
        {
          title: "补入隐含离子 $\\mathrm{OH^-}$ 并逐组排查反应",
          work: [
            "$\\mathrm{pH} > 7$ 的碱性溶液中隐含大量 $\\mathrm{OH^-}$",
            "A 组：$\\mathrm{H^+ + OH^- = H_2O}$、$\\mathrm{2H^+ + CO_3^{2-} = H_2O + CO_2\\uparrow}$、$\\mathrm{Ba^{2+} + CO_3^{2-} = BaCO_3\\downarrow}$，不能共存",
            "B 组：$\\mathrm{Mg^{2+} + 2OH^- = Mg(OH)_2\\downarrow}$，不能共存",
            "C 组：$\\mathrm{Ba^{2+} + SO_4^{2-} = BaSO_4\\downarrow}$，且 $\\mathrm{HCO_3^- + OH^- = CO_3^{2-} + H_2O}$（随后 $\\mathrm{Ba^{2+}}$ 还与 $\\mathrm{CO_3^{2-}}$ 沉淀），不能共存"
          ],
          why: "逐一检查每种阳离子与 $\\mathrm{OH^-}$ 及阴离子之间是否形成沉淀、气体或水，可快速排除 A、B、C。"
        },
        {
          title: "确认 D 组离子可大量共存",
          work: [
            "D 组：$\\mathrm{Na^+}$、$\\mathrm{Ba^{2+}}$、$\\mathrm{OH^-}$、$\\mathrm{Cl^-}$ 对应的 $\\mathrm{NaOH}$、$\\mathrm{Ba(OH)_2}$、$\\mathrm{NaCl}$、$\\mathrm{BaCl_2}$ 均为易溶强电解质",
            "各离子彼此间及与 $\\mathrm{OH^-}$ 均不发生反应，可以大量共存，故选 D"
          ],
          why: "$\\mathrm{Ba(OH)_2}$ 是可溶性强碱（与 $\\mathrm{Mg(OH)_2}$ 不同），很多同学容易记错其溶解性，确认后即可锁定答案。"
        }
      ],
      crux: 1,
      end: [2, "故选 D"],
      options: [
        { key: "A", correct: false, reason: "$\\mathrm{H^+}$ 与碱性溶液中的 $\\mathrm{OH^-}$ 及 $\\mathrm{CO_3^{2-}}$ 均反应，且 $\\mathrm{Ba^{2+}}$ 与 $\\mathrm{CO_3^{2-}}$ 会生成 $\\mathrm{BaCO_3}$ 白色沉淀。" },
        { key: "B", correct: false, reason: "$\\mathrm{Mg^{2+}}$ 与 $\\mathrm{pH} > 7$ 溶液中的 $\\mathrm{OH^-}$ 结合生成 $\\mathrm{Mg(OH)_2}$ 白色沉淀，不能大量共存。" },
        { key: "C", correct: false, reason: "$\\mathrm{Ba^{2+}}$ 与 $\\mathrm{SO_4^{2-}}$ 生成难溶的 $\\mathrm{BaSO_4}$ 沉淀，同时 $\\mathrm{HCO_3^-}$ 与 $\\mathrm{OH^-}$ 反应转化为 $\\mathrm{CO_3^{2-}}$ 和 $\\mathrm{H_2O}$。" },
        { key: "D", correct: true, reason: "$\\mathrm{Na^+}$、$\\mathrm{Ba^{2+}}$、$\\mathrm{OH^-}$、$\\mathrm{Cl^-}$ 相互间不生成沉淀、气体或弱电解质，在碱性溶液中能大量共存。" }
      ],
      pitfalls: [
        "忽略题干“$\\mathrm{pH}$ 大于 $7$”的隐含条件，单看 B 组四种离子互相不反应而错选 B。",
        "误认为 $\\mathrm{Ba(OH)_2}$ 是沉淀而排除 D（实际上四大强碱 $\\mathrm{KOH}$、$\\mathrm{NaOH}$、$\\mathrm{Ba(OH)_2}$、$\\mathrm{Ca(OH)_2}$ 中前三者均易溶）。"
      ],
      summary: "离子共存题先挖隐含离子（$\\mathrm{pH}>7$ 加 $\\mathrm{OH^-}$、$\\mathrm{pH}<7$ 加 $\\mathrm{H^+}$），再按“酸式根怕酸又怕碱、金属离子查沉淀”逐项排查。"
    },

    "5": {
      answer: "C",
      knowledge: [
        {
          name: "化学图像“四看”分析法",
          content: "读图像先看横纵坐标物理量，再看起点、斜率（变化趋势）和拐点（平台高度）。尤其要注意横坐标是“反应时间”还是“加入试剂质量”，二者决定了初始斜率是否重合！"
        },
        {
          name: "限量酸与等质量金属/氧化物的定量规律",
          content: "当横坐标为“加入相同浓度酸溶液的质量”时，酸不足阶段（起始段）生成物（如 $\\mathrm{H_2}$ 或 $\\mathrm{MgSO_4}$）的量完全由加入的酸决定，因此两条曲线初始段必须完全重合；反应结束后，平台高度由消耗等质量固体所对应的产物质量决定。"
        }
      ],
      keys: [
        {
          q: "图像能直观表达化学反应中相关量的关系",
          m: "逐一核对每幅图的横纵坐标含义、起点位置、初始斜率以及最终平台高低。",
          at: [[1, "横坐标为“加稀盐酸的质量/g”"], [2, "两条曲线初始段完全重合"]]
        },
        {
          goal: true,
          q: "下列图像能正确反映其对应关系的是",
          m: "找出起点、斜率、平台全部符合化学原理的一幅图像。"
        }
      ],
      idea: "对四幅图分别检查关键特征：A 看稀释极限（酸的 $\\mathrm{pH}$ 永不越过 $7$）；B 看横坐标是“加酸质量”而非“时间”（初始斜率必须重合）；C 算等质量 $\\mathrm{Mg}$ 与 $\\mathrm{MgO}$ 与稀硫酸反应的初始斜率与最终 $\\mathrm{MgSO_4}$ 质量；D 看 $\\mathrm{BaSO_4}$ 是否从零点即刻沉淀。",
      steps: [
        {
          title: "排查 A、B、D 三幅图像的致命错误",
          work: [
            "A 图：加水稀释盐酸，溶液酸性减弱，$\\mathrm{pH}$ 增大并无限接近 $7$，但绝不会等于或大于 $7$；图中曲线越过了 $\\mathrm{pH} = 7$，错误",
            "B 图：横坐标为“加稀盐酸的质量/g”，在酸不足阶段，$2\\mathrm{HCl} \\to \\mathrm{H_2}$，等质量同浓度的稀盐酸提供的 $\\mathrm{H^+}$ 相同，生成 $\\mathrm{H_2}$ 质量相等，故 $\\mathrm{Mg}$、$\\mathrm{Al}$ 两条曲线的初始上升段必须完全重合；图中将两线画成不同斜率（错当成了时间轴图像），错误",
            "D 图：向稀 $\\mathrm{H_2SO_4}$ 和 $\\mathrm{MgSO_4}$ 混合液中加 $\\mathrm{Ba(OH)_2}$，一滴入便立即发生 $\\mathrm{Ba^{2+} + SO_4^{2-} = BaSO_4\\downarrow}$（硫酸钡不溶于酸），沉淀应从原点 $(0,0)$ 立即开始产生，而不是延迟出现，错误"
          ],
          why: "B 图的横坐标陷阱与 D 图的“酸中立刻生成 $\\mathrm{BaSO_4}$”是推荐生考试最高频的两个图像考点。"
        },
        {
          title: "定量验证 C 图的初始段与平台高度",
          work: [
            "反应分别为 $\\mathrm{Mg + H_2SO_4 = MgSO_4 + H_2\\uparrow}$ 与 $\\mathrm{MgO + H_2SO_4 = MgSO_4 + H_2O}$",
            "稀硫酸不足阶段，每消耗 $1\\text{ mol }\\mathrm{H_2SO_4}$ 均生成 $1\\text{ mol }\\mathrm{MgSO_4}$，故加入等质量同溶质质量分数的稀硫酸时生成 $\\mathrm{MgSO_4}$ 的质量相同，两条曲线初始段完全重合",
            "稀硫酸足量时，设 $\\mathrm{Mg}$ 与 $\\mathrm{MgO}$ 质量均为 $m$：$m_1(\\mathrm{MgSO_4}) = \\frac{120}{24}m = 5m$，$m_2(\\mathrm{MgSO_4}) = \\frac{120}{40}m = 3m$",
            "$\\mathrm{Mg}$ 最终生成的 $\\mathrm{MgSO_4}$ 更多且平台更高，与 C 图完全一致，故选 C"
          ],
          why: "通过化学计量数验证起始斜率相等、再由镁元素质量分数（$\\mathrm{Mg}$ 为 $100\\%$，$\\mathrm{MgO}$ 为 $60\\%$）验证最终平台 $5:3$，即可 100% 确认 C 正确。"
        }
      ],
      crux: 2,
      end: [2, "故选 C"],
      options: [
        { key: "A", correct: false, reason: "酸溶液无论怎样加水稀释都仍呈酸性，$\\mathrm{pH}$ 只能无限趋近于 $7$ 而不能大于 $7$，图中曲线穿过 $7$ 线错误。" },
        { key: "B", correct: false, reason: "横坐标是“加稀盐酸的质量”而非“反应时间”。在金属过量、酸不足阶段，加入等质量稀盐酸生成的 $\\mathrm{H_2}$ 质量相等，两条斜线必须重合；图中画成了金属活动性决定的时间-氢气斜率，错误。" },
        { key: "C", correct: true, reason: "稀硫酸不足时 $1\\text{ mol }\\mathrm{H_2SO_4}$ 均生成 $1\\text{ mol }\\mathrm{MgSO_4}$，故前段重合；稀硫酸过量时等质量的 $\\mathrm{Mg}$ 含镁元素多于 $\\mathrm{MgO}$，最终 $\\mathrm{Mg}$ 生成的 $\\mathrm{MgSO_4}$ 质量更大（$5m > 3m$），平台更高。" },
        { key: "D", correct: false, reason: "$\\mathrm{BaSO_4}$ 不溶于稀硫酸，滴加 $\\mathrm{Ba(OH)_2}$ 溶液的瞬间就会立刻生成 $\\mathrm{BaSO_4}$ 沉淀，曲线起点应在原点 $(0,0)$，而非横轴正半轴。" }
      ],
      pitfalls: [
        "看到 B 图里 $\\mathrm{Mg}$ 比 $\\mathrm{Al}$ 陡、$\\mathrm{Al}$ 产氢比 $\\mathrm{Mg}$ 多，条件反射认为对——这是没看清横坐标写的是“加稀盐酸的质量/g”而不是“反应时间/s”！",
        "把 D 图类比成“向稀盐酸与 $\\mathrm{MgCl_2}$ 混合液加 $\\mathrm{NaOH}$”（中和完才出 $\\mathrm{Mg(OH)_2}$ 沉淀），忽略了 $\\mathrm{BaSO_4}$ 不溶于酸。"
      ],
      summary: "遇“金属/氧化物 + 酸”图像先瞄横坐标：横轴是“时间”比活泼性斜率，横轴是“酸质量”初始段必重合！"
    },

    "6": {
      answer: "C",
      knowledge: [
        {
          name: "有机键线式与分子式数法",
          content: "键线式中每个端点和拐点代表一个碳原子，每个碳原子总成键数为 $4$，不足 $4$ 根键处用氢原子补齐（注意双键算 $2$ 根键，三键算 $3$ 根键，$\\mathrm{-CN}$ 中碳氮间为三键 $\\mathrm{-C\\equiv N}$）。"
        },
        {
          name: "碳原子杂化方式速判",
          content: "对碳原子而言：全为单键（连 $4$ 个原子）为 $\\mathrm{sp^3}$ 杂化；含 $1$ 个双键（连 $3$ 个原子）为 $\\mathrm{sp^2}$ 杂化；含 $1$ 个三键或 $2$ 个累积双键（连 $2$ 个原子）为 $\\mathrm{sp}$ 杂化。"
        }
      ],
      keys: [
        {
          q: "拐点和顶点的位置都是碳原子，碳成四根键，氮成三根键，碳键数不够的是键连氢",
          m: "据此将键线式完整展开为结构简式，数出各原子个数、判断每个碳的成键数与连接原子数。",
          at: [[1, "$\\mathrm{CH_2=C(CN)-COO-CH_2-CH(CH_3)_2}$"]]
        },
        {
          goal: true,
          q: "下列关于 $\\alpha$-氰基丙烯酸异丁酯的说法错误的是",
          m: "注意选出错误表述的一项。"
        }
      ],
      idea: "先根据键线式规则把分子展开为完整结构简式 $\\mathrm{CH_2=C(CN)-COO-CH_2-CH(CH_3)_2}$，再依次核算分子式、碳原子杂化类型、各碳原子所连原子数以及官能团种类。",
      steps: [
        {
          title: "由键线式写出完整结构简式并核算分子式与官能团",
          work: [
            "按规则从左到右展开键线式，得结构简式：$\\mathrm{CH_2=C(CN)-COO-CH_2-CH(CH_3)_2}$",
            "逐个计数：$\\mathrm{C}$ 共 $2 + 1 + 1 + 4 = 8$ 个；$\\mathrm{H}$ 共 $2 + 0 + 0 + 0 + 2 + 1 + 3 + 3 = 11$ 个；$\\mathrm{N}$ 有 $1$ 个；$\\mathrm{O}$ 有 $2$ 个",
            "故分子式为 $\\mathrm{C_8H_{11}NO_2}$（不饱和度 $\\Omega = \\frac{2\\times 8 + 2 + 1 - 11}{2} = 4$，对应 $1$ 个碳碳双键、$1$ 个碳氮三键、$1$ 个碳氧双键），A 正确",
            "分子中含碳碳双键（$\\mathrm{C=C}$）、氰基（$\\mathrm{-CN}$）、酯基（$\\mathrm{-COO-}$）共 $3$ 种官能团，D 正确"
          ],
          why: "把键线式翻译成直观的半结构简式并用不饱和度交叉验算，可保证原子个数零失误。"
        },
        {
          title: "分析碳原子杂化方式与连接原子数（锁定 C 项错误）",
          work: [
            "氰基碳（$\\mathrm{-C\\equiv N}$）形成 $2$ 个 $\\sigma$ 键，为 $\\mathrm{sp}$ 杂化，仅连接 $2$ 个原子（$1$ 个 $\\mathrm{C}$、$1$ 个 $\\mathrm{N}$）",
            "碳碳双键的两个碳与酯基羰基碳（$\\mathrm{C=O}$）均形成 $3$ 个 $\\sigma$ 键，为 $\\mathrm{sp^2}$ 杂化，各连接 $3$ 个原子",
            "右侧异丁基中的 $4$ 个饱和碳原子均形成 $4$ 个单键，为 $\\mathrm{sp^3}$ 杂化，各连接 $4$ 个原子",
            "可见分子中确有 $\\mathrm{sp}$、$\\mathrm{sp^2}$、$\\mathrm{sp^3}$ 共 $3$ 种杂化方式（B 正确），但并非每个碳原子都连接 $4$ 个原子，故 C 错误，选 C"
          ],
          why: "C 项偷换了概念：每个碳原子都形成“四根共价键”，但形成重键（双键、三键）的碳原子连接的“原子数”少于 $4$ 个。"
        }
      ],
      crux: 2,
      end: [2, "故 C 错误，选 C"],
      options: [
        { key: "A", correct: true, reason: "分子含 $8$ 个 $\\mathrm{C}$、$11$ 个 $\\mathrm{H}$、$1$ 个 $\\mathrm{N}$、$2$ 个 $\\mathrm{O}$，分子式确为 $\\mathrm{C_8H_{11}NO_2}$。" },
        { key: "B", correct: true, reason: "氰基碳为 $\\mathrm{sp}$ 杂化，碳碳双键碳与酯基羰基碳为 $\\mathrm{sp^2}$ 杂化，异丁基的 $4$ 个饱和碳为 $\\mathrm{sp^3}$ 杂化，共 $3$ 种杂化方式。" },
        { key: "C", correct: false, reason: "碳原子均形成四根共价键，但连有双键的 $\\mathrm{sp^2}$ 碳只连接 $3$ 个原子，氰基中含三键的 $\\mathrm{sp}$ 碳只连接 $2$ 个原子，并非每个碳都连四个原子。" },
        { key: "D", correct: true, reason: "分子含有碳碳双键、氰基（$\\mathrm{-CN}$）和酯基（$\\mathrm{-COO-}$）共 $3$ 种官能团。" }
      ],
      pitfalls: [
        "数碳原子时漏数氰基（$\\mathrm{-CN}$）里的碳原子，导致误算成 $\\mathrm{C_7}$。",
        "混淆“碳成四根键”与“碳连接四个原子”，忽略了双键、三键是两原子之间共用多根键。"
      ],
      summary: "键线式题先展成结构简式并用不饱和度验算；牢记“碳总成 $4$ 键，所连原子数依次对应 $\\mathrm{sp^3}(4)$、$\\mathrm{sp^2}(3)$、$\\mathrm{sp}(2)$”。"
    },

    "7": {
      answer: "B",
      knowledge: [
        {
          name: "胶体的提纯——渗析法",
          content: "胶体粒子直径为 $1\\sim 100\\text{ nm}$，不能透过半透膜；而溶液中的小分子和离子（如 $\\mathrm{Na^+}$、$\\mathrm{Cl^-}$，直径 $< 1\\text{ nm}$）能自由透过半透膜。通过多次更换烧杯中的蒸馏水，可将胶体中的离子杂质彻底除去。"
        },
        {
          name: "三类经典实验设计纠错要点",
          content: "① 验证干燥 $\\mathrm{Cl_2}$ 无漂白性必须先用浓硫酸干燥（通过饱和食盐水反而带出水蒸气），且需加 $\\mathrm{NaOH}$ 尾气吸收；② 容量瓶移液引流时玻璃棒下端须靠在刻度线以下内壁，定容至距刻度线 $1\\sim 2\\text{ cm}$ 时应改用胶头滴管；③ 套管法比较热稳定性须“外热放稳定（$\\mathrm{Na_2CO_3}$）、内冷放易分解（$\\mathrm{NaHCO_3}$）”。"
        }
      ],
      keys: [
        {
          src: "题图",
          q: "甲、乙、丙、丁四套实验装置图",
          m: "细看各图细节：甲中 A 瓶装饱和食盐水；乙中半透膜袋浸在蒸馏水中；丙中玻璃棒末端停在刻度线以上；丁中加热处外管标 $\\mathrm{NaHCO_3}$、内管标 $\\mathrm{Na_2CO_3}$。",
          at: [[1, "甲装置 A 瓶装的是饱和食盐水"], [2, "乙装置利用半透膜进行渗析"]]
        },
        {
          goal: true,
          q: "下列有关实验或操作正确且能达到实验目的的是",
          m: "找出装置细节与文字操作均完全正确的一项。"
        }
      ],
      idea: "放大核对每套实验图的细节：甲看洗气试剂是否为干燥剂、丙看玻璃棒尖端与刻度线相对位置、丁看内外套管药品是否放反，从而排除 A、C、D 并确认乙的渗析法正确。",
      steps: [
        {
          title: "逐图查错排除 A、C、D 三项",
          work: [
            "A 项：甲装置 A 瓶装的是饱和食盐水，只能除 $\\mathrm{HCl}$ 反而会使 $\\mathrm{Cl_2}$ 携带水蒸气，导致 B 瓶中“干燥”有色布条也被潮湿氯气漂白（应改用浓硫酸干燥，且缺尾气吸收装置），错误",
            "C 项：丙装置向容量瓶移液或加水时，玻璃棒下端应靠在刻度线以下内壁（插在刻度线以上会使上方挂壁液滴后续流下，导致所配溶液体积偏大、浓度偏低）；且定容接近刻度线时必须撤去玻璃棒改用胶头滴管，错误",
            "D 项：丁装置中酒精灯直接加热外管（温度更高），却把热稳定性更差的 $\\mathrm{NaHCO_3}$ 放在外管、把更稳定的 $\\mathrm{Na_2CO_3}$ 放在温度较低的内管，无法排除温度差异的干扰（应外管放 $\\mathrm{Na_2CO_3}$、内管放 $\\mathrm{NaHCO_3}$），错误"
          ],
          why: "实验装置评价题往往只在“一个试剂名、一条刻度线位置、两个标签互换”上设坑，看图读细节是得分关键。"
        },
        {
          title: "确认 B 项渗析提纯装置正确",
          work: [
            "乙装置利用半透膜进行渗析：淀粉胶体粒子不能透过半透膜，留在袋内",
            "$\\mathrm{Na^+}$ 和 $\\mathrm{Cl^-}$ 离子半径小，能自由扩散透过半透膜进入蒸馏水中，多次更换蒸馏水即可除尽 $\\mathrm{Na^+}$、$\\mathrm{Cl^-}$",
            "故操作正确且能达到目的的是 B"
          ],
          why: "半透膜悬吊在烧杯蒸馏水中是标准渗析装置，多次换水能维持膜内外浓度差，使离子杂质充分迁出。"
        }
      ],
      crux: 1,
      end: [2, "能达到目的的是 B"],
      options: [
        { key: "A", correct: false, reason: "氯气通过饱和食盐水后会带出水蒸气，进入 B 瓶的并非干燥氯气，无法与 C 瓶形成对照（应换为浓硫酸干燥，且末端需加 $\\mathrm{NaOH}$ 溶液吸收尾气）。" },
        { key: "B", correct: true, reason: "淀粉溶胶粒子不能透过半透膜，而 $\\mathrm{Na^+}$、$\\mathrm{Cl^-}$ 可以透过，多次更换烧杯中的蒸馏水即可用渗析法有效提纯淀粉溶胶。" },
        { key: "C", correct: false, reason: "移液时玻璃棒下端必须靠在刻度线以下内壁，否则刻度线以上沾附的液滴流下会造成误差；且加水至距刻度线 $1\\sim 2\\text{ cm}$ 时应改用胶头滴管定容。" },
        { key: "D", correct: false, reason: "药品位置颠倒：应将热稳定性更强的 $\\mathrm{Na_2CO_3}$ 放在受热温度更高的外管，将 $\\mathrm{NaHCO_3}$ 放在温度较低的内管，看到内管分解而外管不分解才能证明 $\\mathrm{Na_2CO_3}$ 更稳定。" }
      ],
      pitfalls: [
        "看丁图只扫一眼“套管装置比热稳定性”就草率选 D，没仔细核对图上方两个标签把 $\\mathrm{NaHCO_3}$ 和 $\\mathrm{Na_2CO_3}$ 写反了！",
        "把甲图中饱和食盐水误当成浓硫酸。"
      ],
      summary: "化学实验图题切忌凭印象秒判，必须逐一核对“试剂名称、导管长短、刻度线上下、加热点内外位置”四大硬细节。"
    },

    "8": {
      answer: "D",
      knowledge: [
        {
          name: "化学反应平均速率定义与计量比换算",
          content: "平均反应速率 $v = \\frac{\\Delta c}{\\Delta t} = \\frac{\\Delta n}{V\\cdot\\Delta t}$。同一反应在同一时间内，各物质表示的反应速率之比等于化学方程式中各物质的化学计量数之比，即 $\\frac{v(\\mathrm{NH_3})}{4} = \\frac{v(\\mathrm{O_2})}{5} = \\frac{v(\\mathrm{NO})}{4} = \\frac{v(\\mathrm{H_2O})}{6}$。"
        },
        {
          name: "反应速率的时间单位换算",
          content: "$1\\text{ min} = 60\\text{ s}$，故同一速率由 $\\text{mol}\\cdot\\text{L}^{-1}\\cdot\\text{s}^{-1}$ 换算为 $\\text{mol}\\cdot\\text{L}^{-1}\\cdot\\text{min}^{-1}$ 时，数值要乘以 $60$。"
        }
      ],
      keys: [
        {
          q: "$\\mathrm{4NH_3(g) + 5O_2(g) \\rightleftharpoons 4NO(g) + 6H_2O(g)}$",
          m: "各物质反应速率之比为 $v(\\mathrm{NH_3}) : v(\\mathrm{O_2}) : v(\\mathrm{NO}) : v(\\mathrm{H_2O}) = 4 : 5 : 4 : 6$。",
          at: [[2, "按化学计量数换算各物质速率"]]
        },
        {
          q: "在 $2\\text{ L}$ 密闭容器中进行，$5\\text{ s}$ 后，水蒸气的物质的量增加了 $3\\text{ mol}$",
          m: "给出 $V = 2\\text{ L}$、$\\Delta t = 5\\text{ s}$、$\\Delta n(\\mathrm{H_2O}) = 3\\text{ mol}$，可直接求出 $v(\\mathrm{H_2O})$。",
          at: [[1, "$v(\\mathrm{H_2O}) = \\frac{3\\text{ mol}}{2\\text{ L} \\times 5\\text{ s}} = 0.3\\text{ mol}\\cdot\\text{L}^{-1}\\cdot\\text{s}^{-1}$"]]
        },
        {
          goal: true,
          q: "则此反应的平均速率可表示为",
          m: "求出各物质对应速率，并特别核对每项末尾的时间单位是 $\\text{s}^{-1}$ 还是 $\\text{min}^{-1}$。"
        }
      ],
      idea: "先由 $v(\\mathrm{H_2O}) = \\frac{\\Delta n}{V\\cdot\\Delta t}$ 求出以秒为单位的水蒸气生成速率，再用计量数之比求出所有物质的速率，最后逐项统一时间单位（$\\text{s}^{-1}$ 与 $\\text{min}^{-1}$ 互化）比对选项。",
      steps: [
        {
          title: "计算水蒸气的平均反应速率并换算单位",
          work: [
            "$\\Delta c(\\mathrm{H_2O}) = \\frac{\\Delta n(\\mathrm{H_2O})}{V} = \\frac{3\\text{ mol}}{2\\text{ L}} = 1.5\\text{ mol}\\cdot\\text{L}^{-1}$",
            "$v(\\mathrm{H_2O}) = \\frac{3\\text{ mol}}{2\\text{ L} \\times 5\\text{ s}} = 0.3\\text{ mol}\\cdot\\text{L}^{-1}\\cdot\\text{s}^{-1}$",
            "换算为分钟单位：$v(\\mathrm{H_2O}) = 0.3 \\times 60 = 18\\text{ mol}\\cdot\\text{L}^{-1}\\cdot\\text{min}^{-1}$，与 D 项完全相符"
          ],
          why: "已知水蒸气物质的量变化、容器体积和时间，直接代入速率定义式即可得基准速率。"
        },
        {
          title: "按计量比求其余物质速率并排查单位陷阱",
          work: [
            "按化学计量数换算各物质速率：",
            "$v(\\mathrm{NH_3}) = v(\\mathrm{NO}) = \\frac{4}{6}v(\\mathrm{H_2O}) = \\frac{2}{3} \\times 0.3 = 0.2\\text{ mol}\\cdot\\text{L}^{-1}\\cdot\\text{s}^{-1}$（A 项 $1.0$、C 项 $0.4$ 均错）",
            "$v(\\mathrm{O_2}) = \\frac{5}{6}v(\\mathrm{H_2O}) = \\frac{5}{6} \\times 0.3 = 0.25\\text{ mol}\\cdot\\text{L}^{-1}\\cdot\\text{s}^{-1} = 15\\text{ mol}\\cdot\\text{L}^{-1}\\cdot\\text{min}^{-1}$（B 项误将单位写为 $\\text{min}^{-1}$，错）",
            "综上，正确答案为 D"
          ],
          why: "B 项故意给出数值正确但单位错成 $\\text{min}^{-1}$ 的强干扰项，逐项带单位核对才能万无一失。"
        }
      ],
      crux: 2,
      end: [2, "正确答案为 D"],
      options: [
        { key: "A", correct: false, reason: "$v(\\mathrm{NH_3}) = \\frac{4}{6} \\times 0.3 = 0.2\\text{ mol}\\cdot\\text{L}^{-1}\\cdot\\text{s}^{-1}$，不是 $1.0\\text{ mol}\\cdot\\text{L}^{-1}\\cdot\\text{s}^{-1}$。" },
        { key: "B", correct: false, reason: "$v(\\mathrm{O_2}) = \\frac{5}{6} \\times 0.3 = 0.25\\text{ mol}\\cdot\\text{L}^{-1}\\cdot\\text{s}^{-1}$，换算成 $\\text{min}^{-1}$ 应为 $15\\text{ mol}\\cdot\\text{L}^{-1}\\cdot\\text{min}^{-1}$，该项时间单位写错。" },
        { key: "C", correct: false, reason: "$v(\\mathrm{NO}) = 0.2\\text{ mol}\\cdot\\text{L}^{-1}\\cdot\\text{s}^{-1}$；若漏除以容器体积 $2\\text{ L}$ 才会错算成 $0.4$。" },
        { key: "D", correct: true, reason: "$v(\\mathrm{H_2O}) = 0.3\\text{ mol}\\cdot\\text{L}^{-1}\\cdot\\text{s}^{-1} \\times 60\\text{ s}\\cdot\\text{min}^{-1} = 18\\text{ mol}\\cdot\\text{L}^{-1}\\cdot\\text{min}^{-1}$，数值与单位均正确。" }
      ],
      pitfalls: [
        "算出 $v(\\mathrm{O_2}) = 0.25$ 就立刻选 B，漏看 B 项末尾单位是 $\\text{min}^{-1}$ 而不是 $\\text{s}^{-1}$！",
        "直接用 $\\Delta n / \\Delta t$ 计算速率而忘记除以容器体积 $2\\text{ L}$，容易错选 C。"
      ],
      summary: "化学反应速率题严守“先除体积 $V$、再比计量数、最后死盯时间单位 $\\text{s}^{-1}/\\text{min}^{-1}$”三道关。"
    },

    "9": {
      answer: "（1）八；ⅡA；固\n（2）$>$；$>$\n（3）$\\mathrm{C_{18}}$；是；碳原子采取 $\\mathrm{sp}$ 杂化、理想键角为 $180^\\circ$，成环后键角被迫弯曲（约 $160^\\circ$）产生较大环张力（角张力），且分子高度不饱和、缺乏保护基团易发生聚合或加成；$2$；$\\Pi_{18}^{18}$",
      knowledge: [
        {
          name: "利用稀有气体原子序数快速定位周期表",
          content: "第 $1\\sim 7$ 周期稀有气体（0 族）的原子序数依次为 $2$、$10$、$18$、$36$、$54$、$86$、$118$。任何元素 $Z$ 只需与最接近的稀有气体序数作差，即可立即确定其周期和族。"
        },
        {
          name: "同周期第一电离能的反常规律",
          content: "同周期从左到右第一电离能总体增大，但第ⅡA族（全满 $ns^2$）大于第ⅢA族（$ns^2 np^1$），第ⅤA族（半满 $np^3$）大于第ⅥA族（$np^4$），如 $\\mathrm{Be>B}$、$\\mathrm{Mg>Al}$、$\\mathrm{N>O}$、$\\mathrm{P>S}$。"
        },
        {
          name: "环碳 $\\mathrm{C_{18}}$ 的杂化与双离域大 $\\pi$ 键",
          content: "环碳 $\\mathrm{C_{18}}$ 中每个碳原子均成 $2$ 个 $\\sigma$ 键、无孤电子对，采取 $\\mathrm{sp}$ 杂化，剩余 $2$ 个互相垂直的未杂化 $\\mathrm{p}$ 轨道（一套垂直于环平面，一套位于环平面内），每个 $\\mathrm{p}$ 轨道含 $1$ 个电子，沿 $18$ 元环首尾共轭形成 $2$ 套互相正交的 $\\Pi_{18}^{18}$ 大 $\\pi$ 键。"
        }
      ],
      keys: [
        {
          q: "$120$ 号元素在周期表中的位置",
          m: "第 $7$ 周期稀有气体 $\\mathrm{Og}$ 为 $118$ 号，故 $120 = 118 + 2$ 位于第八周期第ⅡA族（碱土金属）。",
          at: [[1, "$120 - 118 = 2$"]]
        },
        {
          q: "比较下列元素第一电离能大小：$\\mathrm{Mg}$______$\\mathrm{Al}$；$\\mathrm{N}$______$\\mathrm{O}$",
          m: "考查同周期全满（$3s^2$）与半满（$2p^3$）的稳定电子排布导致的第一电离能反常。",
          at: [[2, "故 $I_1(\\mathrm{Mg}) > I_1(\\mathrm{Al})$"], [2, "故 $I_1(\\mathrm{N}) > I_1(\\mathrm{O})$"]]
        },
        {
          src: "题图",
          q: "环状结构图（单键与三键交替的 $18$ 边形）",
          m: "沿环计数共有 $9$ 个碳碳三键与 $9$ 个碳碳单键交替排布，共 $18$ 个拐点即 $18$ 个碳原子，化学式为 $\\mathrm{C_{18}}$。",
          at: [[3, "化学式为 $\\mathrm{C_{18}}$"]]
        },
        {
          goal: true,
          q: "请回答以下问题",
          m: "分（1）（2）（3）三小题规范填写位置、状态、大小比较、化学式、稳定性原因与离域键表达式。"
        }
      ],
      idea: "（1）用第 $7$ 周期稀有气体 $118$ 号推算 $120$ 号的位置并按碱土金属类推物态；（2）用价层电子全满/半满稳定性判断第一电离能反常；（3）数清环上 $18$ 个拐点得 $\\mathrm{C_{18}}$，再从 $\\mathrm{sp}$ 杂化键角弯曲（环张力）与两个正交未杂化 $\\mathrm{p}$ 轨道切入分析稳定性与离域键。",
      steps: [
        {
          title: "（1）120 号元素的周期表位置与常温状态",
          work: [
            "第 $7$ 周期 0 族稀有气体原子序数为 $118$，由 $120 - 118 = 2$ 可知，$120$ 号元素位于第八周期ⅡA族（价电子排布为 $8s^2$）",
            "同族碱土金属（$\\mathrm{Be}$、$\\mathrm{Mg}$、$\\mathrm{Ca}$、$\\mathrm{Sr}$、$\\mathrm{Ba}$、$\\mathrm{Ra}$）常温常压下均为金属固体，故 $120$ 号元素单质最可能呈固态"
          ],
          why: "记住稀有气体序数 $2, 10, 18, 36, 54, 86, 118$ 就能秒定位任何大序号元素，再结合同族性质递变判断单质状态。"
        },
        {
          title: "（2）比较第一电离能大小",
          work: [
            "基态 $\\mathrm{Mg}$ 价电子排布为 $3s^2$（全满稳定结构），$\\mathrm{Al}$ 为 $3s^2 3p^1$（失去 $3p^1$ 电子更容易），故 $I_1(\\mathrm{Mg}) > I_1(\\mathrm{Al})$",
            "基态 $\\mathrm{N}$ 价电子排布为 $2s^2 2p^3$（$2p$ 轨道半满稳定结构），$\\mathrm{O}$ 为 $2s^2 2p^4$（成对电子间排斥较大，更易失去 $1$ 个电子），故 $I_1(\\mathrm{N}) > I_1(\\mathrm{O})$"
          ],
          why: "第ⅡA大于ⅢA、第ⅤA大于ⅥA 是洪特规则特例在第一电离能中的最经典体现。"
        },
        {
          title: "（3）环碳分子化学式、稳定性原因与离域大 $\\pi$ 键",
          work: [
            "沿题图顺时针数得 $9$ 个碳碳三键与 $9$ 个碳碳单键交替连接，共 $18$ 个碳原子，故化学式为 $\\mathrm{C_{18}}$",
            "$\\mathrm{C_{18}}$ 仅由碳元素组成且结构不同于金刚石、石墨、富勒烯，故它是碳的同素异形体",
            "稳定性较低的主要原因：每个碳原子采取 $\\mathrm{sp}$ 杂化，理想键角为 $180^\\circ$，但在 $18$ 元环中键角被迫弯曲（约 $160^\\circ$），产生较大环张力（角张力）；同时分子高度不饱和、缺乏保护基团，极易发生聚合或加成反应",
            "每个 $\\mathrm{sp}$ 杂化碳原子剩余 $2$ 个互相垂直的未杂化 $\\mathrm{p}$ 轨道（一套垂直于环面、一套位于环面内），各含 $1$ 个电子，共轭形成 $2$ 个互相正交的离域大 $\\pi$ 键，每个均包含 $18$ 个 $\\mathrm{p}$ 轨道和 $18$ 个 $\\pi$ 电子，表示为 $\\Pi_{18}^{18}$"
          ],
          why: "看到单三键交替的全碳环，立即判断每个碳仅连 $2$ 个原子为 $\\mathrm{sp}$ 杂化，既能解释 $180^\\circ \\to 160^\\circ$ 的角张力，又能推出两套正交的 $18$ 中心 $18$ 电子离域键。"
        }
      ],
      crux: 3,
      pitfalls: [
        "数环碳原子个数时容易数错（误数成 $\\mathrm{C_{16}}$ 或 $\\mathrm{C_{20}}$）：可只数三键数目（$9$ 个三键），乘 $2$ 即得 $18$ 个碳原子。",
        "写离域键时误以为只有 $1$ 个 $\\Pi_{18}^{18}$ 或错写成 $\\Pi_{18}^{36}$：注意每个碳的 $2$ 个未杂化 $\\mathrm{p}$ 轨道互相垂直（正交），不能混成一个大 $\\pi$ 键，而是形成 $2$ 套独立的 $\\Pi_{18}^{18}$！"
      ],
      summary: "周期表大序号定位靠稀有气体作差；全满半满定电离能反常；$\\mathrm{sp}$ 碳环必含两套正交的离域 $\\pi$ 键并伴随角张力。"
    },

    "10": {
      answer: "$\\mathrm{pH} \\approx 8.31$",
      knowledge: [
        {
          name: "两性物质（酸式盐）溶液的质子守恒与精确/简化公式",
          content: "对于弱酸的酸式盐 $\\mathrm{NaHA}$（如 $\\mathrm{NaHCO_3}$），$\\mathrm{HA^-}$ 既能电离（$K_{a2}$）又能水解（$K_h = K_w / K_{a1}$）。由质子守恒 $[\\mathrm{H^+}] + [\\mathrm{H_2A}] = [\\mathrm{OH^-}] + [\\mathrm{A^{2-}}]$ 可推得：$[\\mathrm{H^+}] = \\sqrt{\\frac{K_{a1}(K_{a2}[\\mathrm{HA^-}] + K_w)}{K_{a1} + [\\mathrm{HA^-}]}}$。当 $c\\cdot K_{a2} \\gg K_w$ 且 $c \\gg K_{a1}$ 时，可简化为最简式 $[\\mathrm{H^+}] \\approx \\sqrt{K_{a1}K_{a2}}$，即 $\\mathrm{pH} \\approx \\frac{1}{2}(\\mathrm{p}K_{a1} + \\mathrm{p}K_{a2})$。"
        }
      ],
      keys: [
        {
          q: "$K_{a1} = 4.3 \\times 10^{-7}$，$K_{a2} = 5.6 \\times 10^{-11}$，水的自耦电离常数 $K_w = 10^{-14}$",
          m: "三大平衡常数全部给齐，可用于列质子守恒方程并严格检验近似条件。",
          at: [[2, "$c\\cdot K_{a2} = 0.1 \\times 5.6 \\times 10^{-11} = 5.6 \\times 10^{-12} \\gg K_w = 10^{-14}$"]]
        },
        {
          q: "$0.1\\text{ mol/L}$ 的碳酸氢钠溶液",
          m: "给出初始浓度 $c = 0.1\\text{ mol/L}$，用于检验 $[\\mathrm{HCO_3^-}] \\approx c$ 及 $c \\gg K_{a1}$ 的合理性。",
          at: [[2, "$c = 0.1 \\gg K_{a1} = 4.3 \\times 10^{-7}$"]]
        },
        {
          goal: true,
          q: "试计算 $0.1\\text{ mol/L}$ 的碳酸氢钠溶液中的 $\\mathrm{pH}$ 值",
          m: "由质子守恒推导出 $[\\mathrm{H^+}]$，检验近似后求出 $\\mathrm{pH}$ 值。"
        }
      ],
      idea: "先写出 $\\mathrm{NaHCO_3}$ 溶液的质子守恒方程并代换平衡常数，得到两性物质 $[\\mathrm{H^+}]$ 的通用公式；再分别验证 $c K_{a2} \\gg K_w$ 与 $c \\gg K_{a1}$ 两个近似条件均满足，即可用最简式 $[\\mathrm{H^+}] \\approx \\sqrt{K_{a1}K_{a2}}$ 算出精确的 $\\mathrm{pH}$。",
      steps: [
        {
          title: "列出质子守恒方程并推导 $[\\mathrm{H^+}]$ 表达式",
          work: [
            "溶液中存在 $\\mathrm{HCO_3^-}$ 的电离、水解及水的自耦电离，以 $\\mathrm{HCO_3^-}$ 和 $\\mathrm{H_2O}$ 为零水准，得质子守恒：",
            "$[\\mathrm{H^+}] + [\\mathrm{H_2CO_3}] = [\\mathrm{OH^-}] + [\\mathrm{CO_3^{2-}}]$",
            "将 $[\\mathrm{H_2CO_3}] = \\frac{[\\mathrm{H^+}][\\mathrm{HCO_3^-}]}{K_{a1}}$、$[\\mathrm{OH^-}] = \\frac{K_w}{[\\mathrm{H^+}]}$、$[\\mathrm{CO_3^{2-}}] = \\frac{K_{a2}[\\mathrm{HCO_3^-}]}{[\\mathrm{H^+}]}$ 代入得：",
            "$[\\mathrm{H^+}]\\left(1 + \\frac{[\\mathrm{HCO_3^-}]}{K_{a1}}\\right) = \\frac{K_w + K_{a2}[\\mathrm{HCO_3^-}]}{[\\mathrm{H^+}]}$",
            "整理得 $[\\mathrm{H^+}] = \\sqrt{\\frac{K_{a1}(K_{a2}[\\mathrm{HCO_3^-}] + K_w)}{K_{a1} + [\\mathrm{HCO_3^-}]}}$"
          ],
          why: "自主招生解答题不仅看结果，更看重由三大守恒（特别是质子守恒）严谨推导公式的过程。"
        },
        {
          title: "检验近似条件并代入数据求 $\\mathrm{pH}$",
          work: [
            "因 $\\mathrm{HCO_3^-}$ 电离（$K_{a2} = 5.6 \\times 10^{-11}$）与水解（$K_h = \\frac{K_w}{K_{a1}} \\approx 2.33 \\times 10^{-8}$）程度都很微弱，故 $[\\mathrm{HCO_3^-}] \\approx c = 0.1\\text{ mol/L}$",
            "检验近似条件：$c\\cdot K_{a2} = 0.1 \\times 5.6 \\times 10^{-11} = 5.6 \\times 10^{-12} \\gg K_w = 10^{-14}$（比值 $560 > 20$），且 $c = 0.1 \\gg K_{a1} = 4.3 \\times 10^{-7}$（比值 $> 2\\times 10^5$）",
            "因此可简化为 $[\\mathrm{H^+}] \\approx \\sqrt{K_{a1}K_{a2}} = \\sqrt{4.3 \\times 10^{-7} \\times 5.6 \\times 10^{-11}} = \\sqrt{24.08 \\times 10^{-18}} \\approx 4.91 \\times 10^{-9}\\text{ mol/L}$",
            "$\\mathrm{pH} = -\\lg[\\mathrm{H^+}] = \\frac{1}{2}(\\mathrm{p}K_{a1} + \\mathrm{p}K_{a2}) = \\frac{1}{2}(6.367 + 10.252) \\approx 8.31$",
            "故 $0.1\\text{ mol/L}$ 的碳酸氢钠溶液中的 $\\mathrm{pH} \\approx 8.31$"
          ],
          why: "即使保留 $K_w$ 与 $K_{a1}$ 项（甚至精确求解四次电荷守恒方程），所得 $[\\mathrm{H^+}] = 4.912 \\times 10^{-9}\\text{ mol/L}$、$\\mathrm{pH} = 8.3088$，保留两位小数同样为 $8.31$。"
        }
      ],
      crux: 1,
      end: [2, "$\\mathrm{pH} \\approx 8.31$"],
      pitfalls: [
        "只考虑 $\\mathrm{HCO_3^-}$ 的水解（误用 $[\\mathrm{OH^-}] = \\sqrt{c\\cdot K_w/K_{a1}}$ 算得 $\\mathrm{pH} \\approx 9.68$）而忽略了 $\\mathrm{HCO_3^-}$ 自身的第二步电离以及质子转移平衡 $\\mathrm{2HCO_3^- \\rightleftharpoons H_2CO_3 + CO_3^{2-}}$！",
        "直接背诵 $\\mathrm{pH} = \\frac{1}{2}(\\mathrm{p}K_{a1} + \\mathrm{p}K_{a2})$ 而不写推导与近似条件检验，在主观计算大题中容易丢失步骤分。"
      ],
      summary: "算酸式盐溶液 $\\mathrm{pH}$ 必用质子守恒推两性公式，先验 $c K_{a2} \\gg K_w$ 与 $c \\gg K_{a1}$，再由 $\\mathrm{pH} \\approx \\frac{1}{2}(\\mathrm{p}K_{a1} + \\mathrm{p}K_{a2})$ 求解。"
    },

    "11": {
      answer: "（1）$8$；$1/8$（或 $\\frac{1}{8}$）；$2$；$1/2$（或 $\\frac{1}{2}$）\n（2）$4$；$4$\n（3）$6$；$12$\n（4）$2$；$2$",
      knowledge: [
        {
          name: "平行六面体晶胞的均摊法",
          content: "对任意平行六面体晶胞（包括立方晶胞与六方 $60^\\circ/120^\\circ$ 菱柱晶胞）：$8$ 个顶点合计贡献 $1$ 个微粒（立方体中每个顶点为 $8$ 个晶胞共有、占 $\\frac{1}{8}$）；$4$ 条相互平行的棱合计贡献 $1$ 个微粒（立方体中每条棱为 $4$ 个晶胞共有、占 $\\frac{1}{4}$）；每个面心为 $2$ 个晶胞共有、占 $\\frac{1}{2}$；晶胞内部微粒完全属于该晶胞、占 $1$。"
        },
        {
          name: "$\\mathrm{NaCl}$ 晶胞与纤锌矿型 $\\mathrm{ZnS}$ 晶胞的区别",
          content: "$\\mathrm{NaCl}$ 为面心立方结构，一个晶胞含 $4$ 个 $\\mathrm{Na^+}$ 和 $4$ 个 $\\mathrm{Cl^-}$，配位数为 $6$，每个 $\\mathrm{Na^+}$ 周围最近等距的同类 $\\mathrm{Na^+}$ 有 $12$ 个。注意 $\\mathrm{ZnS}$ 存在立方闪锌矿（每晶胞 $4$ 个 $\\mathrm{ZnS}$）与六方纤锌矿（每晶胞 $2$ 个 $\\mathrm{ZnS}$）两种晶型，必须以题图实际给出的晶胞结构为准！"
        }
      ],
      keys: [
        {
          q: "晶体是晶胞通过前后左右上下并置堆砌而来",
          m: "利用空间无缝并置对称性，可直观数出顶点被 $2\\times 2\\times 2 = 8$ 个晶胞共用，面心被左右（或上下/前后）$2$ 个晶胞共用。",
          at: [[1, "同时为 $8$ 个晶胞共有"], [1, "同时为 $2$ 个晶胞共有"]]
        },
        {
          src: "题图",
          q: "中间图 $\\mathrm{NaCl}$ 晶胞（$\\mathrm{Cl^-}$ 位于 $8$ 个顶点和 $6$ 个面心，$\\mathrm{Na^+}$ 位于 $12$ 条棱心和 $1$ 个体心）",
          m: "按均摊法分别计算 $\\mathrm{Na^+}$ 和 $\\mathrm{Cl^-}$ 个数，并围绕体心 $\\mathrm{Na^+}$ 直观数出最近邻的 $\\mathrm{Cl^-}$ 和 $\\mathrm{Na^+}$。",
          at: [[2, "$\\mathrm{Na^+}$ 位于 $12$ 条棱心和 $1$ 个体心"], [3, "以体心 $\\mathrm{Na^+}$ 为观察中心"]]
        },
        {
          src: "题图",
          q: "右图六方纤锌矿型 $\\mathrm{ZnS}$ 晶胞（白球位于 $8$ 个顶点与 $1$ 个晶胞内部，灰球位于 $4$ 条竖棱与 $1$ 个晶胞内部）",
          m: "特别留意右图是六方晶系菱形柱晶胞而非立方闪锌矿晶胞！切勿凭死记硬背填成 $4$ 和 $4$。",
          at: [[4, "右图为六方晶系纤锌矿（wurtzite）型 $\\mathrm{ZnS}$ 晶胞"]]
        },
        {
          goal: true,
          src: "各小题设问",
          q: "求顶点/面心均摊数、$\\mathrm{NaCl}$ 晶胞组成与近邻数、右图 $\\mathrm{ZnS}$ 晶胞组成",
          m: "依次完成晶胞均摊规律、$\\mathrm{NaCl}$ 晶胞组成与近邻数、以及右图 $\\mathrm{ZnS}$ 晶胞组成的计算。"
        }
      ],
      idea: "（1）由三维并置推导出顶点 $1/8$、面心 $1/2$；（2）（3）以 $\\mathrm{NaCl}$ 晶胞体心 $\\mathrm{Na^+}$ 为参考点，均摊求组成并沿三维坐标轴与面对角线数配位数和同类最近邻；（4）紧盯右图实绘的六方纤锌矿型 $\\mathrm{ZnS}$ 晶胞，分别对白球（$8$ 顶点 $+ 1$ 体内）和灰球（$4$ 竖棱 $+ 1$ 体内）均摊计数。",
      steps: [
        {
          title: "（1）推导顶点与面上的均摊规律",
          work: [
            "立方晶胞并置堆砌时，每个顶点周围有前/后、左/右、上/下共 $2 \\times 2 \\times 2 = 8$ 个晶胞相交，故顶点微粒同时为 $8$ 个晶胞共有，每个有 $\\frac{1}{8}$（即 $1/8$）属于该晶胞",
            "每个面只被相邻的两个晶胞夹在中间，故面上微粒同时为 $2$ 个晶胞共有，每个有 $\\frac{1}{2}$（即 $1/2$）属于该晶胞"
          ],
          why: "将空间划分为三个相互垂直的方向（前后、左右、上下），共有晶胞数就是各方向跨越的晶胞数之积。"
        },
        {
          title: "（2）计算 $\\mathrm{NaCl}$ 晶胞中的离子数目",
          work: [
            "由中间图可知：$\\mathrm{Na^+}$ 位于 $12$ 条棱心和 $1$ 个体心，数目为 $12 \\times \\frac{1}{4} + 1 \\times 1 = 4$",
            "$\\mathrm{Cl^-}$ 位于 $8$ 个顶点和 $6$ 个面心，数目为 $8 \\times \\frac{1}{8} + 6 \\times \\frac{1}{2} = 4$",
            "故一个 $\\mathrm{NaCl}$ 晶胞由 $4$ 个 $\\mathrm{Na^+}$ 和 $4$ 个 $\\mathrm{Cl^-}$ 组成"
          ],
          why: "逐一核对图例（实心黑球为 $\\mathrm{Na^+}$、空心白球为 $\\mathrm{Cl^-}$）并代入均摊公式即可。"
        },
        {
          title: "（3）数出 $\\mathrm{NaCl}$ 中每个 $\\mathrm{Na^+}$ 周围最近等距的 $\\mathrm{Cl^-}$ 与 $\\mathrm{Na^+}$",
          work: [
            "以体心 $\\mathrm{Na^+}$ 为观察中心：距它最近且等距（距离 $\\frac{a}{2}$）的 $\\mathrm{Cl^-}$ 位于上、下、左、右、前、后 $6$ 个面心，共 $6$ 个",
            "距体心 $\\mathrm{Na^+}$ 最近且等距（距离 $\\frac{\\sqrt{2}}{2}a$）的同类 $\\mathrm{Na^+}$ 位于晶胞的全部 $12$ 条棱心（$xy$、$yz$、$xz$ 三个互相垂直平面内各 $4$ 个），共 $12$ 个"
          ],
          why: "选取位于晶胞正中央的体心 $\\mathrm{Na^+}$ 来观察，其所有近邻都恰好落在当前晶胞边界上，无需向外拼接相邻晶胞，最不易数漏。"
        },
        {
          title: "（4）均摊计算右图纤锌矿型 $\\mathrm{ZnS}$ 晶胞的离子数目",
          work: [
            "注意观察右图结构：右图为六方晶系纤锌矿（wurtzite）型 $\\mathrm{ZnS}$ 晶胞（底面为 $60^\\circ/120^\\circ$ 菱形）",
            "空心白球分布：$8$ 个位于菱柱顶点（$4$ 个 $60^\\circ$ 锐角顶点各占 $\\frac{1}{12}$，$4$ 个 $120^\\circ$ 钝角顶点各占 $\\frac{1}{6}$，合计 $4\\times\\frac{1}{12} + 4\\times\\frac{1}{6} = 1$；与平行六面体平均 $8\\times\\frac{1}{8}=1$ 完全一致），另有 $1$ 个完全位于晶胞内部，共 $1 + 1 = 2$ 个",
            "实心灰球分布：$4$ 个位于 $4$ 条竖直棱上（$2$ 条 $60^\\circ$ 棱各占 $\\frac{1}{6}$，$2$ 条 $120^\\circ$ 棱各占 $\\frac{1}{3}$，合计 $2\\times\\frac{1}{6} + 2\\times\\frac{1}{3} = 1$；与平行六面体平均 $4\\times\\frac{1}{4}=1$ 完全一致），另有 $1$ 个完全位于晶胞内部，共 $1 + 1 = 2$ 个",
            "因为图例中白球与灰球分别对应 $\\mathrm{Zn^{2+}}$ 和 $\\mathrm{S^{2-}}$（互换对称），所以该晶胞由 $2$ 个 $\\mathrm{Zn^{2+}}$ 和 $2$ 个 $\\mathrm{S^{2-}}$ 组成"
          ],
          why: "所有平行六面体晶胞的 $8$ 个顶点合计必为 $1$、$4$ 条相互平行的棱合计必为 $1$，紧扣题图实际原子位置计数就不会被立方闪锌矿的“$4$ 个”误导。"
        }
      ],
      crux: 4,
      pitfalls: [
        "第（4）问最容易踩的超级大坑：看到“$\\mathrm{ZnS}$ 晶胞”不看右图就凭记忆背诵立方闪锌矿的“$4$ 个 $\\mathrm{Zn^{2+}}$ 和 $4$ 个 $\\mathrm{S^{2-}}$”！本题右图画出的是六方纤锌矿型 $\\mathrm{ZnS}$ 晶胞，正确答案为 $2$ 和 $2$！",
        "第（3）问容易把最近邻同类 $\\mathrm{Na^+}$ 漏数成 $4$ 个或 $8$ 个，务必记住三个正交平面各 $4$ 个，共 $3 \\times 4 = 12$ 个。"
      ],
      summary: "晶胞计数绝不可脱离题图死记硬背，选体心观察近邻最省力，平行六面体晶胞牢记“$8$ 顶点合为 $1$、$4$ 平行棱合为 $1$”。"
    },

    "12": {
      answer: "$17.39\\%$（按 $M(\\mathrm{MnO_2}) = 86.94\\text{ g}\\cdot\\text{mol}^{-1}$ 计；若取整数相对原子质量 $87$ 则为 $17.40\\%$）",
      knowledge: [
        {
          name: "返滴定法（间接滴定法）的核心守恒思想",
          content: "对于难溶固体（如 $\\mathrm{MnO_2}$）难以直接滴定，先加入已知准确量的过量标准还原剂（如 $\\mathrm{Na_2C_2O_4}$）将其完全反应，再用标准氧化剂（$\\mathrm{KMnO_4}$）回滴剩余的还原剂。核心等量关系：$n_{\\text{与待测物反应}} = n_{\\text{加入总量}} - n_{\\text{回滴消耗}}$。"
        },
        {
          name: "分析化学有效数字与摩尔质量取值",
          content: "本题所有原始测定数据（$1.0000\\text{ g}$、$0.4020\\text{ g}$、$0.02000\\text{ mol/L}$、$20.00\\text{ mL}$）均为四位有效数字，规范分析化学计算取 $M(\\mathrm{Na_2C_2O_4}) = 134.00\\text{ g}\\cdot\\text{mol}^{-1}$、$M(\\mathrm{MnO_2}) = 86.94\\text{ g}\\cdot\\text{mol}^{-1}$，最终含量保留四位有效数字。"
        }
      ],
      keys: [
        {
          q: "称取试样 $1.0000\\text{ g}$，在酸性介质中加入过量的 $\\mathrm{Na_2C_2O_4}$（$0.4020\\text{ g}$）",
          m: "给出试样总质量与加入草酸钠总质量，可算出总 $n(\\mathrm{C_2O_4^{2-}}) = \\frac{0.4020}{134.00} = 3.000 \\times 10^{-3}\\text{ mol}$。",
          at: [[1, "$n_{\\text{总}}(\\mathrm{Na_2C_2O_4}) = \\frac{0.4020\\text{ g}}{134.00\\text{ g}\\cdot\\text{mol}^{-1}} = 3.000 \\times 10^{-3}\\text{ mol}$"]]
        },
        {
          q: "用 $0.02000\\text{ mol/L }\\mathrm{KMnO_4}$ 标准溶液滴定，消耗 $\\mathrm{KMnO_4}$ 溶液 $20.00\\text{ mL}$",
          m: "给出返滴定高锰酸钾的浓度与体积，注意将 $20.00\\text{ mL}$ 换算为 $0.02000\\text{ L}$，算出 $n(\\mathrm{KMnO_4}) = 4.000 \\times 10^{-4}\\text{ mol}$。",
          at: [[2, "$n(\\mathrm{KMnO_4}) = 0.02000\\text{ mol/L} \\times 0.02000\\text{ L} = 4.000 \\times 10^{-4}\\text{ mol}$"]]
        },
        {
          q: "$\\mathrm{MnO_2 + C_2O_4^{2-} + 4H^+ = Mn^{2+} + 2CO_2 + 2H_2O}$ 和 $\\mathrm{2MnO_4^- + 5C_2O_4^{2-} + 16H^+ = 2Mn^{2+} + 10CO_2 + 8H_2O}$",
          m: "给出两步反应的精确计量比：$n(\\mathrm{MnO_2}) : n_{\\text{反应}}(\\mathrm{C_2O_4^{2-}}) = 1 : 1$，$n(\\mathrm{MnO_4^-}) : n_{\\text{过量}}(\\mathrm{C_2O_4^{2-}}) = 2 : 5$。",
          at: [[2, "$n_{\\text{过量}}(\\mathrm{C_2O_4^{2-}}) = \\frac{5}{2}n(\\mathrm{KMnO_4}) = 1.000 \\times 10^{-3}\\text{ mol}$"], [3, "$n(\\mathrm{MnO_2}) = n_{\\text{反应}}(\\mathrm{C_2O_4^{2-}}) = 2.000 \\times 10^{-3}\\text{ mol}$"]]
        },
        {
          goal: true,
          q: "请计算试样中 $\\mathrm{MnO_2}$ 的含量",
          m: "由总草酸钠减去过量草酸钠求出与 $\\mathrm{MnO_2}$ 反应的量，再换算为 $\\mathrm{MnO_2}$ 质量分数。"
        }
      ],
      idea: "按返滴定标准三步走：① 算加入的 $\\mathrm{Na_2C_2O_4}$ 总物质的量；② 由消耗的 $\\mathrm{KMnO_4}$ 乘以 $\\frac{5}{2}$ 算过量 $\\mathrm{C_2O_4^{2-}}$ 的物质的量；③ 二者作差即得与 $\\mathrm{MnO_2}$ 反应的 $\\mathrm{C_2O_4^{2-}}$（等于 $n(\\mathrm{MnO_2})$），最后乘以摩尔质量除以试样总质量得百分含量。",
      steps: [
        {
          title: "计算加入的 $\\mathrm{Na_2C_2O_4}$ 总物质的量",
          work: [
            "$M(\\mathrm{Na_2C_2O_4}) = 2\\times 22.99 + 2\\times 12.01 + 4\\times 16.00 = 134.00\\text{ g}\\cdot\\text{mol}^{-1}$",
            "$n_{\\text{总}}(\\mathrm{Na_2C_2O_4}) = \\frac{0.4020\\text{ g}}{134.00\\text{ g}\\cdot\\text{mol}^{-1}} = 3.000 \\times 10^{-3}\\text{ mol}$"
          ],
          why: "$0.4020 / 134.00 = 0.003000$ 恰好整除，说明本题数据经过精密设计，可立刻确认摩尔质量核算无误。"
        },
        {
          title: "计算返滴定消耗的过量 $\\mathrm{C_2O_4^{2-}}$ 物质的量",
          work: [
            "$n(\\mathrm{KMnO_4}) = 0.02000\\text{ mol/L} \\times 0.02000\\text{ L} = 4.000 \\times 10^{-4}\\text{ mol}$",
            "由 $\\mathrm{2MnO_4^- + 5C_2O_4^{2-} + 16H^+ = 2Mn^{2+} + 10CO_2 + 8H_2O}$ 可知：",
            "$n_{\\text{过量}}(\\mathrm{C_2O_4^{2-}}) = \\frac{5}{2}n(\\mathrm{KMnO_4}) = 1.000 \\times 10^{-3}\\text{ mol}$"
          ],
          why: "根据 $\\mathrm{MnO_4^-}$ 与 $\\mathrm{C_2O_4^{2-}}$ 的 $2:5$ 计量比，由滴定剂用量反推出未被 $\\mathrm{MnO_2}$ 消耗的剩余草酸根。"
        },
        {
          title: "作差求 $n(\\mathrm{MnO_2})$ 及试样中 $\\mathrm{MnO_2}$ 质量分数",
          work: [
            "与 $\\mathrm{MnO_2}$ 反应的 $\\mathrm{C_2O_4^{2-}}$ 为：$n_{\\text{反应}}(\\mathrm{C_2O_4^{2-}}) = 3.000 \\times 10^{-3} - 1.000 \\times 10^{-3} = 2.000 \\times 10^{-3}\\text{ mol}$",
            "由 $\\mathrm{MnO_2 + C_2O_4^{2-} + 4H^+ = Mn^{2+} + 2CO_2 + 2H_2O}$ 可知 $n(\\mathrm{MnO_2}) = n_{\\text{反应}}(\\mathrm{C_2O_4^{2-}}) = 2.000 \\times 10^{-3}\\text{ mol}$",
            "取 $M(\\mathrm{MnO_2}) = 54.94 + 2\\times 16.00 = 86.94\\text{ g}\\cdot\\text{mol}^{-1}$，则 $m(\\mathrm{MnO_2}) = 2.000 \\times 10^{-3}\\text{ mol} \\times 86.94\\text{ g}\\cdot\\text{mol}^{-1} = 0.1739\\text{ g}$",
            "试样中 $\\mathrm{MnO_2}$ 的质量分数：$w(\\mathrm{MnO_2}) = \\frac{0.1739\\text{ g}}{1.0000\\text{ g}} \\times 100\\% = 17.39\\%$",
            "故试样中 $\\mathrm{MnO_2}$ 的含量为 $17.39\\%$（若按整数相对原子质量 $M(\\mathrm{MnO_2}) = 87\\text{ g}\\cdot\\text{mol}^{-1}$ 计，则为 $17.40\\%$）"
          ],
          why: "本题数据全按四位有效数字给出，采用分析化学标准摩尔质量 $86.94\\text{ g}\\cdot\\text{mol}^{-1}$ 得到 $17.39\\%$ 最严谨，同时注明整数相对原子质量结果 $17.40\\%$。"
        }
      ],
      crux: 2,
      end: [3, "$17.39\\%$"],
      pitfalls: [
        "忘记将 $20.00\\text{ mL}$ 换算为 $0.02000\\text{ L}$，导致数量级差 $1000$ 倍。",
        "误把 $\\mathrm{2MnO_4^- \\sim 5C_2O_4^{2-}}$ 乘反成 $\\frac{2}{5}$ 而非 $\\frac{5}{2}$，可直接用得失电子守恒交叉校验：$\\mathrm{MnO_4^- \\to Mn^{2+}}$ 得 $5e^-$，$\\mathrm{C_2O_4^{2-} \\to 2CO_2}$ 失 $2e^-$，所以 $5n(\\mathrm{MnO_4^-}) = 2n_{\\text{过量}}(\\mathrm{C_2O_4^{2-}})$。"
      ],
      summary: "返滴定计算紧抓“总量 $-$ 过量 $=$ 实际反应量”，并用得失电子守恒（$2n(\\mathrm{MnO_2}) + 5n(\\mathrm{KMnO_4}) = 2n_{\\text{总}}(\\mathrm{Na_2C_2O_4})$）一步验算最保险。"
    }
  }
};
