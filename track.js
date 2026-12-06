/* ホームページの訪問数を数える（個人情報は記録しません）
   ・記録：スプレッドシートの「Access」シート（ページ・来た所・端末・押したボタン）
   ・自分のスマホを数えたくないとき：一度だけ ?notrack=1 をつけて開く（戻すときは ?notrack=0） */
(function () {
  var API = "https://script.google.com/macros/s/AKfycbzQRAhDa8-BhxaB6IqsQ-hTmkAYLlu_x-5VK44U20hibIarUrgLSGz7wmZDgPgFsQKD6g/exec";
  var me = document.currentScript;
  try {
    if (/[?&]notrack=1/.test(location.search)) localStorage.setItem("sr_notrack", "1");
    if (/[?&]notrack=0/.test(location.search)) localStorage.removeItem("sr_notrack");
    if (localStorage.getItem("sr_notrack") === "1") return;
  } catch (e) {}
  var ua = navigator.userAgent;
  if (/bot|crawl|spider|slurp|lighthouse|headless|preview/i.test(ua) || navigator.webdriver) return;
  var site = (me && me.getAttribute("data-site")) || "main";
  var page = site + ":" + ((location.pathname.split("/").pop() || "index.html").replace(/\.html$/, "") || "index");
  var v = "x";
  try { v = localStorage.getItem("sr_vid"); if (!v) { v = Math.random().toString(36).slice(2, 10); localStorage.setItem("sr_vid", v); } } catch (e) {}
  var dev = /iPad|Tablet/i.test(ua) ? "タブレット" : /iPhone|Android|Mobile/i.test(ua) ? "スマホ" : "パソコン";

  function source() {
    var f = (location.search.match(/[?&](?:from|utm_source)=([^&#]+)/) || [])[1];
    if (f) {
      f = decodeURIComponent(f).toLowerCase();
      if (/^(ig|insta)/.test(f)) return "インスタ";
      if (f === "app") return "ホーム画面のアプリ";
      if (f === "pop") return "店頭POP";
      if (f === "table") return "店内のQR（メニュー）";
      if (/gbp|gmb|map/.test(f)) return "Googleマップ";
      if (/line/.test(f)) return "LINE";
      if (/kawabata/.test(f)) return "かわばた日和";
      if (/ekiten/.test(f)) return "エキテン";
      if (/tabelog/.test(f)) return "食べログ";
      if (/gnavi|gurunavi/.test(f)) return "ぐるなび";
      if (/hotpepper/.test(f)) return "ホットペッパー";
      return f.slice(0, 20);
    }
    var r = document.referrer, h;
    if (!r) return "直接・アプリ";
    try { h = new URL(r).hostname; } catch (e) { return "その他"; }
    if (h === location.hostname) return "サイト内";
    if (/google\./.test(h)) return "Google検索";
    if (/instagram/.test(h)) return "インスタ";
    if (/yahoo/.test(h)) return "Yahoo!";
    if (/bing/.test(h)) return "Bing";
    if (/facebook|fb\./.test(h)) return "Facebook";
    if (/line\.me/.test(h)) return "LINE";
    if (/ekiten/.test(h)) return "エキテン";
    if (/tabelog/.test(h)) return "食べログ";
    if (/gnavi|gurunavi/.test(h)) return "ぐるなび";
    if (/hotpepper/.test(h)) return "ホットペッパー";
    return h.slice(0, 40);
  }
  function send(o) {
    o.type = "pv"; o.page = page; o.v = v; o.dev = dev;
    var b = JSON.stringify(o);
    try { if (navigator.sendBeacon && navigator.sendBeacon(API, new Blob([b], { type: "text/plain" }))) return; } catch (e) {}
    try { fetch(API, { method: "POST", mode: "no-cors", keepalive: true, headers: { "Content-Type": "text/plain" }, body: b }); } catch (e) {}
  }
  send({ kind: "view", src: source() });
  // 予約・電話・インスタ・LINE・地図のボタンが押された回数
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest && e.target.closest("a");
    if (!a) return;
    var h = a.getAttribute("href") || "", l = "";
    if (/^tel:/.test(h)) l = "電話";
    else if (/reserve\.html|#reserve\b/.test(h)) l = "WEB予約";
    else if (/instagram\.com/.test(h)) l = "インスタ";
    else if (/line\.me|lin\.ee/.test(h)) l = "LINE";
    else if (/maps\.google|google\.[a-z.]+\/maps|maps\.app\.goo\.gl|goo\.gl\/maps|g\.page/.test(h)) l = "地図";
    if (l) send({ kind: "click", label: l });
  }, true);
})();
