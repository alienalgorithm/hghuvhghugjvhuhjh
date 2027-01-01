/**
 * 济南本地题库 · 所有知识点（#/knowledge）
 * 多学科双视图知识图谱（已上线：初中数学 38 阶 · 初中物理 38 阶）：
 * 1) 按年级时间线：一条竖线阶梯式向上，逐步攀升
 * 2) 按中考考频概率与复习优先级（从高到低排序）：基于本站全部真实济南中考真题 + 各区一模/二模/三模卷实时统计出题概率与复习优先级（P0~P3）
 * 每阶均配：核心知识与定理公式 + 济南中考考频剖析 + 避坑提醒 + 2~3 道分步精讲母题例题 + 本站济南真题一键直刷与原卷定位。
 */
(function () {
  "use strict";
  const D = window.QCData, E = window.QuanchengExamEngine, UI = window.QCUI, C = window.QCCore;
  const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  const loadLS = (k, f) => { try { const v = JSON.parse(localStorage.getItem(k)); return v === null ? f : v; } catch { return f; } };
  const saveLS = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

  const KEY_DONE = "quancheng_kn_done_v1";

  const MATH_STAGES = [
    { id: "g7a", short: "七上", name: "第 1 阶 · 七年级上学期", sub: "北师大版 6 章核心 · 奠基起跑：从算术迈向有理数、整式代数与空间几何", color: "#2563eb", soft: "#eff6ff" },
    { id: "g7b", short: "七下", name: "第 2 阶 · 七年级下学期", sub: "北师大版 6 章核心 · 能力跃迁：整式乘除公式与全等/轴对称几何证明启蒙", color: "#0891b2", soft: "#ecfeff" },
    { id: "g8a", short: "八上", name: "第 3 阶 · 八年级上学期", sub: "北师大版 7 章核心 · 数形结合：勾股定理、实数根式、坐标系与一次函数", color: "#059669", soft: "#ecfdf5" },
    { id: "g8b", short: "八下", name: "第 4 阶 · 八年级下学期", sub: "北师大版 6 章核心 · 变形攻坚：不等式、旋转对称、因式分解、分式与平行四边形", color: "#d97706", soft: "#fffbeb" },
    { id: "g9a", short: "九上", name: "第 5 阶 · 九年级上学期", sub: "北师大版核心主力 · 中考主战场：特殊平行四边形、一元二次方程、相似与反比例", color: "#ea580c", soft: "#fff7ed" },
    { id: "g9b", short: "九下", name: "第 6 阶 · 九年级下学期", sub: "北师大版终极三章 · 压轴封神：锐角三角函数、二次函数压轴与圆综合", color: "#7c3aed", soft: "#f5f3ff" },
    { id: "zk",  short: "中考冲刺", name: "第 7 阶 · 济南中考综合压轴总复习", sub: "贯通初中三年高频专题：尺规作图、方程函数建模应用与规律新定义拓展", color: "#dc2626", soft: "#fef2f2" }
  ];

  const PHY_STAGES = [
    { id: "p8a", short: "八上", name: "第 1 阶 · 八年级上学期", sub: "沪科版第 1–7 章核心 · 物理启蒙：测量与运动、声现象、光与透镜、质量密度及力学基础（济南初中物理自八年级开设）", color: "#2563eb", soft: "#eff6ff" },
    { id: "p8b", short: "八下", name: "第 2 阶 · 八年级下学期", sub: "沪科版第 8–11 章核心 · 力学攻坚：固体/液体/大气与流体压强、浮力浮沉、功功率、杠杆滑轮机械效率及微观世界", color: "#059669", soft: "#ecfdf5" },
    { id: "p9a", short: "九上", name: "第 3 阶 · 九年级上学期", sub: "沪科版第 12–16 章核心 · 热电主战场：物态变化、内能比热容与热机、串并联电路、欧姆定律、电功率、焦耳定律与家庭用电", color: "#ea580c", soft: "#fff7ed" },
    { id: "p9b", short: "九下", name: "第 4 阶 · 九年级下学期", sub: "沪科版第 17–20 章收官 · 磁电前沿：磁场与电生磁、电磁继电器、电动机与发电机、电磁波通信、新材料与能源", color: "#7c3aed", soft: "#f5f3ff" },
    { id: "pzk", short: "中考冲刺", name: "第 5 阶 · 济南中考实验与压轴专题总复习", sub: "贯通初中物理全盘：六大科学方法、20 大必考实验探究、四大规范作图采分点与力电综合压轴通法", color: "#dc2626", soft: "#fef2f2" }
  ];

  const CHEM_STAGES = [
    { id: "c9a", short: "九上", name: "第 1 阶 · 九年级上学期", sub: "鲁教版第 1–6 单元核心 · 化学启蒙：变化与实验规范、微粒元素化学式、水与溶液、空气氧气、质量守恒与碳世界", color: "#059669", soft: "#ecfdf5" },
    { id: "c9b", short: "九下", name: "第 2 阶 · 九年级下学期", sub: "鲁教版第 7–11 单元核心 · 酸碱盐与金属决胜：酸碱中和与变质、溶解度曲线与海水制碱、复分解、金属活动性及化学与社会", color: "#0891b2", soft: "#ecfeff" },
    { id: "czk", short: "中考冲刺", name: "第 3 阶 · 济南中考 60 分非选择与多选压轴总复习", sub: "直击济南中考高分大题：物质检验鉴别除杂、三大气体制取与万能瓶、化工流程框图推断、成分探究及元素守恒定量压轴", color: "#dc2626", soft: "#fef2f2" }
  ];

  const CN_STAGES = [
    { id: "cn_base", short: "积累语用", name: "第 1 阶 · 基础积累与语用奠基（七上–九下）", sub: "部编版语言文字底座：字音字形、词语成语、语法病句、修辞标点、文化常识与济南中考情境语用", color: "#2563eb", soft: "#eff6ff" },
    { id: "cn_anc",  short: "古诗文言", name: "第 2 阶 · 古诗文默写与文言诗词攻坚（七上–九下）", sub: "攻克济南中考 33 分古诗文高地：61 篇默写排雷、文言实虚词句式、断句直译、人物品析与诗词鉴赏", color: "#0891b2", soft: "#ecfeff" },
    { id: "cn_cls",  short: "名著整读", name: "第 3 阶 · 部编 12 部必读名著深度精讲（七–九年级）", sub: "吃透济南中考 7 分名著专题：七年级 4 部、八年级 4 部、九年级 4 部全书人物情节与跨书联读模板", color: "#059669", soft: "#ecfdf5" },
    { id: "cn_mod",  short: "现代阅读", name: "第 4 阶 · 现代文阅读全题型通关（文学＋实用非连）", sub: "拿下济南中考 34 分现代文：记叙/散文/小说五大高分题型 ＋ 说明文、议论文与非连续性文本双阶突破", color: "#ea580c", soft: "#fff7ed" },
    { id: "cn_wr",   short: "中考作文", name: "第 5 阶 · 济南中考 60 分大作文满分攻略", sub: "占总分 40% 的头号决胜板块：审题立意选材、记叙文细节结构、议论文规范论证与亮眼开篇结尾卷面红线", color: "#dc2626", soft: "#fef2f2" }
  ];

  const HIS_STAGES = [
    { id: "h7a", short: "七上·古代上", name: "第 1 阶 · 中国古代史（上 · 七年级上册：史前至魏晋南北朝）", sub: "部编版七上核心脉络：中华文明起源、春秋战国百家争鸣、秦汉大一统与丝绸之路、三国两晋南北朝政权分立与民族交融", color: "#2563eb", soft: "#eff6ff" },
    { id: "h7b", short: "七下·古代下", name: "第 2 阶 · 中国古代史（下 · 七年级下册：隋唐至明清）", sub: "部编版七下核心脉络：隋唐大运河科举与盛唐开放、辽宋夏金元并立与经济重心南移、明清君主专制强化与统一多民族国家巩固", color: "#0891b2", soft: "#ecfeff" },
    { id: "h8a", short: "八上·近代史", name: "第 3 阶 · 中国近代史（八年级上册：1840 鸦片战争 → 1949 解放战争）", sub: "部编版八上主线：列强侵华与不平等条约、早期近代化探索、五四建党与农村包围城市、全民族抗战与解放战争胜利", color: "#059669", soft: "#ecfdf5" },
    { id: "h8b", short: "八下·现代史", name: "第 4 阶 · 中国现代史（八年级下册：1949 新中国成立至今）", sub: "部编版八下主线：政权巩固与社会主义制度建立、曲折探索与创业模范、改革开放伟大转折、民族团结祖国统一与国防外交科技", color: "#d97706", soft: "#fffbeb" },
    { id: "h9a", short: "九上·世界近代", name: "第 5 阶 · 世界古代与近代史（九年级上册至九下前两单元）", sub: "亚非欧古文明与中世纪欧洲、文艺复兴与新航路开辟、英法美早期资产阶级革命、两次工业革命、马克思主义与资本主义制度扩展", color: "#ea580c", soft: "#fff7ed" },
    { id: "h9b", short: "九下·现代压轴", name: "第 6 阶 · 世界现代史与济南中考史料小论文压轴总攻", sub: "一战十月革命与凡华体系、大危机罗斯福新政苏联模式与二战、冷战两极格局与战后巨变、多极化全球化 ＋ 济南 50 分材料解析与小论文满分法", color: "#dc2626", soft: "#fef2f2" }
  ];

  const DF_STAGES = [
    { id: "d7",  short: "七年级·成长", name: "第 1 阶 · 成长与生命（七年级上、下册）", sub: "自我认知与学会学习、友谊师长与亲情、珍爱生命与青春自信情绪、集体担当与未成年人六大保护", color: "#2563eb", soft: "#eff6ff" },
    { id: "d8a", short: "八上·规则安全", name: "第 2 阶 · 社会规则、法治底线与国家安全（八年级上册）", sub: "亲社会与理性用网、社会规则尊重文明诚信、一般违法与犯罪刑罚维权、责任奉献与总体国家安全观", color: "#0891b2", soft: "#ecfeff" },
    { id: "d8b", short: "八下·宪法制度", name: "第 3 阶 · 宪法至上、权利义务与国家制度（八年级下册）", sub: "济南道法法治母册：党的领导与宪法监督、公民基本权利义务、根本/基本政治与经济制度、国家机构职权与公平正义", color: "#059669", soft: "#ecfdf5" },
    { id: "d9a", short: "九上·国情家园", name: "第 4 阶 · 富强创新、民主法治与文明中国（九年级上册）", sub: "济南中考最高分值主册：改革开放与共同富裕、创新驱动科技强国、全过程人民民主与依法治国、文化精神生态与祖国统一中国梦", color: "#ea580c", soft: "#fff7ed" },
    { id: "d9b", short: "九下·世界大题", name: "第 5 阶 · 世界舞台、走向未来与济南中考 50 分大题总攻", sub: "经济全球化多极化与人类命运共同体、中国担当中国智慧、少年未来敬业规划 ＋ 济南 50 分材料分析与评析辨析满分法", color: "#dc2626", soft: "#fef2f2" }
  ];

  const GEO_STAGES = [
    { id: "geo7a", short: "七上·地球自然", name: "第 1 阶 · 地球与地图、世界自然地理（七年级上册）", sub: "经纬网与地球运动、等高线地形图、海陆变迁板块构造与世界气候判读、世界人口聚落与发展合作", color: "#2563eb", soft: "#eff6ff" },
    { id: "geo7b", short: "七下·世界区域", name: "第 2 阶 · 世界区域地理：大洲、地区与主要国家（七年级下册）", sub: "亚洲自然格局、东南亚/南亚/西亚热点区域、欧洲西部/撒哈拉以南非洲/极地科考、日本/俄罗斯/美国/巴西/澳大利亚", color: "#0891b2", soft: "#ecfeff" },
    { id: "geo8a", short: "八上·中国自然经济", name: "第 3 阶 · 中国自然环境、资源与经济发展（八年级上册）", sub: "中国疆域行政区划人口民族、三级阶梯地形与季风气候、长江黄河治理、土地水海洋资源与交通农工业布局", color: "#059669", soft: "#ecfdf5" },
    { id: "geo8b", short: "八下·分区与会考", name: "第 4 阶 · 中国四大分区、济南乡土与地理会考综合大题（八年级下册）", sub: "秦岭—淮河与北方/南方/西北/青藏四大区域、港澳台与山东济南乡土地理 ＋ 济南地理学考 50 分综合读图大题万能模板", color: "#dc2626", soft: "#fef2f2" }
  ];

  const BIO_STAGES = [
    { id: "bio7a", short: "细胞与植物", name: "第 1 阶 · 细胞结构、生物体层次与绿色植物（七上/八上植物核心）", sub: "科学探究与显微镜操作、动植物细胞分裂分化、植物五大类群、蒸腾/光合/呼吸三大作用及种子枝芽开花结果与无性生殖", color: "#059669", soft: "#ecfdf5" },
    { id: "bio7b", short: "人体与健康", name: "第 2 阶 · 生物圈中的人：人体四大系统与调节免疫（七年级下册核心）", sub: "营养消化与合理膳食、肺通气与气体交换、血液血管心脏双循环、泌尿与尿液形成、神经感官激素调节及传染病免疫急救", color: "#2563eb", soft: "#eff6ff" },
    { id: "bio8a", short: "动物遗传进化", name: "第 3 阶 · 动物、微生物生物技术、生殖发育与遗传进化（八年级上册）", sub: "动物类群与骨关节肌肉运动、细菌真菌病毒发酵与转基因克隆、昆虫两栖鸟人发育、孟德尔遗传性别决定与达尔文进化分类", color: "#ea580c", soft: "#fff7ed" },
    { id: "bio8b", short: "生态与会考", name: "第 4 阶 · 生态系统生物多样性与济南生物会考 50 分实验识图压轴（八下）", sub: "生态系统食物链能量流动与生物多样性保护 ＋ 济南生物学业水平考试 50 分综合识图、探究实验设计与曲线遗传压轴满分法", color: "#dc2626", soft: "#fef2f2" }
  ];

  const SUB_CONFIGS = {
    "数学": {
      slug: "math",
      script: "data/math-ladder.js",
      scriptVer: "1",
      globalKey: "QC_MATH_LADDER",
      defaultOpen: "m01",
      badge: "38 阶已全通",
      edition: "济南北师大版教材进度",
      heroExtra: "",
      grades: ["七年级", "八年级", "九年级"],
      timelineBtn: "📈 按年级时间线（七上 → 中考阶梯）",
      searchPlaceholder: "搜知识点、公式、模型或优先级（如：P0、将军饮马、铅垂高、韦达定理、垂径定理）",
      sampleNoteTail: "底层运算/勾股等工具考点亦会高频融合于压轴大题",
      stages: MATH_STAGES,
      stageMap: new Map(MATH_STAGES.map((s) => [s.id, s]))
    },
    "物理": {
      slug: "physics",
      script: "data/physics-ladder.js",
      scriptVer: "1",
      globalKey: "QC_PHYSICS_LADDER",
      defaultOpen: "p01",
      badge: "38 阶已全通",
      edition: "济南沪科版初中物理现行体系",
      heroExtra: "（济南初中物理自八年级正式开设，七年级不开设物理课，零基础可直接从第 1 阶一路攀升至中考）",
      grades: ["八年级", "九年级"],
      timelineBtn: "📈 按年级时间线（八上 → 中考阶梯）",
      searchPlaceholder: "搜知识点、公式、实验或优先级（如：P0、阿基米德、欧姆定律、凸透镜成像、焦耳定律、多挡位）",
      sampleNoteTail: "受力分析、单位换算与串并联基础亦会高频融合于力电综合压轴大题",
      stages: PHY_STAGES,
      stageMap: new Map(PHY_STAGES.map((s) => [s.id, s]))
    },
    "化学": {
      slug: "chemistry",
      script: "data/chem-ladder.js",
      scriptVer: "1",
      globalKey: "QC_CHEM_LADDER",
      defaultOpen: "c01",
      badge: "26 阶已全通",
      edition: "济南鲁教版初中化学现行体系",
      heroExtra: "（济南六三制初中化学自九年级正式开设，五四制自八年级开设，零基础均可从第 1 阶按阶梯直通中考）",
      grades: ["九年级"],
      timelineBtn: "📈 按学期时间线（九上 → 九下 → 中考压轴）",
      searchPlaceholder: "搜知识点、方程式、实验或优先级（如：P0、溶解度曲线、金属活动性、复分解、除杂、元素守恒）",
      sampleNoteTail: "化学用语、方程式配平与溶解性口诀亦会高频融合于工业流程与探究压轴大题",
      stages: CHEM_STAGES,
      stageMap: new Map(CHEM_STAGES.map((s) => [s.id, s]))
    },
    "语文": {
      slug: "chinese",
      script: "data/cn-ladder.js",
      scriptVer: "1",
      globalKey: "QC_CN_LADDER",
      defaultOpen: "cn01",
      badge: "30 阶已全通",
      edition: "济南部编人教版初中语文现行体系（150 分中考制）",
      heroExtra: "（打通七年级上册至九年级中考全部五大能力模块：基础语用、古诗文言、12 部必读名著、现代文阅读与 60 分大作文）",
      grades: ["七年级", "八年级", "九年级"],
      timelineBtn: "📈 按能力进阶阶梯（基础积累 → 中考 150 分）",
      searchPlaceholder: "搜知识点、题型、名著或优先级（如：P0、病句、文言断句、朝花夕拾、伏笔、非连续性文本、作文立意）",
      sampleNoteTail: "修辞、语法、标点与文化常识亦会高频渗透于古诗文赏析、现代文与写作之中",
      stages: CN_STAGES,
      stageMap: new Map(CN_STAGES.map((s) => [s.id, s]))
    },
    "历史": {
      slug: "history",
      script: "data/his-ladder.js",
      scriptVer: "1",
      globalKey: "QC_HIS_LADDER",
      defaultOpen: "h01",
      badge: "29 阶已全通",
      edition: "济南部编人教版初中历史六册现行体系（100 分学业水平考试制）",
      heroExtra: "（贯通七上至九下中国古代史、中国近现代史、世界古近现代史全脉络 ＋ 济南 50 分材料解析与观点论述小论文满分模板）",
      grades: ["七年级", "八年级", "九年级"],
      timelineBtn: "📈 按朝代与年级时间线（史前文明 → 当代世界与小论文）",
      searchPlaceholder: "搜朝代、条约、事件、人物或优先级（如：P0、科举制、辛亥革命、改革开放、工业革命、小论文）",
      sampleNoteTail: "跨朝代综合大题与历史小论文会高频串联政治、经济、思想与中外对比主线",
      stages: HIS_STAGES,
      stageMap: new Map(HIS_STAGES.map((s) => [s.id, s]))
    },
    "道法": {
      slug: "daofa",
      script: "data/df-ladder.js",
      scriptVer: "1",
      globalKey: "QC_DF_LADDER",
      defaultOpen: "d01",
      badge: "23 阶已全通",
      edition: "济南部编人教版初中道德与法治六册现行体系（100 分学业水平考试制）",
      heroExtra: "（打通七上至九下成长法治、宪法制度、国情发展与世界舞台全脉络 ＋ 济南 50 分时政材料分析、评析辨析与倡议大题满分模板）",
      grades: ["七年级", "八年级", "九年级"],
      timelineBtn: "📈 按年级与模块时间线（成长奠基 → 宪法法治 → 国情世界）",
      searchPlaceholder: "搜考点、制度、时政或优先级（如：P0、宪法、全过程人民民主、高质量发展、创新、公平正义、评析题）",
      sampleNoteTail: "重大时政与综合情境大题会高频跨册融合法治、国情与青少年责任担当",
      stages: DF_STAGES,
      stageMap: new Map(DF_STAGES.map((s) => [s.id, s]))
    },
    "地理": {
      slug: "geography",
      script: "data/geo-ladder.js",
      scriptVer: "2",
      globalKey: "QC_GEO_LADDER",
      defaultOpen: "g01",
      badge: "18 阶已全通",
      edition: "济南商务星球版/新课标初中地理四册现行体系（八年级学业水平结业会考 · 100 分制）",
      heroExtra: "（济南初中地理在七、八年级开设并于八年级下学期 6 月进行学业水平结业考试，贯通地球地图、世界区域、中国地理与综合读图大题全体系）",
      grades: ["七年级", "八年级"],
      timelineBtn: "📈 按学期与区域时间线（七上地球 → 八下会考读图）",
      searchPlaceholder: "搜地形、气候、区域、大河或优先级（如：P0、等高线、经纬网、马六甲、秦岭淮河、黄河、读图模型）",
      sampleNoteTail: "读图定位、气候判读与区域人地协调分析会高频融入每一道综合大题",
      stages: GEO_STAGES,
      stageMap: new Map(GEO_STAGES.map((s) => [s.id, s]))
    },
    "生物": {
      slug: "biology",
      script: "data/bio-ladder.js",
      scriptVer: "1",
      globalKey: "QC_BIO_LADDER",
      defaultOpen: "b01",
      badge: "16 阶已全通",
      edition: "济南版/新课标初中生物学四册现行体系（八年级学业水平结业会考 · 100 分制）",
      heroExtra: "（济南初中生物在七、八年级开设并于八年级下学期 6 月进行学业水平结业考试，贯通细胞植物、人体四大系统、遗传进化、生态及 50 分实验识图压轴全体系）",
      grades: ["七年级", "八年级"],
      timelineBtn: "📈 按模块与年级时间线（细胞植物 → 人体系统 → 遗传生态与实验压轴）",
      searchPlaceholder: "搜结构、生理、遗传、实验或优先级（如：P0、光合作用、血液循环、尿液形成、反射弧、孟德尔、食物链）",
      sampleNoteTail: "科学探究对照实验设计、人体四大系统串联与光合呼吸曲线会高频融入每一道会考综合大题",
      stages: BIO_STAGES,
      stageMap: new Map(BIO_STAGES.map((s) => [s.id, s]))
    }
  };

  const ACTIVE_SUBS = ["数学", "物理", "化学", "语文", "历史", "道法", "地理", "生物"];
  const COMING_SUBS = ["英语"];

  const PRIORITIES = [
    { id: "p0", code: "P0", short: "P0 必抢满分", name: "P0 · 必抢满分级（中考/模考主考概率 ≥ 80%）", sub: "几乎套套必考的济南中考铁打核心，一轮复习必须最先吃透、确保零失分", color: "#dc2626", soft: "#fef2f2" },
    { id: "p1", code: "P1", short: "P1 核心拉分", name: "P1 · 核心拉分级（中考/模考主考概率 50%–79%）", sub: "高频主干考点与中档/压轴大题常客，是冲刺重点高中最关键的提分抓手", color: "#ea580c", soft: "#fff7ed" },
    { id: "p2", code: "P2", short: "P2 稳拿常考", name: "P2 · 稳拿常考级（中考/模考主考概率 20%–49%）", sub: "周期性轮考与中档稳分模块，二轮专项查漏补缺性价比极高", color: "#2563eb", soft: "#eff6ff" },
    { id: "p3", code: "P3", short: "P3 衔接基石", name: "P3 · 衔接基石级（独立主考 < 20% · 多融合进大题）", sub: "同步期中期末必考基石，中考时常作为底层工具渗透于综合实验与压轴大题中", color: "#059669", soft: "#ecfdf5" }
  ];
  const PRIO_MAP = new Map(PRIORITIES.map((p) => [p.id, p]));

  let BANK = null, bankJob = null, rootEl = null, bound = false;
  const subJobs = {};
  const subCache = {}; // subject -> { ladder, topicRowsMap, topicStatsMap, sampleMeta }
  const doneSet = new Set(loadLS(KEY_DONE, []));

  const S = {
    subject: "数学",
    mode: "timeline", // "timeline" | "priority"
    stage: "",
    prio: "",
    gradeFilter: "",
    q: "",
    onlyTodo: false,
    openIds: new Set(["m01"]),
    bankOpen: new Set(),
    bankFilter: {}, // stepId -> { grade: '', kind: '', level: '' }
    bankLimit: {},
    hideSol: new Set()
  };

  const curCfg = () => SUB_CONFIGS[S.subject] || SUB_CONFIGS["数学"];
  const curData = () => subCache[S.subject] || null;
  const stepKey = (st) => (st.bankMode ? `__${st.bankMode}` : st.bankTopic);

  function isZKPaper(p) {
    if (!p) return false;
    const s = `${p.term || ""} ${p.examType || ""} ${p.id || ""}`;
    const t = `${p.term || ""} ${p.title || ""}`;
    return /中考真题|zhongkao|\bzk\b/i.test(s) && !/模/.test(t);
  }
  function isMockPaper(p) {
    if (!p || isZKPaper(p)) return false;
    const s = `${p.term || ""} ${p.examType || ""} ${p.id || ""} ${p.title || ""}`;
    if (/期中|期末|月考|学情自测|开学|摸底|周测|单元|贯通/.test(s)) return false;
    if (/-a-/.test(p.id || "")) return false;
    return /一模|二模|三模|mock|ym[123]|中考模拟|学考.*模拟|冲刺联考/i.test(s);
  }

  function renderMathHTML(str) {
    const raw = C && C.typo ? C.typo(str == null ? "" : String(str), S.subject) : String(str ?? "");
    const tokens = [];
    const masked = raw.replace(/\$\$[\s\S]+?\$\$|\$[^$]+?\$/g, (part) => {
      const idx = tokens.length;
      if (/^\$\$[\s\S]+\$\$$/.test(part)) {
        const tex = part.slice(2, -2);
        tokens.push(`<span class="mx mx-display" data-tex="${esc(tex)}">${esc(tex)}</span>`);
      } else {
        const tex = part.slice(1, -1);
        tokens.push(`<span class="mx" data-tex="${esc(tex)}">${esc(tex)}</span>`);
      }
      return `\u0001KM${idx}\u0002`;
    });
    return esc(masked)
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/\n/g, "<br>")
      .replace(/\u0001KM(\d+)\u0002/g, (_, i) => tokens[Number(i)] || "");
  }

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const sc = document.createElement("script");
      sc.src = src;
      sc.onload = () => resolve();
      sc.onerror = () => reject(new Error("failed to load " + src));
      document.head.appendChild(sc);
    });
  }

  function ensureBank() {
    if (BANK) return Promise.resolve(BANK);
    if (!bankJob) {
      bankJob = D.bank().then((bk) => {
        BANK = bk || window.QC_BANK || { r: [], p: [], t: [] };
        return BANK;
      }).catch((err) => {
        bankJob = null;
        throw err;
      });
    }
    return bankJob;
  }

  async function ensureLoaded(sub) {
    const subject = sub || S.subject;
    if (subCache[subject]) return subCache[subject];
    const cfg = SUB_CONFIGS[subject];
    if (!cfg) throw new Error("unknown subject " + subject);
    if (!subJobs[subject]) {
      const v = (window.QC_INDEX && window.QC_INDEX.built) || "1";
      subJobs[subject] = Promise.all([
        window[cfg.globalKey] ? Promise.resolve() : loadScript(`${cfg.script}?v=${encodeURIComponent(v)}-${cfg.scriptVer}`),
        ensureBank()
      ]).then(() => {
        const ladder = window[cfg.globalKey] || { steps: [] };
        subCache[subject] = buildSubjectStats(subject, ladder);
        return subCache[subject];
      }).catch((err) => {
        subJobs[subject] = null;
        throw err;
      });
    }
    return await subJobs[subject];
  }

  function buildSubjectStats(subject, ladder) {
    const topicRowsMap = new Map();
    const topicStatsMap = new Map();
    const allIndexPapers = (window.QC_INDEX && window.QC_INDEX.papers) || [];
    const subPapers = allIndexPapers.filter((p) => p.subject === subject);
    const zkSetAll = new Set(subPapers.filter(isZKPaper).map((p) => p.id));
    const mockSetAll = new Set(subPapers.filter(isMockPaper).map((p) => p.id));
    const examTotal = zkSetAll.size + mockSetAll.size;
    const useAllMode = examTotal < 5 && subPapers.length > 0;
    const denomTotal = useAllMode ? subPapers.length : examTotal;

    const rawStats = new Map();
    const addRow = (key, row, isZk, isMk) => {
      let arr = topicRowsMap.get(key);
      if (!arr) { arr = []; topicRowsMap.set(key, arr); }
      arr.push(row);
      let st = rawStats.get(key);
      if (!st) { st = { zkHits: new Set(), mockHits: new Set(), allHits: new Set(), zkQ: 0, mockQ: 0, allQ: 0, subjQ: 0 }; rawStats.set(key, st); }
      st.allQ++;
      st.allHits.add(row.paperId);
      if (row.isSubj) st.subjQ++;
      if (isZk) { st.zkHits.add(row.paperId); st.zkQ++; }
      else if (isMk) { st.mockHits.add(row.paperId); st.mockQ++; }
    };

    let subQTotal = 0;
    if (BANK && Array.isArray(BANK.r)) {
      for (let i = 0; i < BANK.r.length; i++) {
        const r = BANK.r[i];
        const pid = BANK.p[r[0]];
        const p = D.get(pid);
        if (!p || p.subject !== subject) continue;
        const t = BANK.t[r[3]];
        if (!t) continue;
        subQTotal++;
        const isZk = zkSetAll.has(pid);
        const isMk = mockSetAll.has(pid);
        const row = {
          paperId: pid,
          secId: r[1],
          num: r[2],
          isSubj: Boolean(r[4]),
          isZk,
          isMock: isMk,
          isExam: isZk || isMk,
          grade: p.grade || "",
          district: p.district || "",
          year: String(p.year || ""),
          title: p.shortTitle || p.title || pid,
          term: p.term || p.examType || ""
        };
        addRow(t, row, isZk, isMk);
        if (subject === "物理") {
          if (/exp|实验|探究/i.test(row.secId) || t === "实验与综合") addRow("__sec_exp", row, isZk, isMk);
          if (/calc|draw|comp|计算|作图/i.test(row.secId) || row.isSubj) addRow("__sec_calc", row, isZk, isMk);
        }
        if (subject === "历史" && row.isSubj) {
          addRow("__his_essay", row, isZk, isMk);
        }
        if (subject === "道法" && row.isSubj) {
          addRow("__df_essay", row, isZk, isMk);
        }
        if (subject === "地理" && row.isSubj) {
          addRow("__geo_essay", row, isZk, isMk);
        }
        if (subject === "生物" && row.isSubj) {
          addRow("__bio_essay", row, isZk, isMk);
        }
      }
    }

    if (subject === "语文") {
      for (const p of subPapers) {
        if (!p.n || !p.n[1]) continue;
        const isZk = zkSetAll.has(p.id);
        const isMk = mockSetAll.has(p.id);
        addRow("__cn_writing", {
          paperId: p.id,
          secId: "",
          num: "",
          isSubj: true,
          isWriting: true,
          isZk,
          isMock: isMk,
          isExam: isZk || isMk,
          grade: p.grade || "",
          district: p.district || "",
          year: String(p.year || ""),
          title: p.shortTitle || p.title || p.id,
          term: p.term || p.examType || ""
        }, isZk, isMk);
      }
    }

    topicRowsMap.forEach((arr) => {
      arr.sort((a, b) => (b.isZk - a.isZk) || (b.isMock - a.isMock) || (Number(b.year || 0) - Number(a.year || 0)) || a.paperId.localeCompare(b.paperId) || (parseInt(a.num, 10) || 0) - (parseInt(b.num, 10) || 0));
    });

    const sampleMeta = {
      zkTotal: zkSetAll.size,
      mockTotal: mockSetAll.size,
      examTotal,
      useAllMode,
      denomTotal,
      subPapersTotal: subPapers.length,
      subQTotal
    };

    const steps = (ladder && ladder.steps) || [];
    steps.forEach((step) => {
      const key = stepKey(step);
      const s = rawStats.get(key) || { zkHits: new Set(), mockHits: new Set(), allHits: new Set(), zkQ: 0, mockQ: 0, allQ: 0, subjQ: 0 };
      const zkHitCount = s.zkHits.size;
      const mockHitCount = s.mockHits.size;
      const allHitCount = s.allHits.size;
      const examHitCount = zkHitCount + mockHitCount;
      const hitNum = useAllMode ? allHitCount : examHitCount;
      const prob = denomTotal ? Math.round((hitNum / denomTotal) * 100) : 0;
      const avgPerExam = denomTotal ? +((useAllMode ? s.allQ : (s.zkQ + s.mockQ)) / denomTotal).toFixed(2) : 0;
      const prioId = prob >= 80 ? "p0" : prob >= 50 ? "p1" : prob >= 20 ? "p2" : "p3";
      const subjPct = s.allQ ? Math.round((s.subjQ / s.allQ) * 100) : 0;
      topicStatsMap.set(key, {
        zkHits: zkHitCount,
        mockHits: mockHitCount,
        allHits: allHitCount,
        examHits: examHitCount,
        examTotal: denomTotal,
        prob,
        avgPerExam,
        allQ: s.allQ,
        examQ: s.zkQ + s.mockQ,
        subjPct,
        prioId,
        prio: PRIO_MAP.get(prioId)
      });
    });

    const ranked = [...steps].sort((a, b) => {
      const sa = topicStatsMap.get(stepKey(a)), sb = topicStatsMap.get(stepKey(b));
      return (sb.prob - sa.prob) || (sb.zkHits - sa.zkHits) || (sb.avgPerExam - sa.avgPerExam) || (sb.allQ - sa.allQ);
    });
    ranked.forEach((st, idx) => {
      const info = topicStatsMap.get(stepKey(st));
      if (info) info.rank = idx + 1;
    });

    return { ladder, topicRowsMap, topicStatsMap, sampleMeta };
  }

  function getStats(st) {
    const cd = curData();
    const total = (cd && cd.ladder && cd.ladder.steps && cd.ladder.steps.length) || 38;
    const examTotal = (cd && cd.sampleMeta && cd.sampleMeta.examTotal) || 0;
    return (cd && cd.topicStatsMap.get(stepKey(st))) || { zkHits: 0, mockHits: 0, examHits: 0, examTotal, prob: 0, avgPerExam: 0, allQ: 0, examQ: 0, subjPct: 0, prioId: "p3", prio: PRIO_MAP.get("p3"), rank: total };
  }

  function getRows(st) {
    const cd = curData();
    return (cd && cd.topicRowsMap.get(stepKey(st))) || [];
  }

  function getWrongTopicCount(st) {
    if (!E || !E.getWrongBook || st.bankMode) return 0;
    const wb = E.getWrongBook();
    let n = 0;
    for (const w of wb) {
      if (!w.ok && w.subject === S.subject && (w.topic === st.bankTopic || w.knowledgePoint === st.bankTopic)) n++;
    }
    return n;
  }

  function filterSteps() {
    const cd = curData();
    const all = (cd && cd.ladder && cd.ladder.steps) || [];
    const kw = S.q.trim().toLowerCase();
    const list = all.filter((st) => {
      const info = getStats(st);
      if (S.mode === "timeline" && S.stage && st.stage !== S.stage) return false;
      if (S.mode === "priority") {
        if (S.prio && info.prioId !== S.prio) return false;
        if (S.gradeFilter && st.grade !== S.gradeFilter) return false;
      }
      if (S.onlyTodo && doneSet.has(st.id)) return false;
      if (!kw) return true;
      const hay = [
        st.title, st.chapter, st.bankTopic, st.summary, st.jinanFocus, st.prereq, st.nextLink, info.prio.short,
        ...(st.formulas || []),
        ...(st.pitfalls || []),
        ...((st.concepts || []).map((c) => `${c.name} ${c.detail}`)),
        ...((st.examples || []).map((ex) => `${ex.tag} ${ex.stem} ${ex.idea} ${ex.takeaway}`))
      ].join(" ").toLowerCase();
      return hay.includes(kw);
    });
    if (S.mode === "priority") {
      list.sort((a, b) => getStats(a).rank - getStats(b).rank);
    } else {
      list.sort((a, b) => a.step - b.step);
    }
    return list;
  }

  function filteredBankRows(st) {
    const all = getRows(st);
    const f = S.bankFilter[st.id] || { grade: "", kind: "", level: "" };
    return all.filter((r) => {
      if (f.level === "exam" && !r.isExam) return false;
      if (f.grade && r.grade !== f.grade) return false;
      if (f.kind === "obj" && r.isSubj) return false;
      if (f.kind === "subj" && !r.isSubj) return false;
      return true;
    });
  }

  function renderBankDrawer(st) {
    const cfg = curCfg();
    const all = getRows(st);
    const f = S.bankFilter[st.id] || { grade: "", kind: "", level: "" };
    const rows = filteredBankRows(st);
    const limit = S.bankLimit[st.id] || 12;
    const shown = rows.slice(0, limit);
    const gCounts = {};
    cfg.grades.forEach((g) => { gCounts[g] = 0; });
    let examCnt = 0;
    all.forEach((r) => {
      if (r.grade in gCounts) gCounts[r.grade]++;
      if (r.isExam) examCnt++;
    });
    const objCnt = all.filter((r) => !r.isSubj).length;
    const subjCnt = all.length - objCnt;
    const isWrMode = st.bankMode === "cn_writing";

    return `<div class="kn-bank-box" data-bank-box="${esc(st.id)}">
      <div class="kn-bank-bar">
        <div class="kn-bank-filters">
          ${examCnt ? `<div class="kn-fgrp">
            <span>来源</span>
            <button type="button" class="${!f.level ? "on" : ""}" data-kn-bf="${esc(st.id)}" data-bf-k="level" data-bf-v="">全站(${all.length})</button>
            <button type="button" class="${f.level === "exam" ? "on" : ""}" data-kn-bf="${esc(st.id)}" data-bf-k="level" data-bf-v="exam">仅中考/一二模(${examCnt})</button>
          </div>` : ""}
          ${cfg.grades.length > 1 ? `<div class="kn-fgrp">
            <span>年级</span>
            <button type="button" class="${!f.grade ? "on" : ""}" data-kn-bf="${esc(st.id)}" data-bf-k="grade" data-bf-v="">全部</button>
            ${cfg.grades.filter((g) => gCounts[g] > 0).map((g) => `<button type="button" class="${f.grade === g ? "on" : ""}" data-kn-bf="${esc(st.id)}" data-bf-k="grade" data-bf-v="${esc(g)}">${g.replace("年级", "")}(${gCounts[g]})</button>`).join("")}
          </div>` : ""}
          ${!isWrMode ? `<div class="kn-fgrp">
            <span>题型</span>
            <button type="button" class="${!f.kind ? "on" : ""}" data-kn-bf="${esc(st.id)}" data-bf-k="kind" data-bf-v="">全部</button>
            ${objCnt ? `<button type="button" class="${f.kind === "obj" ? "on" : ""}" data-kn-bf="${esc(st.id)}" data-bf-k="kind" data-bf-v="obj">选填(${objCnt})</button>` : ""}
            ${subjCnt ? `<button type="button" class="${f.kind === "subj" ? "on" : ""}" data-kn-bf="${esc(st.id)}" data-bf-k="kind" data-bf-v="subj">解答(${subjCnt})</button>` : ""}
          </div>` : ""}
        </div>
        ${rows.length ? (isWrMode
          ? `<button type="button" class="btn btn-primary btn-sm" data-kn-wr-rand="${esc(st.id)}">随机打开一道作文真题 ↗</button>`
          : `<button type="button" class="btn btn-primary btn-sm" data-kn-drill-filtered="${esc(st.id)}">按当前筛选抽 ${Math.min(10, rows.length)} 题开刷 →</button>`) : ""}
      </div>
      ${rows.length ? `<div class="kn-q-list">${shown.map((r) => `
        <a class="kn-q-row" href="${r.isWriting ? `#/p/${encodeURIComponent(r.paperId)}` : `#/p/${encodeURIComponent(r.paperId)}/${encodeURIComponent(r.secId)}/${encodeURIComponent(r.num)}`}">
          <span class="kn-q-meta">
            ${r.isZk ? `<b class="is-zk">中考</b>` : (r.isMock ? `<b class="is-mk">模考</b>` : `<b>${esc(r.year || "济南")}</b>`)}
            <em>${esc(r.district || r.grade)}</em>
          </span>
          <span class="kn-q-title">${esc(r.title)}</span>
          <span class="kn-q-no">${r.isWriting ? "作文题" : `第 ${esc(r.num)} 题`}</span>
          <span class="kn-q-kind ${r.isSubj ? "is-subj" : ""}">${r.isWriting ? "写作" : (r.isSubj ? "解答" : "选填")}</span>
          <span class="kn-q-go">${r.isWriting ? "去练作文 ↗" : "看原题 ↗"}</span>
        </a>`).join("")}</div>
        ${rows.length > limit ? `<div class="kn-bank-more"><button type="button" class="btn btn-sm" data-kn-more="${esc(st.id)}">再展开 20 道（还有 ${rows.length - limit} 道）</button></div>` : ""}`
        : `<div class="kn-bank-empty">当前筛选组合下暂无真题，点上方「全部」可查看本知识点全部 ${all.length} 道济南真题。</div>`}
    </div>`;
  }

  function renderStepCard(st, accentMeta) {
    const cfg = curCfg();
    const cd = curData();
    const sampleMeta = cd.sampleMeta;
    const isOpen = S.openIds.has(st.id);
    const isDone = doneSet.has(st.id);
    const rows = getRows(st);
    const totalQ = rows.length;
    const wrongN = getWrongTopicCount(st);
    const bankOpened = S.bankOpen.has(st.id);
    const stepStr = String(st.step).padStart(2, "0");
    const info = getStats(st);
    const stageMeta = cfg.stageMap.get(st.stage) || cfg.stages[0];
    const prio = info.prio;
    const isPrioMode = S.mode === "priority";
    const dotLabel = isDone ? "✓" : (isPrioMode ? `#${info.rank}` : stepStr);
    const exList = st.examples || [];
    const exOddClass = exList.length > 1 && exList.length % 2 === 1 ? " is-odd" : "";
    const zujuanHref = st.bankMode === "cn_writing"
      ? `#/zujuan?s=${encodeURIComponent("语文")}&tp=${encodeURIComponent("作文")}`
      : st.bankMode
        ? `#/zujuan?s=${encodeURIComponent(S.subject)}`
        : `#/zujuan?s=${encodeURIComponent(S.subject)}&tp=${encodeURIComponent(st.bankTopic)}`;
    const isWrMode = st.bankMode === "cn_writing";

    return `<article class="kn-node ${isOpen ? "is-open" : ""} ${isDone ? "is-done" : ""}" id="kn-${esc(st.id)}" style="--st-c:${accentMeta.color};--st-soft:${accentMeta.soft}">
      <div class="kn-rail" aria-hidden="true">
        <span class="kn-dot">${dotLabel}</span>
      </div>
      <div class="kn-card">
        <div class="kn-card-head" data-kn-toggle="${esc(st.id)}" role="button" tabindex="0" aria-expanded="${isOpen}">
          <div class="kn-head-main">
            <div class="kn-badges">
              <span class="kn-prio-pill is-${esc(info.prioId)}">${esc(prio.short)}</span>
              <span class="kn-step-pill" style="--pill-c:${stageMeta.color}">${esc(stageMeta.short)} · 第 ${stepStr} 阶</span>
              <span class="kn-chap">${esc(st.chapter)}</span>
              <span class="kn-rank-pill">中考热榜第 ${info.rank} 位</span>
            </div>
            <h3 class="kn-title">${esc(st.title)}</h3>
            <p class="kn-sum">${renderMathHTML(st.summary)}</p>
          </div>
          <div class="kn-head-side">
            <span class="kn-qcnt" title="济南本地题库实配济南本地真题数"><b>${totalQ}</b> 道真题</span>
            ${wrongN ? `<span class="kn-wrong-pill">错题 ${wrongN}</span>` : ""}
            <button type="button" class="kn-done-btn ${isDone ? "on" : ""}" data-kn-done="${esc(st.id)}" title="${isDone ? "取消已学完标记" : "标记本阶梯已掌握"}">${isDone ? "✓ 已掌握" : "○ 打卡"}</button>
            <span class="kn-chev" aria-hidden="true">${isOpen ? "收起 ▴" : "精讲与例题 ▾"}</span>
          </div>
        </div>

        <div class="kn-prob-strip is-${esc(info.prioId)}">
          <div class="kn-prob-meter">
            <span class="kn-prob-lbl">${sampleMeta.useAllMode ? "济南统考卷主考概率" : "济南中考/模考主考概率"}</span>
            <div class="kn-prob-track" role="progressbar" aria-valuenow="${info.prob}" aria-valuemin="0" aria-valuemax="100">
              <i style="width:${Math.max(info.prob, 2)}%"></i>
            </div>
            <strong class="kn-prob-pct">${info.prob}%</strong>
          </div>
          <div class="kn-prob-facts">
            ${sampleMeta.useAllMode
              ? `<span>济南各区统考命中 <b>${info.allHits}/${sampleMeta.subPapersTotal}</b> 套</span>
                 <span>套均 <b>${info.avgPerExam}</b> 题</span>
                 <span>直连济南真题 <b>${info.allQ}</b> 道</span>`
              : `${sampleMeta.zkTotal ? `<span>济南中考命中 <b>${info.zkHits}/${sampleMeta.zkTotal}</b> 套</span>` : ""}
                 <span>一二三模命中 <b>${info.mockHits}/${sampleMeta.mockTotal}</b> 套</span>
                 <span>套均 <b>${info.avgPerExam}</b> 题</span>
                 <span>${sampleMeta.zkTotal ? "中考/模考原题" : "一二三模原题"} <b>${info.examQ}</b> 道</span>`}
          </div>
        </div>

        <div class="kn-bridge">
          <span><b>前置基石：</b>${renderMathHTML(st.prereq)}</span>
          <span class="kn-bridge-arr" aria-hidden="true">→</span>
          <span><b>向上进阶：</b>${renderMathHTML(st.nextLink)}</span>
        </div>

        <div class="kn-quick-bar">
          <div class="kn-quick-acts">
            ${isWrMode
              ? `<button type="button" class="btn btn-primary btn-sm" data-kn-bank="${esc(st.id)}">${bankOpened ? "收起历年真题作文" : `浏览全部 ${totalQ} 道济南真题作文 ▾`}</button>
                 <a class="btn btn-sm" href="#/p/${encodeURIComponent((rows[0] && rows[0].paperId) || "jn-9-zhongkao-cn-2026")}">直达最新济南中考作文真题 ↗</a>`
              : `<button type="button" class="btn btn-primary btn-sm" data-kn-drill="${esc(st.id)}" data-kn-size="10" ${totalQ ? "" : "disabled"}>直接刷 10 道本知识点真题 →</button>
                 ${info.examQ ? `<button type="button" class="btn btn-sm" data-kn-drill-exam="${esc(st.id)}" data-kn-size="10">专刷中考/模考真题(${info.examQ})</button>` : `<button type="button" class="btn btn-sm" data-kn-drill="${esc(st.id)}" data-kn-size="5" ${totalQ ? "" : "disabled"}>速刷 5 题</button>`}
                 <button type="button" class="btn btn-sm ${bankOpened ? "is-active" : ""}" data-kn-bank="${esc(st.id)}" ${totalQ ? "" : "disabled"}>${bankOpened ? "收起真题列表" : `看题库全部 ${totalQ} 道真题 ▾`}</button>`}
            <a class="btn btn-sm" href="${zujuanHref}">去智能组卷 ↗</a>
          </div>
          ${!isOpen ? `<button type="button" class="kn-expand-link" data-kn-toggle="${esc(st.id)}">展开详细精讲 ＋ ${exList.length} 道例题拆解 ▾</button>` : ""}
        </div>

        ${bankOpened ? renderBankDrawer(st) : ""}

        ${isOpen ? `<div class="kn-body">
          <div class="kn-sec">
            <h4><span class="kn-sec-no">01</span>${["数学", "物理", "化学"].includes(S.subject) ? "核心知识体系与定理精讲" : "核心知识体系与考点精讲"}</h4>
            <div class="kn-concepts">
              ${(st.concepts || []).map((c) => `<div class="kn-c-item"><b>${renderMathHTML(c.name)}</b><p>${renderMathHTML(c.detail)}</p></div>`).join("")}
            </div>
          </div>

          ${(st.formulas && st.formulas.length) ? `<div class="kn-sec">
            <h4><span class="kn-sec-no">02</span>${["数学", "物理", "化学"].includes(S.subject) ? "必背核心公式、判定与实用口诀" : "必背答题模板、判别法则与实用口诀"}</h4>
            <ul class="kn-formulas">${st.formulas.map((f) => `<li>${renderMathHTML(f)}</li>`).join("")}</ul>
          </div>` : ""}

          <div class="kn-sec kn-dual">
            <div class="kn-box is-jn">
              <h4><span class="kn-sec-no">03</span>济南中考与区统考高频考法</h4>
              <p>${renderMathHTML(st.jinanFocus)}</p>
            </div>
            <div class="kn-box is-pit">
              <h4><span class="kn-sec-no">04</span>高频扣分陷阱与避坑提醒</h4>
              <ul>${(st.pitfalls || []).map((p) => `<li>${renderMathHTML(p)}</li>`).join("")}</ul>
            </div>
          </div>

          <div class="kn-sec">
            <h4><span class="kn-sec-no">05</span>典型例题分步精讲（共 ${exList.length} 道 · 按济南中考采分点规范书写）</h4>
            <div class="kn-examples${exOddClass}">
              ${exList.map((ex, idx) => {
                const k = `${st.id}_${idx}`;
                const hidden = S.hideSol.has(k);
                return `<div class="kn-ex">
                  <div class="kn-ex-h">
                    <span class="kn-ex-tag">例题 ${idx + 1} · ${esc(ex.tag || "典型例题")}</span>
                    <button type="button" class="kn-ex-tog" data-kn-sol="${esc(k)}">${hidden ? "展开破题思路与规范解答 ▾" : "先藏起解析自己练 ▴"}</button>
                  </div>
                  <div class="kn-ex-stem">${renderMathHTML(ex.stem)}</div>
                  ${hidden ? `<div class="kn-ex-hidden">已隐藏解析——先在草稿纸上独立尝试，再点击右上角「展开破题思路与规范解答」核对！</div>` : `
                  <div class="kn-ex-sol">
                    <div class="kn-ex-idea"><b>【破题思路】</b>${renderMathHTML(ex.idea)}</div>
                    <ol class="kn-ex-steps">${(ex.steps || []).map((step) => `<li>${renderMathHTML(step)}</li>`).join("")}</ol>
                    <div class="kn-ex-ans"><b>【标准答案】</b><span>${renderMathHTML(ex.answer)}</span></div>
                    <div class="kn-ex-tip"><b>【方法提炼】</b>${renderMathHTML(ex.takeaway)}</div>
                  </div>`}
                </div>`;
              }).join("")}
            </div>
          </div>
        </div>` : ""}
      </div>
    </article>`;
  }

  function renderAll() {
    const cd = curData();
    if (!rootEl || !cd) return;
    const cfg = curCfg();
    const sampleMeta = cd.sampleMeta;
    const allSteps = (cd.ladder && cd.ladder.steps) || [];
    const shownSteps = filterSteps();
    const doneCnt = allSteps.filter((st) => doneSet.has(st.id)).length;
    const pct = allSteps.length ? Math.round((doneCnt / allSteps.length) * 100) : 0;
    const totalExamples = allSteps.reduce((acc, st) => acc + (st.examples || []).length, 0);
    const isPrioMode = S.mode === "priority";

    let grouped = [];
    if (isPrioMode) {
      grouped = PRIORITIES.map((pr) => {
        const list = shownSteps.filter((st) => getStats(st).prioId === pr.id);
        const allIn = allSteps.filter((st) => getStats(st).prioId === pr.id);
        const qSum = allIn.reduce((acc, st) => acc + getRows(st).length, 0);
        const dSum = allIn.filter((st) => doneSet.has(st.id)).length;
        return { meta: pr, list, allCount: allIn.length, qSum, dSum };
      }).filter((g) => g.list.length > 0);
    } else {
      grouped = cfg.stages.map((stage) => {
        const list = shownSteps.filter((st) => st.stage === stage.id);
        const allIn = allSteps.filter((st) => st.stage === stage.id);
        const qSum = allIn.reduce((acc, st) => acc + getRows(st).length, 0);
        const dSum = allIn.filter((st) => doneSet.has(st.id)).length;
        return { meta: stage, list, allCount: allIn.length, qSum, dSum };
      }).filter((g) => g.list.length > 0);
    }

    const allOpened = shownSteps.length > 0 && shownSteps.every((st) => S.openIds.has(st.id));

    const sampleDesc = sampleMeta.useAllMode
      ? `<b>${sampleMeta.subPapersTotal} 套济南各区统考真题（共 ${sampleMeta.subQTotal} 道${esc(S.subject)}真题）</b>`
      : sampleMeta.zkTotal > 0
        ? `<b>${sampleMeta.zkTotal} 套济南中考真题 ＋ ${sampleMeta.mockTotal} 套济南各区一二三模真题（共 ${sampleMeta.examTotal} 套大考卷 / ${sampleMeta.subQTotal} 道${esc(S.subject)}真题）</b>`
        : `<b>${sampleMeta.mockTotal} 套济南各区一二三模大考卷（全站共 ${sampleMeta.subPapersTotal} 套卷 / ${sampleMeta.subQTotal} 道${esc(S.subject)}真题）</b>`;
    const sampleShortLbl = sampleMeta.useAllMode ? "济南统考样本" : (sampleMeta.zkTotal > 0 ? "中考/模考样本" : "一二三模样本");
    const sampleNoteHead = sampleMeta.useAllMode
      ? `基于站内 ${sampleMeta.subPapersTotal} 套济南各区统考真题`
      : sampleMeta.zkTotal > 0
        ? `基于站内 ${sampleMeta.zkTotal} 套济南中考 ＋ ${sampleMeta.mockTotal} 套一二三模`
        : `基于站内 ${sampleMeta.mockTotal} 套济南各区九年级一二三模大考卷`;

    rootEl.innerHTML = `
      <div class="kn-hero panel">
        <div class="kn-hero-top">
          <div>
            <div class="kn-kicker">济南本地题库 · 实证大数据知识图谱</div>
            <h1>所有知识点 · 初中${esc(S.subject)}阶梯精讲与中考概率剖析</h1>
            <p>严格对标<b>${esc(cfg.edition)}</b>${esc(cfg.heroExtra)}，并基于本站收录的 ${sampleDesc}实时统计每个知识点的<b>中考出题概率与复习优先级（P0–P3）</b>，支持「按年级时间线」与「按中考概率从高到低」双视图一键切换！</p>
          </div>
          <div class="kn-prog-card">
            <div class="kn-prog-top"><span>${esc(S.subject)} ${allSteps.length} 阶掌握进度</span><b>${doneCnt} / ${allSteps.length} 阶（${pct}%）</b></div>
            <div class="kn-prog-bar"><i style="width:${pct}%"></i></div>
            <div class="kn-prog-stats">
              <div><b>${sampleMeta.denomTotal}</b><span>${sampleShortLbl}</span></div>
              <div><b>${totalExamples}</b><span>分步精讲例题</span></div>
              <div><b>${sampleMeta.subQTotal}</b><span>直连济南真题</span></div>
            </div>
          </div>
        </div>

        <div class="kn-sub-bar" role="tablist" aria-label="学科选择">
          ${ACTIVE_SUBS.map((sub) => {
            const on = S.subject === sub;
            return `<button type="button" class="kn-sub${on ? " on" : ""}" data-kn-sub="${esc(sub)}" aria-selected="${on}">${esc(sub)} <i>${esc(SUB_CONFIGS[sub].badge)}</i></button>`;
          }).join("")}
          ${COMING_SUBS.map((sub) => `<button type="button" class="kn-sub is-soon" data-kn-soon="${esc(sub)}">${esc(sub)} <i>陆续精编</i></button>`).join("")}
        </div>
      </div>

      <div class="kn-toolbar">
        <div class="kn-mode-row">
          <div class="kn-mode-seg" role="tablist" aria-label="知识点划分与排序方式">
            <button type="button" class="${!isPrioMode ? "on" : ""}" data-kn-mode="timeline" aria-selected="${!isPrioMode}">${esc(cfg.timelineBtn)}</button>
            <button type="button" class="${isPrioMode ? "on" : ""}" data-kn-mode="priority" aria-selected="${isPrioMode}">🔥 按中考概率与优先级（从高到低）</button>
          </div>
          <span class="kn-sample-note">实证口径：${sampleNoteHead}「独立主考点」真实命中率（${esc(cfg.sampleNoteTail)}）</span>
        </div>

        ${!isPrioMode ? `<div class="kn-stage-pills" role="group" aria-label="按学期阶梯筛选">
          <button type="button" class="kn-sp ${!S.stage ? "on" : ""}" data-kn-stage="">全部 ${allSteps.length} 阶</button>
          ${cfg.stages.map((st) => {
            const cnt = allSteps.filter((x) => x.stage === st.id).length;
            return `<button type="button" class="kn-sp ${S.stage === st.id ? "on" : ""}" data-kn-stage="${esc(st.id)}" style="--sp-c:${st.color}"><i></i>${esc(st.short)}<span>${cnt}</span></button>`;
          }).join("")}
        </div>` : `<div class="kn-stage-pills" role="group" aria-label="按复习优先级与年级筛选">
          <button type="button" class="kn-sp ${!S.prio ? "on" : ""}" data-kn-prio="">全部优先级(${allSteps.length})</button>
          ${PRIORITIES.map((pr) => {
            const cnt = allSteps.filter((x) => getStats(x).prioId === pr.id).length;
            return `<button type="button" class="kn-sp ${S.prio === pr.id ? "on" : ""}" data-kn-prio="${esc(pr.id)}" style="--sp-c:${pr.color}"><i></i>${esc(pr.short)}<span>${cnt}</span></button>`;
          }).join("")}
          ${cfg.grades.length > 1 ? `<span class="kn-pill-sep" aria-hidden="true">|</span>
          <button type="button" class="kn-sp ${!S.gradeFilter ? "on" : ""}" data-kn-gf="">全年级</button>
          ${cfg.grades.map((g) => `<button type="button" class="kn-sp ${S.gradeFilter === g ? "on" : ""}" data-kn-gf="${esc(g)}">只看${g}</button>`).join("")}` : ""}
        </div>`}

        <div class="kn-search-row">
          <input type="search" id="knSearch" class="kn-search" value="${esc(S.q)}" placeholder="${esc(cfg.searchPlaceholder)}" />
          <label class="kn-chk"><input type="checkbox" id="knOnlyTodo" ${S.onlyTodo ? "checked" : ""} /> 只看未掌握</label>
          <button type="button" class="btn btn-sm" id="knToggleAll">${allOpened ? "全部收起" : "展开全部精讲"}</button>
        </div>
      </div>

      ${grouped.length ? `<div class="kn-ladder">${grouped.map((g) => `
        <section class="kn-stage-sec" data-stage="${esc(g.meta.id)}" style="--st-c:${g.meta.color};--st-soft:${g.meta.soft}">
          <header class="kn-stage-hd">
            <div class="kn-stage-badge">${esc(g.meta.code || g.meta.short)}</div>
            <div class="kn-stage-info">
              <h2>${esc(g.meta.name)}</h2>
              <p>${esc(g.meta.sub)}</p>
            </div>
            <div class="kn-stage-stat">
              <span>已掌握 <b>${g.dSum}/${g.allCount}</b> 阶</span>
              <span>实配 <b>${g.qSum}</b> 道济南真题</span>
            </div>
          </header>
          <div class="kn-timeline">
            ${g.list.map((st) => renderStepCard(st, g.meta)).join("")}
          </div>
        </section>`).join("")}</div>`
        : `<div class="empty"><h3>没有找到匹配的${esc(S.subject)}知识点</h3><p>换个关键词或筛选条件，查看全部 ${allSteps.length} 个初中${esc(S.subject)}知识点。</p><button type="button" class="btn btn-primary" id="knReset">重置筛选查看全部 ${allSteps.length} 阶</button></div>`}
    `;

    if (E && E.typesetMath) {
      requestAnimationFrame(() => E.typesetMath(rootEl));
    }
  }

  async function switchSubject(sub) {
    if (!SUB_CONFIGS[sub] || S.subject === sub) return;
    const cfg = SUB_CONFIGS[sub];
    S.subject = sub;
    S.stage = "";
    S.prio = "";
    S.gradeFilter = "";
    S.q = "";
    S.openIds.add(cfg.defaultOpen);
    try {
      const targetHash = cfg.slug === "math" ? "#/knowledge" : `#/knowledge/${cfg.slug}`;
      if (location.hash !== targetHash) history.replaceState(null, "", targetHash);
    } catch {}
    if (!subCache[sub] && rootEl) {
      rootEl.innerHTML = `<div class="page-t"><div><h1>所有知识点 · 初中${esc(sub)}</h1><p>正在加载初中${esc(sub)}全套阶梯精讲图谱与济南中考概率统计…</p></div></div><div class="x-load"><i></i></div>`;
      try { await ensureLoaded(sub); } catch {
        rootEl.innerHTML = `<div class="page-t"><h1>所有知识点</h1></div><div class="empty"><h3>${esc(sub)}知识图谱未能加载出来</h3><p>请检查网络连接后重试。</p><button type="button" class="btn btn-primary" onclick="location.reload()">重新加载</button></div>`;
        return;
      }
    }
    if (S.subject !== sub) return;
    renderAll();
    document.title = `所有知识点 · 初中${sub}阶梯与中考概率 - 济南本地题库`;
  }

  function bindEvents() {
    if (bound) return;
    bound = true;

    document.addEventListener("input", (ev) => {
      if (!rootEl || !rootEl.contains(ev.target)) return;
      if (ev.target.id === "knSearch") {
        S.q = ev.target.value;
        if (S.q.trim()) filterSteps().slice(0, 6).forEach((st) => S.openIds.add(st.id));
        renderAll();
        const inp = rootEl.querySelector("#knSearch");
        if (inp) { inp.focus(); try { inp.setSelectionRange(inp.value.length, inp.value.length); } catch {} }
      }
    });

    document.addEventListener("change", (ev) => {
      if (!rootEl || !rootEl.contains(ev.target)) return;
      if (ev.target.id === "knOnlyTodo") {
        S.onlyTodo = ev.target.checked;
        renderAll();
      }
    });

    document.addEventListener("click", (ev) => {
      if (!rootEl || !rootEl.contains(ev.target)) return;

      const subBtn = ev.target.closest("[data-kn-sub]");
      if (subBtn) {
        switchSubject(subBtn.dataset.knSub);
        return;
      }

      const soonBtn = ev.target.closest("[data-kn-soon]");
      if (soonBtn) {
        UI.toast(`数学、物理、化学、语文、历史、道法、地理、生物 8 科全知识点精讲均已全通上线，「${soonBtn.dataset.knSoon}」将按最高标准压轴上线`);
        return;
      }

      const modeBtn = ev.target.closest("[data-kn-mode]");
      if (modeBtn) {
        S.mode = modeBtn.dataset.knMode === "priority" ? "priority" : "timeline";
        const first = filterSteps()[0];
        if (first) S.openIds.add(first.id);
        renderAll();
        return;
      }

      const stageBtn = ev.target.closest("[data-kn-stage]");
      if (stageBtn) {
        S.stage = stageBtn.dataset.knStage || "";
        const first = filterSteps()[0];
        if (first) S.openIds.add(first.id);
        renderAll();
        return;
      }

      const prioBtn = ev.target.closest("[data-kn-prio]");
      if (prioBtn) {
        S.prio = prioBtn.dataset.knPrio || "";
        const first = filterSteps()[0];
        if (first) S.openIds.add(first.id);
        renderAll();
        return;
      }

      const gfBtn = ev.target.closest("[data-kn-gf]");
      if (gfBtn) {
        S.gradeFilter = gfBtn.dataset.knGf || "";
        renderAll();
        return;
      }

      if (ev.target.closest("#knReset")) {
        S.stage = ""; S.prio = ""; S.gradeFilter = ""; S.q = ""; S.onlyTodo = false;
        renderAll();
        return;
      }

      if (ev.target.closest("#knToggleAll")) {
        const shown = filterSteps();
        const allOpen = shown.length > 0 && shown.every((st) => S.openIds.has(st.id));
        if (allOpen) shown.forEach((st) => S.openIds.delete(st.id));
        else shown.forEach((st) => S.openIds.add(st.id));
        renderAll();
        return;
      }

      const doneBtn = ev.target.closest("[data-kn-done]");
      if (doneBtn) {
        ev.stopPropagation();
        const id = doneBtn.dataset.knDone;
        if (doneSet.has(id)) { doneSet.delete(id); UI.toast("已取消该知识点掌握标记"); }
        else { doneSet.add(id); UI.toast("打卡成功！继续向下一阶梯攀升"); }
        saveLS(KEY_DONE, [...doneSet]);
        renderAll();
        return;
      }

      const solBtn = ev.target.closest("[data-kn-sol]");
      if (solBtn) {
        const k = solBtn.dataset.knSol;
        if (S.hideSol.has(k)) S.hideSol.delete(k); else S.hideSol.add(k);
        renderAll();
        return;
      }

      const bankBtn = ev.target.closest("[data-kn-bank]");
      if (bankBtn) {
        const id = bankBtn.dataset.knBank;
        if (S.bankOpen.has(id)) S.bankOpen.delete(id); else S.bankOpen.add(id);
        renderAll();
        return;
      }

      const bfBtn = ev.target.closest("[data-kn-bf]");
      if (bfBtn) {
        const id = bfBtn.dataset.knBf, k = bfBtn.dataset.bfK, v = bfBtn.dataset.bfV;
        S.bankFilter[id] = Object.assign({ grade: "", kind: "", level: "" }, S.bankFilter[id], { [k]: v });
        S.bankLimit[id] = 12;
        renderAll();
        return;
      }

      const moreBtn = ev.target.closest("[data-kn-more]");
      if (moreBtn) {
        const id = moreBtn.dataset.knMore;
        S.bankLimit[id] = (S.bankLimit[id] || 12) + 20;
        renderAll();
        return;
      }

      const cd = curData();
      const allSteps = (cd && cd.ladder && cd.ladder.steps) || [];

      const drillExam = ev.target.closest("[data-kn-drill-exam]");
      if (drillExam) {
        const id = drillExam.dataset.knDrillExam;
        const size = Number(drillExam.dataset.knSize) || 10;
        const st = allSteps.find((x) => x.id === id);
        if (!st) return;
        const rows = getRows(st).filter((r) => r.isExam);
        if (!rows.length) { UI.toast("该考点暂无独立中考/模考真题，可点击左侧刷全站真题"); return; }
        if (window.QCPractice && window.QCPractice.startCustom) {
          window.QCPractice.startCustom(`${st.bankTopic}（济南中考/一二模精选）`, rows, size);
        }
        return;
      }

      const wrRand = ev.target.closest("[data-kn-wr-rand]");
      if (wrRand) {
        const id = wrRand.dataset.knWrRand;
        const st = allSteps.find((x) => x.id === id);
        if (!st) return;
        const rows = filteredBankRows(st);
        if (!rows.length) { UI.toast("当前筛选下暂无作文真题"); return; }
        const pick = rows[Math.floor(Math.random() * rows.length)];
        location.hash = `#/p/${encodeURIComponent(pick.paperId)}`;
        return;
      }

      const drillFiltered = ev.target.closest("[data-kn-drill-filtered]");
      if (drillFiltered) {
        const id = drillFiltered.dataset.knDrillFiltered;
        const st = allSteps.find((x) => x.id === id);
        if (!st) return;
        const rows = filteredBankRows(st);
        if (!rows.length) { UI.toast("当前筛选下暂无真题"); return; }
        const f = S.bankFilter[id] || {};
        const tag = [f.level === "exam" ? "中考/模考" : "", f.grade, f.kind === "obj" ? "选填" : f.kind === "subj" ? "解答" : ""].filter(Boolean).join("·");
        const title = `${st.bankTopic}${tag ? `（${tag}）` : ""}专项真题`;
        if (window.QCPractice && window.QCPractice.startCustom) {
          window.QCPractice.startCustom(title, rows, 10);
        } else if (window.QCPractice && window.QCPractice.start) {
          window.QCPractice.start({ subject: S.subject, grade: f.grade || st.grade, topic: st.bankTopic, size: 10 });
        }
        return;
      }

      const drillBtn = ev.target.closest("[data-kn-drill]");
      if (drillBtn) {
        const id = drillBtn.dataset.knDrill;
        const size = Number(drillBtn.dataset.knSize) || 10;
        const st = allSteps.find((x) => x.id === id);
        if (!st) return;
        const rows = getRows(st);
        if (window.QCPractice && window.QCPractice.startCustom && rows.length) {
          window.QCPractice.startCustom(`${st.bankTopic}（全站济南真题精选）`, rows, size);
        } else if (window.QCPractice && window.QCPractice.start) {
          window.QCPractice.start({ subject: S.subject, grade: "", topic: st.bankTopic, size });
        }
        return;
      }

      const tog = ev.target.closest("[data-kn-toggle]");
      if (tog) {
        const id = tog.dataset.knToggle;
        if (S.openIds.has(id)) S.openIds.delete(id); else S.openIds.add(id);
        renderAll();
      }
    });

    document.addEventListener("keydown", (ev) => {
      if ((ev.key === "Enter" || ev.key === " ") && rootEl && rootEl.contains(ev.target)) {
        const tog = ev.target.closest("[data-kn-toggle]");
        if (tog && !ev.target.closest("button,a,input")) {
          ev.preventDefault();
          const id = tog.dataset.knToggle;
          if (S.openIds.has(id)) S.openIds.delete(id); else S.openIds.add(id);
          renderAll();
        }
      }
    });
  }

  function resolveSubjectFromRoute(subPath, queryStr) {
    let sub = "", targetId = "";
    const segs = String(subPath || "").split("/").map((x) => x.trim()).filter(Boolean);
    for (const seg of segs) {
      const low = seg.toLowerCase();
      if (low === "physics" || low === "phy" || seg === "物理") sub = "物理";
      else if (low === "chemistry" || low === "chem" || seg === "化学") sub = "化学";
      else if (low === "chinese" || low === "cn" || seg === "语文") sub = "语文";
      else if (low === "history" || low === "his" || seg === "历史") sub = "历史";
      else if (low === "daofa" || low === "politics" || low === "df" || seg === "道法") sub = "道法";
      else if (low === "geography" || low === "geo" || seg === "地理") sub = "地理";
      else if (low === "biology" || low === "bio" || seg === "生物") sub = "生物";
      else if (low === "math" || seg === "数学") sub = "数学";
      else if (/^p\d+$/i.test(low)) { sub = "物理"; targetId = low; }
      else if (/^cn\d+$/i.test(low)) { sub = "语文"; targetId = low; }
      else if (/^h\d+$/i.test(low)) { sub = "历史"; targetId = low; }
      else if (/^d\d+$/i.test(low)) { sub = "道法"; targetId = low; }
      else if (/^g\d+$/i.test(low)) { sub = "地理"; targetId = low; }
      else if (/^b\d+$/i.test(low)) { sub = "生物"; targetId = low; }
      else if (/^c\d+$/i.test(low)) { sub = "化学"; targetId = low; }
      else if (/^m\d+$/i.test(low)) { sub = "数学"; targetId = low; }
    }
    if (queryStr) {
      const p = new URLSearchParams(queryStr);
      const qSub = (p.get("sub") || p.get("s") || "").trim();
      if (qSub === "物理" || qSub.toLowerCase() === "physics" || qSub.toLowerCase() === "phy") sub = "物理";
      else if (qSub === "化学" || qSub.toLowerCase() === "chemistry" || qSub.toLowerCase() === "chem") sub = "化学";
      else if (qSub === "语文" || qSub.toLowerCase() === "chinese" || qSub.toLowerCase() === "cn") sub = "语文";
      else if (qSub === "历史" || qSub.toLowerCase() === "history" || qSub.toLowerCase() === "his") sub = "历史";
      else if (qSub === "道法" || qSub.toLowerCase() === "daofa" || qSub.toLowerCase() === "politics" || qSub.toLowerCase() === "df") sub = "道法";
      else if (qSub === "地理" || qSub.toLowerCase() === "geography" || qSub.toLowerCase() === "geo") sub = "地理";
      else if (qSub === "生物" || qSub.toLowerCase() === "biology" || qSub.toLowerCase() === "bio") sub = "生物";
      else if (qSub === "数学" || qSub.toLowerCase() === "math") sub = "数学";
      const step = (p.get("step") || "").trim().toLowerCase();
      if (step) {
        targetId = step;
        if (/^p\d+$/.test(step)) sub = "物理";
        else if (/^cn\d+$/.test(step)) sub = "语文";
        else if (/^h\d+$/.test(step)) sub = "历史";
        else if (/^d\d+$/.test(step)) sub = "道法";
        else if (/^g\d+$/.test(step)) sub = "地理";
        else if (/^b\d+$/.test(step)) sub = "生物";
        else if (/^c\d+$/.test(step)) sub = "化学";
        else if (/^m\d+$/.test(step)) sub = "数学";
      }
    }
    return { sub, targetId };
  }

  async function render(el, subPath, queryStr) {
    rootEl = el;
    bindEvents();
    const { sub, targetId } = resolveSubjectFromRoute(subPath, queryStr);
    if (sub && SUB_CONFIGS[sub] && sub !== S.subject) {
      S.subject = sub;
      S.stage = "";
      S.prio = "";
      S.gradeFilter = "";
      S.openIds.add(SUB_CONFIGS[sub].defaultOpen);
    }
    if (queryStr) {
      const p = new URLSearchParams(queryStr);
      if (p.has("mode") && ["timeline", "priority"].includes(p.get("mode"))) S.mode = p.get("mode");
      if (p.has("stage")) S.stage = p.get("stage") || "";
      if (p.has("prio")) S.prio = p.get("prio") || "";
      if (p.has("q")) S.q = p.get("q") || "";
    }
    if (targetId) {
      S.stage = ""; S.prio = "";
      S.openIds.add(targetId);
    }
    const loadSub = S.subject;
    if (!subCache[loadSub]) {
      el.innerHTML = `<div class="page-t"><div><h1>所有知识点 · 初中${esc(loadSub)}</h1><p>正在加载初中${esc(loadSub)}全套阶梯精讲图谱与济南中考概率统计…</p></div></div><div class="x-load"><i></i></div>`;
      try { await ensureLoaded(loadSub); } catch {
        el.innerHTML = `<div class="page-t"><h1>所有知识点</h1></div><div class="empty"><h3>知识图谱未能加载出来</h3><p>请检查网络连接后重试。</p><button type="button" class="btn btn-primary" onclick="location.reload()">重新加载</button></div>`;
        return;
      }
    }
    if (rootEl !== el || S.subject !== loadSub) return;
    renderAll();
    document.title = `所有知识点 · 初中${loadSub}阶梯与中考概率 - 济南本地题库`;
    if (targetId) {
      requestAnimationFrame(() => {
        const node = rootEl.querySelector(`#kn-${CSS.escape(targetId)}`);
        if (node) node.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }

  window.QCKnowledge = { render, ensureLoaded };
})();
