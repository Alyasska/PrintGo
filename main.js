/* PrintGo — progressive enhancement: reveal-on-scroll, header state, FAQ accordion.
   The page is fully usable with JS disabled; this only adds motion/polish. */
(function () {
  "use strict";

  var reduceMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Sticky header shadow on scroll ---------- */
  var header = document.getElementById("site-header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Reveal on scroll ---------- */
  var targets = document.querySelectorAll("[data-reveal], [data-stagger]");

  // Apply per-element delay for standalone reveals.
  targets.forEach(function (el) {
    var d = el.getAttribute("data-reveal-delay");
    if (d) el.style.setProperty("--rd", d + "ms");
  });

  if (reduceMotion || !("IntersectionObserver" in window)) {
    targets.forEach(function (el) {
      el.classList.add("in");
    });
  } else {
    var io = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            obs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 }
    );
    var vh = window.innerHeight || document.documentElement.clientHeight;
    targets.forEach(function (el) {
      // Reveal anything already on screen at load right away — never wait on the
      // observer callback for above-the-fold content. Observe the rest for scroll.
      if (el.getBoundingClientRect().top < vh) el.classList.add("in");
      else io.observe(el);
    });
  }

  /* ---------- FAQ: behave as an accordion (one open at a time) ---------- */
  var faqItems = document.querySelectorAll(".faq__list .qa");
  faqItems.forEach(function (item) {
    item.addEventListener("toggle", function () {
      if (!item.open) return;
      faqItems.forEach(function (other) {
        if (other !== item) other.open = false;
      });
    });
  });
})();
