// Light motion: things come in when they are scrolled to, and the devices take turns until one is chosen. Without it the page is whole too.
(function () {
  document.documentElement.classList.add("js");
  var calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.addEventListener("DOMContentLoaded", function () {
    var all = document.querySelectorAll(".see");
    if (!("IntersectionObserver" in window) || calm) all.forEach(function (e) { e.classList.add("in"); });
    else { var io = new IntersectionObserver(function (l) { l.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }); }, { rootMargin: "0px 0px -8% 0px" }); all.forEach(function (e) { io.observe(e); }); }
    var scenes = document.querySelectorAll(".scene .in");
    function fit() { scenes.forEach(function (s) { s.style.transform = "scale(" + s.parentNode.clientWidth / s.dataset.w + ")"; }); }
    fit(); addEventListener("resize", fit);
    var tabs = [].slice.call(document.querySelectorAll(".tabs button")), at = 0, timer;
    function pick(i) { at = i; tabs.forEach(function (b, n) { b.setAttribute("aria-selected", n === i); var p = document.getElementById(b.dataset.for); p.hidden = n !== i; p.classList.toggle("in2", n === i); }); }
    function stop() { clearInterval(timer); }
    tabs.forEach(function (b, i) { b.onclick = function () { stop(); pick(i); }; b.onkeydown = function (e) { var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (!d) return; if (document.documentElement.dir === "rtl") d = -d; stop(); pick((at + d + tabs.length) % tabs.length); tabs[at].focus(); }; });
    if (tabs.length && !calm) { timer = setInterval(function () { if (!document.hidden) pick((at + 1) % tabs.length); }, 6500); document.querySelector(".tabs").parentNode.addEventListener("pointerenter", stop, { once: true }); }
    document.querySelectorAll(".said").forEach(function (s) { var w = s.querySelectorAll("span"), n = 0; if (calm) return; setInterval(function () { if (n > w.length + 3) { n = 0; w.forEach(function (x) { x.classList.remove("on"); }); } else { if (w[n]) w[n].classList.add("on"); n++; } }, 420); });
  });
})();
