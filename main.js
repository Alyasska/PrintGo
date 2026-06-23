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

  /* ---------- Hero "Instagram Stories" video player ---------- */
  var stories = document.getElementById("stories");
  if (stories) {
    var vids = stories.querySelectorAll(".stories__video");
    var bars = stories.querySelectorAll(".stories__bar i");
    var chips = stories.querySelectorAll(".stories__chip");
    var n = vids.length;
    var idx = 0;

    function play(v) {
      var p = v.play();
      if (p && p.catch) p.catch(function () {});
    }

    function show(i) {
      idx = (i + n) % n;
      vids.forEach(function (v, k) {
        var on = k === idx;
        v.classList.toggle("is-active", on);
        if (!on) { try { v.pause(); } catch (e) {} }
      });
      chips.forEach(function (c, k) { c.classList.toggle("is-active", k === idx); });
      bars.forEach(function (b, k) {
        b.style.transition = "none";
        b.style.width = k < idx ? "100%" : "0%";
      });
      var v = vids[idx];
      try { v.currentTime = 0; } catch (e) {}
      play(v);
    }

    vids.forEach(function (v, k) {
      v.addEventListener("timeupdate", function () {
        if (k !== idx || !v.duration) return;
        bars[k].style.transition = "width .12s linear";
        bars[k].style.width = Math.min(100, (v.currentTime / v.duration) * 100) + "%";
      });
      v.addEventListener("ended", function () {
        if (k === idx) show(idx + 1);
      });
    });

    var prev = stories.querySelector(".stories__tap--prev");
    var next = stories.querySelector(".stories__tap--next");
    if (prev) prev.addEventListener("click", function () { show(idx - 1); });
    if (next) next.addEventListener("click", function () { show(idx + 1); });

    // Play only while in view; pause when scrolled away.
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) play(vids[idx]);
          else { try { vids[idx].pause(); } catch (err) {} }
        });
      }, { threshold: 0.25 }).observe(stories);
    }

    show(0);
  }
})();
