/* トップの巻頭特集：横にめくる・下の点・7秒ごとの自動送り */
(function () {
  var el = document.querySelector("[data-kb-hero]");
  if (!el) return;
  var n = el.children.length;
  if (n < 2) return;
  var dots = document.querySelectorAll("[data-kb-dot]"), count = document.querySelector("[data-kb-count]");
  var paused = false;
  function idx() { return Math.round(el.scrollLeft / Math.max(1, el.clientWidth)); }
  function go(i) { el.scrollTo({ left: el.clientWidth * i, behavior: "smooth" }); }
  function mark() {
    var i = idx();
    for (var k = 0; k < dots.length; k++) {
      var on = k === i;
      dots[k].setAttribute("aria-current", on ? "true" : "false");
      dots[k].className = dots[k].className.replace(/\bw-(6|2)\b/, on ? "w-6" : "w-2").replace(/\bbg-white(\/50)?\b/, on ? "bg-white" : "bg-white/50");
    }
    if (count) count.textContent = (i + 1) + " / " + n;
  }
  var t; el.addEventListener("scroll", function () { clearTimeout(t); t = setTimeout(mark, 60); }, { passive: true });
  for (var k = 0; k < dots.length; k++) dots[k].addEventListener("click", function () { paused = true; go(+this.getAttribute("data-kb-dot")); });
  el.addEventListener("pointerdown", function () { paused = true; });
  el.addEventListener("mouseenter", function () { paused = true; });
  el.addEventListener("mouseleave", function () { paused = false; });
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  setInterval(function () { if (!paused && !document.hidden) go((idx() + 1) % n); }, 7000);
})();
