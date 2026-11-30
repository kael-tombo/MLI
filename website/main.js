/* MLI — main.js
   1. Hero waveform: speaks once, then idles like a ridge line; reacts to the pointer.
   2. Mobile menu.
   3. Pillar accordion: one open at a time.
   Respects prefers-reduced-motion. No dependencies. */

(function () {
  "use strict";

  /* ---------- 1. Hero waveform ---------- */

  var canvas = document.getElementById("wave");
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext("2d");
  var hero = canvas.parentElement;

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var w = 0, h = 0, dpr = 1;
  var pointerX = -1e4, pointerActive = false;
  var running = true;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = hero.clientWidth;
    h = hero.clientHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = w + "px";
    canvas.style.height = h + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  /* Envelope: the page says hello once, then settles into an idle breathing motion. */
  function envelope(t) {
    if (t < 0.7) return (t / 0.7) * 0.95;
    if (t < 2.6) {
      var b = t - 0.7;
      return 0.35 + 0.6 * Math.abs(Math.sin(b * 5.2)) * (1 - b / 2.1);
    }
    return 0.32 + 0.05 * Math.sin(t * 0.5);
  }

  function draw(tSec) {
    ctx.clearRect(0, 0, w, h);
    var bw = 9, gap = 8, step = bw + gap;
    var n = Math.ceil(w / step);
    var base = h * 0.76;
    var env = envelope(tSec);
    var speak = tSec >= 0.7 && tSec < 2.6;

    for (var i = 0; i < n; i++) {
      var x = i * step + gap / 2;
      var e = 0.42
        + 0.30 * Math.sin(tSec * 0.9 + i * 0.52)
        + 0.20 * Math.sin(tSec * 1.9 + i * 0.21 + 2)
        + (speak ? 0.25 * Math.sin(tSec * 6 + i * 1.3) : 0.08 * Math.sin(tSec * 0.4 + i * 0.13));

      var boost = 1;
      if (pointerActive && !speak) {
        var dx = x - pointerX;
        boost = 1 + 2.6 * Math.exp(-(dx * dx) / (2 * 115 * 115));
      }

      var bh = Math.min(h * 0.3, Math.max(3, e * env * boost * h * 0.4));

      var color = "rgba(243,239,228,0.30)";
      if (i % 13 === 5) color = "rgba(178,59,22,0.78)";
      else if (i % 9 === 0) color = "rgba(217,164,65,0.82)";
      ctx.fillStyle = color;

      var y = base - bh / 2;
      if (ctx.roundRect) {
        ctx.beginPath();
        ctx.roundRect(x, y, bw, bh, bw / 2);
        ctx.fill();
      } else {
        ctx.fillRect(x, y, bw, bh);
      }
    }
  }

  function loop(ts) {
    if (running) draw(ts / 1000);
    if (!reduced) window.requestAnimationFrame(loop);
  }

  resize();
  window.addEventListener("resize", function () { resize(); if (reduced) draw(3); });

  if (reduced) {
    draw(3); /* one calm static frame */
  } else {
    /* Only animate while the hero is on screen. */
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        running = entries[0].isIntersecting;
      }, { threshold: 0.05 });
      io.observe(hero);
    }
    hero.addEventListener("pointermove", function (e) {
      var rect = hero.getBoundingClientRect();
      pointerX = e.clientX - rect.left;
      pointerActive = true;
    });
    hero.addEventListener("pointerleave", function () {
      pointerActive = false;
    });
    window.requestAnimationFrame(loop);
  }

  /* ---------- 2. Mobile menu ---------- */

  var btn = document.getElementById("menuBtn");
  var nav = document.getElementById("siteNav");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        nav.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
        btn.focus();
      }
    });
  }

  /* ---------- 3. Pillars: one open at a time ---------- */

  var pillars = Array.prototype.slice.call(document.querySelectorAll("details.pillar"));
  pillars.forEach(function (d) {
    d.addEventListener("toggle", function () {
      if (d.open) {
        pillars.forEach(function (other) {
          if (other !== d) other.open = false;
        });
      }
    });
  });
})();
