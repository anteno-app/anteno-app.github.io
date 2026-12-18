// Light / dark: the device's own look until the button is pressed; the choice stays in this browser only.
(function () {
  var root = document.documentElement, dark = matchMedia("(prefers-color-scheme: dark)"), saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  if (saved === "light" || saved === "dark") root.dataset.theme = saved;
  function isDark() { return root.dataset.theme ? root.dataset.theme === "dark" : dark.matches; }
  var sun = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4"/></svg>';
  var moon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500z"/></svg>';
  document.addEventListener("DOMContentLoaded", function () {
    var b = document.querySelector(".theme");
    if (!b) return;
    function draw() { b.innerHTML = isDark() ? sun : moon; }
    b.onclick = function () {
      root.dataset.theme = isDark() ? "light" : "dark";
      try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
      draw();
    };
    dark.addEventListener("change", draw);
    draw();
  });
})();
