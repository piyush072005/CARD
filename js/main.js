(() => {
  "use strict";

  // ---- Event dates & Google Calendar links ----
  const NIKAH = new Date("2026-12-26T19:00:00+05:30");
  const WALIMA = new Date("2026-12-28T20:00:00+05:30");

  const fmt = (d) => d.toISOString().replace(/[-:]|\.\d{3}/g, "");
  const calUrl = (title, start, loc, details) => {
    const end = new Date(start.getTime() + 72e5);
    return (
      "https://calendar.google.com/calendar/render?action=TEMPLATE" +
      "&text=" + encodeURIComponent(title) +
      "&dates=" + fmt(start) + "/" + fmt(end) +
      "&location=" + encodeURIComponent(loc) +
      "&details=" + encodeURIComponent(details)
    );
  };

  const cal1 = document.getElementById("cal1");
  const cal2 = document.getElementById("cal2");
  if (cal1) {
    cal1.href = calUrl(
      "Nikah of Mohd. Sheraz & Vania Aijaz",
      NIKAH,
      "Nikunj by Lagaan, Wave City Gate 1, Ghaziabad, U.P. 201015",
      "Arrival of Baraat at 7:00 PM. With the blessings of Mrs. & Mr. Mohd. Azhar."
    );
  }
  if (cal2) {
    cal2.href = calUrl(
      "Walima of Mohd. Sheraz & Vania Aijaz",
      WALIMA,
      "Vasundhra Farm The Party Lawn, Plot No. 8, Sector-8, Vasundhara, Ghaziabad, U.P. 201012",
      "Walima Dinner at 8:00 PM. Hosted by Mrs. & Mr. Mohd. Azhar."
    );
  }

  // ---- Floating botanical leaves & golden dust ----
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reducedMotion) {
    const pc = ["#b7d9c0", "#cfe8d5", "#f3dc9a", "#f6d3da", "#9ccaa9"];
    for (let i = 0; i < 20; i++) {
      const p = document.createElement("i");
      p.className = "fl";
      p.setAttribute("aria-hidden", "true");
      p.style.cssText =
        `left:${Math.random() * 100}vw;` +
        `width:${9 + Math.random() * 6}px;` +
        `height:${13 + Math.random() * 6}px;` +
        `border-radius:70% 0 70% 0;` +
        `background:${pc[i % 5]};` +
        `opacity:.85;` +
        `animation-duration:${9 + Math.random() * 9}s;` +
        `animation-delay:-${Math.random() * 14}s`;
      document.body.appendChild(p);
    }

    for (let i = 0; i < 14; i++) {
      const p = document.createElement("i");
      p.className = "dust";
      p.setAttribute("aria-hidden", "true");
      p.style.cssText =
        `left:${Math.random() * 100}vw;` +
        `animation-duration:${10 + Math.random() * 10}s;` +
        `animation-delay:-${Math.random() * 14}s`;
      document.body.appendChild(p);
    }
  }

  // ---- Background song (<audio> playback with smooth fade) ----
  const bgm = document.getElementById("bgm");
  const mus = document.getElementById("mus");
  let playing = false;
  let pausedByVisibility = false;
  let fadeTimer = null;

  function setMusUI(active) {
    if (!mus) return;
    mus.classList.toggle("off", !active);
    mus.textContent = active ? "♪" : "🔇";
    mus.setAttribute("aria-pressed", active ? "true" : "false");
    mus.setAttribute("aria-label", active ? "Mute background music" : "Play background music");
  }

  function fadeVolume(target, durationMs, onDone) {
    if (!bgm) return;
    clearInterval(fadeTimer);
    const start = bgm.volume;
    const steps = Math.max(1, Math.round(durationMs / 40));
    let current = 0;
    fadeTimer = setInterval(() => {
      current++;
      const progress = Math.min(1, current / steps);
      bgm.volume = Math.max(0, Math.min(1, start + (target - start) * progress));
      if (progress >= 1) {
        clearInterval(fadeTimer);
        fadeTimer = null;
        if (onDone) onDone();
      }
    }, 40);
  }

  function startMusic() {
    if (!bgm) return;
    pausedByVisibility = false;
    clearInterval(fadeTimer);
    if (bgm.paused) {
      bgm.volume = 0;
    }
    const playPromise = bgm.play();
    playing = true;
    setMusUI(true);
    fadeVolume(0.75, 1200);
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        playing = false;
        setMusUI(false);
      });
    }
  }

  function stopMusic() {
    if (!bgm) return;
    playing = false;
    pausedByVisibility = false;
    setMusUI(false);
    fadeVolume(0, 500, () => {
      if (!playing) bgm.pause();
    });
  }

  if (mus) {
    mus.addEventListener("click", () => (playing ? stopMusic() : startMusic()));
  }

  document.addEventListener("visibilitychange", () => {
    if (!bgm) return;
    if (document.hidden && playing) {
      pausedByVisibility = true;
      clearInterval(fadeTimer);
      bgm.pause();
    } else if (!document.hidden && pausedByVisibility && playing) {
      pausedByVisibility = false;
      const p = bgm.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    }
  });

  // ---- Sparkle bursts & wax-seal envelope gate ----
  function sparks(x, y, n) {
    if (reducedMotion) return;
    for (let i = 0; i < n; i++) {
      const d = document.createElement("i");
      d.className = "dot";
      d.setAttribute("aria-hidden", "true");
      d.style.left = x + "px";
      d.style.top = y + "px";
      d.style.setProperty("--x", (Math.random() - 0.5) * 260 + "px");
      d.style.setProperty("--y", (Math.random() - 0.5) * 260 + "px");
      document.body.appendChild(d);
      setTimeout(() => d.remove(), 1300);
    }
  }

  const gate = document.getElementById("gate");
  const env = document.getElementById("env");
  const seal = document.getElementById("seal");
  const mainEl = document.getElementById("invitation");

  if (gate) {
    gate.addEventListener("click", () => {
      if (gate.dataset.go) return;
      gate.dataset.go = "1";
      startMusic();

      if (reducedMotion) {
        gate.classList.add("gone");
        document.body.classList.remove("locked");
        if (mainEl) mainEl.focus({ preventScroll: true });
        setTimeout(() => gate.remove(), 150);
        return;
      }

      if (env) env.classList.add("open");
      if (seal) {
        const r = seal.getBoundingClientRect();
        sparks(r.left + r.width / 2, r.top + r.height / 2, 36);
      }

      setTimeout(() => {
        gate.classList.add("zoom");
        sparks(window.innerWidth / 2, window.innerHeight / 2, 40);
      }, 2900);

      setTimeout(() => {
        gate.classList.add("gone");
        document.body.classList.remove("locked");
        if (mainEl) mainEl.focus({ preventScroll: true });
      }, 3600);

      setTimeout(() => gate.remove(), 4800);
    });
  }

  // ---- Reveal on scroll ----
  const revealEls = document.querySelectorAll(".rv");
  if ("IntersectionObserver" in window && !reducedMotion) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in"));
  }

  // ---- Countdown timer ----
  const cb = document.querySelectorAll("#cd b");
  const cdStatus = document.getElementById("cd-status");
  if (cb.length === 4) {
    const tick = () => {
      const s = Math.max(0, Math.floor((NIKAH - Date.now()) / 1000));
      [
        Math.floor(s / 86400),
        Math.floor((s % 86400) / 3600),
        Math.floor((s % 3600) / 60),
        s % 60
      ].forEach((num, idx) => {
        cb[idx].textContent = String(num).padStart(2, "0");
      });
      if (cdStatus) cdStatus.hidden = s > 0;
    };
    tick();
    setInterval(tick, 1000);
  }

  // ---- Heart scratch card (metallic gold diagonal foil) ----
  const canvas = document.getElementById("sc");
  const revealBtn = document.getElementById("reveal-btn");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    let down = false;
    let done = false;
    let scratched = false;
    let n = 0;

    const paintFoil = () => {
      if (scratched || done) return;
      ctx.globalCompositeOperation = "source-over";
      const g = ctx.createLinearGradient(0, 0, 280, 250);
      g.addColorStop(0, "#f8e7b0");
      g.addColorStop(0.35, "#c9a24a");
      g.addColorStop(0.6, "#f3dc9a");
      g.addColorStop(1, "#b88a2e");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 280, 250);

      ctx.strokeStyle = "#ffffff66";
      ctx.lineWidth = 1;
      for (let i = -250; i < 280; i += 14) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i + 250, 250);
        ctx.stroke();
      }

      ctx.fillStyle = "#5a3f0c";
      ctx.font = "600 16px 'Cormorant Garamond', Georgia, serif";
      ctx.textAlign = "center";
      ctx.fillText("✦ SCRATCH HERE ✦", 140, 128);
    };

    paintFoil();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(paintFoil);
    }

    const revealCard = () => {
      if (done) return;
      done = true;
      canvas.style.opacity = "0";
      if (revealBtn) revealBtn.classList.add("done");
      const r = canvas.getBoundingClientRect();
      sparks(r.left + r.width / 2, r.top + r.height / 2, 45);
      setTimeout(() => canvas.remove(), 900);
    };

    const pos = (e) => {
      const r = canvas.getBoundingClientRect();
      return [((e.clientX - r.left) * 280) / r.width, ((e.clientY - r.top) * 250) / r.height];
    };

    const scr = (e) => {
      if (!down || done) return;
      scratched = true;
      const [a, b] = pos(e);
      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      ctx.arc(a, b, 20, 0, Math.PI * 2);
      ctx.fill();
      if (++n % 8 === 0) check();
    };

    const check = () => {
      const d = ctx.getImageData(0, 0, 280, 250).data;
      let k = 0;
      let t = 0;
      for (let i = 3; i < d.length; i += 64) {
        t++;
        if (d[i] === 0) k++;
      }
      if (k / t > 0.38) revealCard();
    };

    canvas.addEventListener("pointerdown", (e) => {
      down = true;
      canvas.setPointerCapture(e.pointerId);
      scr(e);
    });
    canvas.addEventListener("pointermove", scr);
    ["pointerup", "pointercancel"].forEach((t) =>
      canvas.addEventListener(t, () => {
        down = false;
      })
    );
    canvas.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        revealCard();
      }
    });
    if (revealBtn) {
      revealBtn.addEventListener("click", revealCard);
    }
  }
})();
