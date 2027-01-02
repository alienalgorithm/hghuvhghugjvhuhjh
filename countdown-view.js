/**
 * 考试倒计时（#/countdown）：离下一场考试还有几天、后面还有哪些考试、中考三天怎么考。
 * 期中、期末、一模、二模每年的日子差不多，但是各区、各校不一样，只写到“几月几旬”，天数按那一旬的中间算。
 * 设置存在 quancheng_study_cfg_v1：cdGrade（看哪个年级）、customDate 和 customName（自己定的考试）、pinnedExamKey（盯着哪一场）。
 */
(function () {
  "use strict";
  const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const ls = (k, f) => { try { const v = JSON.parse(localStorage.getItem(k)); return v === null ? f : v; } catch { return f; } };
  const KEY = "quancheng_study_cfg_v1", GRADES = ["七年级", "八年级", "九年级"];
  const cfg = () => { const u = ls("quancheng_user_pref_v1", {}), ug = GRADES.includes(u.grade) ? u.grade : "", s = ls(KEY, {}); return Object.assign({ cdGrade: "九年级", customDate: "", customName: "", pinnedExamKey: "" }, s, !s.cdGradeManual && ug ? { cdGrade: ug } : {}); };
  const save = (x) => { try { localStorage.setItem(KEY, JSON.stringify(Object.assign(ls(KEY, {}), x))); } catch { /* 存不下就算了 */ } };
  const day0 = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const left = (d) => Math.round((day0(d) - day0(new Date())) / 864e5);
  const WD = "日一二三四五六";

  function compute(c) {
    c = c || cfg();
    // 8 月起算新学年。九年级考完中考（6 月 16 日起）就算下一届的
    const now = new Date(), g = GRADES.includes(c.cdGrade) ? c.cdGrade : "九年级", n = GRADES.indexOf(g), mo = now.getMonth(), y0 = now.getFullYear() - (mo >= 7 || (n === 2 && (mo === 6 || (mo === 5 && now.getDate() > 15))) ? 0 : 1), y = y0 + 1, zk = y + 2 - n, gs = ["七", "八", "九"][n];
    const pap = (t) => `#/?g=${g}&t=${t}`, X = (key, name, Y, m, d, when, line, href, sure) => ({ key, name, date: new Date(Y, m - 1, d, 8, 30), dateText: when, line: line || "", href, sure: Boolean(sure) });
    const l = [
      X("mid1", `${gs}年级上册期中考试`, y0, 11, 12, `${y0} 年 11 月中旬`, "", pap("mid")),
      X("fin1", `${gs}年级上册期末考试`, y, 1, 22, `${y} 年 1 月下旬`, "", pap("final"))
    ];
    if (n < 2) l.push(X("mid2", `${gs}年级下册期中考试`, y, 4, 22, `${y} 年 4 月下旬`, "", pap("mid")));
    if (n === 2) l.push(X("m1", "一模", y, 4, 20, `${y} 年 4 月中下旬`, "全区一起考，题型和中考一样", pap("ym1")), X("zp", "综合评价招生（以前叫推荐生）", y, 5, 16, `${y} 年 5 月中旬`, "有几所高中先考一次，录上了就不用参加中考", "#/zongping"), X("m2", "二模", y, 5, 26, `${y} 年 5 月下旬`, "中考前最后一次全区考试", pap("ym2")));
    if (n < 2) l.push(X("bg", "生物、地理中考", y + 1 - n, 6, 13, `${y + 1 - n} 年 6 月中旬`, "八年级就考完，算中考的一部分，只给等级", "#/?g=八年级&s=生物"), X("fin2", `${gs}年级下册期末考试`, y, 7, 4, `${y} 年 7 月上旬`, "", pap("final")));
    l.push(X("zk", `${zk} 年中考`, zk, 6, 13, `${zk} 年 6 月中旬`, "", "#/?t=zk"));
    l.forEach((e) => { e.daysLeft = left(e.date); if (/^(zk|bg)$/.test(e.key) && e.daysLeft < 0 && e.daysLeft > -3) e.daysLeft = 0; e.isPast = e.daysLeft < 0; });
    if (/^\d{4}-\d{2}-\d{2}$/.test(c.customDate)) { const [a, b, d] = c.customDate.split("-").map(Number), e = X("my", c.customName || "我定的考试", a, b, d, `${a} 年 ${b} 月 ${d} 日`, "", "", 1); e.daysLeft = left(e.date); e.isPast = e.daysLeft < 0; if (!e.isPast) l.push(e); }
    const next = l.filter((e) => !e.isPast).sort((a, b) => a.daysLeft - b.daysLeft), past = l.filter((e) => e.isPast).sort((a, b) => b.daysLeft - a.daysLeft), zkE = l.find((e) => e.key === "zk");
    const pin = next.find((e) => e.key === String(c.pinnedExamKey).replace(/^g\d_/, ""));
    const main = next.find((e) => e.key === "my" && !pin) || pin || next[0];
    return { grade: g, main, next, past, zk: zkE, pinned: Boolean(pin), nearestExam: next[0], targetYear: zk, days: main.daysLeft, zkDays: Math.max(0, zkE.daysLeft) };
  }
  const ends = (n) => { let k = 0; const t = day0(new Date()); for (let i = 0; i < n; i++) if (new Date(t.getFullYear(), t.getMonth(), t.getDate() + i).getDay() === 6) k++; return k; };
  const num = (n) => (n === 0 ? "<b>就是今天</b>" : `<b>${n}</b>天`);

  let root = null, bound = false;
  function draw() {
    const c = cfg(), d = compute(c), m = d.main, w = ends(m.daysLeft);
    root.innerHTML = `<div class="xf-h wd-h"><div><h1>考试倒计时</h1></div><div class="xf-ds cd-g" role="group" aria-label="年级">${GRADES.map((g) => `<button type="button" class="${g === d.grade ? "on" : ""}" data-cd-g="${g}">${g}</button>`).join("")}</div></div>
    <div class="panel xf-sheet">
      <section class="cd-hero"><div><h2>离${esc(m.name)}还有</h2><p class="cd-big">${num(m.daysLeft)}</p><p class="kp-p">${esc(m.dateText)}${m.sure ? `，星期${WD[m.date.getDay()]}` : ""}。${w ? `中间还有 ${w} 个周末。` : ""}${m.sure ? "" : m.key === "zk" || m.key === "bg" ? "2026 年是 6 月 13 日到 15 日，这里先按 6 月 13 日算，当年的日子看市教育局的通知。" : m.key === "zp" ? "具体哪一天，看各所高中的通知。" : "具体哪一天，看学校的通知。"}</p>${m.href ? `<div class="wd-act is-s"><a class="btn btn-primary" href="${m.href}">${m.key === "zp" ? "看怎么招生" : "做往年的卷子"}</a></div>` : ""}</div>
        ${m.key === "zk" ? "" : `<div class="cd-zk"><h3>离 ${d.targetYear} 年中考</h3><p>${num(d.zkDays)}</p></div>`}</section>
      <div id="cdPlan"></div>
      <section class="xf-sec"><h2>后面的考试</h2><ol class="cd-l">${d.next.map((e) => `<li class="${e === m ? "on" : ""}"><div><b>${esc(e.name)}</b><span>${esc(e.dateText)}${e.line ? `，${esc(e.line)}` : ""}</span></div><p>${num(e.daysLeft)}</p><div class="cd-a">${e === m ? `<span>${d.next[0] === e && !d.pinned ? "最近一场" : "上面就是这一场"}</span>` : `<button type="button" class="btn-link" data-cd-pin="${e.key}">倒计时这一场</button>`}${e.key === "my" ? '<button type="button" class="btn-link" data-cd-del>删掉</button>' : `<a href="${e.href}">${e.key === "zp" ? "看怎么招生" : "做往年的卷子"}</a>`}</div></li>`).join("")}</ol></section>
      <section class="xf-sec"><h2>自己加一场</h2><div><form class="cd-f"><input type="text" name="n" maxlength="20" value="${esc(c.customName)}" placeholder="考试名字，比如第二次月考" aria-label="考试名字" /><input type="date" name="d" value="${esc(c.customDate)}" required aria-label="考试日期" /><button type="submit" class="btn">加上</button></form><p class="xf-note">学校通知了准确的日子，就填在这里，最上面就会换成这一场。</p></div></section>
      <section class="xf-sec"><h2>中考考什么</h2><div><p class="xf-big">满分 660 分，考三天。</p><table class="xf-tb is-k cd-t"><thead><tr><th>科目</th><th>算多少分</th><th>怎么算</th></tr></thead><tbody>${ZK.map((r) => `<tr><td data-t="科目"><b>${r[0]}</b></td><td data-t="算多少分">${r[1]}</td><td data-t="怎么算">${r[2]}</td></tr>`).join("")}</tbody></table><p class="xf-note">这是 2026 年的规定，考试在 6 月 13 日到 15 日。每一科几点开考，准考证上都写着。</p></div></section>
      ${d.past.length ? `<section class="xf-sec"><h2>这学年考过的</h2><p class="kp-p">${d.past.map((e) => esc(`${e.name}（${e.dateText}）`)).join("，")}</p></section>` : ""}
    </div>`;
    if (window.QCMeView) window.QCMeView.advice(root.querySelector("#cdPlan"));
    document.title = `离${m.name}还有 ${m.daysLeft} 天 - 济南本地题库`;
  }
  const ZK = [["语文、数学、英语", "每科 150 分", "考多少分就算多少分，英语里有 30 分是听力"], ["物理", "90 分", "卷子满分 100 分，得分乘 90%"], ["化学", "60 分", "卷子满分 100 分，得分乘 60%"], ["体育", "60 分", "另外考"], ["道德与法治、历史、生物、地理", "不算分，给等级", "前 15% 是 A，接着 30% 是 B，30% 是 C，20% 是 D，最后 5% 是 E"]];
  function render(el) {
    root = el;
    if (!bound) {
      bound = true;
      const on = () => /^#\/countdown/.test(location.hash);
      const again = () => { const y = window.scrollY; draw(); window.scrollTo({ top: y, behavior: "instant" }); if (window.QCApp && window.QCApp.nav) window.QCApp.nav(); };
      el.addEventListener("click", (e) => {
        const b = e.target.closest("button"); if (!b || !on()) return; const x = b.dataset;
        if (x.cdG) { save({ cdGrade: x.cdG, cdGradeManual: true, pinnedExamKey: "" }); again(); } else if (x.cdPin) { save({ pinnedExamKey: x.cdPin }); again(); window.scrollTo({ top: 0, behavior: "smooth" }); } else if ("cdDel" in x) { save({ customDate: "", customName: "", pinnedExamKey: "" }); again(); }
      });
      el.addEventListener("submit", (e) => { if (!on() || !e.target.matches(".cd-f")) return; e.preventDefault(); const f = new FormData(e.target), v = String(f.get("d")); if (left(new Date(v + "T00:00")) < 0) { window.QCUI.toast("这一天已经过去了，换一个日子"); return; } save({ customDate: v, customName: String(f.get("n")).trim(), pinnedExamKey: "" }); again(); window.scrollTo({ top: 0, behavior: "smooth" }); });
    }
    draw();
  }
  window.QCCountdown = { compute, render, days: () => compute().days };
})();
