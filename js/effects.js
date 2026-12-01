/**
 * Tasteful 3D and motion for UU Project Hub.
 * Pointer tilt, handwriting write-on, scroll reveals, a magnetic CTA,
 * and a staged process diagram. Disabled when the user prefers reduced
 * motion. Pointer effects run only on fine pointers, and only use
 * transform, so the form stays light.
 */
(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

  function motionAllowed() {
    return !reduce.matches;
  }

  function tiltAllowed() {
    return motionAllowed() && finePointer.matches && window.innerWidth >= 720;
  }

  if (motionAllowed()) {
    document.documentElement.classList.add("motion-on");
  }

  var revealObserver = new IntersectionObserver(
    function (entries, observer) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        el.classList.add("is-inview");
        if (el.hasAttribute("data-write") || el.querySelector("[data-write]")) {
          var notes = el.hasAttribute("data-write")
            ? [el]
            : el.querySelectorAll("[data-write]");
          Array.prototype.forEach.call(notes, function (note, i) {
            window.setTimeout(function () {
              note.classList.add("is-written");
            }, 120 + i * 180);
          });
        }
        observer.unobserve(el);
      });
    },
    { threshold: 0.18, rootMargin: "0px 0px -8% 0px" }
  );

  function watchReveals() {
    var nodes = document.querySelectorAll("[data-reveal], [data-write], .process-figure, .split");
    if (!motionAllowed()) {
      Array.prototype.forEach.call(nodes, function (el) {
        el.classList.add("is-inview");
        Array.prototype.forEach.call(el.querySelectorAll("[data-write]"), function (note) {
          note.classList.add("is-written");
        });
        if (el.hasAttribute("data-write")) el.classList.add("is-written");
      });
      return;
    }
    Array.prototype.forEach.call(nodes, function (el) {
      revealObserver.observe(el);
    });
  }

  watchReveals();

  /* Pointer tilt: lerp toward the cursor, reset on leave. */
  function attachTilt(el, maxDeg, extra) {
    var currentX = 0;
    var currentY = 0;
    var targetX = 0;
    var targetY = 0;
    var raf = 0;

    function tick() {
      currentX += (targetX - currentX) * 0.16;
      currentY += (targetY - currentY) * 0.16;
      var rx = (-currentY * maxDeg).toFixed(2);
      var ry = (currentX * maxDeg).toFixed(2);
      var base = extra ? extra() : "";
      el.style.transform = base + " rotateX(" + rx + "deg) rotateY(" + ry + "deg)";
      if (Math.abs(targetX - currentX) > 0.001 || Math.abs(targetY - currentY) > 0.001 ||
          Math.abs(currentX) > 0.001 || Math.abs(currentY) > 0.001) {
        raf = window.requestAnimationFrame(tick);
      } else {
        raf = 0;
        if (targetX === 0 && targetY === 0 && !extra) el.style.transform = "";
      }
    }

    function start() {
      if (!raf) raf = window.requestAnimationFrame(tick);
    }

    el.addEventListener("pointermove", function (event) {
      if (!tiltAllowed()) return;
      var box = el.getBoundingClientRect();
      targetX = ((event.clientX - box.left) / box.width - 0.5) * 2;
      targetY = ((event.clientY - box.top) / box.height - 0.5) * 2;
      el.classList.add("is-tilting");
      start();
    });

    el.addEventListener("pointerleave", function () {
      targetX = 0;
      targetY = 0;
      el.classList.remove("is-tilting");
      start();
    });
  }

  var heroNote = document.querySelector(".hero-note");
  if (heroNote) {
    attachTilt(heroNote, 7, function () {
      return window.innerWidth <= 960 ? "rotate(-2deg)" : "rotate(-4deg)";
    });
  }

  Array.prototype.forEach.call(document.querySelectorAll(".ledger li[data-tilt]"), function (row) {
    attachTilt(row, 4, null);
  });

  /* Magnetic CTA: the button eases a few pixels toward the pointer. */
  Array.prototype.forEach.call(document.querySelectorAll(".btn-magnetic"), function (btn) {
    var x = 0;
    var y = 0;
    var tx = 0;
    var ty = 0;
    var raf = 0;

    function tick() {
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      btn.style.transform = "translate(" + x.toFixed(1) + "px, " + y.toFixed(1) + "px)";
      if (Math.abs(tx - x) > 0.1 || Math.abs(ty - y) > 0.1 || Math.abs(x) > 0.1 || Math.abs(y) > 0.1) {
        raf = window.requestAnimationFrame(tick);
      } else {
        raf = 0;
        if (tx === 0 && ty === 0) btn.style.transform = "";
      }
    }

    btn.addEventListener("pointermove", function (event) {
      if (!tiltAllowed()) return;
      var box = btn.getBoundingClientRect();
      tx = (event.clientX - (box.left + box.width / 2)) * 0.28;
      ty = (event.clientY - (box.top + box.height / 2)) * 0.28;
      if (!raf) raf = window.requestAnimationFrame(tick);
    });

    btn.addEventListener("pointerleave", function () {
      tx = 0;
      ty = 0;
      if (!raf) raf = window.requestAnimationFrame(tick);
    });
  });

  reduce.addEventListener("change", function () {
    if (reduce.matches) {
      document.documentElement.classList.remove("motion-on");
      watchReveals();
    } else {
      document.documentElement.classList.add("motion-on");
    }
  });
})();
