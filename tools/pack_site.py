#!/usr/bin/env python3
"""整站打包。用法：python pack_site.py <网站文件夹> <输出文件夹>
只读网站文件夹，不改、不删里面任何东西。只用 Python 自带的功能，3.8 以上都能用。"""
import sys, os, re, json, hashlib, zipfile, subprocess, datetime, unicodedata

if len(sys.argv) != 3: sys.exit("用法：python pack_site.py <网站文件夹> <输出文件夹>")
if sys.version_info < (3, 8): sys.exit("请用 Python 3.8 以上")
for o in (sys.stdout, sys.stderr): o.reconfigure(errors="replace")
SRC, OUT = (os.path.realpath(x) for x in sys.argv[1:])
LIMIT = 1_800_000_000  # 每个包最多 1.8 GB，超过自动分成 -2、-3
SKIP_DIR = {".git", "node_modules", "__pycache__", ".venv", "venv"}
SKIP_FILE = {".DS_Store", "Thumbs.db", "desktop.ini"}
SECRET_NAME = re.compile(r"(^|/)(\.env(\..*)?|.*\.(pem|key|p12|pfx)|id_(rsa|ed25519).*|credentials.*\.json|settings\.local\.json)$", re.I)
SECRET_TEXT = re.compile(rb"gl[a-z]{2,6}-[A-Za-z0-9_-]{20,}|gh[pousr]_[A-Za-z0-9]{30,}|[a-z]+_pat_[A-Za-z0-9_]{30,}|sk-[A-Za-z0-9_-]{32,}|AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY-----")
TEXT = re.compile(r"\.(js|mjs|json|html?|css|md|txt|py|sh|ya?ml|toml|xml|csv|ini)$", re.I)
STORE = re.compile(r"\.(png|jpe?g|webp|gif|ico|opus|mp3|wav|ogg|m4a|woff2?|zip|gz|pdf|docx|bundle)$", re.I)  # 本来就压缩过的，原样存

DRAFT = re.compile(r"(work|scratch)/|.*\.tmp$")  # 草稿，不属于网站

def stop(m): sys.exit("\n停下：" + m)
def nfc(x): return unicodedata.normalize("NFC", x)
def git(*a):
    try: return subprocess.run(["git", "-c", "core.quotepath=off", *a], cwd=SRC, capture_output=True, check=True).stdout
    except Exception: return None
def sha(f):
    h = hashlib.sha256()
    for b in iter(lambda: f.read(1 << 20), b""): h.update(b)
    return h.hexdigest()

if not os.path.isfile(os.path.join(SRC, "index.html")): stop("这个文件夹里没有 index.html，不是网站的最外层文件夹")
if os.path.exists(OUT) and os.listdir(OUT): stop("输出文件夹不是空的，请换一个新的")
if (OUT + os.sep).startswith(SRC + os.sep): stop("输出文件夹不能放在网站文件夹里面")
os.makedirs(OUT, exist_ok=True)

# 一、收齐所有文件（包括隐藏文件、还没有提交的文件）
def scan():
    got, skipped, links = {}, [], []
    for d, ds, fs in os.walk(SRC):
        rel = lambda x: os.path.relpath(os.path.join(d, x), SRC).replace(os.sep, "/")
        skipped += [rel(x) for x in ds if x in SKIP_DIR]
        links += [rel(x) for x in ds if x not in SKIP_DIR and os.path.islink(os.path.join(d, x))]
        ds[:] = sorted(x for x in ds if x not in SKIP_DIR)
        for f in sorted(fs):
            if f not in SKIP_FILE and rel(f) != ".git": got[nfc(rel(f))] = os.path.join(d, f)
    return got, skipped, links
real, skipped, links = scan(); files = list(real)
if links: stop("这些文件夹是快捷方式，里面的文件收不进来，请先换成真的文件夹：" + "、".join(links))
keep = git("ls-files", "-co", "--exclude-standard", "-z")
keep = {nfc(x) for x in keep.decode("utf8").split("\0")} if keep else {p for p in files if not DRAFT.match(p)}
secret = [p for p in files if SECRET_NAME.search(p)]
for p in files:
    if p not in secret and TEXT.search(p):
        with open(real[p], "rb") as f:
            if SECRET_TEXT.search(f.read()): secret.append(p)
groups = {"assets": [], "audio": [], "other": [], "extra": []}
for p in files:
    if p not in secret: groups["extra" if p not in keep else p.split("/")[0] if p.split("/")[0] in ("assets", "audio") and "/" in p else "other"].append(p)

# 二、分包
info, packs = {}, []
for g, l in groups.items():
    z, used, n = None, 0, 0
    for p in l:
        full = real[p]; size = os.path.getsize(full)
        if size > LIMIT: stop("单个文件太大：" + p)
        if z is None or used + size > LIMIT:
            if z: z.close()
            n += 1; used = 0; name = g + (f"-{n}" if n > 1 else "") + ".zip"; packs.append(name); z = zipfile.ZipFile(os.path.join(OUT, name), "w", allowZip64=True, strict_timestamps=False)
            print("正在打包", name, flush=True)
        with open(full, "rb") as f: info[p] = {"pack": name, "size": size, "sha256": sha(f)}
        z.write(full, p, zipfile.ZIP_STORED if STORE.search(p) else zipfile.ZIP_DEFLATED); used += size
    if z: z.close()

# 三、全部解压出来，和原来的文件逐个比对
trial = os.path.join(OUT, "解压试用"); bad = []
print("正在解压比对", flush=True)
for name in packs:
    with zipfile.ZipFile(os.path.join(OUT, name)) as z: z.extractall(os.path.join(OUT, "解压的其他资料") if name.startswith("extra") else trial)
for p, i in info.items():
    f1 = os.path.join(OUT, "解压的其他资料" if i["pack"].startswith("extra") else "解压试用", p)
    with open(f1, "rb") as f: a = sha(f)
    if not os.path.isfile(real[p]): bad.append(p); continue
    with open(real[p], "rb") as f: b = sha(f)
    if not (a == b == i["sha256"]): bad.append(p)

moved = sorted(set(scan()[0]) ^ set(files))

# 四、网页用到的图片、程序、声音是不是都在包里
have, miss = {p for p in info if not info[p]["pack"].startswith("extra")}, set()
REF = re.compile(r"""["'(=\s`](?:\.\./)*(assets/[^"'`\\\s)<>?#$]+\.(?:png|jpe?g|webp|svg|gif|ico|woff2?))""", re.I)
for p in have:
    if re.search(r"\.(js|html|css|json)$", p) and not re.match(r"(docs|tools|backups|work)/", p):
        with open(real[p], encoding="utf8", errors="ignore") as f: t = f.read()
        miss |= {f"{p} 用到了 {r}" for r in set(REF.findall(t)) if r not in have}
        if p == "index.html": miss |= {f"{p} 用到了 {r}" for r in re.findall(r'(?:src|href)="([^"#?:]+)["?#]', re.sub(r"<!--.*?-->", "", t, flags=re.S)) if r not in have and not r.endswith("/")}
try:
    with open(real["audio/manifest.js"], encoding="utf8") as f: t = f.read()
    m = json.loads(t[t.index("{"):t.rindex("}") + 1]); x = "." + m.get("x", "mp3")
    want = [f"audio/w/{w}{x}" for w in m["w"].split()] + [f"audio/s/{k}/{s}{x}" for k, v in m["s"].items() for s in v.split()]
    miss |= {"声音清单里有，文件没有：" + w for w in want if w not in have}; sounds = len(want)
except Exception as e: sounds = 0; miss.add(f"声音清单 audio/manifest.js 没有核对成：{e!r}")

# 五、清单
log = (git("log", "--oneline", "-300") or b"").decode("utf8", "replace"); st = (git("status", "--short") or b"").decode("utf8", "replace")
with open(os.path.join(OUT, "list.json"), "w", encoding="utf8") as f:
    json.dump({"time": datetime.datetime.now().isoformat(timespec="seconds"), "head": (git("rev-parse", "HEAD") or b"").decode().strip(), "log": log.splitlines(), "uncommitted": st.splitlines(), "left_out_secret": secret, "missing": sorted(miss), "files": info}, f, ensure_ascii=False, indent=0)
print("\n========== 结果 ==========")
for name in packs + ["list.json"]: print(f"{name:14}{sum(1 for i in info.values() if i['pack'] == name) or '':>8}  {os.path.getsize(os.path.join(OUT, name)) / 1e6:8.1f} MB")
print(f"网站文件 {len(have)} 个，其他资料 {len(info) - len(have)} 个，一共 {len(info)} 个；声音清单核对 {sounds} 条")
print(f"还没有提交的改动 {len(st.splitlines())} 处（已经按现在的样子打进包里）")
if secret: print("这些文件里有密码或密钥，没有放进包里：\n  " + "\n  ".join(secret))
if miss: print(f"网页用到、但是找不到的文件 {len(miss)} 个（全部列在 list.json 里）：\n  " + "\n  ".join(sorted(miss)[:20]))
if skipped: print("这些是版本记录或工具自己下载的文件夹，没有打包：" + "、".join(skipped[:10]))
if moved: stop(f"打包的时候有 {len(moved)} 个文件被增加或删除了，请等别的工作都停下再打一次：{moved[:5]}")
if bad: stop(f"{len(bad)} 个文件解压后和原来不一样（可能打包的时候有人在改），请停下别的工作再打一次：{bad[:5]}")
print("打包成功：解压后的每一个文件都和原来一模一样" + ("，但是有缺的文件，见上面" if miss else "，没有缺文件"))
