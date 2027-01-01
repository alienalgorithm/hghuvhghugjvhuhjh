#!/usr/bin/env node
/*
 * 把网站发布到 GitLab。先设好环境变量 GITLAB_TOKEN（glpat- 开头，要有 api 和 write_repository 权限），不要写进任何文件。
 *   node tools/gitlab_push.js check              只检查权限和项目，什么都不改
 *   node tools/gitlab_push.js site "这次改了什么"  把当前提交拆成五份，发布到 GitLab，等它上线，再核对
 *   node tools/gitlab_push.js source             把源码存到 TikuCity-project（第一次用；以后直接 git push）
 * 只推有变化的那几份。从不强推。工作文件夹在 ../tiku-gitlab（可用 TIKU_WORK 改）。
 */
const fs = require("fs"), path = require("path"), os = require("os"), cp = require("child_process");
const GROUP = "tikucity-group", SITE = GROUP + ".gitlab.io", SOURCE = "TikuCity-project", PARTS = ["tiku-img1", "tiku-img2", "tiku-audio1", "tiku-audio2", SITE];
const E = process.env, API = E.GITLAB_API || "https://gitlab.com/api/v4", GIT = E.GITLAB_GIT || "https://oauth2@gitlab.com/" + GROUP, AT = E.PAGES_AT || "https://" + SITE;
const ROOT = path.join(__dirname, ".."), WORK = path.resolve(E.TIKU_WORK || path.join(ROOT, "..", "tiku-gitlab")), [cmd, msg] = process.argv.slice(2);
const die = (m) => { console.error("停下：" + m); process.exit(1); }, sleep = (s) => new Promise((r) => setTimeout(r, s * 1000));
if (!["check", "site", "source"].includes(cmd) || (cmd === "site" && !msg)) die("用法见文件开头");
if (!E.GITLAB_TOKEN) die("没有设环境变量 GITLAB_TOKEN");
// 密码经 GIT_ASKPASS 交给 git，不出现在命令和网址里（Windows/Linux/macOS 通用）
const askDir = fs.mkdtempSync(path.join(os.tmpdir(), "ask-"));
const ask = path.join(askDir, process.platform === "win32" ? "ask.cmd" : "ask.sh");
if (process.platform === "win32") fs.writeFileSync(ask, `@echo off\r\n"${process.execPath}" -e "process.stdout.write(process.env.GITLAB_TOKEN + '\\n')"\r\n`);
else fs.writeFileSync(ask, '#!/bin/sh\necho "$GITLAB_TOKEN"\n', { mode: 0o700 });
process.on("exit", () => { try { fs.rmSync(askDir, { recursive: true, force: true }); } catch {} });
const rmOpts = { recursive: true, force: true, maxRetries: 5, retryDelay: 200 };
const git = (dir, args, show) => cp.execFileSync("git", ["-c", "credential.helper=", "-c", "core.autocrlf=false", "-c", "core.longpaths=true", "-c", "core.quotepath=false", "-c", "user.name=tiku", "-c", "user.email=tiku@example.invalid", "-c", "http.postBuffer=524288000", ...args], { cwd: dir, env: { ...E, GIT_ASKPASS: ask, GIT_TERMINAL_PROMPT: "0" }, encoding: "utf8", maxBuffer: 1 << 28, stdio: ["ignore", "pipe", show ? "inherit" : "pipe"] }).trim();
const api = async (m, p, body, okCodes = []) => {
  let r, t;
  for (let i = 1; ; i++) { // 连接断了、GitLab 忙，等一等再试，最多 6 次
    try { r = await fetch(API + p, { method: m, headers: { "PRIVATE-TOKEN": E.GITLAB_TOKEN, ...(body ? { "Content-Type": "application/json" } : {}) }, body: body && JSON.stringify(body) }); t = await r.text(); if (![429, 500, 502, 503, 504].includes(r.status) || i === 6) break; }
    catch (e) { if (i === 6) die(`连不上 GitLab：${e.cause ? e.cause.message : e.message}`); }
    await sleep(Math.min(i * i, 20));
  }
  if (!r.ok && !okCodes.includes(r.status)) die(`GitLab 回答 ${r.status}：${m} ${p} ${t.slice(0, 300)}`);
  return r.ok ? JSON.parse(t) : null;
};
const pid = (n) => encodeURIComponent(GROUP + "/" + n);
async function check() {
  const me = await api("GET", "/user"), tk = await api("GET", "/personal_access_tokens/self"), g = await api("GET", "/groups/" + GROUP);
  for (const s of ["api", "write_repository"]) if (!tk.scopes.includes(s)) die("这个 token 少了权限 " + s);
  console.log(`账号 ${me.username}，token 到期日 ${tk.expires_at}，组 ${GROUP}（编号 ${g.id}）`);
  const have = {}; for (const n of [...PARTS, SOURCE]) { const p = await api("GET", "/projects/" + pid(n), null, [404]); have[n] = p; console.log("  " + n.padEnd(26) + (p ? (p.empty_repo ? "有，空的" : "有内容") : "还没有，发布时自动建")); }
  return { gid: g.id, have };
}
async function pipeline(n, sha) {
  for (let i = 0; i < 90; i++) {
    const l = await api("GET", `/projects/${pid(n)}/pipelines?sha=${sha}`), s = l[0] && l[0].status;
    if (s === "success") return console.log(`  ${n} 已上线`);
    if (["failed", "canceled", "skipped"].includes(s)) die(`${n} 的流水线 ${s}，打开看原因：${l[0].web_url}\n  如果提示要验证身份（identity verification），要由网站主人登录 GitLab 验证手机号或银行卡，再重新运行这条命令`);
    if (!s && i === 12) die(`${n} 推上去了，但一直没有流水线。请网站主人登录 GitLab，看有没有要求验证身份`);
    await sleep(Number(E.TIKU_WAIT || 10));
  }
  die(n + " 等了 15 分钟还没上线");
}
async function site() {
  if (git(ROOT, ["status", "--short"])) die("还有没提交的改动，先 git add、git commit");
  fs.mkdirSync(WORK, { recursive: true }); for (const d of fs.readdirSync(WORK)) if (d.startsWith("build-")) fs.rmSync(path.join(WORK, d), rmOpts); // 上次中断留下的临时文件
  const { gid, have } = await check(), tmp = fs.mkdtempSync(path.join(WORK, "build-")), src = path.join(tmp, "src"), out = path.join(tmp, "out"), tarFile = path.join(tmp, "src.tar"); fs.mkdirSync(src);
  cp.execFileSync("git", ["-c", "core.quotepath=false", "archive", "--format=tar", "-o", tarFile, "HEAD", "--", ".", ":!backups", ":!docs", ":!tools", ":!work", ":!交接文件.md"], { cwd: ROOT, stdio: "inherit" });
  cp.execFileSync("tar", ["-xf", tarFile, "-C", src], { stdio: "inherit" });
  fs.rmSync(tarFile, { force: true });
  cp.execFileSync(process.execPath, [path.join(__dirname, "build_split.js"), src, out, "--at", AT], { stdio: "inherit" });
  for (const n of PARTS) { // 图片、声音先上，网页最后上
    const url = `${GIT}/${n}.git`, dir = path.join(WORK, n); let p = have[n];
    if (!p) { p = await api("POST", "/projects", { name: n, path: n, namespace_id: gid, visibility: "private", pages_access_level: "public" }, [400]) || await api("GET", "/projects/" + pid(n)); console.log("建好项目 " + n); }
    if (!fs.existsSync(path.join(dir, ".git"))) { p.empty_repo !== false ? (fs.mkdirSync(dir, { recursive: true }), git(dir, ["init", "-q", "-b", "main"]), git(dir, ["remote", "add", "origin", url])) : git(WORK, ["clone", "-q", "--depth", "1", url, n], true); }
    else if (p.empty_repo === false) { git(dir, ["fetch", "-q", "--depth", "1", "origin", "main"]); git(dir, ["reset", "-q", "--soft", "FETCH_HEAD"]); }
    fs.rmSync(path.join(dir, "public"), rmOpts); fs.renameSync(path.join(out, n, "public"), path.join(dir, "public")); fs.copyFileSync(path.join(out, n, ".gitlab-ci.yml"), path.join(dir, ".gitlab-ci.yml"));
    git(dir, ["add", "-A"]); const ch = git(dir, ["status", "--short"]);
    if (ch) { console.log(`${n}：${ch.split(/\r?\n/).filter(Boolean).length} 个文件有变化`); git(dir, ["commit", "-q", "-m", msg]); } else console.log(n + "：没有变化");
    const h = git(dir, ["rev-parse", "HEAD"]), up = git(dir, ["ls-remote", "origin", "refs/heads/main"]).split(/\s/)[0];
    if (h !== up) { console.log("  正在上传……"); git(dir, ["push", "-q", "origin", "HEAD:main"], true); } // 上次传到一半断了，这里会接着传
    else { const l = await api("GET", `/projects/${pid(n)}/pipelines?sha=${h}`); if (!l[0] || ["failed", "canceled", "skipped"].includes(l[0].status)) { console.log("  上次没有上线成功，重新上线"); await api("POST", `/projects/${pid(n)}/pipeline`, { ref: "main" }); } }
    await pipeline(n, h);
    await api("PUT", "/projects/" + pid(n), { pages_access_level: "public" }); await api("PATCH", `/projects/${pid(n)}/pages`, { pages_unique_domain_enabled: false, pages_https_only: true });
  }
  fs.rmSync(tmp, rmOpts);
  // 核对线上：首页和本地一样，五份各抽几个文件
  const pick = (n) => { const l = git(path.join(WORK, n), ["-c", "core.quotepath=off", "ls-files", "public"]).split(/\r?\n/).filter(Boolean); return [0, 0.5, 0.99].map((k) => l[Math.floor(l.length * k)].slice(7)); }; let bad = [];
  for (let i = 0; i < 20; i++) {
    bad = []; for (const n of PARTS) for (const f of n === SITE ? ["index.html", "qc-audio.js", ...pick(n)] : pick(n)) {
      const u = `${AT}/${n === SITE ? "" : n + "/"}${f.split("/").map(encodeURIComponent).join("/")}`, r = await fetch(u + "?t=" + i).catch(() => null), b = r && r.ok && Buffer.from(await r.arrayBuffer());
      if (!b || !b.equals(fs.readFileSync(path.join(WORK, n, "public", f)))) bad.push(`${r ? r.status : "连不上"} ${u}`);
    }
    if (!bad.length) break; await sleep(Number(E.TIKU_WAIT || 15));
  }
  bad.length ? die("线上有文件不对：\n" + bad.join("\n")) : console.log("全部上线，抽查的文件和本地一模一样：" + AT + "/");
}
async function source() {
  const { have } = await check(), url = `${GIT}/${SOURCE}.git`; if (!have[SOURCE]) die("没有项目 " + SOURCE);
  if (have[SOURCE].empty_repo === false) die(SOURCE + " 已经有内容了。以后在它的克隆里照常 git pull、git push，不用这条命令");
  if (git(ROOT, ["status", "--short"])) die("还有没提交的改动，先 git add、git commit");
  let c = "HEAD", full = git(ROOT, ["rev-parse", "--is-shallow-repository"]) === "false"; try { git(ROOT, ["rev-list", "--count", "HEAD"]); } catch { full = false; }
  if (!full) { c = git(ROOT, ["commit-tree", "HEAD^{tree}", "-m", "从 GitHub 搬过来的全部源码"]); console.log("本地历史不完整，这次只存当前的全部文件"); }
  git(ROOT, ["push", url, c + ":refs/heads/main"], true); console.log("源码已存到 " + SOURCE + " 的 main 分支");
}
({ check, site, source })[cmd]().catch((e) => die(String(e.stderr || e.message || e)));
