/* MLI — main.js  ·  design v2: "Drawing Sheets & a Living Margin"
   1. Hero trace — the greeting signal: speaks once, idles, follows the pointer.
   2. Rail — a strip-chart recorder in the margin: fed by scroll energy,
      pointer presence, and variety pings.
   3. Sheet index — live section indicator (03 / 09).
   4. Constellation — interrogate the sixteen varieties; each answers with silence.
   5. Header state, mobile menu, single-open system rows.
   No dependencies. prefers-reduced-motion respected throughout. */

(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 5a. header settles onto the paper after the cover ---------- */

  var head = document.getElementById("siteHead");
  function onScrollHead() {
    head.classList.toggle("is-scrolled", window.scrollY > 24);
  }
  window.addEventListener("scroll", onScrollHead, { passive: true });
  onScrollHead();

  /* ---------- 5b. mobile menu ---------- */

  var btn = document.getElementById("menuBtn");
  var nav = document.getElementById("siteNav");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
        btn.setAttribute("aria-label", "Open menu");
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        nav.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
        btn.setAttribute("aria-label", "Open menu");
        btn.focus();
      }
    });
  }

  /* ---------- 5c. enlarged plate viewer ---------- */

  var plateView = document.getElementById("plateView");
  if (plateView && typeof plateView.showModal === "function") {
    var plateViewImg = document.getElementById("plateViewImg");
    var plateViewCap = document.getElementById("plateViewCap");
    var plateClose = plateView.querySelector(".plate-view__close");
    var plateLinks = Array.prototype.slice.call(document.querySelectorAll(".portrait__plate"));
    var plateCount = document.getElementById("plateViewCount");
    var plateNav = Array.prototype.slice.call(plateView.querySelectorAll("[data-plate-dir]"));
    var plateIndex = 0;

    function showPlate(index) {
      plateIndex = (index + plateLinks.length) % plateLinks.length;
      var link = plateLinks[plateIndex];
      var fig = link.closest(".portrait");
      var img = link.querySelector("img");
      if (!fig || !img) return;
      plateViewImg.src = img.currentSrc || img.src;
      plateViewImg.alt = img.alt;
      plateViewCap.innerHTML = fig.querySelector("figcaption").innerHTML;
      if (plateCount) {
        plateCount.textContent = String(plateIndex + 1).padStart(2, "0") + " / " + String(plateLinks.length).padStart(2, "0");
      }
    }

    plateLinks.forEach(function (link, index) {
      link.addEventListener("click", function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        if (!link.querySelector("img")) return;
        e.preventDefault();
        showPlate(index);
        plateView.showModal();
        if (plateClose) plateClose.focus();
      });
    });
    plateNav.forEach(function (btn) {
      btn.addEventListener("click", function () {
        showPlate(plateIndex + Number(btn.getAttribute("data-plate-dir")));
      });
    });
    plateView.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { showPlate(plateIndex - 1); }
      if (e.key === "ArrowRight") { showPlate(plateIndex + 1); }
    });
    if (plateClose) {
      plateClose.addEventListener("click", function () { plateView.close(); });
    }
    plateView.addEventListener("click", function (e) {
      if (e.target === plateView) plateView.close();
    });
  }

  /* ---------- 5d. one system open at a time ---------- */

  var systems = Array.prototype.slice.call(document.querySelectorAll("details.system"));
  systems.forEach(function (d) {
    d.addEventListener("toggle", function () {
      if (d.open) {
        systems.forEach(function (o) { if (o !== d) o.open = false; });
      }
    });
  });

  /* ---------- 5c. print the stack ---------- */

  var printBtn = document.getElementById("printBtn");
  if (printBtn) {
    printBtn.addEventListener("click", function () { window.print(); });
  }

  /* ---------- 1. the hero trace ---------- */

  function heroTrace() {
    var canvas = document.getElementById("heroWave");
    if (!canvas || !canvas.getContext) return;
    var ctx = canvas.getContext("2d");
    var hero = canvas.parentElement;
    var inner = hero.querySelector(".hero__inner");
    var facts = hero.querySelector(".hero__facts");
    var w = 0, h = 0, dpr = 1;
    var px = -1e4, pActive = false;
    var running = true;
    var base = 0, amp = 0;

    /* The trace is a strip beneath the facts, never a line through the prose. */
    function measure() {
      var factsBottom = h - 30;
      if (facts && inner) factsBottom = inner.offsetTop + facts.offsetTop + facts.offsetHeight;
      var band = Math.max(18, Math.min(64, h - factsBottom - 14));
      base = Math.min(h - 12, factsBottom + 18 + band * 0.55);
      amp = band * 0.45;
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = hero.clientWidth; h = hero.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      measure();
    }

    /* The greeting: one spoken burst, then a calm idle. */
    function envelope(t) {
      if (t < 0.7) return (t / 0.7) * 0.95;
      if (t < 2.6) {
        var b = t - 0.7;
        return 0.35 + 0.6 * Math.abs(Math.sin(b * 5.2)) * (1 - b / 2.1);
      }
      return 0.32 + 0.05 * Math.sin(t * 0.5);
    }

    function draw(t) {
      ctx.clearRect(0, 0, w, h);
      var env = envelope(t);
      var speak = t >= 0.7 && t < 2.6;

      /* baseline */
      ctx.strokeStyle = "rgba(245,240,228,0.10)";
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(0, base); ctx.lineTo(w, base); ctx.stroke();

      var step = 6;
      var n = Math.ceil(w / step);
      var pts = [];
      for (var i = 0; i <= n; i++) {
        var x = i * step;
        var e = 0.42
          + 0.30 * Math.sin(t * 0.9 + i * 0.52)
          + 0.20 * Math.sin(t * 1.9 + i * 0.21 + 2)
          + (speak ? 0.25 * Math.sin(t * 6 + i * 1.3) : 0.08 * Math.sin(t * 0.4 + i * 0.13));
        var boost = 1;
        if (pActive && !speak) {
          var dx = x - px;
          boost = 1 + 2.4 * Math.exp(-(dx * dx) / (2 * 110 * 110));
        }
        var lift = Math.min(e * env * boost, 1.35) * amp;
        var y = base - lift;
        pts.push([x, y]);
      }

      /* the trace */
      ctx.strokeStyle = "rgba(217,164,65,0.92)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (var j = 0; j < pts.length; j++) {
        if (j === 0) ctx.moveTo(pts[j][0], pts[j][1]);
        else ctx.lineTo(pts[j][0], pts[j][1]);
      }
      ctx.stroke();

      /* sparse event marks, like chart annotations */
      ctx.strokeStyle = "rgba(178,59,22,0.85)";
      ctx.lineWidth = 2;
      for (var k = 6; k < pts.length; k += 17) {
        ctx.beginPath();
        ctx.moveTo(pts[k][0], pts[k][1] - 5);
        ctx.lineTo(pts[k][0], pts[k][1] + 5);
        ctx.stroke();
      }
    }

    function loop(ts) {
      if (running) draw(ts / 1000);
      if (!reduced) window.requestAnimationFrame(loop);
    }

    resize();
    window.addEventListener("resize", function () { resize(); if (reduced) draw(3); });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { measure(); if (reduced) draw(3); });
    }

    if (reduced) {
      draw(3);
    } else {
      if ("IntersectionObserver" in window) {
        new IntersectionObserver(function (entries) {
          running = entries[0].isIntersecting;
        }, { threshold: 0.05 }).observe(hero);
      }
      hero.addEventListener("pointermove", function (e) {
        var r = hero.getBoundingClientRect();
        px = e.clientX - r.left;
        pActive = true;
      });
      hero.addEventListener("pointerleave", function () { pActive = false; });
      window.requestAnimationFrame(loop);
    }
  }
  heroTrace();

  /* ---------- 2. the rail: a strip-chart recorder ---------- */

  var railEnergy = 0;   /* scroll energy, decays each frame */
  var pulseEnergy = 0;  /* variety pings */
  var railPointer = false;
  var lastY = window.scrollY;

  window.addEventListener("scroll", function () {
    var dy = Math.abs(window.scrollY - lastY);
    lastY = window.scrollY;
    railEnergy = Math.min(1.4, railEnergy + dy / 260);
  }, { passive: true });

  window.addEventListener("pointermove", function (e) {
    var rail = document.querySelector(".rail");
    if (!rail) return;
    railPointer = e.clientX < 120;
  });

  function railChart() {
    var rail = document.querySelector(".rail");
    var canvas = document.getElementById("railWave");
    if (!rail || !canvas || !canvas.getContext) return;
    var ctx = canvas.getContext("2d");
    var w = 0, h = 0, dpr = 1, rowH = 3;
    var samples = [];

    function resize() {
      if (!rail.clientWidth || !rail.clientHeight) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rail.clientWidth; h = rail.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var rows = Math.ceil(h / rowH);
      while (samples.length < rows) samples.push(0);
      samples.length = rows;
    }

    function nextSample(t) {
      var level = 0.14 + railEnergy * 0.8 + (railPointer ? 0.45 : 0) + pulseEnergy;
      var noise = 0.5
        + 0.34 * Math.sin(t * 1.7)
        + 0.16 * Math.sin(t * 4.3 + 1.2);
      return level * noise;
    }

    function render() {
      ctx.clearRect(0, 0, w, h);
      var cx = w / 2;
      /* center guide line */
      ctx.strokeStyle = "rgba(32,28,21,0.14)";
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(cx, 0); ctx.lineTo(cx, h); ctx.stroke();
      /* the recorded trace */
      for (var i = 0; i < samples.length - 1; i++) {
        var s = samples[i];
        var y0 = i * rowH, y1 = (i + 1) * rowH;
        var x0 = cx + s * (w / 2 - 7);
        var x1 = cx + samples[i + 1] * (w / 2 - 7);
        ctx.strokeStyle = Math.abs(s) > 0.5
          ? "rgba(178,59,22,0.9)"
          : "rgba(32,28,21,0.75)";
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
      }
    }

    var t = 0;
    function frame() {
      t += 0.05;
      railEnergy *= 0.92;
      pulseEnergy *= 0.955;
      if (pulseEnergy < 0.02) pulseEnergy = 0;
      samples.shift();
      samples.push(nextSample(t));
      render();
    }

    function loop() {
      frame();
      if (!reduced) window.requestAnimationFrame(loop);
    }

    resize();
    window.addEventListener("resize", function () {
      resize();
      if (reduced) render();
    });

    if (reduced) {
      for (var i = 0; i < 90; i++) {
        t += 0.05;
        samples.shift();
        samples.push(nextSample(t));
      }
      render();
    } else {
      window.requestAnimationFrame(loop);
    }
  }
  railChart();

  function pingRail(strength) {
    pulseEnergy = Math.min(1.6, pulseEnergy + (strength || 1));
  }

  /* ---------- 3. sheet index indicator ---------- */

  var railSheet = document.getElementById("railSheet");
  var sheets = Array.prototype.slice.call(document.querySelectorAll("[data-sheet]"));
  if (railSheet && sheets.length && "IntersectionObserver" in window) {
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          railSheet.textContent = en.target.getAttribute("data-sheet") + " / 09";
        }
      });
    }, { rootMargin: "-42% 0px -52% 0px", threshold: 0 });
    sheets.forEach(function (s) { so.observe(s); });
  }

  /* ---------- 4. the constellation ---------- */

  var fieldNote = document.getElementById("fieldNote");
  var pingCount = document.getElementById("pingCount");
  var pinged = {};
  var total = 16;

  Array.prototype.slice.call(document.querySelectorAll(".var")).forEach(function (b) {
    b.addEventListener("click", function () {
      var name = b.textContent.trim();
      var region = b.getAttribute("data-region") || "";
      document.querySelectorAll(".var").forEach(function (o) {
        o.setAttribute("aria-pressed", o === b ? "true" : "false");
      });
      pinged[name] = true;
      var n = Object.keys(pinged).length;
      if (fieldNote) {
        fieldNote.innerHTML = "<strong>" + name + "</strong>" +
          (region ? " · " + region : "") +
          " — documented in research " + '<span class="tag tag--fact">FACT</span>' +
          " · validated Common Voice hours: <strong>0</strong> · production machine support today: none. " +
          "Enters the Atlas by consent in Phase 1 " +
          '<span class="tag tag--target">TARGET</span>';
      }
      if (pingCount) {
        pingCount.textContent = "Pinged " + n + " of " + total +
          " varieties · machine answers so far: 0 · that silence is the work.";
      }
      pingRail(1.1);
    });
  });
})();
