/* Grand Prix of Us: a top-down racing minigame.
   Every chapter with race: true in content.js is a checkpoint that unlocks a memory. */
(() => {
  "use strict";
  const S = window.SITE;
  const A = window.APP;
  const canvas = document.getElementById("race-canvas");
  const ctx = canvas.getContext("2d");
  const stage = document.getElementById("race-stage");
  const overlay = document.getElementById("race-overlay");
  const shelf = document.getElementById("memory-shelf");
  const btnL = document.getElementById("ctl-left");
  const btnR = document.getElementById("ctl-right");

  const CPS = S.chapters.filter((c) => c.race);
  const SEG = 2300; // world units between checkpoints
  const FINISH = SEG * CPS.length + SEG * 0.7;
  const BASE_SPEED = 430; // units per second
  const MAX_SPEED = 640;

  // World units: the visible height is always 700 units, so it plays the same on any screen.
  const VIEW = 700;
  let W = 0, H = 0, dpr = 1, k = 1; // k = pixels per unit

  let unlocked = new Set(A.store.get("unlocked", []));
  let state = "idle"; // idle | countdown | run | pause | done
  let dist = 0, speed = 0, carX = 0, steer = 0, tilt = 0;
  let items = [], floats = [];
  const RES = ["🌾", "🧱", "🐑", "🪵", "🪨"];
  let nextCp = 0, lizards = 0, sushi = 0, res = 0, hits = 0, shake = 0, raceTime = 0;
  let keys = { l: false, r: false }, pointerSteer = 0;
  let last = 0;

  /* ---------- sizing ---------- */
  function resize() {
    const r = stage.getBoundingClientRect();
    if (!r.width || !r.height) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = r.width;
    H = r.height;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    k = H / VIEW;
    if (state !== "run") draw();
  }
  new ResizeObserver(resize).observe(stage);

  /* ---------- track geometry ---------- */
  const roadHalf = () => Math.min(W * 0.4, 230 * k);
  const centerAt = (d) => W / 2 + Math.sin(d / 950) * W * 0.09 + Math.sin(d / 2300) * W * 0.05;
  const carScreenY = () => H * 0.8;
  const screenY = (d) => carScreenY() - (d - dist) * k;

  /* ---------- items ---------- */
  function buildTrack() {
    items = [];
    const lanes = [-0.62, 0, 0.62];
    let d = 700;
    while (d < FINISH - 250) {
      const nearCp = Array.from({ length: CPS.length }, (_, i) => (i + 1) * SEG).some((c) => Math.abs(c - d) < 260);
      if (!nearCp) {
        const r = Math.random();
        const lane = lanes[Math.floor(Math.random() * 3)] + (Math.random() - 0.5) * 0.18;
        const type = r < 0.55 ? "cone" : r < 0.7 ? "lizard" : r < 0.82 ? "sushi" : "res";
        items.push({ d, x: lane, type, hit: false, e: RES[Math.floor(Math.random() * RES.length)] });
        // sometimes a second cone in another lane, never all three
        if (type === "cone" && Math.random() < 0.28) {
          const other = lanes.filter((l) => Math.abs(l - lane) > 0.3)[Math.floor(Math.random() * 2)];
          items.push({ d, x: other, type: "cone", hit: false });
        }
      }
      d += 210 + Math.random() * 200;
    }
  }

  function reset() {
    dist = 0;
    speed = 0;
    carX = 0;
    steer = 0;
    tilt = 0;
    nextCp = 0;
    lizards = sushi = res = hits = 0;
    raceTime = 0;
    floats = [];
    buildTrack();
  }

  /* ---------- overlays ---------- */
  function showOverlay(html) {
    overlay.innerHTML = `<div class="ov pop">${html}</div>`;
    overlay.classList.add("show");
  }
  function hideOverlay() {
    overlay.classList.remove("show");
  }

  function startScreen() {
    state = "idle";
    const seen = unlocked.size;
    showOverlay(`
      <p class="kicker">grand prix of us · ${CPS.length} checkpoints</p>
      <h3>drive the #16</h3>
      <p>every checkpoint unlocks a memory. cones slow u down. 🦎, 🍣 and catan resources are bonus points.</p>
      <button class="btn" data-act="go">lights out →</button>
      ${seen ? `<p style="margin-top:1rem;font-size:.85rem">${seen}/${CPS.length} memories unlocked so far</p>` : ""}
    `);
  }

  function countdown() {
    if (state === "countdown" || state === "run") return;
    hideOverlay();
    reset();
    state = "countdown";
    showOverlay(`<div class="lights"><i></i><i></i><i></i><i></i><i></i></div><p class="mono" id="cd-msg">&nbsp;</p>`);
    const ls = overlay.querySelectorAll(".lights i");
    ls.forEach((l, i) => setTimeout(() => l.classList.add("on"), 400 * (i + 1)));
    setTimeout(() => {
      ls.forEach((l) => l.classList.remove("on"));
      const m = overlay.querySelector("#cd-msg");
      if (m) m.textContent = "GO GO GO";
    }, 400 * 5 + 500 + Math.random() * 500);
    setTimeout(() => {
      hideOverlay();
      state = "run";
      speed = BASE_SPEED * 0.6;
      last = performance.now();
      requestAnimationFrame(loop);
    }, 400 * 5 + 1300);
  }

  function checkpoint(i) {
    state = "pause";
    const c = CPS[i];
    const firstTime = !unlocked.has(c.lap);
    unlocked.add(c.lap);
    A.store.set("unlocked", [...unlocked]);
    renderShelf();
    const media = c.photos && c.photos.length
      ? `<img class="ov-photo" src="${A.imgSrc(c.photos[0])}" alt="" />`
      : `<div class="ov-emoji">${c.emoji || "🏁"}</div>`;
    showOverlay(`
      <p class="kicker">checkpoint ${i + 1}/${CPS.length}${firstTime ? " · memory unlocked" : ""}</p>
      ${media}
      <p class="ov-line">${A.esc(c.raceLine || c.title)}</p>
      <button class="btn" data-act="resume">keep driving →</button>
    `);
  }

  function finish() {
    state = "done";
    A.done("race", true);
    A.confetti();
    const secs = raceTime.toFixed(1);
    const place = hits === 0 ? "P1 · flawless" : hits <= 3 ? "P1" : hits <= 7 ? "P2 (still a podium)" : "P3, a very ferrari result";
    showOverlay(`
      <p class="kicker">chequered flag 🏁</p>
      <h3>${place}</h3>
      <p>all ${CPS.length} memories unlocked. forza kshiraj.${res >= 5 ? " (and enough resources for a settlement.)" : ""}</p>
      <div class="ov-stats"><span>⏱ ${secs}s</span><span>🦎 ${lizards}</span><span>🍣 ${sushi}</span><span>🌾 ${res}</span><span>🚧 ${hits}</span></div>
      <button class="btn" data-act="quiz">on to qualifying ↓</button>
      <button class="btn ghost" data-act="go">race again</button>
    `);
  }

  overlay.addEventListener("click", (e) => {
    const b = e.target.closest("[data-act]");
    if (!b) return;
    const act = b.dataset.act;
    if (act === "go") countdown();
    if (act === "resume") {
      if (state !== "pause") return;
      hideOverlay();
      state = "run";
      last = performance.now();
      requestAnimationFrame(loop);
    }
    if (act === "quiz") document.getElementById("quiz").scrollIntoView({ behavior: "smooth" });
  });

  /* ---------- input ---------- */
  const raceVisible = () => {
    const r = stage.getBoundingClientRect();
    return r.bottom > 0 && r.top < innerHeight;
  };
  document.addEventListener("keydown", (e) => {
    if (!raceVisible()) return;
    if (["ArrowLeft", "a", "A"].includes(e.key)) keys.l = true;
    else if (["ArrowRight", "d", "D"].includes(e.key)) keys.r = true;
    else if ((e.key === " " || e.key === "Enter") && overlay.classList.contains("show")) {
      const b = overlay.querySelector("[data-act]");
      if (b && document.activeElement?.tagName !== "BUTTON") {
        e.preventDefault();
        b.click();
      }
      return;
    } else return;
    if (state === "run") e.preventDefault();
  });
  document.addEventListener("keyup", (e) => {
    if (["ArrowLeft", "a", "A"].includes(e.key)) keys.l = false;
    if (["ArrowRight", "d", "D"].includes(e.key)) keys.r = false;
  });

  const activePointers = new Map();
  function updatePointerSteer() {
    let s = 0;
    activePointers.forEach((v) => (s += v));
    pointerSteer = Math.max(-1, Math.min(1, s));
  }
  canvas.addEventListener("pointerdown", (e) => {
    const r = canvas.getBoundingClientRect();
    activePointers.set(e.pointerId, e.clientX - r.left < r.width / 2 ? -1 : 1);
    canvas.setPointerCapture(e.pointerId);
    updatePointerSteer();
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!activePointers.has(e.pointerId)) return;
    const r = canvas.getBoundingClientRect();
    activePointers.set(e.pointerId, e.clientX - r.left < r.width / 2 ? -1 : 1);
    updatePointerSteer();
  });
  const pUp = (e) => {
    activePointers.delete(e.pointerId);
    updatePointerSteer();
  };
  canvas.addEventListener("pointerup", pUp);
  canvas.addEventListener("pointercancel", pUp);

  function holdButton(btn, dir) {
    const on = (e) => {
      e.preventDefault();
      activePointers.set("btn" + dir, dir);
      btn.classList.add("held");
      updatePointerSteer();
    };
    const off = () => {
      activePointers.delete("btn" + dir);
      btn.classList.remove("held");
      updatePointerSteer();
    };
    btn.addEventListener("pointerdown", on);
    btn.addEventListener("pointerup", off);
    btn.addEventListener("pointerleave", off);
    btn.addEventListener("pointercancel", off);
    btn.addEventListener("contextmenu", (e) => e.preventDefault());
  }
  holdButton(btnL, -1);
  holdButton(btnR, 1);

  document.addEventListener("visibilitychange", () => {
    if (document.hidden && state === "run") {
      state = "pause";
      showOverlay(`<h3>box box</h3><p>paused.</p><button class="btn" data-act="resume">back on track →</button>`);
    }
  });

  /* ---------- loop ---------- */
  function loop(now) {
    if (state !== "run") return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    update(dt);
    draw();
    if (state === "run") requestAnimationFrame(loop);
  }

  function update(dt) {
    raceTime += dt;
    const target = BASE_SPEED + (MAX_SPEED - BASE_SPEED) * Math.min(1, dist / FINISH);
    speed += (target - speed) * Math.min(1, dt * 1.2);
    dist += speed * dt;

    steer = (keys.r ? 1 : 0) - (keys.l ? 1 : 0) || pointerSteer;
    carX += steer * 1.9 * dt;
    carX = Math.max(-0.86, Math.min(0.86, carX));
    tilt += (steer * 0.22 - tilt) * Math.min(1, dt * 10);
    shake = Math.max(0, shake - dt);

    // collisions (in screen space)
    const half = roadHalf();
    const cx = centerAt(dist) + carX * half;
    const cy = carScreenY();
    const cw = Math.min(half * 0.2, 44 * k);
    for (const it of items) {
      if (it.hit) continue;
      const dy = it.d - dist;
      if (dy < -60 || dy > 60) continue;
      const ix = centerAt(it.d) + it.x * half;
      const iy = screenY(it.d);
      const r = 20 * k;
      if (Math.abs(ix - cx) < cw / 2 + r * 0.7 && Math.abs(iy - cy) < 40 * k + r * 0.5) {
        it.hit = true;
        if (it.type === "cone") {
          hits++;
          speed *= 0.45;
          shake = 0.35;
          floats.push({ x: ix, d: it.d, t: 0, text: "-speed" });
          if (navigator.vibrate) navigator.vibrate(60);
        } else if (it.type === "lizard") {
          lizards++;
          floats.push({ x: ix, d: it.d, t: 0, text: "🦎 lizard!" });
        } else if (it.type === "sushi") {
          sushi++;
          floats.push({ x: ix, d: it.d, t: 0, text: "+🍣" });
        } else {
          res++;
          floats.push({ x: ix, d: it.d, t: 0, text: `+${it.e} catan` });
        }
      }
    }
    floats.forEach((f) => (f.t += dt));
    floats = floats.filter((f) => f.t < 0.9);

    if (nextCp < CPS.length && dist >= (nextCp + 1) * SEG) {
      checkpoint(nextCp);
      nextCp++;
      draw();
      return;
    }
    if (dist >= FINISH) {
      draw();
      finish();
    }
  }

  /* ---------- drawing ---------- */
  function draw() {
    if (!W) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (shake > 0) ctx.translate((Math.random() - 0.5) * 10 * shake * 2, (Math.random() - 0.5) * 6 * shake * 2);

    const half = roadHalf();
    const band = 6;
    // grass, road, kerbs, built row by row so the road can curve
    for (let y = -band; y < H + band; y += band) {
      const d = dist + (carScreenY() - y) / k;
      const c = centerAt(d);
      const stripe = Math.floor(d / 90) % 2 === 0;
      ctx.fillStyle = stripe ? "#2f6b3a" : "#2a6034";
      ctx.fillRect(0, y, W, band + 1);
      // run-off
      ctx.fillStyle = "#c9b48a";
      ctx.fillRect(c - half - 22 * k, y, half * 2 + 44 * k, band + 1);
      // tarmac
      ctx.fillStyle = "#2b2b30";
      ctx.fillRect(c - half, y, half * 2, band + 1);
      // kerbs
      const kerb = Math.floor(d / 40) % 2 === 0;
      ctx.fillStyle = kerb ? "#d40000" : "#ffffff";
      ctx.fillRect(c - half - 12 * k, y, 12 * k, band + 1);
      ctx.fillRect(c + half, y, 12 * k, band + 1);
      // lane dashes
      if (Math.floor(d / 60) % 2 === 0) {
        ctx.fillStyle = "rgba(255,255,255,0.55)";
        ctx.fillRect(c - half / 3 - 2 * k, y, 4 * k, band + 1);
        ctx.fillRect(c + half / 3 - 2 * k, y, 4 * k, band + 1);
      }
    }

    // checkpoint + finish lines
    for (let i = 0; i <= CPS.length; i++) {
      const d = i < CPS.length ? (i + 1) * SEG : FINISH;
      const y = screenY(d);
      if (y < -60 || y > H + 60) continue;
      const c = centerAt(d);
      const sq = 14 * k;
      const rows = i < CPS.length ? 2 : 3;
      for (let r = 0; r < rows; r++) {
        for (let x = c - half, j = 0; x < c + half; x += sq, j++) {
          ctx.fillStyle = (j + r) % 2 ? "#111" : "#fff";
          ctx.fillRect(x, y - r * sq, Math.min(sq, c + half - x), sq);
        }
      }
      ctx.font = `700 ${15 * k}px "JetBrains Mono", monospace`;
      ctx.textAlign = "center";
      ctx.fillStyle = i < CPS.length ? "#ffe100" : "#fff";
      const label = i < CPS.length ? `CHECKPOINT ${i + 1} · LAP ${CPS[i].lap}` : "🏁 FINISH 🏁";
      ctx.fillText(label, c, y - rows * sq - 8 * k);
    }

    // items
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    for (const it of items) {
      if (it.hit) continue;
      const y = screenY(it.d);
      if (y < -40 || y > H + 40) continue;
      const x = centerAt(it.d) + it.x * half;
      if (it.type === "cone") drawCone(x, y, 20 * k);
      else {
        ctx.font = `${34 * k}px serif`;
        if (it.type === "res") {
          ctx.fillStyle = "rgba(251,243,220,0.9)";
          ctx.beginPath();
          for (let h = 0; h < 6; h++) {
            const a = (Math.PI / 3) * h - Math.PI / 2;
            ctx.lineTo(x + Math.cos(a) * 24 * k, y + Math.sin(a) * 24 * k);
          }
          ctx.closePath();
          ctx.fill();
          ctx.font = `${26 * k}px serif`;
          ctx.fillText(it.e, x, y + 1);
        } else ctx.fillText(it.type === "lizard" ? "🦎" : "🍣", x, y);
      }
    }

    // car
    const cx = centerAt(dist) + carX * half;
    drawCar(cx, carScreenY(), Math.min(half * 0.2, 44 * k), tilt);

    // floating text
    for (const f of floats) {
      ctx.globalAlpha = 1 - f.t / 0.9;
      ctx.font = `700 ${16 * k}px Archivo, sans-serif`;
      ctx.fillStyle = f.text === "-speed" ? "#ff6b6b" : "#ffe100";
      ctx.fillText(f.text, f.x, carScreenY() - 70 * k - f.t * 60 * k);
      ctx.globalAlpha = 1;
    }

    // HUD
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = "rgba(10,10,12,0.7)";
    ctx.fillRect(0, 0, W, 34);
    ctx.font = `700 13px "JetBrains Mono", monospace`;
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";
    ctx.fillStyle = "#ffe100";
    ctx.fillText(`CP ${Math.min(nextCp, CPS.length)}/${CPS.length}`, 12, 17);
    ctx.textAlign = "center";
    ctx.fillStyle = "#fff";
    ctx.fillText(`🦎 ${lizards}  🍣 ${sushi}  🌾 ${res}`, W / 2, 17);
    ctx.textAlign = "right";
    ctx.fillText(`${Math.round(speed * 0.52)} km/h`, W - 12, 17);
    // progress bar
    ctx.fillStyle = "rgba(255,255,255,0.15)";
    ctx.fillRect(0, 34, W, 3);
    ctx.fillStyle = "#d40000";
    ctx.fillRect(0, 34, W * Math.min(1, dist / FINISH), 3);
  }

  function drawCone(x, y, s) {
    ctx.fillStyle = "rgba(0,0,0,0.3)";
    ctx.beginPath();
    ctx.ellipse(x + 3, y + s * 0.7, s * 0.8, s * 0.3, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ff7a1a";
    ctx.beginPath();
    ctx.moveTo(x, y - s);
    ctx.lineTo(x + s * 0.65, y + s * 0.7);
    ctx.lineTo(x - s * 0.65, y + s * 0.7);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.fillRect(x - s * 0.36, y - s * 0.1, s * 0.72, s * 0.22);
  }

  // Top-down open-wheel car, red with #16 (drawn pointing up).
  function drawCar(x, y, w, rot) {
    const h = w * 2.3;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    // shadow
    ctx.fillStyle = "rgba(0,0,0,0.35)";
    ctx.beginPath();
    ctx.ellipse(4, 6, w * 0.75, h * 0.52, 0, 0, Math.PI * 2);
    ctx.fill();
    // tyres
    ctx.fillStyle = "#111";
    const tw = w * 0.28, th = h * 0.2;
    ctx.fillRect(-w * 0.62 - tw / 2, -h * 0.32, tw, th);
    ctx.fillRect(w * 0.62 - tw / 2, -h * 0.32, tw, th);
    ctx.fillRect(-w * 0.66 - tw / 2, h * 0.14, tw * 1.1, th * 1.1);
    ctx.fillRect(w * 0.66 - tw / 2, h * 0.14, tw * 1.1, th * 1.1);
    // front wing
    ctx.fillStyle = "#d40000";
    ctx.fillRect(-w * 0.62, -h * 0.5, w * 1.24, h * 0.07);
    ctx.fillStyle = "#111";
    ctx.fillRect(-w * 0.62, -h * 0.44, w * 1.24, h * 0.02);
    // rear wing
    ctx.fillStyle = "#111";
    ctx.fillRect(-w * 0.55, h * 0.4, w * 1.1, h * 0.09);
    ctx.fillStyle = "#d40000";
    ctx.fillRect(-w * 0.55, h * 0.4, w * 1.1, h * 0.03);
    // body
    ctx.fillStyle = "#d40000";
    ctx.beginPath();
    ctx.moveTo(0, -h * 0.5);
    ctx.quadraticCurveTo(w * 0.18, -h * 0.25, w * 0.42, -h * 0.02);
    ctx.lineTo(w * 0.46, h * 0.3);
    ctx.quadraticCurveTo(w * 0.3, h * 0.44, 0, h * 0.44);
    ctx.quadraticCurveTo(-w * 0.3, h * 0.44, -w * 0.46, h * 0.3);
    ctx.lineTo(-w * 0.42, -h * 0.02);
    ctx.quadraticCurveTo(-w * 0.18, -h * 0.25, 0, -h * 0.5);
    ctx.fill();
    // yellow accent stripe
    ctx.fillStyle = "#ffe100";
    ctx.fillRect(-w * 0.04, -h * 0.47, w * 0.08, h * 0.2);
    // cockpit + halo
    ctx.fillStyle = "#1a1412";
    ctx.beginPath();
    ctx.ellipse(0, h * 0.02, w * 0.16, h * 0.1, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#333";
    ctx.lineWidth = Math.max(1.5, w * 0.06);
    ctx.beginPath();
    ctx.ellipse(0, h * 0.02, w * 0.22, h * 0.13, 0, 0, Math.PI * 2);
    ctx.stroke();
    // number
    ctx.fillStyle = "#fff";
    ctx.font = `700 ${w * 0.36}px "JetBrains Mono", monospace`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("16", 0, h * 0.26);
    ctx.restore();
  }

  /* ---------- memory shelf ---------- */
  function renderShelf() {
    shelf.innerHTML = CPS.map((c, i) => {
      if (!unlocked.has(c.lap)) return `<div class="mem">🔒<br/>cp ${i + 1}</div>`;
      const inner = c.photos && c.photos.length
        ? `<img src="${A.imgSrc(c.photos[0])}" alt="" loading="lazy" />`
        : `<span class="e">${c.emoji || "🏁"}</span>`;
      return `<button class="mem open" data-i="${i}" title="${A.esc(c.raceLine || c.title)}">${inner}<span class="tag">${A.esc(c.title)}</span></button>`;
    }).join("");
    shelf.querySelectorAll(".mem.open").forEach((b) => {
      b.onclick = () => {
        const c = CPS[+b.dataset.i];
        if (c.photos && c.photos.length) A.openLightbox(c.photos, 0);
        else document.getElementById("timeline").scrollIntoView({ behavior: "smooth" });
      };
    });
  }

  /* ---------- boot ---------- */
  reset();
  renderShelf();
  startScreen();
  resize();
  // fonts load after first paint; redraw once they're in
  if (document.fonts) document.fonts.ready.then(() => state !== "run" && draw());
})();
