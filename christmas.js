/* クリスマスの飾り（雪・上のお知らせ・クリスマスのコーナー）
   ・このファイルを読み込む1行を消せば、すぐ元のページに戻ります
   ・12/26 になったら、自動で表示されなくなります */
(function () {
  var cfg = window.XMAS || {};
  var now = new Date(), until = new Date(cfg.until || "2026-12-26T05:00:00");   // 12/25の営業（3時まで）が終わるまで
  if ((now >= until && !/xmas=1/.test(location.search)) || /ny=\d/.test(location.search)) return;
  var IMG = cfg.img || "img/xmas/";
  var RES = cfg.reserve || "reserve.html";
  var css = ''
    + ':root{--xm-red:#B3262E;--xm-green:#2F5D3A;--xm-gold:#D8B46A}'
    + '.xm-bar{position:relative;z-index:50;display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:nowrap;padding:8px 12px;white-space:nowrap;background:linear-gradient(90deg,#8E1C24,#B3262E 50%,#8E1C24);color:#FFF6E8;font-size:clamp(11px,3.2vw,14px);line-height:1.5;text-align:center;font-family:inherit;box-shadow:0 2px 8px rgba(80,10,10,.25);overflow:hidden}'
    + '.xm-bar>span{overflow:hidden;text-overflow:ellipsis}'
    + '.xm-bar b{color:#FFE3A6;font-weight:700}'
    + '.xm-bar a{flex:none;color:#2B1006;background:#FFE3A6;border-radius:999px;padding:3px 12px;text-decoration:none;font-weight:700;font-size:12.5px;white-space:nowrap}'
    + '.xm-snow{position:fixed;inset:0;pointer-events:none;z-index:40}'
    + '.xm-sec{max-width:960px;margin:28px auto;padding:0 16px;box-sizing:border-box}'
    + '.xm-card{position:relative;overflow:hidden;border-radius:18px;background:#2A1A14;color:#FFF6E8;box-shadow:0 14px 34px rgba(60,20,10,.28)}'
    + '.xm-hero{position:relative;height:clamp(220px,52vw,380px);background:url(' + IMG + 'window.webp) center/cover}'
    + '.xm-hero::after{content:"";position:absolute;inset:0;background:linear-gradient(to top,rgba(30,12,8,.92) 0%,rgba(30,12,8,.35) 55%,rgba(30,12,8,.05) 100%)}'
    + '.xm-hero-text{position:absolute;left:22px;right:22px;bottom:20px;z-index:1}'
    + '.xm-en{font-family:Georgia,"Times New Roman",serif;font-style:italic;color:var(--xm-gold);font-size:clamp(22px,5.6vw,34px);letter-spacing:.03em}'
    + '.xm-ttl{margin:4px 0 0;font-size:clamp(20px,5vw,28px);font-weight:700;line-height:1.45;color:#FFF6E8;letter-spacing:.04em;border:none;padding:0}'
    + '.xm-ttl::after{display:none}'
    + '.xm-body{padding:18px 22px 22px}'
    + '.xm-body p{margin:0 0 12px;font-size:14.5px;line-height:1.9;color:#F3E4CF}'
    + '.xm-pics{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:4px 0 16px}'
    + '.xm-pics img{width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:10px;display:block}'
    + '.xm-days{list-style:none;margin:0 0 16px;padding:12px 14px;border:1px solid rgba(216,180,106,.5);border-radius:12px;background:rgba(255,255,255,.04)}'
    + '.xm-days li{display:flex;justify-content:space-between;gap:10px;padding:5px 0;border-top:1px dashed rgba(216,180,106,.3);font-size:14px;color:#FFF6E8}'
    + '.xm-days li:first-child{border-top:none}'
    + '.xm-days li span:first-child{color:var(--xm-gold);font-weight:700;white-space:nowrap}'
    + '.xm-days li.off span:last-child{color:#F2A7A0}'
    + '.xm-btn{display:block;text-align:center;padding:13px;border-radius:999px;background:linear-gradient(90deg,#B3262E,#8E1C24);color:#FFF6E8;text-decoration:none;font-weight:700;letter-spacing:.05em;box-shadow:0 6px 14px rgba(140,20,30,.35)}'
    + '.xm-corner{position:absolute;top:10px;right:12px;z-index:2;font-size:26px;filter:drop-shadow(0 2px 3px rgba(0,0,0,.35))}'
    + '@media (min-width:768px){.xm-inner{display:grid;grid-template-columns:1.1fr 1fr}.xm-hero{height:auto;min-height:100%}}';
  var st = document.createElement("style"); st.textContent = css + (cfg.css || ""); document.head.appendChild(st);

  function ready(fn) { if (document.readyState !== "loading") fn(); else document.addEventListener("DOMContentLoaded", fn); }
  ready(function () {
    // 0. トップの画像・背景をクリスマス用にする（メインのホームページ）
    if (cfg.heroLogo) {
      var lg = document.querySelector(cfg.heroLogo.sel);
      if (lg) { lg.src = cfg.heroLogo.src; lg.removeAttribute("srcset"); }
    }
    if (cfg.heroBg) {
      var hb = document.querySelector(cfg.heroBg.sel);
      if (hb) { hb.style.background = "linear-gradient(rgba(25,12,8,.55),rgba(25,12,8,.75)), url(" + cfg.heroBg.src + ") center/cover"; }
    }
    // 1. いちばん上のお知らせ
    var bar = document.createElement("div"); bar.className = "xm-bar";
    bar.innerHTML = '<span>🎄 <b>Merry Christmas</b>｜24日・25日も営業</span><a href="' + RES + '">ご予約</a>';
    document.body.insertBefore(bar, document.body.firstChild);

    // 2. クリスマスのコーナー
    if (cfg.section === false) return snowOnly();
    var sec = document.createElement("section"); sec.className = "xm-sec"; sec.id = "christmas";
    sec.innerHTML = '<div class="xm-card"><span class="xm-corner" aria-hidden="true">🎄</span><div class="xm-inner">'
      + '<div class="xm-hero" role="img" aria-label="雪の夜のカフェ"><div class="xm-hero-text"><div class="xm-en">Christmas at Sereness</div><h2 class="xm-ttl">クリスマスの夜も、<br>いつものセレネスで。</h2></div></div>'
      + '<div class="xm-body">'
      + '<p>あたたかい飲みものと甘いもので、ほっとひと息。<br>ひとりで過ごす夜も、誰かと過ごす夜も、どちらも素敵なクリスマスになりますように。</p>'
      + '<div class="xm-pics"><img src="' + IMG + 'cocoa.webp" alt="ホットココア" loading="lazy"><img src="' + IMG + 'cookies.webp" alt="クリスマスクッキー" loading="lazy"><img src="' + IMG + 'tree.webp" alt="クリスマスの店内" loading="lazy"></div>'
      + '<ul class="xm-days">'
      + '<li class="off"><span>12/20（日）</span><span>臨時休業</span></li>'
      + '<li><span>12/23（水）</span><span>19:00〜1:00 ※水曜ですが営業</span></li>'
      + '<li><span>12/24（木）</span><span>19:00〜1:00</span></li>'
      + '<li><span>12/25（金）</span><span>19:00〜3:00</span></li>'
      + '</ul>'
      + '<a class="xm-btn" href="' + RES + '">クリスマス・忘年会のご予約</a>'
      + '</div></div></div>';
    var after = cfg.after && document.querySelector(cfg.after);
    if (after) after.insertAdjacentElement("afterend", sec); else document.body.insertBefore(sec, bar.nextSibling);

    snowOnly();
    function snowOnly() {
    // 3. ふわっと降る雪（動きを減らす設定の人には出さない）
      if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      var cv = document.createElement("canvas"); cv.className = "xm-snow"; cv.setAttribute("aria-hidden", "true"); document.body.appendChild(cv);
      var ctx = cv.getContext("2d"), W, H, flakes = [], N = window.innerWidth < 600 ? 28 : 50;
      function size() { var r = window.devicePixelRatio || 1; W = innerWidth; H = innerHeight; cv.width = W * r; cv.height = H * r; ctx.setTransform(r, 0, 0, r, 0, 0); }
      size(); addEventListener("resize", size);
      for (var i = 0; i < N; i++) flakes.push({ x: Math.random() * W, y: Math.random() * H, r: 1 + Math.random() * 2.4, s: 0.35 + Math.random() * 0.8, d: Math.random() * 6.28 });
      var t0 = performance.now(), last = t0;
      (function tick(t) {
        var dt = Math.min(50, t - last); last = t;
        ctx.clearRect(0, 0, W, H);
        ctx.fillStyle = "rgba(255,255,255,.85)";
        flakes.forEach(function (f) {
          f.y += f.s * dt / 16; f.d += 0.01 * dt / 16; f.x += Math.sin(f.d) * 0.4;
          if (f.y > H + 5) { f.y = -5; f.x = Math.random() * W; }
          ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fill();
        });
        if (!document.hidden) requestAnimationFrame(tick); else setTimeout(function () { requestAnimationFrame(tick); }, 500);
      })(t0);
    }
  });
})();
