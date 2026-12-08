// Haptic Wallpapers case-study visuals (.hk), used by initNewHome.js.
// Style: cream canvas, thick black outlines, flat orange / mustard / black fills,
// round nodes joined by bold lines (hand-drawn network look).

const S = (d, extra = "") => `<svg class="hk-i" viewBox="0 0 48 48" aria-hidden="true" ${extra}>${d}</svg>`;
const ICON = {
  eye: S('<path d="M4 24c6-10 13-15 20-15s14 5 20 15c-6 10-13 15-20 15S10 34 4 24z"/><circle cx="24" cy="24" r="6" class="f"/>'),
  ear: S('<path d="M15 19a10 10 0 1 1 19 5c-3 4-6 5-6 10a6 6 0 0 1-11 2"/><path d="M21 21a4 4 0 0 1 7 1"/>'),
  hand: S('<path d="M17 27V13a3 3 0 0 1 6 0v11M23 23V10a3 3 0 0 1 6 0v13M29 23V13a3 3 0 0 1 6 0v12M35 25v-5a3 3 0 0 1 6 0v9c0 8-6 14-13 14h-2c-5 0-8-3-11-8l-5-8a3 3 0 0 1 5-3l4 5"/>'),
  phone: S('<rect x="14" y="4" width="20" height="40" rx="5"/><path d="M21 38h6"/>'),
  motor: S('<circle cx="24" cy="24" r="11"/><circle cx="24" cy="24" r="3.5" class="f"/><path d="M6 17c-2 4-2 10 0 14M42 17c2 4 2 10 0 14M2 13c-3 7-3 15 0 22M46 13c3 7 3 15 0 22"/>'),
  water: S('<path d="M5 17c4-4 8-4 12 0s8 4 12 0 8-4 12 0M5 26c4-4 8-4 12 0s8 4 12 0 8-4 12 0M5 35c4-4 8-4 12 0s8 4 12 0 8-4 12 0"/>'),
  sand: S('<path d="M5 34c8-8 14-10 19-10s12 3 19 10"/><g class="f"><circle cx="14" cy="20" r="1.8"/><circle cx="22" cy="14" r="1.8"/><circle cx="31" cy="19" r="1.8"/><circle cx="18" cy="27" r="1.6"/><circle cx="28" cy="28" r="1.6"/><circle cx="37" cy="27" r="1.6"/><circle cx="11" cy="38" r="1.6"/><circle cx="24" cy="38" r="1.6"/><circle cx="36" cy="39" r="1.6"/></g>'),
  concrete: S('<rect x="7" y="11" width="34" height="27" rx="2"/><path d="M21 11l3 8-5 5 6 6-2 8"/><g class="f"><circle cx="13" cy="18" r="1.3"/><circle cx="33" cy="17" r="1.3"/><circle cx="35" cy="31" r="1.3"/><circle cx="13" cy="31" r="1.3"/></g>'),
  grass: S('<path d="M7 41c2-10 0-18-3-24M15 41c0-12 3-20 7-26M23 41c1-10 6-16 12-20M31 41c0-8-2-14-5-18M39 41c1-6 3-11 6-13M4 41h40"/>'),
  slime: S('<path d="M9 34c-2-10 4-20 15-20s16 8 14 18c-1 6-4 4-6 8s-6 4-8 0-4-2-8-1-6-1-7-5z"/><path d="M17 22c1-2 3-3 5-3"/>'),
  fur: S('<path d="M5 33c3-7 5-7 7 0s4 7 7 0 4-7 7 0 4 7 7 0 4-7 7 0 3 7 4 0"/><path d="M9 25l-2-6M16 24l0-7M23 24l2-7M30 24l2-6M37 25l3-6"/>'),
  mat: S('<rect x="5" y="31" width="38" height="8" rx="2"/><path d="M8 31l3-9 3 9 3-9 3 9 3-9 3 9 3-9 3 9 3-9 3 9 3-9 3 9"/>'),
  bolt: S('<path d="M27 4 11 27h11l-3 17 18-25H25z"/>'),
  timer: S('<circle cx="24" cy="27" r="16"/><path d="M24 27V17M19 5h10M24 5v6"/>'),
  memory: S('<path d="M12 33a11 11 0 1 1 22-3h3a7 7 0 0 1 0 14H13a7 7 0 0 1-1-11z"/><circle cx="9" cy="16" r="3"/><circle cx="5" cy="9" r="2"/>'),
  heart: S('<path d="M24 41S7 31 7 19a8.5 8.5 0 0 1 17-3 8.5 8.5 0 0 1 17 3c0 12-17 22-17 22z"/>'),
  link: S('<path d="M20 28l8-8"/><path d="M17 23l-5 5a7 7 0 0 0 10 10l5-5M31 25l5-5a7 7 0 0 0-10-10l-5 5"/>'),
  map: S('<path d="M5 12l12-5 14 5 12-5v29l-12 5-14-5-12 5z"/><path d="M17 7v29M31 12v29"/>'),
  calm: S('<circle cx="24" cy="24" r="18"/><path d="M14 22c3-3 6-3 9 0s7 3 10 0M14 30c3-3 6-3 9 0s7 3 10 0"/>'),
  finger: S('<path d="M20 26V9a3.5 3.5 0 0 1 7 0v13l9 2a5 5 0 0 1 4 6l-2 8a7 7 0 0 1-7 6h-6a7 7 0 0 1-6-3l-6-9a3 3 0 0 1 5-3z"/><path d="M14 9a10 10 0 0 1 19 0" class="thin"/>'),
  ripple: S('<circle cx="24" cy="24" r="4" class="f"/><circle cx="24" cy="24" r="11"/><circle cx="24" cy="24" r="18" class="thin"/>'),
  swatch: S('<rect x="6" y="6" width="16" height="16" rx="4"/><rect x="26" y="6" width="16" height="16" rx="4" class="f"/><rect x="6" y="26" width="16" height="16" rx="4" class="f"/><rect x="26" y="26" width="16" height="16" rx="4"/>'),
  arrow: '<svg class="hk-arr" viewBox="0 0 60 20" aria-hidden="true"><path d="M3 10h50M44 3l9 7-9 7"/></svg>',
};

// a little round face, like the reference characters
const face = (hair, fill) => `<svg class="hk-face" viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="27" class="bg" style="fill:${fill}"/>${hair}<circle cx="24" cy="31" r="2" class="f"/><circle cx="36" cy="31" r="2" class="f"/><path d="M29 34c-3 1-4 3-2 4"/><path d="M22 41c4 4 12 4 16 0"/></svg>`;
const HAIR = [
  '<path d="M10 26c2-12 10-17 20-17s18 5 20 17c-6-5-14-6-20-6s-14 1-20 6z" class="f"/>',
  '<path d="M9 30c0-14 9-22 21-22s21 8 21 22c-3-8-8-12-12-12l-9 6-9-6c-4 0-9 4-12 12z" class="f"/>',
  '<path d="M12 22c4-9 11-13 18-13 9 0 16 5 18 14-8-3-12-8-15-8-4 4-12 7-21 7z" class="f"/>',
  '<path d="M8 24a22 22 0 0 1 44 0H8z" class="f"/><path d="M8 24h44"/>',
];

// vibration "waveform" paths in a 300×60 box (drawn twice for a seamless scroll)
const wave = (kind) => {
  let d = "M0 30";
  for (let x = 0; x <= 600; x += 2) {
    let y = 30;
    if (kind === "concrete") y = 30 + (x % 16 < 8 ? -1 : 1) * (14 + ((x * 7) % 11));
    else if (kind === "water") y = 30 + Math.sin(x / 24) * 12;
    else if (kind === "sand") y = 30 + Math.sin(x * 1.7) * 4 + Math.sin(x / 5) * 3;
    else if (kind === "grass") y = 30 + Math.sin(x / 9) * (x % 75 < 38 ? 12 : 3);
    d += ` L${x} ${y.toFixed(1)}`;
  }
  return `<svg class="hk-wave hk-wave--${kind}" viewBox="0 0 300 60" preserveAspectRatio="none" aria-hidden="true"><path d="${d}"/></svg>`;
};

const TEX = {
  water: { name: "Water", fill: "yl", designed: "Soft vibrations in calm, steady intervals", feels: "Gentle and soothing, like water rippling", vib: [30, 70, 30, 70, 30, 70, 30], lvl: 2 },
  concrete: { name: "Concrete", fill: "or", designed: "A strong, sharp vibration with the sound of concrete", feels: "Hard and rough, like actually touching concrete", vib: [70], lvl: 5 },
  sand: { name: "Sand", fill: "cr", designed: "Fine, rapid pulses", feels: "Grainy, shifting under your finger", vib: [8, 14, 8, 14, 8, 14, 8, 14, 8], lvl: 1 },
  grass: { name: "Grass", fill: "bk", designed: "Light pulses that rise and fade", feels: "Grass brushing past your fingertip", vib: [20, 40, 14, 60, 10], lvl: 3 },
};

const TRY_TEX = ["water", "concrete"];

const CURVE = "M70 130 C90 100 105 62 125 62 C150 62 190 110 230 130 C280 160 330 198 380 205 C410 209 430 209 450 205 C480 196 495 150 520 140 C545 132 565 131 580 130";


// ---------- Process: a little character walks a winding path of checkpoints ----------
const JR_PATH = {
  desk: { w: 1000, h: 380, d: "M40 100C150 24 250 172 380 100S600 24 720 100S850 150 900 168C990 200 975 282 890 284C790 286 720 226 600 270S380 340 270 274S90 226 50 296" },
  phone: { w: 360, h: 820, d: "M180 24C330 70 330 150 180 200S30 330 180 390S330 520 180 580S30 700 180 760L180 800" },
};
const LIFT = 20; // character stands just above the line, on top of each checkpoint
const JR_AT = [0.03, 0.16, 0.29, 0.42, 0.56, 0.69, 0.83, 0.97];
const MINIWAVE = (k) => wave(k).replace('class="hk-wave', 'class="hk-wave hk-wave--mini');
const JOURNEY_STEPS = [
  { ic: "phone", f: "yl", t: "Interviews", d: "I interviewed 6 people about the haptics they already live with.",
    x: `<div class="hk-jx-faces">${["#DCE8FB", "#FDE3CC", "#EAE0FD", "#D9F1E1", "#FDE3CC", "#DCE8FB"].map((c, i) => face(HAIR[i % 4], c)).join("")}</div>` },
  { ic: "memory", f: "bk", t: "Insights", d: "Haptics felt functional, fleeting and sometimes irritating. The only joy was in games.",
    x: `<div class="hk-jx-tags"><span>Functional</span><span>Fleeting</span><span>Sometimes irritating</span><span class="alt">Joy only in games: Fruit Ninja · Asphalt 8 · Crossy Road</span></div>` },
  { ic: "finger", f: "or", t: "Typing study", d: "Over 4 minutes of typing, feelings about keyboard haptics lifted briefly, then drifted steadily negative. That low became my target.",
    x: `<svg class="hk-jx-curve" viewBox="40 30 560 200" aria-hidden="true"><path class="n" d="M60 130H580"/><path class="t" d="M360 222H460"/><path class="c" d="${CURVE}"/><circle cx="410" cy="208" r="8"/></svg>` },
  { ic: "hand", f: "cr", t: "The texture lab", d: "With Dr. Dinesh Chhabra, Dept. of Psychology, University of Delhi, I ran a blindfolded experiment: what emotions do different textures make people feel?",
    x: `<img class="hk-jx-photo" src="/experiment-lab-photos.png" alt="Blindfolded participants touching textures in the lab" loading="lazy">` },
  { ic: "water", f: "yl", t: "Findings", d: "Touch carries emotion, and some of it lingers.",
    x: `<ul class="hk-jx-list"><li class="b">Water soothed everyone</li><li class="o">Sharp textures distressed almost everyone</li><li class="p">Discomfort lingered 2–3 minutes</li></ul>` },
  { ic: "map", f: "bk", t: "Design principles", d: "I translated every finding into a principle a vibration motor can follow.",
    x: `<div class="hk-jx-tags"><span>Ramp up gradually</span><span>Soothing textures</span><span>Let it linger</span><span>Non-intrusive</span><span>Customisable</span><span>Gamified</span><span>Purpose-specific</span></div>` },
  { ic: "motor", f: "or", t: "Working model", d: "Concrete and water on the same motor: proof it runs on the hardware phones already have.",
    x: `<div class="hk-jx-waves"><span><small>Concrete</small>${MINIWAVE("concrete")}</span><span><small>Water</small>${MINIWAVE("water")}</span></div>` },
  { ic: "ripple", f: "cr", t: "Haptic Wallpapers", d: "The concept: phone backgrounds you can feel.",
    x: `<div class="hk-jx-tags"><span>Water</span><span>Sand</span><span>Concrete</span><span>Grass</span></div>` },
];
const CHARACTER = `
  <g class="hk-ch"><g class="hk-ch-f"><g class="hk-ch-bob">
    <ellipse class="sh" cx="0" cy="1" rx="13" ry="3.2"/>
    <path class="lg l1" d="M-4 -17L-6 0"/><path class="lg l2" d="M4 -17L6 0"/>
    <path class="arm a1" d="M-8 -31L-15 -21"/><path class="arm a2" d="M8 -31L15 -21"/>
    <rect class="bd" x="-10" y="-36" width="20" height="21" rx="8"/>
    <circle class="hd" cx="0" cy="-49" r="13"/>
    <path class="hr" d="M-13 -50C-13 -62 12 -65 13 -50C7 -55 -3 -56 -13 -50Z"/>
    <circle class="ey" cx="5" cy="-49" r="1.7"/><circle class="ey" cx="-3" cy="-49" r="1.7"/>
    <path class="mo" d="M-2 -42C1 -39 5 -39 8 -42"/>
  </g></g></g>`;

export const HAPTIC_VIZ = {
  h_process: `
    <figure class="hk hk-proc" data-hk-in>
      <figcaption class="hk-k">How I worked · a double diamond</figcaption>
      <div class="hk-canvas">
        <svg class="hk-dd" viewBox="0 0 640 170" aria-hidden="true">
          <path class="hk-dd-a" d="M20 85 L165 15 L310 85 L165 155 Z"/>
          <path class="hk-dd-b" d="M330 85 L475 15 L620 85 L475 155 Z"/>
          <path class="hk-dd-mid" d="M310 85H330"/>
          <path class="hk-dd-run" d="M20 85 L165 15 L310 85 L330 85 L475 15 L620 85 L475 155 L330 85 L310 85 L165 155 Z"/>
        </svg>
        <div class="hk-dd-labels">
          ${[["Discover", "6 interviews and a 4-minute typing study"], ["Define", "Touch is reduced to a buzz: how might we fix it?"], ["Develop", "A blindfolded texture lab, turned into design principles"], ["Deliver", "Haptic Wallpapers and a working model"]].map(([t, d], i) => `<div style="--i:${i}"><b>${t}</b><span>${d}</span></div>`).join("")}
        </div>
      </div>
    </figure>`,

  h_proof: `
    <figure class="hk hk-proof" data-hk-proof>
      <figcaption class="hk-k">One motor, two textures · tap a card to play it</figcaption>
      <div class="hk-canvas">
        <div class="hk-proof-grid">
          ${["concrete", "water"].map((k) => `
          <button type="button" class="hk-card hk-tex hk-${TEX[k].fill}" data-tex="${k}">
            <span class="hk-node hk-node--sm">${ICON[k]}</span>
            <b class="hk-tex-name">${TEX[k].name}</b>
            <span class="hk-wavebox">${wave(k)}</span>
            <span class="hk-row"><small>What I designed</small>${TEX[k].designed}</span>
            <span class="hk-row"><small>How it feels</small>${TEX[k].feels}</span>
          </button>`).join(`<div class="hk-motor"><span class="hk-node hk-node--bk">${ICON.motor}</span><b>Same motor</b><svg class="hk-motor-l" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true"><path d="M0 5h100"/></svg></div>`)}
        </div>
        <p class="hk-callout"><b>The difference between textures is mostly intensity and rhythm.</b> So it runs on the hardware phones already have.</p>
      </div>
    </figure>`,

  h_senses: `
    <figure class="hk hk-senses" data-hk-in>
      <figcaption class="hk-k">Our senses on a phone today</figcaption>
      <div class="hk-canvas">
        <div class="hk-sense-row">
          <svg class="hk-sense-l" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true"><path d="M5 5h90"/></svg>
          <div class="hk-sense"><span class="hk-node hk-node--xl hk-or">${ICON.eye}</span><b>Sight</b><span>Stunning visuals</span></div>
          <div class="hk-sense"><span class="hk-node hk-node--lg hk-yl">${ICON.ear}</span><b>Sound</b><span>Rich audio</span></div>
          <div class="hk-sense hk-sense--touch"><span class="hk-node hk-node--sm hk-cr">${ICON.hand}<i class="hk-bzz">bzz</i></span><b>Touch</b><span>Still just a buzz</span></div>
        </div>
        <div class="hk-card hk-bk hk-hmw"><small>How might we</small><p>enhance haptic feedback in standard devices to create joyful, real-life, user-friendly experiences?</p></div>
      </div>
    </figure>`,

  h_voices: `
    <figure class="hk hk-voices" data-hk-in>
      <figcaption class="hk-k">What 6 people told me about phone haptics</figcaption>
      <div class="hk-canvas">
        <div class="hk-net">
          <svg class="hk-net-l" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path d="M50 50L5 8M50 50L65 6M50 50L7 88M50 50L65 90M50 50L50 8M50 50L96 50M50 50L4 52"/>
          </svg>
          <div class="hk-net-hub"><span class="hk-node hk-node--bk"><b>6</b></span><small>people</small></div>
          ${[["It is not something that sparks joy. It’s just functional.", 0, "#DCE8FB"], ["Haptics makes me feel anxious on some occasions because of the sudden buzz.", 1, "#FDE3CC"], ["I don’t like the keyboard haptics. It slows down my texting.", 2, "#EAE0FD"], ["I play Fruit Ninja, and that’s the only place I’ve found haptics enjoyable.", 3, "#D9F1E1"]].map(([q, i, c]) => `
          <div class="hk-q hk-q${i}" style="--i:${i}">${face(HAIR[i], c)}<p>“${q}”</p></div>`).join("")}
          <span class="hk-dot hk-dot1">${ICON.phone}</span><span class="hk-dot hk-dot2">${ICON.hand}</span><span class="hk-dot hk-dot3">${ICON.ear}</span>
        </div>
      </div>
    </figure>`,

  h_journey: `
    <figure class="hk hk-jr" data-hk-journey>
      <figcaption class="hk-k">My process · tap a checkpoint, or anywhere on the path</figcaption>
      <div class="hk-jr-map">
        <svg class="hk-jr-svg" viewBox="0 0 1000 380" aria-hidden="true">
          <path class="hk-jr-base" d="${JR_PATH.desk.d}"/>
          <path class="hk-jr-prog" d="${JR_PATH.desk.d}"/>
          <path class="hk-jr-hit" d="${JR_PATH.desk.d}"/>
          ${CHARACTER}
        </svg>
        ${JOURNEY_STEPS.map((j, i) => `<button type="button" class="hk-cp" data-i="${i}" aria-label="Checkpoint ${i + 1}: ${j.t}"><span class="hk-node hk-node--sm hk-${j.f}">${ICON[j.ic]}</span><span class="hk-cp-t">${i + 1} · ${j.t}</span></button>`).join("")}
      </div>
      <div class="hk-card hk-jr-card" aria-live="polite">
        <div class="hk-jr-top"><small class="hk-jr-n"></small>
          <span class="hk-jr-nav"><button type="button" class="hk-jr-prev" aria-label="Previous checkpoint">←</button><button type="button" class="hk-jr-next" aria-label="Next checkpoint">→</button></span>
        </div>
        <b class="hk-jr-t"></b><p class="hk-jr-d"></p><div class="hk-jr-x"></div>
      </div>
    </figure>`,

  h_interviews: `
    <figure class="hk hk-voices hk-ivw" data-hk-in>
      <figcaption class="hk-k">6 interviews, 4 insights</figcaption>
      <div class="hk-canvas">
        <div class="hk-net">
          <svg class="hk-net-l" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path d="M50 50L14 16M50 50L86 16M50 50L14 84M50 50L86 84M50 50L50 6M50 50L97 50M50 50L3 50"/>
          </svg>
          <div class="hk-net-hub"><span class="hk-node hk-node--bk"><b>6</b></span><small>people</small></div>
          ${[["Functional, not joyful", "It is not something that sparks joy. It’s just functional.", "#DCE8FB"],
             ["Sudden buzzes cause anxiety", "Haptics makes me feel anxious on some occasions because of the sudden buzz.", "#FDE3CC"],
             ["It slows me down", "I don’t like the keyboard haptics. It slows down my texting.", "#EAE0FD"],
             ["Joy only in games", "I play Fruit Ninja, and that’s the only place I’ve found haptics enjoyable.", "#D9F1E1", '<span class="hk-games"><span>Fruit Ninja</span><span>Asphalt 8</span><span>Crossy Road</span></span>']].map(([t, q, c, x = ""], i) => `
          <div class="hk-q hk-q${i}" style="--i:${i}">${face(HAIR[i], c)}<div><span class="hk-ins-t">${t}</span><p>“${q}”</p>${x}</div></div>`).join("")}
          <span class="hk-dot hk-dot1">${ICON.phone}</span><span class="hk-dot hk-dot2">${ICON.hand}</span><span class="hk-dot hk-dot3">${ICON.ear}</span>
        </div>
      </div>
    </figure>`,

  h_curve: `
    <figure class="hk hk-curve" data-hk-in>
      <figcaption class="hk-k">How keyboard haptics felt over a 4-minute typing session</figcaption>
      <div class="hk-canvas">
        <svg class="hk-chart" viewBox="0 0 600 250" aria-label="Sentiment started neutral, lifted briefly, then drifted steadily negative">
          <g class="hk-grid">${[0, 1, 2, 3].map((i) => `<text x="${125 + i * 130}" y="22">Phase ${i + 1}</text><path d="M${60 + i * 130} 34V226"/>`).join("")}<path d="M580 34V226"/></g>
          <path class="hk-neutral" d="M60 130H580"/>
          <text class="hk-y" x="0" y="66">Positive</text><text class="hk-y" x="0" y="134">Neutral</text><text class="hk-y" x="0" y="212">Negative</text>
          <path class="hk-target" d="M360 222H460"/>
          <path class="hk-line" d="${CURVE}" pathLength="1"/>
          <g class="hk-ann hk-ann1"><circle cx="125" cy="62" r="7"/><text x="140" y="56">a brief lift</text></g>
          <g class="hk-ann hk-ann2"><circle cx="300" cy="172" r="7"/><text x="235" y="192">steady drift</text></g>
          <g class="hk-ann hk-ann3"><circle cx="410" cy="208" r="9" class="big"/><text x="372" y="244">my target</text></g>
        </svg>
      </div>
    </figure>`,

  h_setup: `
    <figure class="hk hk-setup" data-hk-in>
      <figcaption class="hk-k">The lab: blindfolded, with noise-cancelling headphones, touch was the only input</figcaption>
      <div class="hk-labgrid">
        ${[["lab-1", "The textures", "Water, slime, grass, fur and an acupressure mat laid out on the table"], ["lab-2", "Eye mask on", "A blindfolded participant reaching for a texture"], ["lab-3", "Touch only", "A blindfolded participant touching the grass"], ["lab-4", "Watching reactions", "Observers noting a participant's expressions and behaviour"]].map(([f, t, alt], i) => `
        <figure class="hk-lab" style="--i:${i}"><img src="/images/haptic-cs/${f}.jpg" alt="${alt}" loading="lazy"><figcaption><span class="hk-node hk-node--xs hk-${["yl", "or", "cr", "bk"][i]}"><b>${i + 1}</b></span>${t}</figcaption></figure>`).join("")}
      </div>
    </figure>`,

  h_findings: `
    <figure class="hk hk-find" data-hk-in>
      <figcaption class="hk-k">What I found</figcaption>
      <div class="hk-find-grid">
        ${[["water", "yl", "Water soothed everyone", "Every participant found it calming."],
           ["mat", "or", "Sharp textures distressed almost everyone", "The acupressure mat brought out negative emotions in nearly every participant."],
           ["bolt", "cr", "Sudden contact made it worse", "Touching a sharp texture abruptly caused anxiety."],
           ["timer", "bk", "Feelings lingered", "Discomfort lasted 2–3 minutes after people stopped touching the mat.", '<span class="hk-linger"><i></i></span>'],
           ["memory", "cr", "Memory matters", "Past experiences with a texture shaped how people reacted to it."]].map(([ic, f, t, d, x = ""], i) => `
        <div class="hk-card hk-${f}" style="--i:${i}"><span class="hk-node hk-node--sm hk-cr">${ICON[ic]}</span><b>${t}</b><p>${d}</p>${x}</div>`).join("")}
      </div>
    </figure>`,

  h_principles: `
    <figure class="hk hk-prin" data-hk-in>
      <figcaption class="hk-k">From the lab to the vibration motor</figcaption>
      <div class="hk-canvas">
        <div class="hk-tangle">
          <svg class="hk-tangle-l" viewBox="0 0 600 300" aria-hidden="true"><path pathLength="1" d="M300 0C300 26 318 38 302 58C270 98 196 80 204 132C212 186 334 178 364 132C392 88 334 56 292 90C244 130 282 196 336 194C392 192 420 148 388 106C356 64 248 104 258 160C268 214 352 210 346 238C340 262 302 262 300 300"/></svg>
          ${[["water", "yl", 31, 26], ["mat", "or", 68, 30], ["bolt", "bk", 24, 60], ["timer", "cr", 72, 66], ["memory", "yl", 40, 84], ["phone", "or", 60, 86]].map(([ic, f, x, y], i) => `<span class="hk-node hk-node--sm hk-${f}" style="left:${x}%;top:${y}%;--i:${i}">${ICON[ic]}</span>`).join("")}
          <span class="hk-tag" style="left:78%;top:14%">Lab findings</span><span class="hk-tag" style="left:14%;top:40%">Feelings</span>
        </div>
        <div class="hk-prin-list">
          <div class="hk-prin-head" aria-hidden="true"><span>What the lab showed</span><span></span><span>Design principle</span></div>
          ${[["Sudden, sharp contact caused anxiety", "Ramp intensity up gradually, never a jolt"],
             ["Water calmed everyone; sharp textures distressed", "Use soothing, texture-based haptics"],
             ["Feelings lingered after touch ended", "Let feedback persist for a few moments"],
             ["Sudden buzzes made people anxious", "Keep feedback non-intrusive and comfortable"],
             ["Reactions depended on personal experience", "Let people customise their haptics"],
             ["Games were the only place haptics felt joyful", "Gamify haptic feedback"],
             ["One buzz is used for everything", "Design different haptics for different purposes"]].map(([a, b], i) => `
          <div class="hk-prow" style="--i:${i}"><p>${a}</p>${ICON.arrow}<b class="hk-${["or", "yl", "bk", "cr"][i % 4]}">${b}</b></div>`).join("")}
        </div>
      </div>
    </figure>`,

  h_how: `
    <figure class="hk hk-how" data-hk-in>
      <figcaption class="hk-k">How it works · it lives in iPhone Settings, next to your wallpaper</figcaption>
      <div class="hk-canvas hk-how-grid">
        <div class="hk-steps">
          <svg class="hk-steps-l" viewBox="0 0 10 100" preserveAspectRatio="none" aria-hidden="true"><path d="M5 4V96"/></svg>
          ${[["swatch", "yl", "Choose a texture", "Water, sand, concrete or grass"], ["finger", "or", "Touch your screen", "Tap or swipe the wallpaper"], ["ripple", "bk", "Feel it respond", "Visuals, vibration and sound move together"]].map(([ic, f, t, d], i) => `
          <div class="hk-step" style="--i:${i}"><span class="hk-node hk-${f}">${ICON[ic]}</span><div><small>Step ${i + 1}</small><b>${t}</b><span>${d}</span></div></div>`).join("")}
        </div>
        <div class="hk-phone">
          <video src="/images/haptic-cs/wallpaper-flow.mp4" poster="/images/haptic-cs/wallpaper-flow-poster.jpg" muted playsinline loop preload="metadata" aria-label="Prototype: Settings, Wallpaper, choosing the Water haptic wallpaper, then the water wallpaper on the home screen"></video>
          <div class="hk-touch" aria-hidden="true">
            <svg class="hk-swipe" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M30 69 C45 66 58 74 72 77"/></svg>
            <i class="hk-rip r1"></i><i class="hk-rip r2"></i><i class="hk-rip r3"></i>
            <span class="hk-fing"><svg viewBox="0 0 48 48"><path d="M20 26V9a3.5 3.5 0 0 1 7 0v13l9 2a5 5 0 0 1 4 6l-2 8a7 7 0 0 1-7 6h-6a7 7 0 0 1-6-3l-6-9a3 3 0 0 1 5-3z"/></svg><em class="hk-feel">~</em></span>
          </div>
        </div>
      </div>
    </figure>`,

  h_try: `
    <figure class="hk hk-try" data-hk-try>
      <figcaption class="hk-k">Try it · pick water or concrete, then tap or swipe the screen</figcaption>
      <div class="hk-canvas hk-try-grid">
        <div class="hk-tphone" data-tex="water">
          <div class="hk-tscreen" role="application" aria-label="Haptic wallpaper demo: tap or swipe">
            ${TRY_TEX.map((k) => `<div class="hk-wall hk-wall--${k}"></div>`).join("")}
            <span class="hk-thint">tap or swipe</span>
          </div>
        </div>
        <div class="hk-tside">
          <div class="hk-tpick" role="radiogroup" aria-label="Texture">
            ${TRY_TEX.map((k, i) => `<button type="button" role="radio" aria-checked="${i === 0}" class="hk-tbtn${i === 0 ? " on" : ""}" data-tex="${k}"><span class="hk-node hk-node--xs hk-${TEX[k].fill}">${ICON[k]}</span>${TEX[k].name}</button>`).join("")}
          </div>
          <div class="hk-card hk-tinfo">
            <small>Intensity</small><div class="hk-meter">${[1, 2, 3, 4, 5].map((n) => `<i data-n="${n}"></i>`).join("")}</div>
            <span class="hk-wavebox hk-wavebox--try">${wave("water")}</span>
            <small>What I designed</small><p class="hk-td"></p>
            <small>How it feels</small><p class="hk-tf"></p>
          </div>
          <p class="hk-tnote">Turn your sound on. Each touch plays the texture’s sound, and on phones that support it (most Android phones) you’ll feel the vibration too.</p>
        </div>
      </div>
    </figure>`,

  h_thanks: `
    <figure class="hk hk-thx" data-hk-in>
      <div class="hk-thx-row">
        <svg class="hk-thx-l" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true"><path d="M10 5H90"/></svg>
        <div class="hk-thx-i" style="--i:0"><span class="hk-thx-ph"><img src="/dr-dinesh-chhabra.png" alt="Prof. Dinesh Chhabra" loading="lazy"></span><b>Prof. Dinesh Chhabra</b><small>Dept. of Psychology</small></div>
        <div class="hk-thx-i" style="--i:1"><span class="hk-thx-ph hk-thx-mid"><span class="hk-thx-faces">${face(HAIR[0], "#DCE8FB")}${face(HAIR[1], "#FDE3CC")}${face(HAIR[2], "#D9F1E1")}</span><span class="hk-node hk-node--xs hk-or">${ICON.heart}</span></span><b>My friends and participants</b><small>who touched every texture</small></div>
        <div class="hk-thx-i" style="--i:2"><span class="hk-thx-ph"><img src="/du-faculty-of-arts.png" alt="Faculty of Arts, University of Delhi" loading="lazy"></span><b>Faculty of Arts</b><small>University of Delhi</small></div>
      </div>
    </figure>`,
  h_impact: `
    <figure class="hk hk-impact" data-hk-in>
      <figcaption class="hk-k">What it leaves behind</figcaption>
      <div class="hk-imp-grid">
        ${[["heart", "or", "Touch that calms", "Feedback that calms and delights, not just interrupts."], ["link", "yl", "Deeper connection", "Devices that respond the way the real world does."], ["map", "cr", "A reusable map", "A texture-emotion map any haptics team can design from."], ["calm", "bk", "Sensory support", "Calm, predictable textures could support autistic and sensory-sensitive people."]].map(([ic, f, t, d], i) => `
        <div class="hk-card hk-imp" style="--i:${i}"><span class="hk-node hk-${f}">${ICON[ic]}</span><b>${t}</b><p>${d}</p></div>`).join("")}
      </div>
      <div class="hk-canvas hk-next">
        <small class="hk-next-k">What’s next</small>
        <div class="hk-next-row">
          <svg class="hk-next-l" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true"><path d="M8 5h84"/></svg>
          ${["Validate the texture-emotion map at a larger scale", "Test the illusion on production phone hardware", "Build a working mobile prototype"].map((t, i) => `<div class="hk-nx" style="--i:${i}"><span class="hk-node hk-node--sm hk-${["yl", "or", "bk"][i]}"><b>${i + 1}</b></span><p>${t}</p></div>`).join("")}
        </div>
      </div>
    </figure>`,
};

/* ---------- behaviour ---------- */
const RM = () => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
const onView = (el, fn, threshold = 0.25) => {
  if (!("IntersectionObserver" in window)) { fn(); return; }
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { fn(); io.disconnect(); } }), { threshold });
  io.observe(el);
};
const buzz = (p) => { try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) { /* not supported */ } };

export function initHapticViz(scope) {
  // simple reveal-on-scroll
  scope.querySelectorAll("[data-hk-in]").forEach((fig) => { fig.classList.add("pre"); onView(fig, () => fig.classList.add("in")); });

  // proof: tap a texture card to "play" it
  scope.querySelectorAll("[data-hk-proof]").forEach((fig) => {
    fig.classList.add("pre"); onView(fig, () => fig.classList.add("in"));
    const cards = [...fig.querySelectorAll(".hk-tex")];
    const play = (c) => {
      cards.forEach((x) => x.classList.toggle("play", x === c));
      buzz(TEX[c.dataset.tex].vib);
      clearTimeout(c._t); c._t = setTimeout(() => c.classList.remove("play"), 2600);
    };
    cards.forEach((c) => c.addEventListener("click", () => play(c)));
  });

  // setup: a "touch" pulse visits each texture in turn
  scope.querySelectorAll("[data-hk-setup]").forEach((fig) => {
    const tx = [...fig.querySelectorAll(".hk-tx")], ln = [...fig.querySelectorAll(".hk-orbit-l path")];
    let i = -1, t = 0;
    const step = () => { i = (i + 1) % tx.length; tx.forEach((n, j) => n.classList.toggle("on", j === i)); ln.forEach((l, j) => l.classList.toggle("on", j === i)); };
    tx.forEach((n, j) => n.addEventListener("click", () => { clearInterval(t); i = j - 1; step(); t = setInterval(step, 1500); }));
    if (RM()) return;
    onView(fig, () => { step(); t = setInterval(step, 1500); });
  });

  // process journey: walk the character between checkpoints
  scope.querySelectorAll("[data-hk-journey]").forEach((fig) => {
    const map = fig.querySelector(".hk-jr-map"), svg = fig.querySelector(".hk-jr-svg");
    const base = fig.querySelector(".hk-jr-base"), prog = fig.querySelector(".hk-jr-prog"), hit = fig.querySelector(".hk-jr-hit");
    const ch = fig.querySelector(".hk-ch"), flip = fig.querySelector(".hk-ch-f"), cps = [...fig.querySelectorAll(".hk-cp")];
    const nEl = fig.querySelector(".hk-jr-n"), tEl = fig.querySelector(".hk-jr-t"), dEl = fig.querySelector(".hk-jr-d"), xEl = fig.querySelector(".hk-jr-x");
    let L = 1, at = [], cur = 0, raf = 0, active = 0, P = JR_PATH.desk, autoT = 0, idleT = 0, auto = false, visible = false;
    const draw = () => {
      prog.style.strokeDashoffset = L - cur;
      const p = base.getPointAtLength(cur);
      ch.setAttribute("transform", `translate(${p.x.toFixed(1)} ${(p.y - LIFT).toFixed(1)})`);
      cps.forEach((c, i) => c.classList.toggle("done", at[i] <= cur + 1));
    };
    const layout = () => {
      const ratio = L ? cur / L : 0;
      P = matchMedia("(max-width:760px)").matches ? JR_PATH.phone : JR_PATH.desk;
      svg.setAttribute("viewBox", `0 0 ${P.w} ${P.h}`);
      map.style.aspectRatio = `${P.w} / ${P.h}`;
      [base, prog, hit].forEach((el) => el.setAttribute("d", P.d));
      L = base.getTotalLength(); prog.style.strokeDasharray = L;
      at = JR_AT.map((f) => f * L);
      cps.forEach((c, i) => {
        const p = base.getPointAtLength(at[i]);
        c.style.left = (p.x / P.w) * 100 + "%"; c.style.top = (p.y / P.h) * 100 + "%";
        c.classList.toggle("lab-l", P === JR_PATH.phone && p.x > P.w / 2);
      });
      cur = ratio * L || at[0]; draw();
    };
    const show = (i) => {
      active = i; const j = JOURNEY_STEPS[i];
      cps.forEach((c, k) => c.classList.toggle("on", k === i));
      nEl.textContent = `Checkpoint ${i + 1} of ${JOURNEY_STEPS.length}`;
      tEl.textContent = j.t; dEl.textContent = j.d; xEl.innerHTML = j.x;
    };
    const walkTo = (len, done) => {
      cancelAnimationFrame(raf);
      if (RM()) { cur = len; draw(); done && done(); return; }
      const from = cur, dist = Math.abs(len - from), dur = Math.max(300, dist * 3.2), t0 = performance.now();
      fig.classList.add("walking");
      const f = (now) => {
        const k = Math.min(1, (now - t0) / dur), e = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
        const prev = cur; cur = from + (len - from) * e;
        const a = base.getPointAtLength(prev), b = base.getPointAtLength(cur);
        if (Math.abs(b.x - a.x) > 0.05) flip.setAttribute("transform", b.x < a.x ? "scale(-1 1)" : "");
        draw();
        if (k < 1) raf = requestAnimationFrame(f); else { fig.classList.remove("walking"); done && done(); }
      };
      raf = requestAnimationFrame(f);
    };
    const next = () => {
      if (!auto || !visible) return;
      const i = (active + 1) % JOURNEY_STEPS.length;
      if (i === 0) { cur = 0; draw(); }
      show(i); walkTo(at[i], () => { autoT = setTimeout(next, 3000); });
    };
    const pause = () => { auto = false; clearTimeout(autoT); clearTimeout(idleT); idleT = setTimeout(() => { auto = true; autoT = setTimeout(next, 1500); }, 12000); };
    const go = (i) => { pause(); show(i); walkTo(at[i]); };
    cps.forEach((c, i) => c.addEventListener("click", () => go(i)));
    fig.querySelector(".hk-jr-prev").addEventListener("click", () => go((active + JOURNEY_STEPS.length - 1) % JOURNEY_STEPS.length));
    fig.querySelector(".hk-jr-next").addEventListener("click", () => go((active + 1) % JOURNEY_STEPS.length));
    hit.addEventListener("pointerdown", (e) => {
      const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
      const q = pt.matrixTransform(svg.getScreenCTM().inverse());
      let best = 0, bd = Infinity;
      for (let l = 0; l <= L; l += 4) { const p = base.getPointAtLength(l), d = (p.x - q.x) ** 2 + (p.y - q.y) ** 2; if (d < bd) { bd = d; best = l; } }
      let near = 0; at.forEach((a, i) => { if (Math.abs(a - best) < Math.abs(at[near] - best)) near = i; });
      pause(); show(near); walkTo(best);
    });
    layout(); show(0);
    addEventListener("resize", () => { cancelAnimationFrame(raf); layout(); });
    if (RM()) return;
    if (!("IntersectionObserver" in window)) { visible = true; auto = true; autoT = setTimeout(next, 2500); return; }
    new IntersectionObserver((es) => es.forEach((e) => {
      visible = e.isIntersecting;
      if (visible && !auto && !idleT) { auto = true; autoT = setTimeout(next, 1800); }
      if (visible && auto) { clearTimeout(autoT); autoT = setTimeout(next, 1800); }
      if (!visible) clearTimeout(autoT);
    }), { threshold: 0.35 }).observe(fig);
  });

  // how it works: highlight steps with the video; show the finger on the water part
  scope.querySelectorAll(".hk-how").forEach((fig) => {
    const v = fig.querySelector("video"), steps = [...fig.querySelectorAll(".hk-step")];
    if (!v) return;
    const SPLIT = 8.6;
    const sync = () => {
      const water = v.currentTime >= SPLIT;
      fig.classList.toggle("water", water);
      steps.forEach((st, i) => st.classList.toggle("on", water ? i > 0 : i === 0));
    };
    v.addEventListener("timeupdate", sync);
    if (RM()) return;
    if (!("IntersectionObserver" in window)) { v.play().catch(() => {}); return; }
    new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }), { threshold: 0.3 }).observe(fig);
  });

  // try-it phone: visuals + sound (Web Audio) + vibration, for water and concrete
  scope.querySelectorAll("[data-hk-try]").forEach((fig) => {
    const phone = fig.querySelector(".hk-tphone"), screen = fig.querySelector(".hk-tscreen"), btns = [...fig.querySelectorAll(".hk-tbtn")];
    const bars = [...fig.querySelectorAll(".hk-meter i")], wbox = fig.querySelector(".hk-wavebox--try"), td = fig.querySelector(".hk-td"), tf = fig.querySelector(".hk-tf");
    let tex = "water", last = 0, lastXY = null;
    const set = (k) => {
      tex = k; phone.dataset.tex = k; stopBed();
      btns.forEach((b) => { const on = b.dataset.tex === k; b.classList.toggle("on", on); b.setAttribute("aria-checked", on); });
      bars.forEach((b) => b.classList.toggle("on", +b.dataset.n <= TEX[k].lvl));
      wbox.innerHTML = wave(k); td.textContent = TEX[k].designed; tf.textContent = TEX[k].feels;
    };

    // --- sound ---
    let ac = null, nbuf = null, bed = null;
    const audio = () => {
      if (!ac) {
        const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
        ac = new AC(); const n = ac.sampleRate * 2; nbuf = ac.createBuffer(1, n, ac.sampleRate);
        const d = nbuf.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
      }
      if (ac.state === "suspended") ac.resume();
      return ac;
    };
    const noise = () => { const src = ac.createBufferSource(); src.buffer = nbuf; src.loop = true; return src; };
    const env = (g, t, peak, a, r) => { g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + r); };
    const touchSound = () => {
      const a = audio(); if (!a) return; const t = a.currentTime;
      if (tex === "water") {
        const o = a.createOscillator(), g = a.createGain(); o.type = "sine";
        o.frequency.setValueAtTime(760, t); o.frequency.exponentialRampToValueAtTime(260, t + 0.18);
        env(g, t, 0.16, 0.008, 0.24); o.connect(g).connect(a.destination); o.start(t); o.stop(t + 0.3);
        const n = noise(), f = a.createBiquadFilter(), g2 = a.createGain(); f.type = "lowpass"; f.frequency.value = 1100;
        env(g2, t, 0.07, 0.05, 0.65); n.connect(f).connect(g2).connect(a.destination); n.start(t); n.stop(t + 0.75);
      } else {
        const n = noise(), f = a.createBiquadFilter(), g = a.createGain(); f.type = "bandpass"; f.frequency.value = 2300; f.Q.value = 0.7;
        env(g, t, 0.55, 0.002, 0.09); n.connect(f).connect(g).connect(a.destination); n.start(t); n.stop(t + 0.12);
        const o = a.createOscillator(), g2 = a.createGain(); o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(55, t + 0.13);
        env(g2, t, 0.4, 0.003, 0.14); o.connect(g2).connect(a.destination); o.start(t); o.stop(t + 0.18);
      }
    };
    // a continuous "bed" while the finger moves: water flows, concrete scrapes
    const startBed = () => {
      const a = audio(); if (!a) return; stopBed();
      const src = noise(), out = a.createGain(); out.gain.value = 0.0001;
      const nodes = [src];
      if (tex === "water") {
        const f = a.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 700; f.Q.value = 2;
        const lfo = a.createOscillator(), lg = a.createGain(); lfo.frequency.value = 0.9; lg.gain.value = 350;
        lfo.connect(lg).connect(f.frequency); lfo.start(); nodes.push(lfo);
        src.connect(f).connect(out);
      } else {
        const f = a.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 1800; f.Q.value = 1;
        const grit = a.createGain(); grit.gain.value = 0.5;
        const lfo = a.createOscillator(), lg = a.createGain(); lfo.type = "square"; lfo.frequency.value = 31; lg.gain.value = 0.5;
        lfo.connect(lg).connect(grit.gain); lfo.start(); nodes.push(lfo);
        src.connect(f).connect(grit).connect(out);
      }
      out.connect(a.destination); src.start();
      bed = { out, nodes, max: tex === "water" ? 0.12 : 0.22 };
    };
    const bedLevel = (speed) => {
      if (!bed || !ac) return;
      const v = Math.min(1, speed / 1.2) * bed.max;
      bed.out.gain.setTargetAtTime(Math.max(0.0001, v), ac.currentTime, 0.05);
    };
    function stopBed() {
      if (!bed || !ac) return; const b = bed; bed = null;
      b.out.gain.setTargetAtTime(0.0001, ac.currentTime, 0.08);
      setTimeout(() => { b.nodes.forEach((n) => { try { n.stop(); } catch (e) { /* already stopped */ } }); b.out.disconnect(); }, 400);
    }

    btns.forEach((b) => b.addEventListener("click", () => set(b.dataset.tex)));
    set("water");
    const fx = (x, y, big) => {
      const r = screen.getBoundingClientRect(), px = x - r.left, py = y - r.top;
      const n = tex === "concrete" ? 1 : big ? 2 : 1;
      for (let k = 0; k < n; k++) {
        const e = document.createElement("span");
        e.className = `hk-fx hk-fx--${tex}`;
        e.style.left = px + "px"; e.style.top = py + "px";
        e.style.setProperty("--a", (k / n) * 360 + "deg"); e.style.setProperty("--k", k);
        screen.appendChild(e); setTimeout(() => e.remove(), 1400);
      }
      if (!RM()) { phone.classList.remove("shake"); void phone.offsetWidth; phone.classList.add("shake"); }
      screen.classList.add("touched");
    };
    screen.addEventListener("pointerdown", (e) => {
      screen.setPointerCapture?.(e.pointerId);
      fx(e.clientX, e.clientY, true); buzz(TEX[tex].vib); touchSound(); startBed();
      last = performance.now(); lastXY = { x: e.clientX, y: e.clientY, t: last };
    });
    screen.addEventListener("pointermove", (e) => {
      if (!e.buttons && e.pointerType === "mouse") return;
      const now = performance.now();
      if (lastXY) { const dt = Math.max(16, now - lastXY.t), sp = Math.hypot(e.clientX - lastXY.x, e.clientY - lastXY.y) / dt; bedLevel(sp); lastXY = { x: e.clientX, y: e.clientY, t: now }; }
      if (now - last < 110) return; last = now;
      fx(e.clientX, e.clientY, false); buzz(tex === "water" ? [18, 40, 18] : [35]);
    });
    const end = () => { lastXY = null; stopBed(); };
    ["pointerup", "pointercancel", "pointerleave"].forEach((ev) => screen.addEventListener(ev, end));
  });
}

export default HAPTIC_VIZ;
