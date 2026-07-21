/* ============================================================
   MIMOS Merdeka — scroll interactions
   - IntersectionObserver reveal-on-scroll
   - scroll progress bar
   - subtle hero parallax
   Respects prefers-reduced-motion.
   ============================================================ */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Reveal-on-scroll -------------------------------------------------- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll(".reveal"));

  // Apply stagger delay from data-delay -> CSS var --d
  reveals.forEach(function (el) {
    var d = el.getAttribute("data-delay");
    if (d) el.style.setProperty("--d", d);
  });

  if (reduceMotion || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });

    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ---- Scroll progress bar ---------------------------------------------- */
  var bar = document.querySelector(".scroll-progress");
  var glows = Array.prototype.slice.call(document.querySelectorAll(".hero__glow"));

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      var doc = document.documentElement;
      var scrollTop = doc.scrollTop || document.body.scrollTop;
      var height = doc.scrollHeight - doc.clientHeight;
      var pct = height > 0 ? (scrollTop / height) * 100 : 0;
      if (bar) bar.style.width = pct + "%";

      // subtle hero parallax
      if (!reduceMotion && scrollTop < window.innerHeight) {
        glows.forEach(function (g, i) {
          var speed = (i + 1) * 0.04;
          g.style.transform = "translateY(" + (scrollTop * speed) + "px)";
        });
      }
      ticking = false;
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
