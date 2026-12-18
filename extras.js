/* Settlements map, Wordle, and the bucket list. Words and places live in content.js. */
(() => {
  "use strict";
  const S = window.SITE;
  const A = window.APP;
  const $ = (sel, root = document) => root.querySelector(sel);
  const esc = A.esc;

  /* =====================================================================
     SETTLEMENTS MAP
     ===================================================================== */
  function renderMap() {
    const box = $("#map-board");
    const panel = $("#map-panel");
    if (!box || !S.settlements) return;

    const COLS = 9, ROWS = 7, R = 36, W3 = Math.sqrt(3) * R, PAD = 22;
    const cx = (c, r) => PAD + W3 / 2 + W3 * (c + 0.5 * (r & 1));
    const cy = (r) => PAD + R + 1.5 * R * r;
    const width = PAD * 2 + W3 * (COLS + 0.5);
    // expansion islands (miami) float in the sea below the board
    const islands = S.settlements.filter((s) => s.island);
    islands.forEach((s, k) => { if (s.col == null) { s.col = 6 + k; s.row = ROWS + 1; } });
    const maxRow = Math.max(ROWS - 1, ...islands.map((s) => s.row));
    const height = PAD * 2 + R * 2 + 1.5 * R * maxRow;
    const hexPts = (x, y, rr = R) =>
      Array.from({ length: 6 }, (_, i) => {
        const a = (Math.PI / 180) * (60 * i - 90);
        return `${(x + rr * Math.cos(a)).toFixed(1)},${(y + rr * Math.sin(a)).toFixed(1)}`;
      }).join(" ");

    // the atlantic, roughly
    const water = new Set(["8,2", "8,3", "8,4", "8,5", "8,6", "7,3", "7,4", "7,5", "7,6", "6,4", "6,5", "6,6", "5,6", "5,5"]);
    const RES = ["#2e7d32", "#f2c230", "#c4572e", "#9ccc65", "#8d8d99", "#2e7d32", "#9ccc65"];
    const where = new Map(S.settlements.map((s, i) => [`${s.col},${s.row}`, i]));

    let tiles = "";
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const key = `${c},${r}`;
        if (water.has(key)) continue;
        const x = cx(c, r), y = cy(r);
        const fill = key === "3,4" ? "#e8d7a6" : RES[(c * 7 + r * 13 + c * r) % RES.length];
        const n = [5, 6, 8, 4, 9, 10, 3, 11][(c * 5 + r * 3) % 8];
        const token = where.has(key) || key === "3,4"
          ? ""
          : `<circle cx="${x}" cy="${y}" r="9" fill="#fbf3dc" opacity=".92"/><text x="${x}" y="${y + 3.5}" class="tok${n === 6 || n === 8 ? " hot" : ""}">${n}</text>`;
        tiles += `<polygon points="${hexPts(x, y)}" fill="${fill}" stroke="#111" stroke-width="3" stroke-linejoin="round"/>${token}`;
      }
    }

    // islands: a sand hex with a palm, and a dashed flight from the closest built settlement
    let isles = "", flights = "";
    islands.forEach((s) => {
      const x = cx(s.col, s.row), y = cy(s.row);
      isles += `<polygon points="${hexPts(x, y, R + 6)}" fill="#7fc4ef" opacity=".55"/>
        <polygon points="${hexPts(x, y)}" fill="#f4dfa1" stroke="#111" stroke-width="3" stroke-linejoin="round"/>
        <text x="${x + 17}" y="${y - 9}" class="palm">🌴</text>`;
      const from = S.settlements.filter((t) => !t.future && !t.island)
        .reduce((a, b) => (Math.abs(b.lat - s.lat) < Math.abs(a.lat - s.lat) ? b : a));
      const fx = cx(from.col, from.row), fy = cy(from.row);
      const mx = (fx + x) / 2 - 40, my = (fy + y) / 2 + 30;
      flights += `<path d="M${fx} ${fy} Q${mx} ${my} ${x} ${y - 14}" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round"/>
        <text x="${(fx + 2 * mx + x) / 4}" y="${(fy + 2 * my + y) / 4}" class="plane">✈️</text>`;
    });

    // road through the real settlements, in the order listed
    const built = S.settlements.filter((s) => !s.future && !s.island);
    const roadPts = built.map((s) => `${cx(s.col, s.row).toFixed(1)},${cy(s.row).toFixed(1)}`).join(" ");
    const road = `<polyline points="${roadPts}" fill="none" stroke="#111" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/>
      <polyline points="${roadPts}" fill="none" stroke="#d40000" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>`;

    const house = (x, y, big, future) => {
      const s = big ? 1.35 : 1;
      const style = future
        ? `fill="#fff" fill-opacity=".55" stroke="#111" stroke-width="2.5" stroke-dasharray="4 3"`
        : `fill="#d40000" stroke="#111" stroke-width="3"`;
      const body = big
        ? `<path d="M-14 10 V-4 L-7 -11 L0 -4 V-10 H14 V10 Z" ${style} stroke-linejoin="round"/>`
        : `<path d="M-10 9 V-3 L0 -12 L10 -3 V9 Z" ${style} stroke-linejoin="round"/>`;
      return `<g transform="translate(${x} ${y - 6}) scale(${s})">${body}</g>`;
    };

    const pins = S.settlements
      .map((s, i) => {
        const x = cx(s.col, s.row), y = cy(s.row);
        return `<g class="settle${s.future ? " future" : ""}" data-i="${i}" tabindex="0" role="button" aria-label="${esc(s.name)}">
          <polygon class="hit" points="${hexPts(x, y, R - 2)}"/>
          ${house(x, y, s.city, s.future)}
          <text x="${x}" y="${y + 22}" class="lbl">${esc(s.label || s.name)}</text>
        </g>`;
      })
      .join("");

    box.innerHTML = `
      <svg viewBox="0 0 ${width.toFixed(0)} ${height.toFixed(0)}" role="img" aria-label="Map of everywhere we've been">
        <rect x="0" y="0" width="${width}" height="${height}" rx="18" fill="#3f8fd6"/>
        <g opacity=".25" stroke="#fff" stroke-width="2" fill="none">
          ${Array.from({ length: 7 }, (_, i) => `<path d="M${width - 190 + (i % 2) * 40} ${150 + i * 34} q10 -8 20 0 t20 0 t20 0"/>`).join("")}
        </g>
        ${tiles}
        ${isles}
        ${flights}
        ${road}
        ${pins}
        <text x="${width - 24}" y="${height - 18}" class="compass">N ↑</text>
      </svg>`;

    // stats: straight-line miles along the road
    const rad = (d) => (d * Math.PI) / 180;
    const miles = (a, b) => {
      const dLat = rad(b.lat - a.lat), dLon = rad(b.lon - a.lon);
      const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLon / 2) ** 2;
      return 3958.8 * 2 * Math.asin(Math.sqrt(h));
    };
    let total = 0;
    for (let i = 1; i < built.length; i++) total += miles(built[i - 1], built[i]);
    const cities = built.filter((s) => s.city).length;
    $("#map-stats").innerHTML = `
      <div><b>${built.length - cities}</b><span>settlements</span></div>
      <div><b>${cities}</b><span>city 🏮</span></div>
      <div><b>${Math.round(total)}</b><span>mi of longest road*</span></div>
      <div><b>${S.settlements.filter((s) => s.future).length}</b><span>still to build</span></div>`;

    function show(i) {
      const s = S.settlements[i];
      box.querySelectorAll(".settle").forEach((g) => g.classList.toggle("on", +g.dataset.i === i));
      const ph = s.photos && s.photos.length
        ? `<div class="mp-photos">${s.photos.map((p, k) => `<img src="${A.imgSrc(p)}" alt="" data-k="${k}" />`).join("")}</div>`
        : `<div class="mp-empty">${s.island ? "🌴✈️" : "🏗️"}</div>`;
      panel.innerHTML = `
        ${ph}
        <p class="mp-when">${esc(s.when)}${s.city ? " · city" : s.island ? " · expansion island" : s.future ? " · not built yet" : " · settlement"}</p>
        <h3>${esc(s.name)}</h3>
        <p>${esc(s.text)}</p>
        ${s.lap ? `<a class="cp-badge" href="#timeline">lap ${esc(s.lap)} in the timeline →</a>` : ""}`;
      panel.querySelectorAll(".mp-photos img").forEach((im) => (im.onclick = () => A.openLightbox(s.photos, +im.dataset.k)));
    }
    box.addEventListener("click", (e) => {
      const g = e.target.closest(".settle");
      if (g) show(+g.dataset.i);
    });
    box.addEventListener("keydown", (e) => {
      const g = e.target.closest(".settle");
      if (g && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        show(+g.dataset.i);
      }
    });
    show(S.settlements.findIndex((s) => s.city) >= 0 ? S.settlements.findIndex((s) => s.city) : 0);
  }

  /* =====================================================================
     WORDLE
     ===================================================================== */
  function renderWordle() {
    const box = $("#wordle-game");
    if (!box || !S.wordle || !S.wordle.length) return;
    const WORDS = S.wordle.map((w) => ({ ...w, word: w.word.toUpperCase() }));
    const saved = A.store.get("wordle", { idx: 0, results: {} });
    let idx = Math.min(saved.idx || 0, WORDS.length);
    const results = saved.results || {};
    let guesses = [];
    let cur = "";
    let over = false;
    let reveal = -1; // row that should play the flip animation once

    const save = () => A.store.set("wordle", { idx, results });

    function score(guess, answer) {
      const res = Array(5).fill("absent");
      const left = {};
      for (let i = 0; i < 5; i++) {
        if (guess[i] === answer[i]) res[i] = "correct";
        else left[answer[i]] = (left[answer[i]] || 0) + 1;
      }
      for (let i = 0; i < 5; i++) {
        if (res[i] !== "correct" && left[guess[i]]) {
          res[i] = "present";
          left[guess[i]]--;
        }
      }
      return res;
    }

    function draw() {
      if (idx >= WORDS.length) return summary();
      const w = WORDS[idx];
      const keyState = {};
      const rank = { absent: 1, present: 2, correct: 3 };
      const rows = [];
      for (let r = 0; r < 6; r++) {
        const g = guesses[r];
        let cells = "";
        if (g) {
          const sc = score(g, w.word);
          for (let i = 0; i < 5; i++) {
            cells += `<div class="tile ${sc[i]}${r === reveal ? " flip" : ""}" style="--d:${i * 0.12}s">${g[i]}</div>`;
            if (!keyState[g[i]] || rank[sc[i]] > rank[keyState[g[i]]]) keyState[g[i]] = sc[i];
          }
        } else if (r === guesses.length && !over) {
          for (let i = 0; i < 5; i++) cells += `<div class="tile${cur[i] ? " typed" : ""}">${cur[i] || ""}</div>`;
        } else {
          for (let i = 0; i < 5; i++) cells += `<div class="tile"></div>`;
        }
        rows.push(`<div class="wrow">${cells}</div>`);
      }
      const kb = ["QWERTYUIOP", "ASDFGHJKL", "↵ZXCVBNM⌫"]
        .map((row) => `<div class="krow">${[...row].map((k) => `<button class="key ${keyState[k] || ""}${k === "↵" || k === "⌫" ? " wide" : ""}" data-k="${k}">${k === "↵" ? "enter" : k}</button>`).join("")}</div>`)
        .join("");
      const won = guesses[guesses.length - 1] === w.word;
      const end = over
        ? `<div class="w-end pop">
             <p class="w-result">${won ? `wordle in ${guesses.length} ${["🤯", "🔥", "😎", "👏", "😅", "😮‍💨"][guesses.length - 1]}` : `it was <b>${w.word}</b> 😔`}</p>
             ${w.after ? `<p class="w-after">${esc(w.after)}</p>` : ""}
             <button class="btn" data-act="next">${idx + 1 < WORDS.length ? "next word →" : "see ur stats 🏁"}</button>
           </div>`
        : `<p class="w-msg" id="w-msg" role="status"></p>`;
      box.innerHTML = `
        <div class="w-top"><span>word ${idx + 1} / ${WORDS.length}</span>${w.hint ? `<span class="w-hint">hint: ${esc(w.hint)}</span>` : ""}</div>
        <div class="wgrid">${rows.join("")}</div>
        ${end}
        ${over ? "" : `<div class="kb">${kb}</div>`}`;
      reveal = -1;
    }

    function summary() {
      const solved = Object.values(results).filter((v) => v !== "X");
      const avg = solved.length ? (solved.reduce((a, b) => a + b, 0) / solved.length).toFixed(1) : "–";
      box.innerHTML = `
        <div class="w-summary pop">
          <p class="kicker">season stats</p>
          <h3>average: wordle in ${avg}</h3>
          <ul>${WORDS.map((w, i) => `<li><span>${w.hint ? esc(w.hint.split(" ")[0]) + " " : ""}${w.word}</span><b>${results[i] === "X" ? "X/6" : results[i] ? `${results[i]}/6` : "–"}</b></li>`).join("")}</ul>
          <button class="btn ghost" data-act="replay">play again</button>
        </div>`;
    }

    function msg(t) {
      const m = $("#w-msg", box);
      if (m) m.textContent = t;
      const row = box.querySelectorAll(".wrow")[guesses.length];
      if (row) {
        row.classList.remove("shake");
        void row.offsetWidth;
        row.classList.add("shake");
      }
    }

    function press(k) {
      if (over || idx >= WORDS.length) return;
      if (k === "⌫" || k === "BACKSPACE") cur = cur.slice(0, -1);
      else if (k === "↵" || k === "ENTER") {
        if (cur.length < 5) return msg("not enough letters");
        guesses.push(cur);
        reveal = guesses.length - 1;
        const w = WORDS[idx].word;
        if (cur === w || guesses.length === 6) {
          over = true;
          results[idx] = cur === w ? guesses.length : "X";
          save();
          if (cur === w) A.confetti(60);
        }
        cur = "";
      } else if (/^[A-Z]$/.test(k) && cur.length < 5) cur += k;
      draw();
    }

    box.addEventListener("click", (e) => {
      const key = e.target.closest(".key");
      if (key) return press(key.dataset.k);
      const act = e.target.closest("[data-act]");
      if (!act) return;
      if (act.dataset.act === "next") {
        idx++;
        guesses = [];
        cur = "";
        over = false;
        save();
        draw();
      }
      if (act.dataset.act === "replay") {
        idx = 0;
        guesses = [];
        cur = "";
        over = false;
        for (const k in results) delete results[k];
        save();
        draw();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      // never steal typing from a text box (like the password), and only listen while the game is on screen
      const t = e.target;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
      const r = box.getBoundingClientRect();
      if (!r.height || r.bottom < 0 || r.top > innerHeight) return;
      const k = e.key.toUpperCase();
      if (k === "ENTER" || k === "BACKSPACE" || /^[A-Z]$/.test(k)) {
        if (document.activeElement && document.activeElement.tagName === "BUTTON" && k === "ENTER") return;
        e.preventDefault();
        press(k);
      }
    });

    draw();
  }

  /* =====================================================================
     BUCKET LIST
     ===================================================================== */
  function renderBucket() {
    const box = $("#bucket-list");
    if (!box || !S.bucketList) return;
    const done = A.store.get("bucket", {});
    function draw() {
      const n = S.bucketList.filter((_, i) => done[i]).length;
      box.innerHTML = `
        <div class="b-head"><span>${n} / ${S.bucketList.length} done</span><i style="--p:${(n / S.bucketList.length) * 100}%"></i></div>
        <ul class="bucket">${S.bucketList
          .map(
            (b, i) => `
          <li class="${done[i] ? "done" : ""}">
            <label>
              <input type="checkbox" data-i="${i}" ${done[i] ? "checked" : ""} />
              <span class="box" aria-hidden="true"></span>
              <span class="b-txt"><b>${esc(b.t)}</b>${b.from ? `<small>${esc(b.from)}</small>` : ""}</span>
            </label>
          </li>`
          )
          .join("")}</ul>`;
    }
    box.addEventListener("change", (e) => {
      const cb = e.target.closest("input[type=checkbox]");
      if (!cb) return;
      const i = +cb.dataset.i;
      if (cb.checked) {
        done[i] = true;
        A.confetti(40);
      } else delete done[i];
      A.store.set("bucket", done);
      draw();
    });
    draw();
  }

  /* =====================================================================
     LIZARD EASTER EGG: type "lizard" anywhere (outside text boxes) → 🦎 rain.
     Only listens; never blocks a key.
     ===================================================================== */
  function lizardEgg() {
    let buf = "";
    document.addEventListener("keydown", (e) => {
      const t = e.target;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
      if (e.key.length !== 1) return;
      buf = (buf + e.key.toLowerCase()).slice(-6);
      if (buf === "lizard") { buf = ""; rain(); }
    });
    // tapping any lizard doodle works too (for phones)
    document.addEventListener("click", (e) => {
      if (e.target.closest && e.target.closest('[data-art="lizard"]')) rain();
    });
  }
  function rain() {
    for (let i = 0; i < 36; i++) {
      const el = document.createElement("div");
      el.className = "lizard-rain";
      el.textContent = "🦎";
      el.style.left = Math.random() * 100 + "vw";
      el.style.animationDuration = 2 + Math.random() * 2.5 + "s";
      el.style.animationDelay = Math.random() * 1.2 + "s";
      el.style.setProperty("--spin", (Math.random() * 720 - 360).toFixed(0) + "deg");
      el.style.fontSize = 1.4 + Math.random() * 1.8 + "rem";
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 6000);
    }
    const toast = document.createElement("div");
    toast.className = "lizard-toast";
    toast.textContent = "LIZARD 🦎";
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2200);
  }

  renderMap();
  renderWordle();
  renderBucket();
  lizardEgg();
})();
