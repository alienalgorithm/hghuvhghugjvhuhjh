/**
 * 分享和图片：组好的卷子变成一条链接（#/share/…），点开就能做；交卷以后可以存一张成绩图。
 * 二维码在本机生成（ISO/IEC 18004，纠错等级 M），不用联网。
 */
(function () {
  const UI = window.QCUI;
  const SITE_BASE = "https://alienalgorithm.github.io/hghuvhghugjvhuhjh/";
  const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

  // ==================== 纯 JS ISO/IEC 18004 二维码编码器（Byte 模式 · ECC Level M · V1–V10） ====================
  const encodeQR = (() => {
    const EXP = new Uint8Array(512), LOG = new Uint8Array(256);
    let x = 1;
    for (let i = 0; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 0x100) x ^= 0x11d; }
    for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
    const gfMul = (a, b) => (a && b) ? EXP[LOG[a] + LOG[b]] : 0;

    const VERS = [
      null,
      [26,  10, 1, 16, 0, 0, []],
      [44,  16, 1, 28, 0, 0, [6, 18]],
      [70,  26, 1, 44, 0, 0, [6, 22]],
      [100, 18, 2, 32, 0, 0, [6, 26]],
      [134, 24, 2, 43, 0, 0, [6, 30]],
      [172, 16, 4, 27, 0, 0, [6, 34]],
      [196, 18, 4, 31, 0, 0, [6, 22, 38]],
      [242, 22, 2, 38, 2, 39, [6, 24, 42]],
      [292, 22, 3, 36, 2, 37, [6, 26, 46]],
      [346, 26, 4, 43, 1, 44, [6, 28, 50]]
    ];
    const FMT_M = [0x5412, 0x5125, 0x5E7C, 0x5B4B, 0x45F9, 0x40CE, 0x4F97, 0x4AA0];
    const VER_INFO = { 7: 0x07C94, 8: 0x085BC, 9: 0x09A99, 10: 0x0A4D3 };

    function rsGen(deg) {
      let p = [1];
      for (let i = 0; i < deg; i++) {
        const next = new Array(p.length + 1).fill(0);
        const r = EXP[i];
        for (let j = 0; j < p.length; j++) { next[j] ^= p[j]; next[j + 1] ^= gfMul(p[j], r); }
        p = next;
      }
      return p;
    }
    function rsEncode(data, ecLen) {
      const gen = rsGen(ecLen);
      const out = new Uint8Array(ecLen);
      for (let i = 0; i < data.length; i++) {
        const factor = data[i] ^ out[0];
        for (let j = 0; j < ecLen - 1; j++) out[j] = out[j + 1];
        out[ecLen - 1] = 0;
        for (let j = 0; j < ecLen; j++) out[j] ^= gfMul(gen[j + 1], factor);
      }
      return out;
    }

    return function (text) {
      const bytes = new TextEncoder().encode(String(text || SITE_BASE));
      let ver = 1;
      for (; ver <= 10; ver++) {
        const v = VERS[ver];
        const cap = v[2] * v[3] + v[4] * v[5];
        if (4 + (ver < 10 ? 8 : 16) + bytes.length * 8 <= cap * 8) break;
      }
      if (ver > 10) ver = 10;
      const v = VERS[ver], size = ver * 4 + 17;
      const dataCap = v[2] * v[3] + v[4] * v[5];

      const bits = [];
      const pushBits = (val, len) => { for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1); };
      pushBits(4, 4);
      pushBits(bytes.length, ver < 10 ? 8 : 16);
      for (let i = 0; i < bytes.length; i++) pushBits(bytes[i], 8);
      for (let i = 0; i < 4 && bits.length < dataCap * 8; i++) bits.push(0);
      while (bits.length % 8) bits.push(0);
      const cw = [];
      for (let i = 0; i < bits.length; i += 8) {
        let b = 0; for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j]; cw.push(b);
      }
      for (let pad = 0; cw.length < dataCap; pad++) cw.push(pad % 2 === 0 ? 0xEC : 0x11);

      const dBlocks = [], eBlocks = [];
      let off = 0;
      for (let b = 0; b < v[2]; b++) { const d = cw.slice(off, off + v[3]); off += v[3]; dBlocks.push(d); eBlocks.push(rsEncode(d, v[1])); }
      for (let b = 0; b < v[4]; b++) { const d = cw.slice(off, off + v[5]); off += v[5]; dBlocks.push(d); eBlocks.push(rsEncode(d, v[1])); }
      const finalBytes = [];
      const maxD = Math.max(v[3], v[5]);
      for (let i = 0; i < maxD; i++) for (let b = 0; b < dBlocks.length; b++) if (i < dBlocks[b].length) finalBytes.push(dBlocks[b][i]);
      for (let i = 0; i < v[1]; i++) for (let b = 0; b < eBlocks.length; b++) finalBytes.push(eBlocks[b][i]);

      const mod = Array.from({ length: size }, () => new Int8Array(size));
      const isFn = Array.from({ length: size }, () => new Uint8Array(size));
      const setFn = (r, c, val) => { if (r >= 0 && r < size && c >= 0 && c < size) { mod[r][c] = val ? 1 : 0; isFn[r][c] = 1; } };

      const finder = (tr, tc) => {
        for (let dr = -1; dr <= 7; dr++) for (let dc = -1; dc <= 7; dc++) {
          const r = tr + dr, c = tc + dc;
          if (r < 0 || r >= size || c < 0 || c >= size) continue;
          const on = (dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6) && (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
          setFn(r, c, on);
        }
      };
      finder(0, 0); finder(0, size - 7); finder(size - 7, 0);
      for (let i = 8; i < size - 8; i++) { setFn(6, i, i % 2 === 0); setFn(i, 6, i % 2 === 0); }
      const ac = v[6];
      for (let i = 0; i < ac.length; i++) for (let j = 0; j < ac.length; j++) {
        const r = ac[i], c = ac[j];
        if ((r <= 8 && c <= 8) || (r <= 8 && c >= size - 8) || (r >= size - 8 && c <= 8)) continue;
        for (let dr = -2; dr <= 2; dr++) for (let dc = -2; dc <= 2; dc++) setFn(r + dr, c + dc, Math.max(Math.abs(dr), Math.abs(dc)) !== 1);
      }
      for (let i = 0; i <= 8; i++) { if (!isFn[8][i]) setFn(8, i, 0); if (!isFn[i][8]) setFn(i, 8, 0); }
      for (let i = 0; i < 8; i++) { setFn(8, size - 1 - i, 0); setFn(size - 1 - i, 8, 0); }
      setFn(size - 8, 8, 1);
      if (ver >= 7) {
        const vi = VER_INFO[ver];
        for (let i = 0; i < 18; i++) {
          const bit = (vi >> i) & 1, r = Math.floor(i / 3), c = size - 11 + (i % 3);
          setFn(r, c, bit); setFn(c, r, bit);
        }
      }

      let bi = 0;
      const totalBits = finalBytes.length * 8;
      for (let right = size - 1; right >= 1; right -= 2) {
        if (right === 6) right = 5;
        const up = (((size - 1 - right) / 2) | 0) % 2 === 0;
        for (let step = 0; step < size; step++) {
          const r = up ? size - 1 - step : step;
          for (let k = 0; k < 2; k++) {
            const c = right - k;
            if (!isFn[r][c]) {
              mod[r][c] = bi < totalBits ? (finalBytes[bi >> 3] >> (7 - (bi & 7))) & 1 : 0;
              bi++;
            }
          }
        }
      }

      const maskFn = [
        (r, c) => (r + c) % 2 === 0,
        (r) => r % 2 === 0,
        (r, c) => c % 3 === 0,
        (r, c) => (r + c) % 3 === 0,
        (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
        (r, c) => ((r * c) % 2 + (r * c) % 3) === 0,
        (r, c) => (((r * c) % 2 + (r * c) % 3) % 2) === 0,
        (r, c) => (((r + c) % 2 + (r * c) % 3) % 2) === 0
      ];
      const applyFmt = (g, mId) => {
        const f = FMT_M[mId];
        for (let i = 0; i <= 5; i++) g[8][i] = (f >> (14 - i)) & 1;
        g[8][7] = (f >> 8) & 1; g[8][8] = (f >> 7) & 1; g[7][8] = (f >> 6) & 1;
        for (let i = 9; i < 15; i++) g[14 - i][8] = (f >> (14 - i)) & 1;
        for (let i = 0; i < 8; i++) g[8][size - 1 - i] = (f >> i) & 1;
        for (let i = 0; i < 7; i++) g[size - 1 - i][8] = (f >> (14 - i)) & 1;
      };
      const penalty = (g) => {
        let p = 0, dark = 0;
        for (let r = 0; r < size; r++) {
          let rr = 1, rc = 1;
          for (let c = 0; c < size; c++) {
            if (g[r][c]) dark++;
            if (c > 0) {
              if (g[r][c] === g[r][c - 1]) { rr++; if (rr === 5) p += 3; else if (rr > 5) p++; } else rr = 1;
              if (g[c][r] === g[c - 1][r]) { rc++; if (rc === 5) p += 3; else if (rc > 5) p++; } else rc = 1;
            }
            if (r < size - 1 && c < size - 1 && g[r][c] === g[r][c + 1] && g[r][c] === g[r + 1][c] && g[r][c] === g[r + 1][c + 1]) p += 3;
          }
        }
        return p + Math.floor(Math.abs((dark * 100) / (size * size) - 50) / 5) * 10;
      };

      let best = null, bestP = Infinity;
      for (let mId = 0; mId < 8; mId++) {
        const g = mod.map((row, r) => row.map((val, c) => (!isFn[r][c] && maskFn[mId](r, c)) ? val ^ 1 : val));
        applyFmt(g, mId);
        const pen = penalty(g);
        if (pen < bestP) { bestP = pen; best = g; }
      }
      return { size, ver, grid: best };
    };
  })();

  function drawQRCode(ctx, url, x, y, boxPx) {
    const qr = encodeQR(url);
    const quiet = 3;
    const totalMods = qr.size + quiet * 2;
    const cell = Math.floor(boxPx / totalMods);
    const actual = cell * totalMods;
    const ox = Math.round(x + (boxPx - actual) / 2);
    const oy = Math.round(y + (boxPx - actual) / 2);
    roundRect(ctx, x, y, boxPx, boxPx, 14);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#dbe4f0";
    ctx.stroke();
    ctx.fillStyle = "#111827";
    for (let r = 0; r < qr.size; r++) {
      for (let c = 0; c < qr.size; c++) {
        if (qr.grid[r][c]) {
          ctx.fillRect(ox + (c + quiet) * cell, oy + (r + quiet) * cell, cell, cell);
        }
      }
    }
  }

  // ==================== UTF-8 安全 Base64URL 编解码 ====================
  function toB64Url(str) {
    const bytes = new TextEncoder().encode(str);
    let bin = "";
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  function fromB64Url(b64) {
    const pad = b64.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((b64.length + 3) % 4);
    const bin = atob(pad);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }
  function encodeSharePayload(obj) { return toB64Url(JSON.stringify(obj)); }
  function decodeSharePayload(code) {
    try { const obj = JSON.parse(fromB64Url(String(code || "").trim())); return (obj && typeof obj === "object") ? obj : null; }
    catch { return null; }
  }

  async function copyText(txt, okMsg) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(txt);
      } else {
        const ta = document.createElement("textarea");
        ta.value = txt; ta.style.cssText = "position:fixed;opacity:0";
        document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove();
      }
      UI.toast(okMsg || "复制好了");
    } catch {
      UI.toast("没有复制上，长按文字自己复制");
    }
  }

  // ==================== 组卷分享弹窗 ====================
  function openShareModal({ title, subject, grade, count, estMin, url }) {
    const old = document.getElementById("qcShareModal");
    if (old) old.remove();
    const msg = `《${title}》\n${subject}，${count} 题，大约 ${estMin} 分钟。点开就能做，交卷后对答案、看解析。\n${url}`;
    const box = document.createElement("div");
    box.id = "qcShareModal";
    box.className = "modal-backdrop";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-labelledby", "qcShareTitle");
    box.innerHTML = `<div class="modal-card sh-modal">
      <div class="modal-h"><div><h3 id="qcShareTitle">分享这份卷子</h3><p>把下面的话发给同学，点开链接就能做，不用登录。</p></div><button type="button" class="x-ic" data-sh-close aria-label="关上"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
      <textarea id="shMsgTa" rows="5" readonly aria-label="发给同学的话">${esc(msg)}</textarea>
      <div class="sh-acts"><button type="button" class="btn btn-primary" data-sh-copy-msg>复制</button><button type="button" class="btn" data-sh-copy-url>只复制链接</button></div>
    </div>`;
    document.body.appendChild(box);
    box.addEventListener("click", (e) => {
      if (e.target === box || e.target.closest("[data-sh-close]")) { box.remove(); return; }
      if (e.target.closest("[data-sh-copy-url]")) copyText(url);
      if (e.target.closest("[data-sh-copy-msg]")) copyText(msg);
    });
    const onKey = (e) => { if (e.key === "Escape") { box.remove(); document.removeEventListener("keydown", onKey); } };
    document.addEventListener("keydown", onKey);
  }

  // ==================== Canvas 绘制工具 ====================
  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
  function wrapLines(ctx, text, maxW) {
    const chars = [...String(text || "")];
    const lines = [];
    let cur = "";
    chars.forEach((ch) => {
      if (ctx.measureText(cur + ch).width > maxW && cur) { lines.push(cur); cur = ch; }
      else cur += ch;
    });
    if (cur) lines.push(cur);
    return lines;
  }

  // ==================== 成绩图：白底，一行一件事，右下角是能打开网站的二维码 ====================
  function buildPosterDataURL(info) {
    const W = 1080, M = 84, R = W - M, bars = (info.bars || []).slice(0, 8), weak = (info.weak || []).slice(0, 3), font = '"PingFang SC","Microsoft YaHei","Noto Sans SC",system-ui,sans-serif';
    const INK = "#1b2130", SUB = "#5c667a", BLUE = "#1456c8", LINE = "#e3e8f0", acc = Math.max(0, Math.min(100, Number(info.accuracy) || 0));
    const canvas = document.createElement("canvas"), ctx = canvas.getContext("2d"); canvas.width = W; ctx.font = `600 46px ${font}`;
    const title = wrapLines(ctx, info.title || "练习", R - M).slice(0, 2);
    canvas.height = 560 + title.length * 64 + (bars.length ? 110 + bars.length * 62 : 0) + (weak.length ? 120 + weak.length * 54 : 0) + 270;
    ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, W, canvas.height);
    const t = (x, y, str, size, color, w, right) => { ctx.textAlign = right ? "right" : "left"; ctx.fillStyle = color; ctx.font = `${w || 400} ${size}px ${font}`; ctx.fillText(str, x, y, R - M); }, line = (y) => { ctx.fillStyle = LINE; ctx.fillRect(M, y, R - M, 2); };
    const d = new Date(); let y = 110;
    t(M, y, "济南本地题库", 30, BLUE, 600); t(R, y, `${d.getFullYear()} 年 ${d.getMonth() + 1} 月 ${d.getDate()} 日`, 28, SUB, 400, true); line(y + 36); y += 130;
    title.forEach((x) => { t(M, y, x, 46, INK, 600); y += 64; });
    y += 130; t(M - 6, y, `${acc}%`, 150, BLUE, 700); const aw = ctx.measureText(`${acc}%`).width; t(M + aw + 28, y - 62, "正确率", 30, SUB); t(M + aw + 28, y - 10, `${info.gradable || 0} 题对了 ${info.correct || 0} 题，用了 ${info.usedMin || 1} 分钟`, 30, INK, 500); y += 90;
    if (bars.length) {
      line(y); y += 66; t(M, y, "每个知识点对了几题", 32, INK, 600); y += 62;
      bars.forEach((b) => { const k = b.n ? b.ok / b.n : 0, x = M + 400, w = R - x - 100; t(M, y, b.t.length > 13 ? `${b.t.slice(0, 12)}…` : b.t, 29, INK); roundRect(ctx, x, y - 19, w, 16, 8); ctx.fillStyle = "#edf1f7"; ctx.fill(); if (k) { roundRect(ctx, x, y - 19, Math.max(16, w * k), 16, 8); ctx.fillStyle = BLUE; ctx.fill(); } t(R, y, `${b.ok}/${b.n}`, 29, SUB, 400, true); y += 62; });
    }
    if (weak.length) { y += 4; line(y); y += 66; t(M, y, "接下来先补", 32, INK, 600); y += 58; weak.forEach((x) => { t(M, y, x.t, 30, INK); y += 54; }); }
    y = canvas.height - 236; line(y); drawQRCode(ctx, SITE_BASE, R - 160, y + 38, 160); t(M, y + 108, "扫二维码，打开济南本地题库", 32, INK, 600); t(M, y + 158, "网址：tiku.city", 30, BLUE, 500);
    return canvas.toDataURL("image/png");
  }
  function openPosterModal(info) {
    const old = document.getElementById("qcPosterModal");
    if (old) old.remove();
    let url = "";
    try { url = buildPosterDataURL(info); } catch { UI.toast("图片没有做出来，再试一次"); return; }
    const box = document.createElement("div");
    box.id = "qcPosterModal";
    box.className = "modal-backdrop";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-labelledby", "qcPosterTitle");
    box.innerHTML = `<div class="modal-card sh-poster-modal">
      <div class="modal-h">
        <div><h3 id="qcPosterTitle">成绩图</h3><p>存下来可以发给同学。</p></div>
        <button type="button" class="x-ic" data-ps-close aria-label="关闭"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
      </div>
      <div class="sh-poster-prev"><img src="${url}" alt="成绩图" /></div>
      <div class="sh-acts">
        <a class="btn btn-primary" href="${url}" download="成绩图-${esc(info.title || "")}.png">保存图片</a>
        <button type="button" class="btn" data-ps-close>关闭</button>
      </div>
    </div>`;
    document.body.appendChild(box);
    box.addEventListener("click", (e) => { if (e.target === box || e.target.closest("[data-ps-close]")) box.remove(); });
    const onKey = (e) => { if (e.key === "Escape") { box.remove(); document.removeEventListener("keydown", onKey); } };
    document.addEventListener("keydown", onKey);
  }

  window.QCShare = { encodeSharePayload, decodeSharePayload, openShareModal, openPosterModal, encodeQR, copyText };
})();
