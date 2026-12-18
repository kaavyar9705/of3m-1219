/* Hand-made SVG doodles (doghouse, lizard, two teddies, catan hex board) plus
   photo stickers of the real miffys and sherman & sally.
   Any element with data-art="<key>" gets filled in. */
(() => {
  "use strict";

  const ink = "#111";

  const doghouse = `
<svg viewBox="0 0 140 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="red doghouse">
  <ellipse cx="70" cy="111" rx="56" ry="6" fill="rgba(0,0,0,.15)"/>
  <rect x="30" y="52" width="80" height="56" rx="3" fill="#d40000" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M38 62h64M38 74h64M38 86h64M38 98h64" stroke="#a00000" stroke-width="2"/>
  <path d="M20 58 L70 18 L120 58" fill="#d40000" stroke="${ink}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
  <path d="M27 54 L70 22 L113 54" fill="none" stroke="#ff4d4d" stroke-width="2" stroke-linecap="round" opacity=".6"/>
  <path d="M56 108 V86 a14 14 0 0 1 28 0 V108 Z" fill="${ink}"/>
  <g font-family="Archivo, sans-serif" font-weight="800" font-style="italic" fill="${ink}">
    <text x="98" y="20" font-size="14">z</text>
    <text x="108" y="10" font-size="11">z</text>
    <text x="116" y="3" font-size="8">z</text>
  </g>
  <g transform="translate(96 100) rotate(-18)">
    <rect x="-12" y="-3" width="24" height="6" rx="3" fill="#fff" stroke="${ink}" stroke-width="2"/>
    <circle cx="-12" cy="-4" r="4" fill="#fff" stroke="${ink}" stroke-width="2"/>
    <circle cx="-12" cy="4" r="4" fill="#fff" stroke="${ink}" stroke-width="2"/>
    <circle cx="12" cy="-4" r="4" fill="#fff" stroke="${ink}" stroke-width="2"/>
    <circle cx="12" cy="4" r="4" fill="#fff" stroke="${ink}" stroke-width="2"/>
    <rect x="-11" y="-2" width="22" height="4" fill="#fff"/>
  </g>
</svg>`;

  // miffy is her real plushies (photo stickers), not a drawing
  const photo = (src, alt) => `<img class="photo-sticker" src="img/${src}.jpg" alt="${alt}" loading="lazy">`;

  // an original little bunny in a red dress (floppy ear, rosy cheeks, smile)
  const bunny = `
<svg viewBox="0 0 120 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="bunny">
  <ellipse cx="60" cy="145" rx="34" ry="4.5" fill="rgba(0,0,0,.15)"/>
  <g stroke="${ink}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
    <path d="M40 46 C30 22 34 4 44 6 C54 8 54 28 52 46 Z" fill="#fff"/>
    <path d="M68 46 C70 26 78 10 90 14 C100 18 96 34 80 50 Z" fill="#fff"/>
    <path d="M40 98 C44 92 76 92 80 98 L90 130 C70 138 50 138 30 130 Z" fill="#d8262c"/>
    <path d="M47 96 Q60 106 73 96" fill="#fff"/>
    <ellipse cx="44" cy="137" rx="12" ry="7" fill="#fff"/>
    <ellipse cx="76" cy="137" rx="12" ry="7" fill="#fff"/>
    <circle cx="28" cy="112" r="8" fill="#fff"/>
    <circle cx="92" cy="112" r="8" fill="#fff"/>
    <path d="M24 70 C24 44 44 38 60 38 C76 38 96 44 96 70 C96 90 80 98 60 98 C40 98 24 90 24 70 Z" fill="#fff"/>
  </g>
  <path d="M43 13 C40 22 41 34 45 42" stroke="#ffc6cf" stroke-width="5" fill="none" stroke-linecap="round"/>
  <ellipse cx="47" cy="68" rx="3.6" ry="4.6" fill="${ink}"/><ellipse cx="73" cy="68" rx="3.6" ry="4.6" fill="${ink}"/>
  <circle cx="48.3" cy="66.4" r="1.2" fill="#fff"/><circle cx="74.3" cy="66.4" r="1.2" fill="#fff"/>
  <ellipse cx="38" cy="80" rx="6" ry="3.6" fill="#ffb3c1"/><ellipse cx="82" cy="80" rx="6" ry="3.6" fill="#ffb3c1"/>
  <path d="M57 76 L63 76 L60 79.5 Z" fill="#ff8fa3" stroke="${ink}" stroke-width="1.5" stroke-linejoin="round"/>
  <path d="M53 82 Q56.5 86 60 82 Q63.5 86 67 82" fill="none" stroke="${ink}" stroke-width="2.2" stroke-linecap="round"/>
  <path d="M84 26 c-3 -5 -11 -2 -8 3 l8 7 l8 -7 c3 -5 -5 -8 -8 -3z" fill="#d40000" stroke="${ink}" stroke-width="1.8"/>
</svg>`;

  // one cute bear with a peach bow, holding a little heart
  const cub = `
<svg viewBox="0 0 120 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="bear">
  <ellipse cx="60" cy="145" rx="36" ry="4.5" fill="rgba(0,0,0,.15)"/>
  <g stroke="${ink}" stroke-width="3.5" stroke-linejoin="round">
    <circle cx="30" cy="30" r="14" fill="#9a6235"/>
    <circle cx="90" cy="30" r="14" fill="#9a6235"/>
    <ellipse cx="60" cy="112" rx="30" ry="28" fill="#9a6235"/>
    <ellipse cx="42" cy="136" rx="13" ry="8" fill="#9a6235"/>
    <ellipse cx="78" cy="136" rx="13" ry="8" fill="#9a6235"/>
    <ellipse cx="60" cy="62" rx="38" ry="34" fill="#9a6235"/>
  </g>
  <circle cx="30" cy="30" r="7" fill="#f3d9bd"/><circle cx="90" cy="30" r="7" fill="#f3d9bd"/>
  <ellipse cx="60" cy="116" rx="17" ry="16" fill="#d9a877"/>
  <ellipse cx="60" cy="75" rx="15" ry="11.5" fill="#e6bf94" stroke="${ink}" stroke-width="2.5"/>
  <ellipse cx="60" cy="70" rx="6.5" ry="4.5" fill="#3b2110"/>
  <path d="M53 78 Q56.5 82.5 60 78 Q63.5 82.5 67 78" fill="none" stroke="${ink}" stroke-width="2.2" stroke-linecap="round"/>
  <ellipse cx="45" cy="57" rx="4" ry="5" fill="${ink}"/><ellipse cx="75" cy="57" rx="4" ry="5" fill="${ink}"/>
  <circle cx="46.4" cy="55.2" r="1.4" fill="#fff"/><circle cx="76.4" cy="55.2" r="1.4" fill="#fff"/>
  <ellipse cx="36" cy="72" rx="6" ry="3.6" fill="#f08a7e" opacity=".7"/><ellipse cx="84" cy="72" rx="6" ry="3.6" fill="#f08a7e" opacity=".7"/>
  <g stroke="${ink}" stroke-width="2.5" stroke-linejoin="round">
    <path d="M60 33 L46 25 L46 41 Z" fill="#ffb27f"/><path d="M60 33 L74 25 L74 41 Z" fill="#ffb27f"/>
    <circle cx="60" cy="33" r="4.5" fill="#ff9a5c"/>
    <path d="M60 112 c-5 -9 -19 -4 -13 5 l13 12 l13 -12 c6 -9 -8 -14 -13 -5z" fill="#d40000"/>
    <ellipse cx="44" cy="116" rx="8" ry="10" fill="#9a6235"/><ellipse cx="76" cy="116" rx="8" ry="10" fill="#9a6235"/>
  </g>
</svg>`;

  // a little lizard, tongue out (as is tradition)
  const lizard = `
<svg viewBox="0 0 150 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="lizard">
  <g stroke="${ink}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
    <path d="M44 54 C22 56 12 70 20 82 C27 92 44 88 42 78 C41 72 33 72 33 77" fill="none" stroke="${ink}" stroke-width="13"/>
    <path d="M44 54 C22 56 12 70 20 82 C27 92 44 88 42 78 C41 72 33 72 33 77" fill="none" stroke="#5fb84a" stroke-width="7"/>
    <path d="M56 44 L46 26 M56 64 L46 82 M86 44 L96 26 M86 64 L96 82" fill="none" stroke-width="7"/>
    <path d="M56 44 L46 26 M56 64 L46 82 M86 44 L96 26 M86 64 L96 82" fill="none" stroke="#5fb84a" stroke-width="3"/>
    <ellipse cx="72" cy="54" rx="30" ry="14" fill="#5fb84a"/>
    <ellipse cx="110" cy="54" rx="16" ry="13" fill="#5fb84a"/>
  </g>
  <g fill="#3f8f33"><circle cx="62" cy="50" r="3"/><circle cx="74" cy="58" r="3.4"/><circle cx="84" cy="49" r="2.6"/><circle cx="68" cy="60" r="2"/></g>
  <g fill="#5fb84a" stroke="${ink}" stroke-width="2">
    <circle cx="45" cy="25" r="3.5"/><circle cx="45" cy="83" r="3.5"/><circle cx="97" cy="25" r="3.5"/><circle cx="97" cy="83" r="3.5"/>
  </g>
  <circle cx="113" cy="45" r="4.6" fill="#fff" stroke="${ink}" stroke-width="2"/><circle cx="114" cy="45" r="2.4" fill="${ink}"/>
  <circle cx="113" cy="63" r="4.6" fill="#fff" stroke="${ink}" stroke-width="2"/><circle cx="114" cy="63" r="2.4" fill="${ink}"/>
  <path d="M125 54 H138 M138 54 L144 49 M138 54 L144 59" stroke="#e8283c" stroke-width="3.5" stroke-linecap="round" fill="none"/>
</svg>`;

  // sherman (cream pooh-print onesie) & sally (peach dress), the build-a-bears
  function bear(x, outfit) {
    const fur = "#8b5a2b", furLight = "#c89868";
    const clothes = outfit === "sally"
      ? `<path d="M${x - 20} 96 Q${x} 88 ${x + 20} 96 L${x + 30} 128 Q${x} 136 ${x - 30} 128 Z" fill="#ffb98a" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/>
         <path d="M${x - 26} 118 Q${x} 124 ${x + 26} 118" fill="none" stroke="#e8935e" stroke-width="2"/>`
      : `<path d="M${x - 22} 94 Q${x} 88 ${x + 22} 94 L${x + 24} 126 Q${x} 132 ${x - 24} 126 Z" fill="#f6ecd9" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/>
         <g fill="#b07a4a"><circle cx="${x - 10}" cy="104" r="2.2"/><circle cx="${x + 8}" cy="110" r="2.2"/><circle cx="${x - 4}" cy="119" r="2.2"/><circle cx="${x + 13}" cy="100" r="1.8"/></g>`;
    return `
    <g stroke="${ink}" stroke-width="3" stroke-linejoin="round">
      <ellipse cx="${x - 24}" cy="104" rx="9" ry="14" fill="${fur}" transform="rotate(25 ${x - 24} 104)"/>
      <ellipse cx="${x + 24}" cy="104" rx="9" ry="14" fill="${fur}" transform="rotate(-25 ${x + 24} 104)"/>
      <ellipse cx="${x}" cy="110" rx="24" ry="26" fill="${fur}"/>
      <ellipse cx="${x - 14}" cy="134" rx="11" ry="8" fill="${fur}"/>
      <ellipse cx="${x + 14}" cy="134" rx="11" ry="8" fill="${fur}"/>
      <circle cx="${x - 22}" cy="44" r="11" fill="${fur}"/>
      <circle cx="${x + 22}" cy="44" r="11" fill="${fur}"/>
      <circle cx="${x}" cy="66" r="30" fill="${fur}"/>
    </g>
    <circle cx="${x - 22}" cy="44" r="5.5" fill="#f2e6d6"/><circle cx="${x + 22}" cy="44" r="5.5" fill="#f2e6d6"/>
    ${clothes}
    <ellipse cx="${x}" cy="77" rx="14" ry="11" fill="${furLight}" stroke="${ink}" stroke-width="2.5"/>
    <ellipse cx="${x}" cy="72" rx="6" ry="4.2" fill="#4a2a14"/>
    <path d="M${x - 6} 81 Q${x} 86 ${x + 6} 81" fill="none" stroke="${ink}" stroke-width="2.2" stroke-linecap="round"/>
    <circle cx="${x - 11}" cy="60" r="3.6" fill="${ink}"/><circle cx="${x + 11}" cy="60" r="3.6" fill="${ink}"/>
    <circle cx="${x - 10}" cy="59" r="1.1" fill="#fff"/><circle cx="${x + 12}" cy="59" r="1.1" fill="#fff"/>`;
  }
  const bears = `
<svg viewBox="0 0 170 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="sherman and sally">
  <ellipse cx="85" cy="144" rx="72" ry="5" fill="rgba(0,0,0,.15)"/>
  ${bear(52, "sherman")}
  ${bear(118, "sally")}
  <path d="M85 30 c-4 -7 -14 -3 -10 4 l10 9 l10 -9 c4 -7 -6 -11 -10 -4z" fill="#d40000" stroke="${ink}" stroke-width="2"/>
</svg>`;

  function hexBoard() {
    const r = 22;
    const w = Math.sqrt(3) * r;
    const tiles = [
      [0, 0, "#e8d7a6", ""],          // desert
      [w, 0, "#2e7d32", "6"],         // forest
      [-w, 0, "#f2c230", "8"],        // wheat
      [w / 2, -1.5 * r, "#9ccc65", "5"], // sheep
      [-w / 2, -1.5 * r, "#c4572e", "9"], // brick
      [w / 2, 1.5 * r, "#8d8d99", "4"],  // ore
      [-w / 2, 1.5 * r, "#2e7d32", "10"],
    ];
    const hex = (cx, cy) =>
      Array.from({ length: 6 }, (_, i) => {
        const a = (Math.PI / 180) * (60 * i - 90);
        return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
      }).join(" ");
    const body = tiles
      .map(([x, y, fill, n]) => {
        const cx = 80 + x, cy = 70 + y;
        const token = n
          ? `<circle cx="${cx}" cy="${cy}" r="8" fill="#fbf3dc" stroke="${ink}" stroke-width="1.5"/>
             <text x="${cx}" y="${cy + 3.6}" text-anchor="middle" font-family="Archivo, sans-serif" font-weight="800" font-size="10" fill="${n === "6" || n === "8" ? "#d40000" : ink}">${n}</text>`
          : `<text x="${cx}" y="${cy + 4}" text-anchor="middle" font-size="12">🏜️</text>`;
        return `<polygon points="${hex(cx, cy)}" fill="${fill}" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/>${token}`;
      })
      .join("");
    return `
<svg viewBox="0 0 160 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="hex board">
  <polygon points="${hexOutline(80, 70, 70)}" fill="#3f8fd6" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/>
  ${body}
  <g transform="translate(118 112)">
    <path d="M0 10 L0 2 L6 -4 L12 2 L12 10 Z" fill="#d40000" stroke="${ink}" stroke-width="2" stroke-linejoin="round"/>
  </g>
  <rect x="34" y="18" width="14" height="5" rx="1" fill="#d40000" stroke="${ink}" stroke-width="1.5" transform="rotate(-30 41 20)"/>
</svg>`;
  }
  // flat-top-ish outer "sea" hexagon
  function hexOutline(cx, cy, R) {
    return Array.from({ length: 6 }, (_, i) => {
      const a = (Math.PI / 180) * (60 * i);
      return `${(cx + R * Math.cos(a)).toFixed(1)},${(cy + R * Math.sin(a)).toFixed(1)}`;
    }).join(" ");
  }

  const ART = {
    doghouse, lizard, bears, bunny, bear: cub, hex: hexBoard(),
    miffy: photo("miffy-red", "miffy (red)"),
    miffyIcon: `<img class="icon-sticker" src="img/miffy-icon.png" alt="miffy" loading="lazy">`,
    miffy2: photo("miffy-orange", "miffy (orange)"),
    sherman: photo("sherman", "sherman"),
    sally: photo("sally", "sally"),
  };
  window.ART = ART;

  function hydrate(root = document) {
    root.querySelectorAll("[data-art]").forEach((el) => {
      if (!el.dataset.drawn && ART[el.dataset.art]) {
        el.innerHTML = ART[el.dataset.art];
        el.dataset.drawn = "1";
      }
    });
  }
  window.ART.hydrate = hydrate;
  hydrate();
})();
