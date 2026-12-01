// Infographics for the Adobe Shape Properties Panel case study.
// Style: hand-drawn ink outlines, small doodles on pastel dabs, sage bands,
// soft dashboard-style bars and a radar-style hexagon. Fonts and sizes follow the site.
// Referenced from projectData.js by key; styles live in new-home.css under ".az".

const IMG = "/images/adobe-cs/";
const INK = "#1d1d1f";
const P = { y: "#F9DD7A", b: "#A9CFF5", p: "#F5B3BD", g: "#A8D2AE", s: "#E4EEE4" };

// Hand-drawn arrow
const arrow = `<svg class="az-arrow" viewBox="0 0 48 24" aria-hidden="true"><path d="M3 13c9-3 22-4 37-1" /><path d="M33 6c3 2 6 4 8 6-3 1-6 3-8 6"/></svg>`;

// Doodle icons: ink strokes over a pastel dab
const dab = (c, cx = 34, cy = 36, rx = 20, ry = 14, r = -12) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${c}" transform="rotate(${r} ${cx} ${cy})" stroke="none"/>`;
const ico = (inner, c, cls = "") => `<svg class="az-doodle ${cls}" viewBox="0 0 64 64" aria-hidden="true">${dab(c)}<g fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${inner}</g></svg>`;
const D = {
  question: (c, k) => ico(`<path d="M23 24c0-7 5-11 10-11s10 4 10 9c0 7-9 8-9 15"/><circle cx="34" cy="46" r="1.6" fill="${INK}"/>`, c, k),
  bulb: (c, k) => ico(`<path d="M32 12c-8 0-13 6-13 12 0 6 4 8 6 11 1 2 1 4 1 6h12c0-2 0-4 1-6 2-3 6-5 6-11 0-6-5-12-13-12z"/><path d="M27 46h10M28 50h8"/><path d="M12 14l3 3M52 14l-3 3M32 4v4"/>`, c, k),
  panel: (c, k) => ico(`<rect x="14" y="14" width="36" height="34" rx="3"/><path d="M14 21h36"/><rect x="19" y="27" width="7" height="7"/><circle cx="34.5" cy="30.5" r="3.6"/><path d="M41 34l4-7 4 7z"/><path d="M19 40h26"/>`, c, k),
  star: (c, k) => ico(`<path d="M32 12l5.5 12 13 1.5-10 8.5 3 13L32 40l-11.5 7 3-13-10-8.5 13-1.5z"/>`, c, k),
  search: (c, k) => ico(`<circle cx="28" cy="28" r="11"/><path d="M36.5 36.5L49 49"/><path d="M23 25c1-3 3-4 6-4"/>`, c, k),
  chat: (c, k) => ico(`<path d="M12 18h26v16H24l-7 6v-6h-5z"/><path d="M42 26h10v14h-4v5l-6-5H30v-4"/>`, c, k),
  compare: (c, k) => ico(`<rect x="10" y="18" width="18" height="26" rx="2"/><rect x="36" y="18" width="18" height="26" rx="2"/><path d="M15 26h8M15 31h6M41 26h8M41 31h8M41 36h5"/>`, c, k),
  bridge: (c, k) => ico(`<path d="M10 42c6-14 38-14 44 0"/><path d="M10 42h44M18 42v-8M32 42V30M46 42v-8"/>`, c, k),
  plus: (c, k) => ico(`<rect x="16" y="16" width="16" height="16" rx="2"/><path d="M44 24v16M36 32h16"/>`, c, k),
  spark: (c, k) => ico(`<path d="M30 12c2 9 5 12 14 14-9 2-12 5-14 14-2-9-5-12-14-14 9-2 12-5 14-14z"/><path d="M47 40c1 4 2 5 6 6-4 1-5 2-6 6-1-4-2-5-6-6 4-1 5-2 6-6z"/>`, c, k),
  nudge: (c, k) => ico(`<path d="M18 16l18 18-7 1 4 9-4 2-4-9-5 5z"/><path d="M42 14l3-4M48 22l5-2M40 8l-1-4"/>`, c, k),
  flare: (c, k) => ico(Array.from({ length: 16 }, (_, i) => { const a = i * Math.PI / 8; return `<path d="M32 32L${(32 + Math.cos(a) * 20).toFixed(1)} ${(32 + Math.sin(a) * 20).toFixed(1)}"/>`; }).join(""), c, k),
  gap: (c, k) => ico(Array.from({ length: 6 }, (_, i) => { const a = i * Math.PI / 3; return `<path d="M32 32L${(32 + Math.cos(a) * 20).toFixed(1)} ${(32 + Math.sin(a) * 20).toFixed(1)}"/>`; }).join("") + `<circle cx="32" cy="32" r="23" stroke-dasharray="2 5"/>`, c, k),
  flake: (c, k) => ico(Array.from({ length: 6 }, (_, i) => { const a = i * Math.PI / 3, x = (r) => (32 + Math.cos(a) * r).toFixed(1), y = (r) => (32 + Math.sin(a) * r).toFixed(1); const br = (d) => `<path d="M${x(12)} ${y(12)}L${(32 + Math.cos(a) * 12 + Math.cos(a + d) * 7).toFixed(1)} ${(32 + Math.sin(a) * 12 + Math.sin(a + d) * 7).toFixed(1)}"/>`; return `<path d="M32 32L${x(20)} ${y(20)}"/>${br(.7)}${br(-.7)}`; }).join(""), c, k),
};

// Hand-drawn underline
const squiggle = (c) => `<svg class="az-squig" viewBox="0 0 120 12" preserveAspectRatio="none" aria-hidden="true"><path d="M2 8c18-6 30 2 46-2s28-4 44 0 18 1 26-2" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/></svg>`;

const PILLARS = {
  gaps: { t: "Bridging gaps", d: "Fix shortcomings in the tools that already exist", c: P.p, i: "bridge" },
  newer: { t: "Newer capabilities", d: "Add features that widen what shapes can do", c: P.y, i: "plus" },
  future: { t: "Future technologies", d: "Use new tech, like AI, so the solution stays relevant", c: P.b, i: "spark" },
  nudges: { t: "Small help & nudges", d: "Subtle tips that guide users, even in idle moments", c: P.g, i: "nudge" },
};
const ORDER = ["gaps", "newer", "future", "nudges"];
// Full-pillar fills (lighter tints of the pastel set)
const PCOL = { gaps: "#F7CFD5", newer: "#FBE7A6", future: "#D3E4F8", nudges: "#D3E8D5" };

const shot = (src, alt, cap, cls = "") => `
  <figure class="az-shot ${cls}">
    <div class="az-shot-img az-sk"><img src="${IMG}${src}" alt="${alt}" loading="lazy"></div>
    ${cap ? `<figcaption>${cap}</figcaption>` : ""}
  </figure>`;

const VIEWS = [
  ["How to draw a star", 2000000, "2M", "#5B8DEF"],
  ["How to split shapes", 840000, "840K", "#F2B640"],
  ["How to make a snowflake", 800000, "800K", "#E98A97"],
  ["How to make a triangle", 207000, "207K", "#6CC27A"],
  ["How to create basic shapes", 173000, "173K", "#9B8AE6"],
];

const CONCEPTS = [
  ["gaps", "01", "Re-evaluating primary shapes", "Clearer icons, and the missing triangle"],
  ["gaps", "02", "Shape extensions", "Repeat, Offset, Grid and Combine, surfaced from deep menus"],
  ["newer", "03", "Secondary shapes", "Ready-made variations of the selected shape"],
  ["newer", "04", "Polyhedron shapes", "Tilt flat shapes into 3D with an angle slider"],
  ["newer", "05", "Interactive physics", "Give shapes material properties for realistic behaviour"],
  ["newer", "06", "Edge extensions", "Bend, scale, skew or zigzag any edge"],
  ["newer", "07", "Magnetic edge widget", "A handle on the edge for shaping it directly on canvas"],
  ["future", "08", "Shape generation through text prompts", "Describe a shape, get editable vector options"],
  ["future", "09", "Magic Brush", "Paints shapes onto the canvas, reading the artwork’s context"],
  ["nudges", "10", "Utilising the idle time", "Tips and shortcuts near the cursor while Illustrator processes"],
];

// Research steps (scroll-driven)
const RESEARCH = [
  { t: "Audit", i: "search", c: P.y, did: "Tested Illustrator’s shape tools on functionality, UI, consistency, customisation, accessibility and documentation.", showed: "Simple shapes took many steps; powerful options were buried in Effects menus." },
  { t: "Interviews", i: "chat", c: P.b, did: "4 in-depth interviews with graphic designers and UX professionals.", showed: "Users named the exact shapes they struggled to make." },
  { t: "Competitive analysis", i: "compare", c: P.p, did: "Compared shape tools across other design apps.", showed: "Others put shape controls in context, next to the object." },
];

// Montage: titles and view counts read from the tutorial screenshots and the case study
const YT = [
  ["How to draw a star in Illustrator", "", "2M"],
  ["How to Split Shapes | Illustrator CC Tutorial", "Pixel & Bracket", "840K"],
  ["How to make a snowflake in Illustrator", "", "800K"],
  ["How to Make a Triangle | Illustrator Tutorial", "Pixel & Bracket", "207K"],
  ["How to create basic shapes in Adobe Illustrator", "Niko Dola", "173K"],
  ["How to Make a Triangle in Illustrator", "Envato Tuts+", "16K"],
];
// Reddit questions from r/AdobeIllustrator (screenshot), with the asked-for shape highlighted
const RD = [
  ["Adding ", "round corners", " to shape", "y"],
  ["How do I make a ", "rounded right triangle", "?", "b"],
  ["Question related around ", "filling open shapes", "", "g"],
  ["Can’t get ", "Shape Builder", " Tool to work right", "y"],
  ["", "Square to right triangle", "?", "b"],
  ["How to make ", "perfectly sharp angles", " to this figure?", "g"],
];

// Sticky-note wall: all 50 problems, transcribed from my research wall.
// hl marks the five notes that became the pillars (as highlighted on the wall).
const NOTES = [
  "Option to make tables?", "Shaper tool can be better, like Procreate", "Not discoverable", "Complex method to make shapes [Blend]", "1 corner widget linked to all the sides", "Pattern tool? Irregular patterns?", "No indication to create a △", "We cannot create elaborate shapes like snowflakes",
  "Option to mirror the shape?", "If we make a shape with Image Trace, it does not add widgets", "No widgets with Shaper tool", "Brush-like stroke options?", "AI in the shapes panel?", "Most used actions are not upfront", "Can we make doodles easily?", ["No option to curve edges like in Corel", "newer"],
  "Use of Flare tool?", "Can we fill shapes in artistic styles?", ["Changing style of □ is not discoverable", "disc"], "□ and ▢ can be created with one tool. Why 2 separate tools?", ["No smart suggestions for shapes", "future"], "Difficult to delete ⌒ while making artwork", "No flip options available", "No indication for the angle of the shape",
  "Adding pattern to shapes is not discoverable", "◎ does not have separate paths", "How can we make ✿ and 〰 easily?", "↗ is complicated to make", "Cumbersome shape creation process", "Confusing UI of the Properties panel", "Shortcut indicators are not available for all the shapes", "Rounding the edges of a polygon merges with its bounding box",
  "Tiny separate pop-outs to access extra settings", "Absence of snap on guides", "Elaborate processes to create simple shapes", "No widget to edit the valley in ⬡ or ☆", "Custom shapes are unresponsive", "Adding edges to ⬡ is difficult to locate", "Options like distort / smooth are hidden and not used", "Simple UI of apps like Express / XD",
  "Limited stroke options, and not discoverable", "Difficulty while dividing the shape", ["No widget to add edges in ☆", "gaps"], "Limited awareness about transformation of shapes", "No advanced tools like bevel, curve, etc., like in Corel", "No help guide to use the object / effect panel", ["No visual cues to understand effects and objects", "help"], "No option in the transform panel either",
  "No slider option: values have to be entered manually", "No library of shapes",
];
const HL = {
  newer: { t: "Newer capabilities", c: "#F9DD7A", o: 0 },
  disc: { t: "Discoverability", c: "#CFC8FA", o: 1 },
  future: { t: "Future technologies", c: "#A9CFF5", o: 2 },
  help: { t: "Help", c: "#A8D2AE", o: 3 },
  gaps: { t: "Bridging the gaps", c: "#F5B3BD", o: 4 },
};

// Generative diamonds for the before → after transition (rippling out from the centre)
const GEN_COLS = 14, GEN_ROWS = 8, GEN_PAL = ["#F9DD7A", "#A9CFF5", "#F5B3BD", "#A8D2AE", "#CFC8FA"];
const GEN_DIAMONDS = Array.from({ length: GEN_COLS * GEN_ROWS }, (_, n) => {
  const x = n % GEN_COLS, y = Math.floor(n / GEN_COLS);
  const d = Math.hypot(x - (GEN_COLS - 1) / 2, (y - (GEN_ROWS - 1) / 2) * 1.6);
  return `<i style="--d:${(d * 55).toFixed(0)}ms;--c:${GEN_PAL[(x * 3 + y * 2) % GEN_PAL.length]}"></i>`;
}).join("");

// Thanks carousel photos
const TEAM = [
  ["team-1.jpg", "My Adobe intern ID badge outside the Adobe office"],
  ["team-2.jpg", "Celebrating with the intern cohort over lunch"],
  ["team-3.jpg", "The design team at a team dinner"],
  ["team-4.jpg", "Fellow interns in front of the Adobe logo wall"],
  ["team-5.jpg", "A farewell gift from my mentor"],
  ["team-6.jpg", "The Adobe Design team"],
];

const ADOBE_VIZ = {
  a_question: `
    <figure class="az">
      <figcaption class="az-k">Reframing the brief</figcaption>
      <div class="az-q">
        <div class="az-card az-sk"><small>The brief</small><p>Extend the capabilities of the shape tools in Illustrator.</p></div>
        <div class="az-q-arr" aria-hidden="true">${arrow}</div>
        <div class="az-card az-sk az-card--sage"><small>The question I asked first</small><p>What problems do people <mark class="hl hl-y">actually have</mark> with shapes in Illustrator?</p></div>
      </div>
    </figure>`,

  a_oldpanel: `
    <figure class="az">
      <figcaption class="az-k">Where it started · the original shape tools</figcaption>
      <div class="az-anno">
        <div class="az-anno-img az-sk"><img src="${IMG}old-flyout.jpg" alt="Illustrator’s original shape tools: Rectangle, Rounded Rectangle, Ellipse, Polygon, Star and Flare, hidden in a toolbar flyout" loading="lazy"></div>
        <ol class="az-anno-list">
          <li style="--c:${P.y}"><i>1</i><div><b>Hidden in a flyout</b><span>Shapes live behind one toolbar icon.</span></div></li>
          <li style="--c:${P.b}"><i>2</i><div><b>The MS Paint set</b><span>Rectangle, ellipse, polygon, star: little changed in decades.</span></div></li>
          <li style="--c:${P.p}"><i>3</i><div><b>No triangle</b><span>The shape users ask for most is missing.</span></div></li>
          <li style="--c:${P.g}"><i>4</i><div><b>Power buried elsewhere</b><span>Useful options sit deep in Effects menus.</span></div></li>
        </ol>
      </div>
    </figure>`,

  a_views: `
    <figure class="az az-views az-card az-soft" data-az-reveal>
      <figcaption class="az-k">YouTube views on basic-shape tutorials</figcaption>
      <ol class="az-bars">
        ${VIEWS.map(([t, v, l, c], i) => `<li style="--w:${(v / VIEWS[0][1] * 100).toFixed(1)}%;--i:${i};--c:${c}"><span>${t}</span><div class="az-track"><i></i></div><b>${l}</b></li>`).join("")}
      </ol>
    </figure>`,

  a_montage: `
    <figure class="az az-mont" data-az-piles>
      <figcaption class="az-k">What people search for, and what they ask</figcaption>
      <div class="az-piles">
        <div class="az-pile">
          <small class="az-pile-h">${D.search(P.y)}YouTube tutorials</small>
          <div class="az-pile-stage">
            ${YT.map(([t, ch, v], i) => `<div class="az-pc az-sk" style="--dx:${[-8, 10, -4, 12, -10, 4][i]}px;--dy:${[-10, -2, 8, -6, 4, 10][i]}px;--r:${[-3, 2, -1.5, 3, -2.5, 1.5][i]}deg"><div class="az-yt-thumb" aria-hidden="true"><span></span></div><div><b>${t}</b>${ch ? `<span class="az-pc-sub">${ch}</span>` : ""}<mark class="hl hl-y az-views-n">${v} views</mark></div></div>`).join("")}
          </div>
        </div>
        <div class="az-pile">
          <small class="az-pile-h">${D.chat(P.b)}r/AdobeIllustrator</small>
          <div class="az-pile-stage">
            ${RD.map(([pre, hl, post, c], i) => `<div class="az-pc az-pc--rd az-sk" style="--dx:${[8, -10, 4, -12, 10, -4][i]}px;--dy:${[-8, 4, -4, 8, -2, 6][i]}px;--r:${[2.5, -2, 1.5, -3, 2, -1.5][i]}deg"><span class="az-pc-sub">r/AdobeIllustrator · Question</span><b>${pre}<mark class="hl hl-${c}">${hl}</mark>${post}</b></div>`).join("")}
          </div>
        </div>
      </div>
    </figure>`,

  a_design: `
    <figure class="az az-band">
      <div><small>Insight</small><p>Millions of people were learning outside the product to do things that should be one click inside it. That’s not a skill problem. <mark class="hl hl-y">It’s a design problem.</mark></p></div>
      ${D.bulb(P.y, "az-doodle--lg")}
    </figure>`,

  a_research: `
    <figure class="az az-scrolly" data-az-scrolly>
      <figcaption class="az-k">Research · scroll through the three steps</figcaption>
      <div class="az-scrolly-track">
        <div class="az-scrolly-stick">
          <ol class="az-sstops">
            ${RESEARCH.map((r, i) => `<li><button type="button" class="az-sstop" data-i="${i}" aria-pressed="${i === 0}">${D[r.i](r.c)}<span><small>Step ${i + 1}</small><b>${r.t}</b></span></button></li>`).join("")}
          </ol>
          <div class="az-scards">
            ${RESEARCH.map((r, i) => `
            <article class="az-scard az-card az-sk${i === 0 ? " on" : ""}" data-i="${i}" aria-hidden="${i !== 0}">
              <small>Step ${i + 1} of 3 · ${r.t}</small>
              <div><small>What I did</small><p>${r.did}</p></div>
              <div><small>What it showed</small><p><mark class="hl hl-${["y", "b", "p"][i]}">${r.showed}</mark></p></div>
              ${i === 2 ? `<p class="az-scard-end">Together, this surfaced 40+ distinct problems.</p>` : ""}
            </article>`).join("")}
            <div class="az-sprog" aria-hidden="true"><i class="on"></i><i></i><i></i></div>
          </div>
        </div>
      </div>
    </figure>`,

  a_audit: shot("audit-shape-steps.jpg", "Audit board showing the many manual steps needed to build a semicircle or leaf shape", "From the audit: a semicircle or a leaf took multiple manual steps"),

  a_wall: `
    <figure class="az az-wall" data-az-wall>
      <div class="az-wall-phase" aria-hidden="true"><span data-p="list">All problems</span><i></i><span data-p="pick">Find the patterns</span></div>
      <div class="az-board" data-phase="idle">
        ${NOTES.map((n, i) => { const [t, k] = Array.isArray(n) ? n : [n, ""]; return `<span class="az-note${k ? " az-note--hl" : ""}" style="--i:${i};--r:${[-4, 3, -2, 5, -3, 2, -5, 1][i % 8]}deg;--dx:${[0, 4, -3, 2, -4, 3, -2, 1, 5][i % 9]}px;--dy:${[2, -3, 4, -2, 0, 3, -4, 1][i % 8]}px${k ? `;--c:${HL[k].c};--o:${HL[k].o}` : ""}" ${k ? `data-k="${k}"` : ""}>${t}${k ? `<em class="az-note-label">${HL[k].t}</em>` : ""}</span>`; }).join("")}
      </div>
    </figure>`,
  a_pillars: `
    <figure class="az az-pillars" data-az-pillars>
      <figcaption class="az-k">Five pillars · hover or tap a pillar</figcaption>
      <div class="az-pbars">
        ${ORDER.map((k, i) => { const items = CONCEPTS.filter((c) => c[0] === k); return `
        <button type="button" class="az-pbar" style="--c:${PCOL[k]};--h:${150 + items.length * 38}px;--i:${i}" aria-pressed="false">
          <span class="az-pbar-rise">
            <b class="az-pbar-t">${PILLARS[k].t}</b>
            <span class="az-pbar-col az-sk">
              <span class="az-pbar-d">${PILLARS[k].d}</span>
              <span class="az-pbar-list">${items.map(([, n, t]) => `<span><b>Concept ${n}:</b> <em>${t}</em></span>`).join("")}</span>
            </span>
          </span>
        </button>`; }).join("")}
      </div>
      <svg class="az-brace" viewBox="0 0 500 44" preserveAspectRatio="none" aria-hidden="true"><path d="M3 3C3 18 14 22 40 22H226C242 22 248 28 250 40C252 28 258 22 274 22H460C486 22 497 18 497 3" fill="none" stroke="#1d1d1f" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>
      <div class="az-disc"><b><mark class="hl hl-g">Discoverability</mark></b><span>The foundation under every pillar: make existing shape power intuitive and easy to find.</span></div>
      <p class="az-foot">Illustrator already had a lot of power. Users just couldn’t find it.</p>
    </figure>`,

  a_beforeafter: `
    <figure class="az az-gen" data-az-gen>
      <figcaption class="az-k">Before → after</figcaption>
      <div class="az-gen-steps" aria-hidden="true"><span data-s="before">Before</span><i></i><span data-s="gen">Generating</span><i></i><span data-s="after">After</span><i></i><span data-s="zoom">The panel</span></div>
      <div class="az-gen-stage az-sk" data-state="before">
        <img class="az-gen-before" src="${IMG}ba-before-old.jpg" alt="Before: Illustrator’s shape tools hidden in a toolbar flyout" loading="lazy">
        <img class="az-gen-after" src="${IMG}ba-after-panel.jpg" alt="After: the Tool Properties Panel beside the canvas, with five primary shapes, Generative Shape, Variations and Extensions" loading="lazy">
        <div class="az-gen-grid" aria-hidden="true">${GEN_DIAMONDS}</div>
        <div class="az-gen-zoom" aria-hidden="true">
          <div class="az-gen-panel az-sk"><img src="${IMG}panel-zoom.jpg" alt="" loading="lazy"></div>
          <ul class="az-gen-calls">
            ${[["Five primary shapes", 11.5, P.y], ["Generate from a prompt", 24, P.b], ["Ready-made variations", 42, P.p], ["Bend · Scale · Skew · Zigzag", 68, P.g], ["Repeat · Offset · Grid · Combine", 85, "#CFC8FA"]].map(([t, y, c], i) => `<li style="--y:${y}%;--c:${c};--i:${i}"><span>${t}</span></li>`).join("")}
          </ul>
        </div>
      </div>
      <div class="az-ba-caps"><span><b>Before</b> A hidden flyout of tools</span><span><b>After</b> One panel, right next to the canvas</span></div>
    </figure>`,

  a_timelapse: `
    <figure class="az az-tl" data-az-tl>
      <figcaption class="az-k">Timelapse · two artworks made only with the panel</figcaption>
      <div class="az-tl-tabs" aria-hidden="true"><span class="on">1 · Moonlit boat</span><i></i><span>2 · Floating cubes</span></div>
      <div class="az-tl-stage az-shot-img az-sk">
        <video class="on" src="${IMG}artwork-timelapse.mp4" poster="${IMG}artwork-timelapse-poster.jpg" muted playsinline preload="auto" aria-label="Timelapse of the moonlit boat artwork being built with the Tool Properties Panel"></video>
        <video src="${IMG}artwork2-timelapse.mp4" poster="${IMG}artwork2-timelapse-poster.jpg" muted playsinline preload="metadata" aria-label="Timelapse of the floating cubes artwork being built with the Tool Properties Panel"></video>
      </div>
      <figcaption class="az-tl-cap">Every shape here came from the panel: no Effects menus, no dialogs.</figcaption>
    </figure>`,
  a_thanks: `
    <figure class="az az-thanks">
      <div class="az-thanks-view">
        <ul class="az-thanks-track">${[0, 1].map((dup) => TEAM.map(([f, alt], i) => `<li${dup ? ' aria-hidden="true"' : ""} style="--r:${[-2.5, 2, -1.5, 2.5, -2, 1.5][i]}deg"><div class="az-polaroid az-sk"><img src="${IMG}team/${f}" alt="${dup ? "" : alt}" loading="lazy" draggable="false"></div></li>`).join("")).join("")}</ul>
      </div>
    </figure>`,

  a_impact: `
    <figure class="az">
      <dl class="az-kpis">
        <div><dt>~10 min${squiggle("#F9DD7A")}</dt><dd>per artwork</dd></div>
        <div><dt>0${squiggle("#A9CFF5")}</dt><dd>Effects menus, dialogs or tutorials</dd></div>
        <div><dt>1${squiggle("#A8D2AE")}</dt><dd>panel, never leaving the canvas</dd></div>
      </dl>
      <div class="az-band az-band--learned"><div><small>What I learned</small><p>The most valuable design move wasn’t adding a feature. It was noticing that <mark class="hl hl-y">the problem was access, not capability</mark>, and designing one home where everything could be found.</p></div>${D.star(P.y, "az-doodle--lg")}</div>
    </figure>`,
};

// Bind the interactive pieces inside a freshly rendered project page.
export function initAdobeViz(scope) {
  // before → generating → after, looping while on screen
  scope.querySelectorAll("[data-az-gen]").forEach((fig) => {
    const stage = fig.querySelector(".az-gen-stage"), steps = [...fig.querySelectorAll(".az-gen-steps span")];
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seq = [["before", 2600], ["gen", 1900], ["after", 1700], ["zoom", 5200]];
    let k = 0, t = 0, on = false;
    const show = (st) => { stage.dataset.state = st; steps.forEach((s) => s.classList.toggle("on", s.dataset.s === st)); };
    const tick = () => { if (!fig.isConnected || !on) return; const [st, ms] = seq[k]; show(st); k = (k + 1) % seq.length; t = setTimeout(tick, ms); };
    const play = () => { clearTimeout(t); k = 0; on = true; tick(); };
    if (reduce) { show("zoom"); return; }
    show("before");
    if (!("IntersectionObserver" in window)) { play(); return; }
    new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting && !on) play();
      else if (!e.isIntersecting) { on = false; clearTimeout(t); }
    }), { threshold: 0.4 }).observe(fig);
  });
  // pillars: rise from below the baseline as the section scrolls in; hover / tap to focus one
  scope.querySelectorAll("[data-az-pillars]").forEach((fig) => {
    const bars = [...fig.querySelectorAll(".az-pbar")], wrap = fig.querySelector(".az-pbars");
    const scroller = fig.closest(".proj") || window;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const update = () => {
      raf = 0;
      if (!fig.isConnected) { scroller.removeEventListener("scroll", onScroll); return; }
      const r = wrap.getBoundingClientRect(); if (!r.height) return;
      const vh = innerHeight, prog = reduce ? 1 : Math.min(1, Math.max(0, (vh - r.top) / (vh * .55 + r.height * .6)));
      bars.forEach((b, i) => b.style.setProperty("--p", Math.min(1, Math.max(0, (prog - i * .1) / .6)).toFixed(3)));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    scroller.addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll, { passive: true });
    const focus = (b) => { bars.forEach((x) => x.setAttribute("aria-pressed", x === b)); wrap.classList.toggle("has-focus", !!b); };
    bars.forEach((b) => {
      b.addEventListener("mouseenter", () => focus(b));
      b.addEventListener("focus", () => focus(b));
      b.addEventListener("click", () => focus(b.getAttribute("aria-pressed") === "true" ? null : b));
    });
    wrap.addEventListener("mouseleave", () => focus(null));
    update(); setTimeout(update, 400);
  });
  // research: scroll-driven steps (panel stays pinned while the track scrolls past)
  scope.querySelectorAll("[data-az-scrolly]").forEach((fig) => {
    const track = fig.querySelector(".az-scrolly-track"), stick = fig.querySelector(".az-scrolly-stick");
    const stops = [...fig.querySelectorAll(".az-sstop")], cards = [...fig.querySelectorAll(".az-scard")], dots = [...fig.querySelectorAll(".az-sprog i")];
    const scroller = fig.closest(".proj") || window;
    let cur = -1, raf = 0;
    const set = (i) => {
      if (i === cur) return; cur = i;
      stops.forEach((b, k) => { b.setAttribute("aria-pressed", k === i); b.classList.toggle("done", k < i); });
      cards.forEach((c, k) => { c.classList.toggle("on", k === i); c.setAttribute("aria-hidden", k !== i); });
      dots.forEach((d, k) => d.classList.toggle("on", k <= i));
    };
    const progress = () => {
      const r = track.getBoundingClientRect(), top = parseFloat(getComputedStyle(stick).top) || 0;
      const span = r.height - stick.offsetHeight;
      return span > 0 ? Math.min(1, Math.max(0, (top - r.top) / span)) : 0;
    };
    const update = () => {
      raf = 0;
      if (!fig.isConnected) { scroller.removeEventListener("scroll", onScroll); return; }
      if (!track.offsetHeight) return;
      set(Math.min(2, Math.floor(progress() * 3)));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    scroller.addEventListener("scroll", onScroll, { passive: true });
    // clicking a step scrolls to it
    stops.forEach((b, k) => b.addEventListener("click", () => {
      const r = track.getBoundingClientRect(), top = parseFloat(getComputedStyle(stick).top) || 0;
      const span = r.height - stick.offsetHeight, delta = (r.top - top) + span * ((k + .5) / 3);
      if (scroller === window) window.scrollBy({ top: delta, behavior: "smooth" }); else scroller.scrollBy({ top: delta, behavior: "smooth" });
      set(k);
    }));
    set(0);
  });
  // piles: cards dissolve in one on top of another, then the pile restarts
  scope.querySelectorAll("[data-az-piles]").forEach((fig) => {
    const piles = [...fig.querySelectorAll(".az-pile-stage")].map((st) => [...st.children]);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { piles.forEach((cards) => cards.forEach((c) => c.classList.add("in"))); return; }
    const timers = piles.map(() => 0);
    const run = (cards, k, offset) => {
      let i = 0;
      const step = () => {
        if (!fig.isConnected) return;
        if (i < cards.length) { cards[i].classList.add("in"); i++; timers[k] = setTimeout(step, i === cards.length ? 2600 : 1500); }
        else { cards.forEach((c) => c.classList.remove("in")); i = 0; timers[k] = setTimeout(step, 900); }
      };
      timers[k] = setTimeout(step, offset);
    };
    let started = false;
    const start = () => { if (started) return; started = true; piles.forEach((cards, k) => run(cards, k, 200 + k * 750)); };
    if (!("IntersectionObserver" in window)) { start(); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) start();
      else if (started) { started = false; timers.forEach(clearTimeout); piles.forEach((cards) => cards.forEach((c) => c.classList.remove("in"))); }
    }), { threshold: 0.3 });
    io.observe(fig);
  });
  // sticky-note wall: all notes → step back → highlight the five pillars, on a loop
  scope.querySelectorAll("[data-az-wall]").forEach((fig) => {
    const board = fig.querySelector(".az-board"), labels = [...fig.querySelectorAll(".az-wall-phase span")];
    const n = fig.querySelectorAll(".az-note").length;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seq = [["list", 900 + n * 45 + 1200], ["dim", 1100], ["pick", 5 * 750 + 3200], ["out", 700]];
    let k = 0, t = 0, on = false;
    const show = (ph) => { board.dataset.phase = ph; labels.forEach((l) => l.classList.toggle("on", l.dataset.p === (ph === "dim" ? "pick" : ph))); };
    const tick = () => { if (!fig.isConnected || !on) return; const [ph, ms] = seq[k]; show(ph); k = (k + 1) % seq.length; t = setTimeout(tick, ms); };
    const play = () => { clearTimeout(t); k = 0; on = true; show("idle"); t = setTimeout(tick, 60); };
    if (reduce) { show("pick"); return; }
    if (!("IntersectionObserver" in window)) { play(); return; }
    new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting && !on) play();
      else if (!e.isIntersecting && on) { on = false; clearTimeout(t); show("idle"); }
    }), { threshold: 0.3 }).observe(fig);
  });
  // timelapses: play the first, then the second, then loop
  scope.querySelectorAll("[data-az-tl]").forEach((fig) => {
    const vids = [...fig.querySelectorAll("video")], tabs = [...fig.querySelectorAll(".az-tl-tabs span")];
    let cur = 0, visible = false;
    const show = (i) => {
      cur = i;
      vids.forEach((v, k) => { v.classList.toggle("on", k === i); if (k !== i) v.pause(); });
      tabs.forEach((t, k) => t.classList.toggle("on", k === i));
      const v = vids[i]; v.currentTime = 0;
      if (visible) v.play().catch(() => {});
    };
    vids.forEach((v, k) => v.addEventListener("ended", () => show((k + 1) % vids.length)));
    if (!("IntersectionObserver" in window)) { visible = true; show(0); return; }
    new IntersectionObserver((es) => es.forEach((e) => {
      visible = e.isIntersecting;
      if (visible) vids[cur].play().catch(() => {}); else vids[cur].pause();
    }), { threshold: 0.35 }).observe(fig);
  });
  const els = scope.querySelectorAll("[data-az-reveal]");
  if (!("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("in")); return; }
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: 0.35 });
  els.forEach((el) => io.observe(el));
}

export default ADOBE_VIZ;
