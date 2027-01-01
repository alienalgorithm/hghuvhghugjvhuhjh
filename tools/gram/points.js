/**
 * 英语语法的知识点名单，和“一道题、一句话考的是哪个知识点”的规则。
 * 材料：填空题的 knowledgePoint（4000 多道）和逐句翻译里的语法说明 grammar（近 3000 条），都是以前逐条核对过的。
 * 规则从上到下，先碰到哪条算哪条；碰不到就不归类，不硬塞。tools/gram/build.js 用它。
 */
const P = [
  // [编号, 名字, 大类]
  ["e01", "句子成分", "句子结构"], ["e02", "五大基本句型", "句子结构"], ["e03", "There be 句型", "句子结构"], ["e04", "并列句：and、but、or、so", "句子结构"], ["e05", "疑问句、祈使句、感叹句", "句子结构"],
  ["e06", "主句、从句和引导词", "从句"], ["e07", "定语从句是什么", "从句"], ["e08", "关系代词：who、which、that", "从句"], ["e09", "关系副词：when、where、why", "从句"], ["e10", "定语从句里什么时候能省略", "从句"],
  ["e11", "宾语从句", "从句"], ["e12", "主语从句、表语从句、同位语从句", "从句"], ["e13", "时间状语从句", "从句"], ["e14", "条件状语从句", "从句"], ["e15", "原因、结果、目的状语从句", "从句"], ["e16", "让步、比较、方式、地点状语从句", "从句"],
  ["e17", "时态总览", "时态"], ["e18", "一般现在时", "时态"], ["e19", "一般过去时", "时态"], ["e20", "一般将来时", "时态"], ["e21", "现在进行时", "时态"], ["e22", "过去进行时", "时态"], ["e23", "现在完成时", "时态"], ["e24", "过去完成时", "时态"], ["e25", "过去将来时和现在完成进行时", "时态"], ["e26", "时态怎么选", "时态"], ["e27", "被动语态", "时态"],
  ["e28", "谓语和非谓语", "非谓语动词"], ["e29", "不定式：to do", "非谓语动词"], ["e30", "动词的 ing 形式：doing", "非谓语动词"], ["e31", "过去分词：done", "非谓语动词"], ["e32", "to do、doing、done 怎么选", "非谓语动词"],
  ["e33", "情态动词", "情态动词和虚拟语气"], ["e34", "虚拟语气", "情态动词和虚拟语气"],
  ["e35", "名词", "词的变化"], ["e36", "冠词：a、an、the", "词的变化"], ["e37", "代词", "词的变化"], ["e38", "形容词和副词", "词的变化"], ["e39", "比较级和最高级", "词的变化"], ["e40", "介词", "词的变化"], ["e41", "数词", "词的变化"], ["e42", "主谓一致", "词的变化"], ["e43", "词性转换", "词的变化"]
];

// 逐句翻译里的语法说明：开头那个词（“·”以前）决定归哪里，个别再看后半截
const G = [
  [/^非限制性定语从句|^定语从句·(?:where|when|why|关系副词)|^定语从句.*(?:where|when|why) 作/, "e09"], [/^定语从句.*省略|^定语从句.*the way/, "e10"], [/^定语从句/, "e08"],
  [/^宾语从句/, "e11"], [/^(?:主语从句|表语从句|同位语从句)/, "e12"], [/^时间状语从句/, "e13"], [/^条件状语从句/, "e14"], [/^(?:原因|结果|目的)状语从句/, "e15"], [/^(?:让步|比较|方式|地点)状语从句/, "e16"],
  [/^There be/i, "e03"], [/^(?:并列句|连词|并列连词)|^固定句型·not only|^祈使句.*(?:and|or) \+/, "e04"], [/^(?:特殊疑问句|一般疑问句|祈使句|感叹句|反意疑问句|选择疑问句)/, "e05"], [/^双宾语|^复合宾语|^系动词/, "e02"], [/^(?:同位语|插入语)/, "e01"],
  [/^被动语态/, "e27"], [/^一般现在时/, "e18"], [/^一般过去时/, "e19"], [/^一般将来时/, "e20"], [/^现在进行时/, "e21"], [/^过去进行时/, "e22"], [/^现在完成时/, "e23"], [/^过去完成时/, "e24"], [/^(?:过去将来时|现在完成进行时)/, "e25"],
  [/^(?:动词不定式|it 作形式主语|it 作形式宾语)|^使役动词/, "e29"], [/^(?:动名词|现在分词|独立主格|with 复合结构)/, "e30"], [/^过去分词/, "e31"],
  [/^情态动词/, "e33"], [/^虚拟语气/, "e34"],
  [/^(?:可数名词|名词所有格|名词复数|名词)/, "e35"], [/^冠词/, "e36"], [/^(?:代词|反身代词|不定代词|相互代词|人称代词|物主代词)/, "e37"], [/^(?:形容词|副词)/, "e38"], [/^(?:比较级|最高级|原级)/, "e39"], [/^介词/, "e40"], [/^数词/, "e41"], [/^主谓一致/, "e42"], [/^(?:词性转换|构词法)/, "e43"]
];

// 填空题的 knowledgePoint。次序很要紧：说得具体的在前
const K = [
  [/虚拟/, "e34"],
  [/被动/, "e27"],
  [/定语从句.*(?:where|when|why)|关系副词/, "e09"], [/省略 that 的定语从句|定语从句.*省略/, "e10"], [/定语从句|关系代词/, "e08"],
  [/宾语从句/, "e11"], [/主语从句|表语从句|同位语从句/, "e12"], [/比较状语从句|让步|although|though/i, "e16"],
  [/原因状语从句|结果状语从句|目的状语从句|so\s*[.…]+\s*that|such\s*[.…]+\s*that|so that|\bbecause\b(?! of)/i, "e15"],
  [/主将从现|条件状语从句|条件\/时间|\bunless\b|if 引导|if 条件/, "e14"], [/时间状语从句|not\s*[.…]+\s*until|when 引导|as soon as/i, "e13"],
  [/现在完成进行/, "e25"], [/过去将来/, "e25"], [/过去完成/, "e24"], [/现在完成/, "e23"], [/过去进行/, "e22"], [/现在进行/, "e21"],
  [/there be/i, "e03"],
  [/比较级|最高级|原级|as\s*[.…]+\s*as|标志词 than/, "e39"],
  [/used to/, "e19"],
  [/一般将来|be going to|will \+/, "e20"], [/一般过去/, "e19"],
  [/非谓语|不定式|动名词|现在分词|过去分词|\bto do\b|\bdoing\b|介词后接动词 ing/, null],   // 由答案的样子再分，见 pick()
  [/一般现在|第三人称单数|三单/, "e18"], [/主谓一致/, "e42"],
  [/并列连词|转折|并列关系|选择关系|连词 (?:and|but|or|so)|并列|递进|either|neither|both\s*[.…]/, "e04"], [/连词/, "con"],
  [/疑问词|特殊疑问句|一般疑问句|选择疑问句|反意疑问句|祈使句|感叹句|疑问句|提问|询问/, "e05"],
  [/情态动词|\bcan\b|\bshould\b|\bmust\b/, "e33"],
  [/冠词/, "e36"],
  [/代词|宾格|主格/, "e37"],
  [/序数词|基数词|数词|分数/, "e41"],
  [/形容词变副词|副词修饰|形容词变为副词|形容词 → 副词|→ 副词|变副词/, "e38"],
  [/所有格|名词复数|单复数|复数|可数|不可数/, "e35"],
  [/词性转换|名词变|动词变|形容词变|构词法|派生|后缀|前缀|合成词/, "e43"],
  [/-ed 形容词|-ing 形容词|形容词作表语|形容词修饰|副词/, "e38"],
  [/介词/, "e40"]
];
const CON = { and: "e04", but: "e04", or: "e04", so: "e04", yet: "e04", because: "e15", since: "e15", if: "e14", unless: "e14", when: "e13", while: "e13", until: "e13", till: "e13", before: "e13", after: "e13", as: "e13", although: "e16", though: "e16", that: "e11", whether: "e11", who: "e08", which: "e08", whose: "e08", whom: "e08", where: "e09", why: "e11", how: "e11", what: "e11", than: "e39" };
// 填的是一两个词的，答案的样子也要对得上，对不上就接着看下一条规则
const LOOK = {
  e04: /^(?:and|but|or|so|yet|nor|either|neither|both|not|only|also|while|for|then)$/, e05: /^(?:who|whose|whom|what|which|when|where|why|how|do|does|did|is|are|was|were|can|will|let|don't|please|how \w+|what \w+)$|^(?!(?:some|any|every|no)(?:thing|one|body)$)[a-z]+$/, e08: /^(?:who|whom|whose|which|that)$/, e09: /^(?:when|where|why)$/,
  e11: /^(?:that|whether|if|who|whose|whom|what|which|when|where|why|how)$/, e12: /^(?:that|whether|if|who|whose|what|which|when|where|why|how|because)$/, e13: /^(?:when|whenever|while|as|before|after|until|till|since|once)$/, e14: /^(?:if|unless|once|will \w+|won't \w+|is|are|\w+s|\w+)$/,
  e15: /^(?:because|since|as|so|such|that)$/, e16: /^(?:although|though|even|while|whatever|whoever|whenever|wherever|however|than|as|whether)$/, e36: /^(?:a|an|the)$/, e42: /^(?:is|are|was|were|has|have|do|does|isn't|aren't|\w+s)$/, e31: /^(?!.*ly$)[a-z]+$/,
  e40: /^(?:about|above|across|after|against|along|among|around|as|at|before|behind|below|beside|besides|between|by|down|during|except|for|from|in|inside|into|like|near|next|of|off|on|onto|out|outside|over|past|since|through|throughout|till|to|toward|towards|under|unlike|until|up|upon|with|within|without|according|because|instead|away|back|together)$/,
  e37: /^(?:i|me|my|mine|myself|you|your|yours|yourself|yourselves|he|him|his|himself|she|her|hers|herself|it|its|itself|we|us|our|ours|ourselves|they|them|their|theirs|themselves|one|ones|other|others|another|each|both|all|none|nothing|something|anything|everything|someone|anyone|everyone|nobody|somebody|anybody|everybody|this|that|these|those|neither|either|few|little|many|much|some|any|\w+'s)$/
};
const first = (s) => String(s || "").split("|")[0].trim();
function pick(q) {
  const k = String(q.knowledgePoint || ""), a = first(q.answer), lo = a.toLowerCase(), one = a.split(/\s+/).length, long = one > 4; if (!k || !a || /[\u4e00-\u9fa5]/.test(a)) return "";
  for (const [re, t] of K) {
    if (!re.test(k)) continue;
    let r = t;
    if (t === "con") r = CON[lo] || "";
    else if (t === null) {   // 非谓语：看填的是 to do、doing 还是 done
      if (long) r = /by\s*(?:\+\s*)?doing/.test(k) ? "e30" : /to do/.test(k) ? "e29" : "";
      else r = /^(?:not )?to \w+/.test(lo) ? "e29" : /^\w+ing\b/.test(lo) ? "e30" : /过去分词|分词/.test(k) && LOOK.e31.test(lo) && !/^(?:is|are|was|were|has|have)$/.test(lo) ? "e31" : /不定式|原形|do sth/.test(k) && /^[a-z]+$/.test(lo) && !/^(?:it|important|[a-z]+ly)$/.test(lo) ? "e29" : "";
    }
    if (r === "e42" && /名词单复数|可数名词复数|名词复数/.test(k)) continue;
    if (r && (long || !LOOK[r] || LOOK[r].test(lo))) return r;
  }
  return "";
}
const pickG = (g) => (G.find(([re]) => re.test(g)) || [])[1] || "";
// 没有单独归类题目的语法点，从相关的几个里各取一些
const FROM = { e01: ["e01", "e02", "e29", "e30"], e06: ["e07", "e11", "e13", "e14", "e15", "e16"], e07: ["e08", "e09", "e10"], e17: ["e18", "e19", "e20", "e21", "e22", "e23", "e24"], e26: ["e18", "e19", "e20", "e21", "e22", "e23"], e28: ["e29", "e30", "e31"], e32: ["e29", "e30", "e31"] };
module.exports = { P, pick, pickG, first, FROM };
