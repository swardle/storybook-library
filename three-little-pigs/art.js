(() => {
  "use strict";

  function defsBlock(idPrefix, skyTop, skyBot) {
    return `
      <defs>
        <linearGradient id="${idPrefix}-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${skyTop}" />
          <stop offset="100%" stop-color="${skyBot}" />
        </linearGradient>
        <linearGradient id="${idPrefix}-hill1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#87b56b" />
          <stop offset="100%" stop-color="#5d8c49" />
        </linearGradient>
        <linearGradient id="${idPrefix}-hill2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#6fa354" />
          <stop offset="100%" stop-color="#487537" />
        </linearGradient>
        <linearGradient id="${idPrefix}-straw" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f7d66b" />
          <stop offset="100%" stop-color="#d49b2a" />
        </linearGradient>
        <linearGradient id="${idPrefix}-brick" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#c9543c" />
          <stop offset="100%" stop-color="#9e3924" />
        </linearGradient>
        <linearGradient id="${idPrefix}-wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#a87344" />
          <stop offset="100%" stop-color="#764b27" />
        </linearGradient>
        <pattern id="${idPrefix}-brickpat" width="32" height="16" patternUnits="userSpaceOnUse">
          <rect width="32" height="16" fill="#ba4730" />
          <path d="M0 0h32M0 8h32M16 0v8M0 8v8M32 8v8" stroke="#e8d6c3" stroke-width="1.6" />
          <rect x="2" y="2" width="12" height="4.5" fill="#cc5940" opacity="0.45" />
          <rect x="18" y="10" width="12" height="4.5" fill="#8f2e1c" opacity="0.35" />
        </pattern>
        <pattern id="${idPrefix}-strawpat" width="14" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(8)">
          <rect width="14" height="22" fill="#ecc452" />
          <path d="M3 0v22M7 0v22M11 0v22" stroke="#c88d21" stroke-width="1.4" />
          <path d="M5 0v22" stroke="#fae28c" stroke-width="1" />
        </pattern>
        <pattern id="${idPrefix}-stickpat" width="28" height="14" patternUnits="userSpaceOnUse">
          <rect width="28" height="14" fill="#9c693b" />
          <path d="M0 7h28M0 14h28" stroke="#5b3719" stroke-width="1.8" />
          <path d="M2 3h22M6 10.5h18" stroke="#bf8a58" stroke-width="1.3" stroke-linecap="round" />
        </pattern>
      </defs>
    `;
  }

  function clouds(tint = "#fffdf7") {
    return `
      <g class="anim-cloud" opacity="0.92">
        <g transform="translate(130 78)">
          <ellipse cx="0" cy="0" rx="44" ry="20" fill="${tint}" />
          <ellipse cx="30" cy="-8" rx="34" ry="22" fill="${tint}" />
          <ellipse cx="62" cy="2" rx="36" ry="17" fill="${tint}" />
        </g>
        <g transform="translate(650 64) scale(0.9)">
          <ellipse cx="0" cy="0" rx="46" ry="19" fill="${tint}" />
          <ellipse cx="34" cy="-9" rx="32" ry="21" fill="${tint}" />
          <ellipse cx="64" cy="2" rx="34" ry="16" fill="${tint}" />
        </g>
      </g>
    `;
  }

  function tree(x, y, scale = 1, color1 = "#4e8340", color2 = "#3b6b30") {
    return `
      <g transform="translate(${x} ${y}) scale(${scale})">
        <rect x="-8" y="18" width="16" height="58" rx="4" fill="#6f4828" stroke="#3c2514" stroke-width="2" />
        <circle cx="0" cy="-6" r="36" fill="${color2}" stroke="#2b4c22" stroke-width="2" />
        <circle cx="-22" cy="8" r="24" fill="${color1}" stroke="#2b4c22" stroke-width="2" />
        <circle cx="22" cy="10" r="25" fill="${color1}" stroke="#2b4c22" stroke-width="2" />
        <circle cx="0" cy="-14" r="24" fill="${color1}" />
      </g>
    `;
  }

  function flowers(coords) {
    return coords
      .map(
        ([x, y, c]) => `
        <g transform="translate(${x} ${y})">
          <line x1="0" y1="0" x2="0" y2="11" stroke="#3c6e2f" stroke-width="2" />
          <circle cx="0" cy="0" r="4.2" fill="${c}" />
          <circle cx="0" cy="0" r="1.6" fill="#fff4b8" />
        </g>`
      )
      .join("");
  }

  function backdrop(idPrefix, skyTop, skyBot, opts = {}) {
    const sun = opts.sun
      ? `<circle cx="${opts.sun[0]}" cy="${opts.sun[1]}" r="42" fill="#ffe07d" opacity="0.95" />
         <circle cx="${opts.sun[0]}" cy="${opts.sun[1]}" r="56" fill="#ffe07d" opacity="0.25" />`
      : "";
    const path = opts.noPath
      ? ""
      : `<path d="M-20 480 Q240 420 490 450 T980 438 L980 540 L-20 540 Z" fill="#dfc496" opacity="0.88" />
         <path d="M-20 496 Q250 444 495 470 T980 462" fill="none" stroke="#c5a470" stroke-width="3" stroke-dasharray="10 8" opacity="0.6" />`;
    return `
      ${defsBlock(idPrefix, skyTop, skyBot)}
      <rect width="960" height="540" fill="url(#${idPrefix}-sky)" />
      ${sun}
      ${clouds(opts.cloudTint || "#fffdf7")}
      <path d="M-10 380 Q210 285 450 355 T970 325 L970 540 L-10 540 Z" fill="url(#${idPrefix}-hill1)" />
      <path d="M-10 420 Q290 355 580 400 T970 380 L970 540 L-10 540 Z" fill="url(#${idPrefix}-hill2)" />
      ${path}
    `;
  }

  /* Expressive Storybook Little Pig (variant: 'straw' | 'sticks' | 'bricks') */
  function drawPig(x, y, variant = "straw", opts = {}) {
    const scale = opts.scale || 1;
    const flip = opts.flip ? -1 : 1;
    const scared = Boolean(opts.scared);
    const outfits = {
      straw: { overall: "#4da674", strap: "#367e55", hat: "#f4cb54", hatBand: "#c94b34" },
      sticks: { overall: "#4d7eb8", strap: "#325c8f", hat: "#3b74b5", hatBand: "#f2c94c" },
      bricks: { overall: "#c94b34", strap: "#8f2c1b", hat: "#b83a24", hatBand: "#f7e3c6" },
    };
    const o = outfits[variant] || outfits.straw;
    const hatSvg =
      variant === "straw"
        ? `<ellipse cx="0" cy="-42" rx="28" ry="6.5" fill="${o.hat}" stroke="#593c14" stroke-width="2" />
           <path d="M-15 -42 Q0 -62 15 -42 Z" fill="${o.hat}" stroke="#593c14" stroke-width="2" />
           <rect x="-14" y="-46" width="28" height="4.5" fill="${o.hatBand}" />`
        : `<path d="M-18 -40 Q0 -60 18 -40 Z" fill="${o.hat}" stroke="#2f1c12" stroke-width="2" />
           <path d="M-18 -40 L24 -38" stroke="#2f1c12" stroke-width="3.5" stroke-linecap="round" />`;

    const bindle = opts.bindle
      ? `<g transform="translate(-8 -6) rotate(-24)">
           <line x1="-18" y1="-28" x2="26" y2="16" stroke="#6c4522" stroke-width="4" stroke-linecap="round" />
           <circle cx="-18" cy="-22" r="14" fill="${o.overall}" stroke="#2f1c12" stroke-width="2" />
           <circle cx="-21" cy="-25" r="2.5" fill="#fff7dc" />
           <circle cx="-13" cy="-19" r="2.2" fill="#fff7dc" />
         </g>`
      : "";

    const mouth = scared
      ? `<ellipse cx="4" cy="-6" rx="5.5" ry="6.5" fill="#6b2323" stroke="#2f1c12" stroke-width="1.6" />`
      : `<path d="M-5 -8 Q4 -1 13 -8" fill="none" stroke="#3c2019" stroke-width="2.2" stroke-linecap="round" />`;

    return `
      <g transform="translate(${x} ${y}) scale(${scale * flip} ${scale})">
        <ellipse cx="0" cy="46" rx="22" ry="6" fill="rgba(40,30,15,0.18)" />
        ${bindle}
        <!-- Curly Tail -->
        <path d="M-21 16 C-34 12 -32 0 -24 4 C-19 7 -24 14 -29 12" fill="none" stroke="#f095a3" stroke-width="3.5" stroke-linecap="round" />
        <!-- Legs -->
        <rect x="-13" y="28" width="9" height="16" rx="4" fill="#f5a7b2" stroke="#3c2019" stroke-width="2" />
        <rect x="4" y="28" width="9" height="16" rx="4" fill="#f5a7b2" stroke="#3c2019" stroke-width="2" />
        <ellipse cx="-8.5" cy="43" rx="6" ry="3.5" fill="#4f362c" />
        <ellipse cx="8.5" cy="43" rx="6" ry="3.5" fill="#4f362c" />
        <!-- Body & Overalls -->
        <ellipse cx="0" cy="14" rx="22" ry="23" fill="#f7b3bd" stroke="#3c2019" stroke-width="2.2" />
        <path d="M-19 10 Q0 4 19 10 L17 31 Q0 36 -17 31 Z" fill="${o.overall}" stroke="#2f1c12" stroke-width="2" />
        <line x1="-11" y1="-2" x2="-11" y2="12" stroke="${o.strap}" stroke-width="4" />
        <line x1="11" y1="-2" x2="11" y2="12" stroke="${o.strap}" stroke-width="4" />
        <circle cx="-11" cy="12" r="2.2" fill="#ffe184" />
        <circle cx="11" cy="12" r="2.2" fill="#ffe184" />
        <!-- Arms -->
        <path d="M-18 6 Q-28 12 -22 20" fill="none" stroke="#f5a7b2" stroke-width="7.5" stroke-linecap="round" />
        <path d="M18 6 Q28 10 24 19" fill="none" stroke="#f5a7b2" stroke-width="7.5" stroke-linecap="round" />
        <!-- Head -->
        <circle cx="0" cy="-21" r="22" fill="#f9bcc5" stroke="#3c2019" stroke-width="2.2" />
        <!-- Ears -->
        <path d="M-18 -34 L-26 -48 L-8 -40 Z" fill="#f5a0ad" stroke="#3c2019" stroke-width="2" />
        <path d="M18 -34 L26 -48 L8 -40 Z" fill="#f5a0ad" stroke="#3c2019" stroke-width="2" />
        ${hatSvg}
        <!-- Eyes -->
        <circle cx="-7" cy="-25" r="${scared ? 4.2 : 3.2}" fill="#2b1b17" />
        <circle cx="10" cy="-25" r="${scared ? 4.2 : 3.2}" fill="#2b1b17" />
        <circle cx="-6" cy="-26.3" r="1.2" fill="#fff" />
        <circle cx="11" cy="-26.3" r="1.2" fill="#fff" />
        <!-- Rosy cheeks -->
        <circle cx="-14" cy="-16" r="4.5" fill="#ee7f94" opacity="0.55" />
        <circle cx="15" cy="-16" r="4.5" fill="#ee7f94" opacity="0.55" />
        <!-- Snout -->
        <ellipse cx="4" cy="-15" rx="9" ry="6.5" fill="#f292a1" stroke="#3c2019" stroke-width="1.8" />
        <ellipse cx="1" cy="-15" rx="1.7" ry="2.6" fill="#6b2e37" />
        <ellipse cx="7" cy="-15" rx="1.7" ry="2.6" fill="#6b2e37" />
        ${mouth}
      </g>
    `;
  }

  /* Momma Pig waving from her porch */
  function drawMommaPig(x, y) {
    return `
      <g transform="translate(${x} ${y})">
        <ellipse cx="0" cy="60" rx="30" ry="7" fill="rgba(40,30,15,0.18)" />
        <!-- Skirt & Apron -->
        <path d="M-28 56 L-22 -4 L22 -4 L28 56 Z" fill="#6285a8" stroke="#2d201c" stroke-width="2.4" />
        <path d="M-16 54 L-13 4 L13 4 L16 54 Z" fill="#fff8eb" stroke="#2d201c" stroke-width="1.8" />
        <!-- Waving Arm + Handkerchief -->
        <g class="momma-hand">
          <path d="M20 4 Q40 -10 38 -28" fill="none" stroke="#f6b2bd" stroke-width="9" stroke-linecap="round" />
          <path d="M36 -28 Q50 -36 52 -20 Q42 -14 36 -28 Z" fill="#fff" stroke="#a6b5c4" stroke-width="1.6" />
        </g>
        <!-- Head & Bonnet -->
        <circle cx="0" cy="-24" r="26" fill="#f9bcc5" stroke="#3c2019" stroke-width="2.4" />
        <path d="M-24 -36 Q0 -62 24 -36 Q18 -46 0 -46 Q-18 -46 -24 -36 Z" fill="#fff7e8" stroke="#6285a8" stroke-width="2" />
        <circle cx="-8" cy="-28" r="3.4" fill="#2b1b17" />
        <circle cx="9" cy="-28" r="3.4" fill="#2b1b17" />
        <ellipse cx="2" cy="-18" rx="10" ry="7" fill="#f292a1" stroke="#3c2019" stroke-width="1.8" />
        <circle cx="-1" cy="-18" r="1.8" fill="#6b2e37" />
        <circle cx="5" cy="-18" r="1.8" fill="#6b2e37" />
        <path d="M-7 -9 Q2 -2 11 -9" fill="none" stroke="#3c2019" stroke-width="2.2" stroke-linecap="round" />
      </g>
    `;
  }

  /* Theatrical Big Bad Wolf */
  function drawWolf(x, y, opts = {}) {
    const scale = opts.scale || 1;
    const flip = opts.flip ? -1 : 1;
    const puffed = Boolean(opts.puffed);
    const dizzy = Boolean(opts.dizzy);
    return `
      <g transform="translate(${x} ${y}) scale(${scale * flip} ${scale})" class="${opts.cls || ""}">
        <ellipse cx="0" cy="72" rx="34" ry="8" fill="rgba(25,25,35,0.22)" />
        <!-- Fluffy Tail -->
        <path d="M-26 28 Q-68 16 -56 -10 Q-44 -20 -36 -4 Q-32 10 -22 18 Z" fill="#525a69" stroke="#20252f" stroke-width="2.4" />
        <path d="M-54 -4 Q-48 -14 -40 -2" fill="none" stroke="#cfd6e2" stroke-width="4" stroke-linecap="round" />
        <!-- Legs -->
        <rect x="-18" y="42" width="12" height="28" rx="5" fill="#464d5b" stroke="#20252f" stroke-width="2.2" />
        <rect x="6" y="42" width="12" height="28" rx="5" fill="#464d5b" stroke="#20252f" stroke-width="2.2" />
        <!-- Body & Vest -->
        <ellipse cx="0" cy="14" rx="28" ry="38" fill="#586173" stroke="#20252f" stroke-width="2.4" />
        <ellipse cx="6" cy="18" rx="16" ry="26" fill="#bfc6d4" />
        <path d="M-24 -6 L24 -6 L20 26 L-20 26 Z" fill="#8b3528" opacity="0.86" stroke="#20252f" stroke-width="2" />
        <!-- Arms -->
        <path d="M18 4 Q42 8 44 22" fill="none" stroke="#586173" stroke-width="10" stroke-linecap="round" />
        <path d="M-16 6 Q-32 18 -24 30" fill="none" stroke="#586173" stroke-width="9" stroke-linecap="round" />
        <!-- Head & Pointed Ears -->
        <g transform="translate(8 -34)">
          <path d="M-20 -18 L-28 -48 L-4 -28 Z" fill="#4e5666" stroke="#20252f" stroke-width="2.2" />
          <path d="M4 -24 L16 -52 L22 -20 Z" fill="#4e5666" stroke="#20252f" stroke-width="2.2" />
          <path d="M-22 -38 L-12 -28" stroke="#d18e94" stroke-width="3.5" stroke-linecap="round" />
          <path d="M13 -42 L15 -26" stroke="#d18e94" stroke-width="3.5" stroke-linecap="round" />
          <!-- Wolf Head -->
          <ellipse cx="0" cy="-6" rx="26" ry="22" fill="#5d6678" stroke="#20252f" stroke-width="2.4" />
          <!-- Long Snout -->
          <path d="M10 -14 L46 -6 Q52 2 44 10 L10 10 Z" fill="#707a8e" stroke="#20252f" stroke-width="2.4" />
          <circle cx="46" cy="-4" r="5.5" fill="#1c1f26" />
          ${
            puffed
              ? `<circle cx="18" cy="4" r="14" fill="#8b94a8" stroke="#20252f" stroke-width="2" />
                 <circle cx="42" cy="4" r="4" fill="#20252f" />`
              : `<path d="M14 5 L38 6" stroke="#20252f" stroke-width="2.2" />
                 <path d="M22 5 L25 12 L28 5 M31 5 L34 11 L37 5" fill="#fff" stroke="#20252f" stroke-width="1.2" />`
          }
          <!-- Glowing Amber Eyes & Bushy Brows -->
          <circle cx="-4" cy="-12" r="5.5" fill="#ffd447" stroke="#20252f" stroke-width="1.8" />
          <circle cx="10" cy="-12" r="5.5" fill="#ffd447" stroke="#20252f" stroke-width="1.8" />
          <circle cx="-2" cy="-12" r="2.3" fill="#1c1f26" />
          <circle cx="12" cy="-12" r="2.3" fill="#1c1f26" />
          <path d="M-12 -20 L2 -16 M4 -16 L18 -20" stroke="#20252f" stroke-width="3" stroke-linecap="round" />
          ${
            dizzy
              ? `<g class="dizzy-stars" transform="translate(6 -44)">
                   <text x="-22" y="4" font-size="18" fill="#ffd447">&#9733;</text>
                   <text x="6" y="-4" font-size="16" fill="#ff9f43">&#9733;</text>
                   <text x="20" y="10" font-size="15" fill="#ffd447">&#9733;</text>
                 </g>`
              : ""
          }
        </g>
      </g>
    `;
  }

  /* Wind Swirl Graphic */
  function windGust(x, y) {
    return `
      <g class="wind-gust" transform="translate(${x} ${y})">
        <path d="M0 0 C55 -16 110 -16 165 -4 C195 2 205 -22 182 -28 C164 -32 158 -16 170 -12" fill="none" stroke="#ffffff" stroke-width="6.5" stroke-linecap="round" opacity="0.92" />
        <path d="M12 28 C80 18 155 18 228 30 C258 35 266 12 246 6" fill="none" stroke="#e4f4ff" stroke-width="5.5" stroke-linecap="round" opacity="0.88" />
        <path d="M6 54 C68 58 135 64 196 52 C222 47 224 68 202 72" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.85" />
      </g>
    `;
  }

  /* ========================================================================
     Eight Complete Storybook Scene Renderers
     ======================================================================== */
  const SCENES_ART = {
    leavingMomma() {
      return `
        <svg viewBox="0 0 960 540" class="scene-svg" role="img" aria-label="Momma Pig waving goodbye from her rose-covered cottage as the Three Little Pigs march down the meadow lane">
          ${backdrop("s1", "#8fd3f4", "#fff1c7", { sun: [810, 96] })}
          ${tree(90, 315, 0.9)}
          ${tree(880, 310, 1.05)}

          <!-- Momma Pig's Rose-Covered Cottage -->
          <g transform="translate(72 195)">
            <!-- Chimney & Gentle Smoke -->
            <rect x="172" y="-12" width="32" height="72" fill="#b3533d" stroke="#47241a" stroke-width="2.5" />
            <circle cx="188" cy="-24" r="11" fill="#fff" opacity="0.7" class="anim-smoke" />
            <circle cx="198" cy="-42" r="14" fill="#fff" opacity="0.55" class="anim-smoke" />
            <!-- Cottage Walls -->
            <rect x="20" y="75" width="215" height="165" rx="6" fill="#fff4dd" stroke="#5a3c24" stroke-width="3" />
            <!-- Timber Beams -->
            <path d="M20 138 H235 M95 75 V240 M175 75 V240" stroke="#7c5030" stroke-width="4" opacity="0.5" />
            <!-- Thatched Roof -->
            <path d="M0 84 Q128 -18 256 84 L244 102 Q128 20 12 102 Z" fill="#d99a3e" stroke="#634016" stroke-width="3" />
            <!-- Arched Cottage Door -->
            <path d="M150 240 V156 Q178 134 206 156 V240 Z" fill="#7d4a28" stroke="#472814" stroke-width="2.5" />
            <!-- Warm Window with Flower Box -->
            <rect x="44" y="132" width="54" height="50" rx="6" fill="#ffe694" stroke="#5a3c24" stroke-width="3" />
            <path d="M71 132 V182 M44 157 H98" stroke="#5a3c24" stroke-width="2.5" />
            <rect x="38" y="180" width="66" height="14" rx="3" fill="#8b552c" />
            <circle cx="52" cy="177" r="6" fill="#e85a6f" />
            <circle cx="70" cy="175" r="6" fill="#f7c844" />
            <circle cx="88" cy="177" r="6" fill="#e85a6f" />
            <!-- Climbing Roses -->
            <circle cx="28" cy="112" r="7" fill="#e6536b" />
            <circle cx="24" cy="148" r="6.5" fill="#f27d90" />
            <circle cx="232" cy="116" r="7" fill="#e6536b" />
          </g>

          <!-- Momma Pig Waving at the Door -->
          ${drawMommaPig(260, 384)}

          <!-- The Three Little Pigs Marching Off Down the Lane -->
          <g class="march-pigs">
            ${drawPig(470, 424, "straw", { scale: 0.92, bindle: true })}
            ${drawPig(575, 434, "sticks", { scale: 0.95, bindle: true })}
            ${drawPig(685, 426, "bricks", { scale: 0.98, bindle: true })}
          </g>

          ${flowers([[380, 490, "#f7c844"], [410, 502, "#e8637a"], [770, 490, "#fff"], [820, 504, "#f7c844"]])}
        </svg>
      `;
    },

    buildStraw() {
      return `
        <svg viewBox="0 0 960 540" class="scene-svg" role="img" aria-label="The First Little Pig happily building a bright golden house of straw in a sunny hayfield">
          ${backdrop("s2", "#88cef5", "#fff4c9", { sun: [150, 92] })}
          ${tree(82, 325, 0.85)}
          ${tree(870, 315, 0.95)}

          <!-- Golden Haystacks in Background -->
          <path d="M120 415 Q165 340 210 415 Z" fill="#e7be4d" stroke="#8a6216" stroke-width="2.5" />
          <path d="M740 422 Q795 335 850 422 Z" fill="#e7be4d" stroke="#8a6216" stroke-width="2.5" />

          <!-- The Straw House -->
          <g transform="translate(365 178)">
            <!-- Base Straw Walls -->
            <rect x="34" y="102" width="212" height="156" rx="14" fill="url(#s2-strawpat)" stroke="#8c5f14" stroke-width="3" />
            <!-- Straw Bundles Roof (pops into place!) -->
            <g class="build-layer house-finish">
              <path d="M8 112 Q140 -12 272 112 Q210 124 140 120 Q70 124 8 112 Z" fill="url(#s2-straw)" stroke="#8c5f14" stroke-width="3" />
              <path d="M36 96 Q140 16 244 96" fill="none" stroke="#fae28c" stroke-width="3" stroke-dasharray="10 8" />
            </g>
            <!-- Cozy Door & Round Window -->
            <path d="M104 258 V170 Q134 148 164 170 V258 Z" fill="#a86d32" stroke="#5c3814" stroke-width="2.8" />
            <circle cx="152" cy="212" r="4.5" fill="#f7d66b" />
            <circle cx="204" cy="176" r="24" fill="#fff2b2" stroke="#8c5f14" stroke-width="3" />
            <path d="M204 152 V200 M180 176 H228" stroke="#8c5f14" stroke-width="2.5" />
            <!-- Sparkles on Finish -->
            <g class="sparkle-burst" fill="#ffd94a">
              <text x="16" y="42" font-size="28">&#10022;</text>
              <text x="252" y="54" font-size="26">&#10022;</text>
              <text x="132" y="-4" font-size="24">&#10022;</text>
            </g>
          </g>

          <!-- Extra Straw Sheaf -->
          <g transform="translate(260 440)">
            <ellipse cx="0" cy="0" rx="34" ry="18" fill="#f2ca52" stroke="#8c5f14" stroke-width="2.4" />
            <rect x="-5" y="-18" width="10" height="36" fill="#c94b34" />
          </g>

          <!-- First Little Pig cheerfully stacking straw -->
          <g class="build-bob">
            ${drawPig(318, 412, "straw", { scale: 1.08 })}
          </g>
          ${flowers([[180, 488, "#f7c844"], [690, 492, "#e8637a"], [730, 502, "#fff"]])}
        </svg>
      `;
    },

    buildSticks() {
      return `
        <svg viewBox="0 0 960 540" class="scene-svg" role="img" aria-label="The Second Little Pig hammering wooden branches into a cozy stick house by the pine woods">
          ${backdrop("s3", "#7ec4eb", "#e8f4d9", { sun: [790, 88] })}
          ${tree(96, 300, 1.15, "#3f7a38", "#2d5c28")}
          ${tree(195, 315, 0.9, "#528c45", "#38682f")}
          ${tree(840, 305, 1.1, "#3f7a38", "#2d5c28")}

          <!-- The Stick Cabin -->
          <g transform="translate(360 176)">
            <rect x="30" y="104" width="222" height="158" rx="6" fill="url(#s3-stickpat)" stroke="#4c2c12" stroke-width="3" />
            <!-- Corner Bound Logs -->
            <rect x="22" y="102" width="16" height="162" rx="6" fill="#7c4e28" stroke="#4c2c12" stroke-width="2.4" />
            <rect x="244" y="102" width="16" height="162" rx="6" fill="#7c4e28" stroke="#4c2c12" stroke-width="2.4" />
            <!-- Timber Roof -->
            <g class="build-layer house-finish">
              <polygon points="4,110 141,8 278,110" fill="url(#s3-wood)" stroke="#4c2c12" stroke-width="3" />
              <line x1="34" y1="90" x2="248" y2="90" stroke="#593416" stroke-width="3" />
              <line x1="68" y1="64" x2="214" y2="64" stroke="#593416" stroke-width="3" />
            </g>
            <!-- Wooden Door & Shuttered Window -->
            <rect x="108" y="164" width="60" height="98" rx="4" fill="#6b401e" stroke="#3c220d" stroke-width="2.8" />
            <circle cx="156" cy="214" r="4.5" fill="#f7d66b" />
            <rect x="184" y="164" width="44" height="44" rx="4" fill="#fff2b2" stroke="#4c2c12" stroke-width="2.8" />
            <path d="M206 164 V208 M184 186 H228" stroke="#4c2c12" stroke-width="2.2" />
            <g class="sparkle-burst" fill="#ffd94a">
              <text x="16" y="42" font-size="28">&#10022;</text>
              <text x="256" y="52" font-size="26">&#10022;</text>
            </g>
          </g>

          <!-- Stacked Timber Logs -->
          <g transform="translate(680 434)">
            <rect x="0" y="8" width="84" height="16" rx="7" fill="#8b5a30" stroke="#4c2c12" stroke-width="2.2" />
            <rect x="8" y="-8" width="76" height="16" rx="7" fill="#a87344" stroke="#4c2c12" stroke-width="2.2" />
          </g>

          <!-- Second Little Pig hammering happily -->
          <g class="build-bob">
            ${drawPig(315, 412, "sticks", { scale: 1.08 })}
          </g>
          ${flowers([[220, 490, "#fff"], [265, 502, "#f7c844"], [790, 492, "#e8637a"]])}
        </svg>
      `;
    },

    buildBricks() {
      return `
        <svg viewBox="0 0 960 540" class="scene-svg" role="img" aria-label="The Third Little Pig carefully building a rock-solid red brick house with a tall chimney">
          ${backdrop("s4", "#7ac2f0", "#ffedc4", { sun: [148, 92] })}
          ${tree(82, 315, 0.92)}
          ${tree(865, 310, 1.02)}

          <!-- The Strong Red Brick House -->
          <g transform="translate(345 152)">
            <!-- Tall Brick Chimney -->
            <g class="build-layer house-finish">
              <rect x="210" y="-12" width="44" height="118" fill="url(#s4-brickpat)" stroke="#5c2115" stroke-width="3" />
              <rect x="204" y="-18" width="56" height="12" rx="3" fill="#8c3220" stroke="#5c2115" stroke-width="2.4" />
              <circle cx="232" cy="-32" r="10" fill="#fff" opacity="0.7" class="anim-smoke" />
            </g>
            <!-- Solid Brick Walls -->
            <rect x="28" y="114" width="246" height="172" rx="4" fill="url(#s4-brickpat)" stroke="#5c2115" stroke-width="3.2" />
            <!-- Slate-Tiled Roof -->
            <g class="build-layer house-finish">
              <polygon points="6,120 151,14 296,120" fill="#526072" stroke="#2c3542" stroke-width="3.2" />
              <path d="M40 96 H262 M76 70 H226 M112 44 H190" stroke="#3c4857" stroke-width="2.5" opacity="0.75" />
            </g>
            <!-- Sturdy Arched Oak Door -->
            <path d="M118 286 V186 Q151 162 184 186 V286 Z" fill="#6b3e1f" stroke="#361c0c" stroke-width="3" />
            <circle cx="172" cy="236" r="5" fill="#ffd447" />
            <!-- Two Warm Shuttered Windows -->
            <rect x="48" y="172" width="48" height="48" rx="4" fill="#ffe999" stroke="#472816" stroke-width="3" />
            <path d="M72 172 V220 M48 196 H96" stroke="#472816" stroke-width="2.4" />
            <rect x="206" y="172" width="48" height="48" rx="4" fill="#ffe999" stroke="#472816" stroke-width="3" />
            <path d="M230 172 V220 M206 196 H254" stroke="#472816" stroke-width="2.4" />
            <g class="sparkle-burst" fill="#ffd94a">
              <text x="12" y="54" font-size="28">&#10022;</text>
              <text x="278" y="42" font-size="28">&#10022;</text>
            </g>
          </g>

          <!-- Neat Stack of Bricks -->
          <g transform="translate(690 426)">
            <rect x="0" y="16" width="38" height="16" fill="#bf4a32" stroke="#5c2115" stroke-width="2" />
            <rect x="40" y="16" width="38" height="16" fill="#c9543c" stroke="#5c2115" stroke-width="2" />
            <rect x="18" y="0" width="38" height="16" fill="#b33d27" stroke="#5c2115" stroke-width="2" />
          </g>

          <!-- Third Little Pig proud with mason cap -->
          <g class="build-bob">
            ${drawPig(302, 412, "bricks", { scale: 1.08 })}
          </g>
          ${flowers([[180, 492, "#e8637a"], [225, 502, "#f7c844"], [780, 494, "#fff"]])}
        </svg>
      `;
    },

    wolfStraw() {
      return `
        <svg viewBox="0 0 960 540" class="scene-svg" role="img" aria-label="The Big Bad Wolf huffing and puffing to blow down the First Little Pig's house of straw">
          ${backdrop("s5", "#7ea9c9", "#f4dfb8", { cloudTint: "#eef3f7" })}
          ${tree(870, 320, 0.95)}

          <!-- Big Bad Wolf Huffing & Puffing! -->
          ${drawWolf(215, 376, { scale: 1.08, puffed: true, cls: "wolf-puff" })}
          ${windGust(295, 295)}

          <!-- Straw House That Blows Apart! -->
          <g transform="translate(505 182)">
            <g class="blow-part blow-2">
              <rect x="34" y="102" width="212" height="156" rx="14" fill="url(#s5-strawpat)" stroke="#8c5f14" stroke-width="3" />
              <path d="M104 258 V170 Q134 148 164 170 V258 Z" fill="#a86d32" stroke="#5c3814" stroke-width="2.8" />
            </g>
            <g class="blow-part blow-1">
              <path d="M8 112 Q140 -12 272 112 Q210 124 140 120 Q70 124 8 112 Z" fill="url(#s5-straw)" stroke="#8c5f14" stroke-width="3" />
            </g>
            <!-- Flying Loose Straws -->
            <g class="blow-part blow-3">
              <line x1="18" y1="140" x2="72" y2="118" stroke="#f4ca52" stroke-width="5" stroke-linecap="round" />
              <line x1="210" y1="150" x2="262" y2="128" stroke="#e4b035" stroke-width="5" stroke-linecap="round" />
            </g>
          </g>

          <!-- First Pig Fleeing to His Brother's House! -->
          <g class="pig-flee">
            ${drawPig(695, 424, "straw", { scale: 0.95, scared: true })}
          </g>
        </svg>
      `;
    },

    wolfSticks() {
      return `
        <svg viewBox="0 0 960 540" class="scene-svg" role="img" aria-label="The Big Bad Wolf blowing down the Second Little Pig's house of sticks as both little pigs run away">
          ${backdrop("s6", "#6c93b5", "#e2d7be", { cloudTint: "#e3ebf2" })}
          ${tree(88, 310, 1.0, "#3f7038", "#2d5428")}
          ${tree(875, 315, 0.95, "#3f7038", "#2d5428")}

          <!-- Big Bad Wolf Huffing & Puffing! -->
          ${drawWolf(212, 376, { scale: 1.08, puffed: true, cls: "wolf-puff" })}
          ${windGust(295, 295)}

          <!-- Stick House That Scatters Into Flying Logs! -->
          <g transform="translate(500 180)">
            <g class="blow-part blow-2">
              <rect x="30" y="104" width="222" height="158" rx="6" fill="url(#s6-stickpat)" stroke="#4c2c12" stroke-width="3" />
              <rect x="108" y="164" width="60" height="98" rx="4" fill="#6b401e" stroke="#3c220d" stroke-width="2.8" />
            </g>
            <g class="blow-part blow-1">
              <polygon points="4,110 141,8 278,110" fill="url(#s6-wood)" stroke="#4c2c12" stroke-width="3" />
            </g>
            <g class="blow-part blow-3">
              <rect x="22" y="102" width="16" height="162" rx="6" fill="#7c4e28" stroke="#4c2c12" stroke-width="2.4" />
            </g>
            <g class="blow-part blow-4">
              <rect x="244" y="102" width="16" height="162" rx="6" fill="#7c4e28" stroke="#4c2c12" stroke-width="2.4" />
            </g>
          </g>

          <!-- Both Little Pigs Running to the Brick House! -->
          <g class="pig-flee">
            ${drawPig(682, 424, "straw", { scale: 0.9, scared: true })}
            ${drawPig(752, 430, "sticks", { scale: 0.94, scared: true })}
          </g>
        </svg>
      `;
    },

    wolfBricks() {
      return `
        <svg viewBox="0 0 960 540" class="scene-svg" role="img" aria-label="The Big Bad Wolf huffing and puffing with all his might, unable to blow down the sturdy brick house while all three pigs watch safely inside">
          ${backdrop("s7", "#5a7c9e", "#d6c8b4", { cloudTint: "#d7e1ea" })}
          ${tree(88, 315, 0.92)}
          ${tree(885, 315, 0.95)}

          <!-- Exhausted Wolf Puffing & Getting Dizzy! -->
          ${drawWolf(212, 376, { scale: 1.08, puffed: true, dizzy: true, cls: "wolf-puff" })}
          ${windGust(295, 295)}

          <!-- The Unshakeable Red Brick House! -->
          <g transform="translate(495 150)" class="brick-steady">
            <rect x="210" y="-12" width="44" height="118" fill="url(#s7-brickpat)" stroke="#5c2115" stroke-width="3" />
            <rect x="204" y="-18" width="56" height="12" rx="3" fill="#8c3220" stroke="#5c2115" stroke-width="2.4" />
            <circle cx="232" cy="-32" r="11" fill="#fff" opacity="0.7" class="anim-smoke" />
            <rect x="28" y="114" width="246" height="172" rx="4" fill="url(#s7-brickpat)" stroke="#5c2115" stroke-width="3.2" />
            <polygon points="6,120 151,14 296,120" fill="#526072" stroke="#2c3542" stroke-width="3.2" />
            <path d="M118 286 V186 Q151 162 184 186 V286 Z" fill="#6b3e1f" stroke="#361c0c" stroke-width="3" />
            <circle cx="172" cy="236" r="5" fill="#ffd447" />
            <!-- Glowing Windows with All Three Pigs Safe Inside! -->
            <rect x="44" y="168" width="56" height="54" rx="5" fill="#ffe794" stroke="#472816" stroke-width="3" />
            <circle cx="62" cy="202" r="11" fill="#f9bcc5" stroke="#3c2019" stroke-width="1.6" />
            <circle cx="84" cy="204" r="10.5" fill="#f9bcc5" stroke="#3c2019" stroke-width="1.6" />
            <rect x="202" y="168" width="56" height="54" rx="5" fill="#ffe794" stroke="#472816" stroke-width="3" />
            <circle cx="230" cy="202" r="12" fill="#f9bcc5" stroke="#3c2019" stroke-width="1.6" />
            <path d="M220 191 Q230 182 240 191" fill="#b83a24" />
            <!-- Window Frames -->
            <path d="M72 168 V222 M44 195 H100 M230 168 V222 M202 195 H258" stroke="#472816" stroke-width="2" opacity="0.7" />
          </g>
        </svg>
      `;
    },

    wolfChimney() {
      return `
        <svg viewBox="0 0 960 540" class="scene-svg" role="img" aria-label="The Big Bad Wolf trying to climb down the brick chimney above a bubbling pot of hot soup while the Three Little Pigs celebrate">
          ${backdrop("s8", "#5b79a8", "#f6c68b", { sun: [130, 128], cloudTint: "#ffe8cc", noPath: true })}
          ${tree(84, 330, 0.9)}
          ${tree(886, 330, 0.95)}

          <!-- Brick House Cutaway Interior + Tall Chimney -->
          <g transform="translate(260 156)">
            <!-- Tall Brick Chimney -->
            <rect x="316" y="-44" width="66" height="162" fill="url(#s8-brickpat)" stroke="#5c2115" stroke-width="3.2" />
            <rect x="308" y="-52" width="82" height="14" rx="3" fill="#8c3220" stroke="#5c2115" stroke-width="2.6" />

            <!-- Wolf Climbing Into the Chimney (Drops in, then shoots out!) -->
            <g class="wolf-chimney">
              ${drawWolf(348, -94, { scale: 0.72, flip: true })}
            </g>

            <!-- Steam & Splash Burst From Chimney Top -->
            <g class="splash-steam" transform="translate(349 -56)">
              <circle cx="-18" cy="-10" r="24" fill="#fff" opacity="0.92" />
              <circle cx="14" cy="-22" r="28" fill="#fff6de" opacity="0.92" />
              <circle cx="28" cy="-4" r="20" fill="#fff" opacity="0.9" />
              <text x="0" y="-46" text-anchor="middle" font-family="Fraunces, serif" font-weight="800" font-size="28" fill="#c94b34">SPLASH!</text>
            </g>

            <!-- Outer Brick Shell -->
            <rect x="18" y="102" width="404" height="222" rx="6" fill="url(#s8-brickpat)" stroke="#5c2115" stroke-width="3.5" />
            <!-- Roof -->
            <polygon points="-10,112 220,-6 450,112" fill="#526072" stroke="#2c3542" stroke-width="3.5" />

            <!-- Cozy Warm Interior Cutaway Room -->
            <rect x="40" y="124" width="360" height="182" rx="4" fill="#fff2d6" stroke="#6c4223" stroke-width="3" />
            <!-- Floorboards -->
            <rect x="40" y="272" width="360" height="34" fill="#c89660" stroke="#6c4223" stroke-width="2" />

            <!-- Brick Fireplace Hearth Underneath the Chimney -->
            <rect x="302" y="124" width="90" height="156" fill="#9c422e" stroke="#5c2115" stroke-width="2.6" />
            <path d="M314 280 V206 Q347 180 380 206 V280 Z" fill="#322321" />
            <!-- Cracking Fire Flames -->
            <path d="M324 276 Q334 242 346 266 Q356 236 370 276 Z" fill="#ff8a2b" />
            <path d="M332 276 Q346 250 362 276 Z" fill="#ffe169" />
            <!-- Big Black Bubbling Soup Cauldron! -->
            <ellipse cx="347" cy="242" rx="28" ry="20" fill="#2c2f36" stroke="#111" stroke-width="2.4" />
            <ellipse cx="347" cy="227" rx="24" ry="6" fill="#ffbd59" />
            <circle cx="338" cy="224" r="3.5" fill="#fff7dc" />
            <circle cx="352" cy="221" r="4" fill="#fff7dc" />
            <circle cx="346" cy="212" r="5" fill="#fff" opacity="0.7" class="anim-smoke" />

            <!-- All Three Little Pigs Cheering Safely Inside! -->
            <g class="cheer-pigs">
              ${drawPig(106, 252, "straw", { scale: 0.78 })}
              ${drawPig(178, 252, "sticks", { scale: 0.8 })}
              ${drawPig(250, 252, "bricks", { scale: 0.82 })}
            </g>
          </g>
        </svg>
      `;
    },
  };

  window.THREE_PIGS_ART = SCENES_ART;
})();
