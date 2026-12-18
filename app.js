/* Our First 3 Months: gate, hero, timeline, quiz, gallery, letter, lightbox.
   All words and photos come from content.js. */
(() => {
  "use strict";
  const S = window.SITE;
  const $ = (sel, root = document) => root.querySelector(sel);
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const imgSrc = (n) => `img/${n}.jpg`;

  const store = {
    get(k, d) {
      try {
        const v = localStorage.getItem("of3m." + k);
        return v === null ? d : JSON.parse(v);
      } catch {
        return d;
      }
    },
    set(k, v) {
      try {
        localStorage.setItem("of3m." + k, JSON.stringify(v));
      } catch {}
    },
  };

  // Testing helpers: open the page with ?reset to start over as a first-time visitor
  // (password, race, quiz and letter), or ?lock to only bring back the password screen.
  (() => {
    const q = new URLSearchParams(location.search);
    if (!q.has("reset") && !q.has("lock")) return;
    try {
      Object.keys(localStorage)
        .filter((k) => k.startsWith("of3m.") && (q.has("reset") || k === "of3m.in"))
        .forEach((k) => localStorage.removeItem(k));
    } catch {}
    // tidy the address bar; browsers refuse this on file:// pages, which is fine
    try {
      history.replaceState(null, "", location.pathname + location.hash);
    } catch {}
  })();

  /* ---------------- confetti ---------------- */
  function confetti(n = 140) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = document.createElement("div");
    box.className = "confetti";
    const colors = ["#d40000", "#ffe100", "#ffffff", "#0a84ff", "#1a1412"];
    for (let i = 0; i < n; i++) {
      const p = document.createElement("i");
      p.style.left = Math.random() * 100 + "vw";
      p.style.background = colors[i % colors.length];
      p.style.animationDuration = 2.2 + Math.random() * 2 + "s";
      p.style.animationDelay = Math.random() * 0.6 + "s";
      p.style.transform = `rotate(${Math.random() * 360}deg)`;
      if (Math.random() < 0.3) p.style.borderRadius = "50%";
      box.appendChild(p);
    }
    document.body.appendChild(box);
    setTimeout(() => box.remove(), 5000);
  }

  /* ---------------- lightbox ---------------- */
  const lb = $("#lightbox");
  const lbImg = $("img", lb);
  let lbList = [];
  let lbIdx = 0;
  function openLightbox(list, idx = 0) {
    lbList = list;
    lbIdx = idx;
    showLb();
    lb.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function showLb() {
    lbImg.src = imgSrc(lbList[lbIdx]);
    const multi = lbList.length > 1;
    $(".lb-prev", lb).hidden = !multi;
    $(".lb-next", lb).hidden = !multi;
  }
  function closeLb() {
    lb.hidden = true;
    document.body.style.overflow = "";
  }
  function stepLb(d) {
    lbIdx = (lbIdx + d + lbList.length) % lbList.length;
    showLb();
  }
  $(".lb-close", lb).onclick = closeLb;
  $(".lb-prev", lb).onclick = (e) => (e.stopPropagation(), stepLb(-1));
  $(".lb-next", lb).onclick = (e) => (e.stopPropagation(), stepLb(1));
  lb.addEventListener("click", (e) => {
    if (e.target === lb) closeLb();
  });
  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") stepLb(-1);
    if (e.key === "ArrowRight") stepLb(1);
  });
  let touchX = null;
  lb.addEventListener("touchstart", (e) => (touchX = e.touches[0].clientX), { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50 && lbList.length > 1) stepLb(dx < 0 ? 1 : -1);
    touchX = null;
  });

  /* ---------------- progress (race + quiz unlock the letter) ---------------- */
  function done(kind, value = true) {
    store.set(kind, value);
    renderLetter();
  }

  window.APP = { store, esc, imgSrc, openLightbox, confetti, done };

  /* ---------------- gate ---------------- */
  function initGate() {
    const gate = $("#gate");
    const form = $("#gate-form");
    const input = $("#gate-input");
    const msg = $("#gate-msg");
    const lights = [...gate.querySelectorAll(".lights i")];
    $("#gate-prompt").textContent = S.password.prompt;

    if (store.get("in", false)) {
      gate.remove();
      openSite();
      return;
    }
    setTimeout(() => input.focus(), 300);

    let tries = 0;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const v = input.value.trim().toLowerCase();
      if (!v) return;
      if (S.password.answers.some((a) => a.toLowerCase() === v)) {
        input.disabled = true;
        msg.textContent = "";
        lights.forEach((l, i) => setTimeout(() => l.classList.add("on"), 350 * (i + 1)));
        setTimeout(() => {
          lights.forEach((l) => l.classList.remove("on"));
          msg.textContent = "LIGHTS OUT AND AWAY WE GO";
        }, 350 * 5 + 700);
        setTimeout(() => {
          store.set("in", true);
          openSite();
          gate.classList.add("gone");
          setTimeout(() => gate.remove(), 800);
        }, 350 * 5 + 1500);
      } else {
        msg.textContent = S.password.wrong[Math.min(tries, S.password.wrong.length - 1)];
        tries++;
        lights.forEach((l, i) => l.classList.toggle("on", i < Math.min(tries, 5)));
        form.classList.remove("shake");
        void form.offsetWidth;
        form.classList.add("shake");
        input.select();
      }
    });
  }

  function openSite() {
    document.body.classList.remove("locked");
    $("#site").hidden = false;
    window.dispatchEvent(new Event("site:open"));
  }

  /* ---------------- hero ---------------- */
  function renderHero() {
    if ($("#him-name")) $("#him-name").textContent = S.him;
    document.querySelectorAll(".him").forEach((e) => (e.textContent = S.him));

    const hp = $("#hero-photos");
    S.heroPhotos.forEach((n, i) => {
      const d = document.createElement("div");
      d.className = `polaroid p${i + 1}`;
      d.innerHTML = `<img src="${imgSrc(n)}" alt="" loading="eager" />`;
      d.onclick = () => openLightbox(S.heroPhotos, i);
      hp.appendChild(d);
    });

    const stats = [
      { at: S.dates.firstText, label: "since “why by accident”" },
      { at: S.dates.firstDate, label: "since koma" },
      { at: S.dates.official, label: "since the lanterns 🏮" },
    ];
    const box = $("#stats");
    box.innerHTML = stats
      .map(() => `<div class="stat"><b></b><small></small><span></span></div>`)
      .join("");
    const cells = [...box.children];
    const pad = (n) => String(n).padStart(2, "0");
    function tick() {
      const now = Date.now();
      stats.forEach((s, i) => {
        const ms = Math.max(0, now - new Date(s.at).getTime());
        const days = Math.floor(ms / 86400000);
        const h = Math.floor(ms / 3600000) % 24;
        const m = Math.floor(ms / 60000) % 60;
        const sec = Math.floor(ms / 1000) % 60;
        cells[i].querySelector("b").textContent = days;
        cells[i].querySelector("small").textContent = `days + ${pad(h)}:${pad(m)}:${pad(sec)}`;
        cells[i].querySelector("span").textContent = s.label;
      });
    }
    tick();
    setInterval(tick, 1000);
  }

  /* ---------------- timeline ---------------- */
  function renderTimeline() {
    const list = $("#timeline-list");
    S.chapters.forEach((c) => {
      const li = document.createElement("li");
      li.className = "chapter" + (c.big ? " big" : "");
      let media = "";
      if (c.texts && c.texts.length) {
        media += `<div class="thread"><span class="ts">${esc(c.date)}</span>${c.texts
          .map((m) => `<span class="bubble ${m.from === "me" ? "me" : "him"}">${esc(m.t)}</span>`)
          .join("")}</div>`;
      }
      const vids = (c.videos || [])
        .map((v) => `<figure class="vid"><video src="vid/${v.src}.mp4" poster="vid/${v.src}.jpg" controls playsinline preload="none"></video>${v.caption ? `<figcaption>${esc(v.caption)}</figcaption>` : ""}</figure>`)
        .join("");
      if (vids) {
        const imgs = (c.photos || []).map((p, i) => `<img src="${imgSrc(p)}" alt="" loading="lazy" data-i="${i}" />`).join("");
        media += `<div class="photos strip">${vids}${imgs}</div>`;
      } else if (c.photos && c.photos.length === 1) {
        media += `<div class="photos solo"><img src="${imgSrc(c.photos[0])}" alt="" loading="lazy" data-i="0" /></div>`;
      } else if (c.photos && c.photos.length > 1) {
        media += `<div class="photos strip">${c.photos
          .map((p, i) => `<img src="${imgSrc(p)}" alt="" loading="lazy" data-i="${i}" />`)
          .join("")}</div>`;
      } else if (c.emoji && !(c.texts && c.texts.length)) {
        media += `<div class="emoji-tile">${c.emoji}</div>`;
      }
      li.innerHTML = `
        <div class="lap mono">LAP<b>${esc(c.lap)}</b></div>
        <div class="card">
          <p class="date">${esc(c.date)}</p>
          <h3>${esc(c.title)}</h3>
          <p class="place">${esc(c.place)}</p>
          <p class="text">${esc(c.text)}</p>
          ${media}
          ${c.note ? `<p class="note">${esc(c.note)}</p>` : ""}
          ${c.race ? `<a class="cp-badge" href="#race">🏁 checkpoint in the race</a>` : ""}
        </div>`;
      li.querySelectorAll(".photos img").forEach((im) => {
        im.onclick = () => openLightbox(c.photos, +im.dataset.i);
      });
      list.appendChild(li);
    });

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        }),
      { threshold: 0.12 }
    );
    list.querySelectorAll(".chapter").forEach((li) => io.observe(li));
  }

  /* ---------------- paddock ---------------- */
  function renderPaddock() {
    const box = $("#paddock-cards");
    if (!box || !S.paddock) return;
    box.innerHTML = S.paddock
      .map(
        (p, i) => `
        <article class="pcard">
          <div class="pcard-top">
            <span class="pnum">0${i + 1}</span>
            <div class="art" data-art="${esc(p.art)}"></div>
          </div>
          <p class="ptag">${esc(p.tag)}</p>
          <h3>${esc(p.title)}</h3>
          <ul>${p.lines.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>
        </article>`
      )
      .join("");
    if (window.ART) window.ART.hydrate(box);
  }

  /* ---------------- kiss cam ---------------- */
  function renderKisses() {
    const box = $("#kisscam-grid");
    if (!box || !S.kisses || !S.kisses.length) return;
    const list = S.kisses.map((k) => k.p);
    box.innerHTML = S.kisses
      .map(
        (k, i) => `
        <figure class="kiss" style="--r:${((i * 37) % 9) - 4}deg">
          <img src="${imgSrc(k.p)}" alt="" loading="lazy" data-i="${i}"${k.pos ? ` style="object-position:${esc(k.pos)}"` : ""} />
          <figcaption>${esc(k.c || "")}</figcaption>
        </figure>`
      )
      .join("");
    box.addEventListener("click", (e) => {
      const im = e.target.closest("img");
      if (im) openLightbox(list, +im.dataset.i);
    });
  }

  /* ---------------- quiz ---------------- */
  function renderQuiz() {
    const card = $("#quiz-card");
    const Q = S.quiz;
    let idx = 0;
    let score = 0;

    function question() {
      const q = Q[idx];
      card.innerHTML = `
        <div class="q-top"><span>Q${idx + 1} / ${Q.length}</span><span>score ${score}</span></div>
        <div class="q-bar"><i style="width:${(idx / Q.length) * 100}%"></i></div>
        <p class="q-text">${esc(q.q)}</p>
        <div class="q-opts">${q.options
          .map((o, i) => `<button class="q-opt" data-i="${i}">${esc(o)}</button>`)
          .join("")}</div>
        <p class="q-feedback" role="status"></p>
        <div class="q-actions"></div>`;
      const btns = [...card.querySelectorAll(".q-opt")];
      btns.forEach((b) =>
        b.addEventListener("click", () => {
          const pick = +b.dataset.i;
          const right = pick === q.a;
          if (right) score++;
          btns.forEach((x) => (x.disabled = true));
          btns[q.a].classList.add("right");
          if (!right) b.classList.add("wrong");
          $(".q-feedback", card).textContent = (right ? "✅ " : "❌ ") + (right ? q.yes : q.no);
          $(".q-top span:last-child", card).textContent = `score ${score}`;
          const next = document.createElement("button");
          next.className = "btn";
          next.textContent = idx + 1 < Q.length ? "next →" : "see results 🏁";
          next.onclick = () => {
            idx++;
            idx < Q.length ? question() : results();
          };
          $(".q-actions", card).appendChild(next);
          next.focus({ preventScroll: true });
        })
      );
    }

    function results() {
      const r = S.quizResults.find((x) => score >= x.min) || S.quizResults[S.quizResults.length - 1];
      const best = Math.max(score, store.get("quiz", 0) || 0);
      card.innerHTML = `
        <div class="q-result">
          <p class="kicker">final classification</p>
          <div class="big">${score}/${Q.length}</div>
          <p>${esc(r.text)}</p>
          <div class="q-actions" style="justify-content:center">
            <button class="btn ghost" id="q-retry">retake</button>
            <a class="btn" href="#letter">to the podium ↓</a>
          </div>
        </div>`;
      $("#q-retry").onclick = () => {
        idx = 0;
        score = 0;
        question();
      };
      if (score >= Q.length - 2) confetti(90);
      done("quiz", best);
    }

    question();
  }

  /* ---------------- gallery ---------------- */
  function renderGallery() {
    const g = $("#gallery");
    const hide = new Set((S.hidePhotos || []).map(String));
    const list = [];
    for (let i = 1; i <= (S.galleryCount || 0); i++) if (!hide.has(String(i))) list.push(String(i));
    const allVids = S.chapters.flatMap((c) => c.videos || []);
    if (allVids.length) {
      const row = document.createElement("div");
      row.className = "photos strip video-row";
      row.innerHTML = allVids
        .map((v) => `<figure class="vid"><video src="vid/${v.src}.mp4" poster="vid/${v.src}.jpg" controls playsinline preload="none"></video>${v.caption ? `<figcaption>${esc(v.caption)}</figcaption>` : ""}</figure>`)
        .join("");
      g.before(row);
    }
    g.innerHTML = list.map((n, i) => `<img src="${imgSrc(n)}" alt="" loading="lazy" data-i="${i}" />`).join("");
    g.addEventListener("click", (e) => {
      const im = e.target.closest("img");
      if (im) openLightbox(list, +im.dataset.i);
    });
  }

  /* ---------------- letter ---------------- */
  let letterOpened = false;
  function renderLetter() {
    const area = $("#letter-area");
    if (letterOpened) return;
    const raceDone = !!store.get("race", false);
    const quizDone = store.get("quiz", null) !== null;
    if (S.lockLetter && !(raceDone && quizDone)) {
      area.innerHTML = `
        <div class="locked-letter">
          <div class="lock">🔒</div>
          <h3>sealed until the chequered flag</h3>
          <p>finish both to open it:</p>
          <ul class="checklist">
            <li>${raceDone ? "✅" : "⬜"} <a href="#race">win the race</a></li>
            <li>${quizDone ? "✅" : "⬜"} <a href="#quiz">take the quiz</a></li>
          </ul>
        </div>`;
      return;
    }
    area.innerHTML = `
      <div class="envelope-wrap">
        <button class="envelope" id="envelope" aria-label="Open the letter"><span class="seal">💋</span></button>
        <p>for ${esc(S.him)} · tap to open</p>
      </div>`;
    $("#envelope").onclick = () => {
      letterOpened = true;
      const L = S.letter;
      area.innerHTML = `
        <article class="paper">
          <p class="to">${esc(L.to)}</p>
          ${L.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}
          <p class="sign">${esc(L.signoff)}<b>${esc(L.from)}</b></p>
        </article>`;
      confetti(120);
    };
  }

  document.addEventListener(
    "play",
    (e) => document.querySelectorAll("video").forEach((v) => v !== e.target && v.pause()),
    true
  );

  /* ---------------- boot ---------------- */
  renderHero();
  renderTimeline();
  renderPaddock();
  renderKisses();
  renderQuiz();
  renderGallery();
  renderLetter();
  initGate();
})();
