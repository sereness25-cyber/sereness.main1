/* 年末年始・お正月の飾り（上のお知らせ・コーナー・トップの背景）
   ・クリスマスが終わる 12/26 朝5時から自動で「年末」のデザインになります
   ・1/1 から 1/10 は「お正月」のデザイン、1/11 朝5時に自動で元のページに戻ります
   ・このファイルを読み込む1行を消せば、すぐ元のページに戻ります
   ・確認用：ページのURLの最後に ?ny=1（年末）／?ny=2（お正月）をつけると、日付に関係なく表示します */
(function () {
  var cfg = window.NEWYEAR || {};
  var now = new Date();
  var start = new Date(cfg.start || "2026-12-26T05:00:00");   // クリスマスの飾りが終わるとき
  var shogatsu = new Date(cfg.shogatsu || "2027-01-01T00:00:00");
  var end = new Date(cfg.end || "2027-01-11T05:00:00");        // 1/10（日）の営業が終わるまで
  var reopen = new Date(cfg.reopen || "2027-01-04T05:00:00");  // 新年の営業がはじまる日
  var force = (location.search.match(/ny=(\d)/) || [])[1];
  var phase = force ? (force === "2" ? "shogatsu" : "nenmatsu")
    : (now < start || now >= end) ? "" : (now < shogatsu ? "nenmatsu" : "shogatsu");
  if (!phase) return;
  var IMG = cfg.img || "img/newyear/";
  var RES = cfg.reserve || "reserve.html";
  var NY = phase === "shogatsu";

  var DAYS = '<ul class="ny-days">'
    + '<li><span>12/30（水）</span><span>19:00〜翌3:00 年内最終営業</span></li>'
    + '<li class="off"><span>12/31（木）〜1/3（日）</span><span>お休み</span></li>'
    + '<li class="on"><span>1/4（月）</span><span>19:00〜 通常営業</span></li>'
    + '<li class="off"><span>1/6（水）</span><span>定休日</span></li>'
    + '</ul>';

  var T = NY ? {
    bar: now < reopen
      ? '<span>🎍 <b>謹賀新年</b>｜1/4（月）から営業します</span>'
      : '<span>🎍 <b>謹賀新年</b>｜今年もよろしくお願いします</span>',
    btn: 'ご予約',
    heroBg: IMG + 'torii-sunrise.webp',
    secImg: 'cafe-kagami.webp', secAlt: '鏡餅とカフェラテ',
    en: 'Happy New Year', ttl: 'あけましておめでとう<br>ございます。',
    txt: '旧年中は、たくさんのご来店をありがとうございました。<br>今年も、ほっとひと息つける夜をご用意してお待ちしています。',
    pics: [['cafe-osechi2.webp', 'お正月のテーブル'], ['hatsumode.webp', '初詣'], ['kite.webp', '冬晴れの凧あげ']],
    cta: '新年のご予約', mark: '🎍', flake: 'rgba(255,226,160,.85)'
  } : {
    bar: '<span>🎍 年内は<b>12/30</b>まで・新年は<b>1/4</b>から</span>',
    btn: 'ご予約',
    heroBg: IMG + 'snow-street.webp',
    secImg: 'xny-gift.webp', secAlt: '雪だるまと鏡餅のカフェテーブル',
    en: 'Thank you for this year', ttl: '今年も一年、<br>ありがとうございました。',
    txt: '寒い夜に足を運んでくださった皆さまに、心から感謝しています。<br>今年最後の夜カフェも、セレネスでゆっくりどうぞ。',
    pics: [['xny-lantern.webp', '年の瀬のカフェ'], ['soba.webp', '年越しそば'], ['shrine-night.webp', '雪の夜の神社']],
    cta: '年内最終営業・新年のご予約', mark: '🎍', flake: 'rgba(255,255,255,.85)'
  };

  var C = NY
    ? { bar: 'linear-gradient(90deg,#9E1B22,#C2272F 50%,#9E1B22)', card: '#2B1210', accent: '#E3BE6E', btn: 'linear-gradient(90deg,#C2272F,#9E1B22)' }
    : { bar: 'linear-gradient(90deg,#1E2A44,#2C3B5E 50%,#1E2A44)', card: '#18202F', accent: '#D9B970', btn: 'linear-gradient(90deg,#B08A3E,#8C6A2A)' };

  var css = ''
    + '.ny-bar{position:relative;z-index:50;display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:nowrap;padding:8px 12px;white-space:nowrap;background:' + C.bar + ';color:#FFF6E8;font-size:clamp(11px,3.2vw,14px);line-height:1.5;text-align:center;font-family:inherit;box-shadow:0 2px 8px rgba(0,0,0,.25);overflow:hidden}'
    + '.ny-bar>span{overflow:hidden;text-overflow:ellipsis}'
    + '.ny-bar b{color:#FFE3A6;font-weight:700}'
    + '.ny-bar a{flex:none;color:#2B1006;background:#FFE3A6;border-radius:999px;padding:3px 12px;text-decoration:none;font-weight:700;font-size:12.5px;white-space:nowrap}'
    + '.ny-snow{position:fixed;inset:0;pointer-events:none;z-index:40}'
    + '.ny-sec{max-width:960px;margin:28px auto;padding:0 16px;box-sizing:border-box}'
    + '.ny-card{position:relative;overflow:hidden;border-radius:18px;background:' + C.card + ';color:#FFF6E8;box-shadow:0 14px 34px rgba(20,10,10,.3);border:1px solid rgba(227,190,110,.35)}'
    + '.ny-hero{position:relative;height:clamp(220px,52vw,380px);background:url(' + IMG + T.secImg + ') center/cover}'
    + '.ny-hero::after{content:"";position:absolute;inset:0;background:linear-gradient(to top,rgba(15,8,6,.92) 0%,rgba(15,8,6,.35) 55%,rgba(15,8,6,.05) 100%)}'
    + '.ny-hero-text{position:absolute;left:22px;right:22px;bottom:20px;z-index:1}'
    + '.ny-en{font-family:Georgia,"Times New Roman",serif;font-style:italic;color:' + C.accent + ';font-size:clamp(20px,5.2vw,32px);letter-spacing:.03em}'
    + '.ny-ttl{margin:4px 0 0;font-size:clamp(20px,5vw,28px);font-weight:700;line-height:1.45;color:#FFF6E8;letter-spacing:.04em;border:none;padding:0;font-family:"Shippori Mincho","Hiragino Mincho ProN","Yu Mincho",serif}'
    + '.ny-ttl::after{display:none}'
    + '.ny-body{padding:18px 22px 22px}'
    + '.ny-body p{margin:0 0 12px;font-size:14.5px;line-height:1.9;color:#F3E4CF}'
    + '.ny-pics{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:4px 0 16px}'
    + '.ny-pics img{width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:10px;display:block}'
    + '.ny-days{list-style:none;margin:0 0 16px;padding:12px 14px;border:1px solid rgba(227,190,110,.5);border-radius:12px;background:rgba(255,255,255,.04)}'
    + '.ny-days li{display:flex;justify-content:space-between;gap:10px;padding:5px 0;border-top:1px dashed rgba(227,190,110,.3);font-size:14px;color:#FFF6E8}'
    + '.ny-days li:first-child{border-top:none}'
    + '.ny-days li span:first-child{color:' + C.accent + ';font-weight:700;white-space:nowrap}'
    + '.ny-days li span:last-child{text-align:right}'
    + '.ny-days li.off span:last-child{color:#F2A7A0}'
    + '.ny-days li.on span:last-child{color:#FFE3A6;font-weight:700}'
    + '.ny-btn{display:block;text-align:center;padding:13px;border-radius:999px;background:' + C.btn + ';color:#FFF6E8;text-decoration:none;font-weight:700;letter-spacing:.05em;box-shadow:0 6px 14px rgba(0,0,0,.3)}'
    + '.ny-corner{position:absolute;top:10px;right:12px;z-index:2;font-size:26px;filter:drop-shadow(0 2px 3px rgba(0,0,0,.35))}'
    + '@media (max-width:380px){.ny-days li{font-size:13px}}'
    + '@media (min-width:768px){.ny-inner{display:grid;grid-template-columns:1.1fr 1fr}.ny-hero{height:auto;min-height:100%}}';
  var st = document.createElement("style"); st.textContent = css + (cfg.css || ""); document.head.appendChild(st);

  function ready(fn) { if (document.readyState !== "loading") fn(); else document.addEventListener("DOMContentLoaded", fn); }
  ready(function () {
    // 0. トップの背景を年末年始用にする（メインのホームページ）
    if (cfg.heroBg) {
      var hb = document.querySelector(cfg.heroBg);
      if (hb) hb.style.background = "linear-gradient(rgba(20,10,8,.5),rgba(20,10,8,.72)), url(" + T.heroBg + ") center/cover";
    }
    // 1. いちばん上のお知らせ
    var bar = document.createElement("div"); bar.className = "ny-bar";
    bar.innerHTML = T.bar + '<a href="' + RES + '">' + T.btn + '</a>';
    document.body.insertBefore(bar, document.body.firstChild);

    // 2. 年末年始のコーナー
    if (cfg.section === false) return snowOnly();
    var pics = T.pics.map(function (p) { return '<img src="' + IMG + p[0] + '" alt="' + p[1] + '" loading="lazy">'; }).join("");
    var sec = document.createElement("section"); sec.className = "ny-sec"; sec.id = "newyear";
    sec.innerHTML = '<div class="ny-card"><span class="ny-corner" aria-hidden="true">' + T.mark + '</span><div class="ny-inner">'
      + '<div class="ny-hero" role="img" aria-label="' + T.secAlt + '"><div class="ny-hero-text"><div class="ny-en">' + T.en + '</div><h2 class="ny-ttl">' + T.ttl + '</h2></div></div>'
      + '<div class="ny-body"><p>' + T.txt + '</p>'
      + '<div class="ny-pics">' + pics + '</div>'
      + DAYS
      + '<a class="ny-btn" href="' + RES + '">' + T.cta + '</a>'
      + '</div></div></div>';
    var after = cfg.after && document.querySelector(cfg.after);
    if (after) after.insertAdjacentElement("afterend", sec); else document.body.insertBefore(sec, bar.nextSibling);

    snowOnly();
    function snowOnly() {
    // 3. 年末は雪、お正月は金色の粉雪（動きを減らす設定の人には出さない）
      if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      var cv = document.createElement("canvas"); cv.className = "ny-snow"; cv.setAttribute("aria-hidden", "true"); document.body.appendChild(cv);
      var ctx = cv.getContext("2d"), W, H, flakes = [], N = window.innerWidth < 600 ? 22 : 40;
      function size() { var r = window.devicePixelRatio || 1; W = innerWidth; H = innerHeight; cv.width = W * r; cv.height = H * r; ctx.setTransform(r, 0, 0, r, 0, 0); }
      size(); addEventListener("resize", size);
      for (var i = 0; i < N; i++) flakes.push({ x: Math.random() * W, y: Math.random() * H, r: 1 + Math.random() * 2.2, s: 0.3 + Math.random() * 0.7, d: Math.random() * 6.28 });
      var last = performance.now();
      (function tick(t) {
        var dt = Math.min(50, t - last); last = t;
        ctx.clearRect(0, 0, W, H);
        ctx.fillStyle = T.flake;
        flakes.forEach(function (f) {
          f.y += f.s * dt / 16; f.d += 0.01 * dt / 16; f.x += Math.sin(f.d) * 0.4;
          if (f.y > H + 5) { f.y = -5; f.x = Math.random() * W; }
          ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fill();
        });
        if (!document.hidden) requestAnimationFrame(tick); else setTimeout(function () { requestAnimationFrame(tick); }, 500);
      })(last);
    }
  });
})();
