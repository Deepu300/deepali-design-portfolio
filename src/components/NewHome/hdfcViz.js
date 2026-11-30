// Infographic blocks for the HDFC Field Force case study.
// Referenced from projectData.js by key (4th item of a section); rendered after the section text.
// Static, trusted markup only. Styles live in new-home.css under ".vz".

const arrow = `<span class="vz-arr" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 12h15m-6-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>`;

const TASKS = {
  verify: { label: "Verify", c: "#6F8FE0" },
  document: { label: "Document", c: "#9B7BC9" },
  record: { label: "Record", c: "#F15A47" },
  assess: { label: "Assess awareness", c: "#E9A23B" },
  evidence: { label: "Capture evidence", c: "#3E9C75" },
  conditional: { label: "Handle conditions", c: "#111" },
};
const tag = k => `<span class="vz-tag" style="--c:${TASKS[k].c}">${TASKS[k].label}</span>`;


// ---------- BC agent audit journey: scroll-driven illustration ----------
const RED = "#F15A47", INK = "#1d1d1f";
const W = 600, H = 1000;
const STOPS = [
  { x: 330, y: 72, tag: "verify", t: "Agent meets the officer at the BC point" },
  { x: 390, y: 214, tag: "verify", t: "Signage, certificate and charges checked" },
  { x: 330, y: 356, tag: "document", t: "Registers handed over for review" },
  { x: 390, y: 498, tag: "record", t: "Customers share feedback, if present" },
  { x: 330, y: 640, tag: "assess", t: "Agent’s awareness of procedures assessed" },
  { x: 390, y: 782, tag: "verify", t: "Agent’s identity verified" },
  { x: 330, y: 924, tag: "evidence", t: "Inside & outside photos, then submit" },
].map(st => ({ ...st, c: TASKS[st.tag].c }));
// smooth path through the stops (Catmull-Rom → cubic Bézier)
const pathD = (() => {
  const P = [{ x: 330, y: 20 }, ...STOPS, { x: 330, y: 985 }];
  let d = `M${P[0].x} ${P[0].y}`;
  for (let i = 0; i < P.length - 1; i++) {
    const p0 = P[i - 1] || P[i], p1 = P[i], p2 = P[i + 1], p3 = P[i + 2] || p2;
    d += ` C${(p1.x + (p2.x - p0.x) / 6).toFixed(1)} ${(p1.y + (p2.y - p0.y) / 6).toFixed(1)} ${(p2.x - (p3.x - p1.x) / 6).toFixed(1)} ${(p2.y - (p3.y - p1.y) / 6).toFixed(1)} ${p2.x} ${p2.y}`;
  }
  return d;
})();
const person = (x, y, c, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})" fill="${c}"><circle cy="-50" r="7.5"/><path d="M-10-39h20a4 4 0 0 1 4 4v19h-28v-19a4 4 0 0 1 4-4z"/><rect x="-9" y="-17" width="7.5" height="17" rx="2.5"/><rect x="1.5" y="-17" width="7.5" height="17" rx="2.5"/></g>`;
const check = (x, y, r = 11, c = RED) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="${c}"/><path d="M${-r * .42} 0l${r * .3} ${r * .32} ${r * .55}-${r * .6}" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const lines = (x, y, w, n, gap = 7) => Array.from({ length: n }, (_, i) => `<rect x="${x}" y="${y + i * gap}" width="${i === n - 1 ? w * .6 : w}" height="2.6" rx="1.3" fill="#d4d4d4"/>`).join("");
const SCENES = [
  // 1 · BC point kiosk
  (c) => `<rect x="-52" y="-28" width="104" height="62" rx="4" fill="#ececec"/>
   ${[0, 1, 2, 3, 4].map(i => `<rect x="${-58 + i * 23.2}" y="-46" width="23.2" height="18" fill="${i % 2 ? "#fff" : c}"/>`).join("")}
   <path d="M-58-28h116" stroke="#e0e0e0"/>
   <rect x="-24" y="-20" width="48" height="13" rx="3" fill="${INK}"/><text x="0" y="-10.5" text-anchor="middle" font-size="9" font-weight="700" fill="#fff" font-family="Inter Tight,system-ui,sans-serif">BC POINT</text>
   <rect x="-12" y="2" width="24" height="32" rx="2" fill="#d2d2d2"/><rect x="22" y="-2" width="20" height="16" rx="2" fill="#fff"/><rect x="-42" y="-2" width="20" height="16" rx="2" fill="#fff"/>`,
  // 2 · office displays
  (c) => `<rect x="-62" y="-44" width="124" height="80" rx="6" fill="#efefef"/>
   <g><rect x="-50" y="-32" width="30" height="40" rx="2" fill="#fff"/><rect x="-50" y="-32" width="30" height="7" fill="${c}"/>${lines(-45, -19, 20, 3)}</g>
   <g><rect x="-14" y="-32" width="30" height="40" rx="2" fill="#fff"/>${lines(-9, -26, 20, 4)}</g>
   <g><rect x="22" y="-32" width="30" height="40" rx="2" fill="#fff"/><circle cx="37" cy="-17" r="7" fill="#d9d9d9"/>${lines(27, -5, 20, 2)}</g>
   ${check(54, -44, 11, c)}`,
  // 3 · registers
  (c) => `<rect x="-46" y="10" width="78" height="14" rx="2" fill="#cfcfcf"/>
   <rect x="-40" y="-4" width="70" height="14" rx="2" fill="#e3e3e3"/>
   <rect x="-50" y="-18" width="80" height="14" rx="2" fill="#bdbdbd"/>
   <rect x="-44" y="-32" width="72" height="14" rx="2" fill="#e8e8e8"/>
   <path d="M38-6l16-8 16 8v30l-16-8-16 8z" fill="#fff" stroke="#d4d4d4"/><path d="M54-14v30" stroke="#d4d4d4"/><path d="M62-12v14l3-3 3 3v-17z" fill="${c}"/>`,
  // 4 · customers
  (c) => `${person(-42, 34, "#d3d3d3", .82)}${person(0, 30, "#bcbcbc", .9)}${person(42, 34, "#d9d9d9", .82)}
   <g transform="translate(26 -46)"><rect x="-22" y="-14" width="44" height="26" rx="13" fill="${c}"/><path d="M-8 12l-4 9 12-9z" fill="${c}"/>${[-9, 0, 9].map(x => `<circle cx="${x}" cy="-1" r="2.6" fill="#fff"/>`).join("")}</g>`,
  // 5 · awareness
  (c) => `<g><rect x="-58" y="-40" width="74" height="50" rx="14" fill="#fff" stroke="#dcdcdc"/><path d="M-36 10l-6 12 16-12z" fill="#fff" stroke="#dcdcdc"/><path d="M-41 9h14" stroke="#fff" stroke-width="2"/>
   <circle cx="-21" cy="-15" r="12" fill="${c}"/><rect x="-22.6" y="-17" width="3.2" height="10" rx="1.6" fill="#fff"/><circle cx="-21" cy="-21.5" r="1.9" fill="#fff"/></g>
   <g transform="rotate(6 40 0)"><rect x="18" y="-30" width="44" height="58" rx="4" fill="#f1f1f1" stroke="#e0e0e0"/>${lines(25, -21, 30, 6)}</g>`,
  // 6 · identity card
  (c) => `<rect x="-52" y="-34" width="104" height="66" rx="9" fill="#fff" stroke="#d8d8d8"/>
   <rect x="-52" y="-34" width="104" height="14" rx="9" fill="#efefef"/><rect x="-52" y="-26" width="104" height="6" fill="#efefef"/>
   <circle cx="-26" cy="5" r="15" fill="#e6e6e6"/><circle cx="-26" cy="0" r="5.5" fill="#bdbdbd"/><path d="M-36 16a10 9 0 0 1 20 0z" fill="#bdbdbd"/>
   ${lines(-4, -6, 44, 3, 9)}${check(50, -36, 11, c)}`,
  // 7 · photo evidence
  (c) => `<g transform="rotate(-8 -30 0)"><rect x="-64" y="-34" width="52" height="44" rx="3" fill="#fff" stroke="#dcdcdc"/><rect x="-59" y="-29" width="42" height="28" fill="#ececec"/><rect x="-52" y="-19" width="28" height="18" fill="#d0d0d0"/><rect x="-52" y="-24" width="28" height="5" fill="${c}"/></g>
   <rect x="-6" y="-50" width="50" height="90" rx="9" fill="${INK}"/><rect x="-1" y="-42" width="40" height="64" rx="3" fill="#f4f4f4"/>
   <rect x="7" y="-26" width="24" height="18" fill="#d7d7d7"/><rect x="7" y="-30" width="24" height="5" fill="${c}"/><rect x="15" y="-16" width="8" height="8" fill="#f4f4f4"/>
   <circle cx="19" cy="31" r="5" fill="#fff"/>${check(46, -48, 11, c)}`,
];
const DOTS = [[-70, 20], [-64, 34], [70, -30], [76, -16], [64, 40], [-58, -40], [82, 10]];

function walkHTML() {
  const n = STOPS.length;
  return `
    <figure class="vz vz-walk" data-walk>
      <figcaption class="vz-k">BC agent audit · scroll to follow the visit</figcaption>
      <div class="vz-walk-stage">
        <svg viewBox="0 0 ${W} ${H}" aria-hidden="true" focusable="false">
          <defs>
            ${STOPS.map((st, i) => `<radialGradient id="vzGlow${i}"><stop offset="0" stop-color="${st.c}" stop-opacity=".28"/><stop offset="1" stop-color="${st.c}" stop-opacity="0"/></radialGradient>`).join("")}
            <linearGradient id="vzTrail" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="${H}">${STOPS.map((st) => `<stop offset="${(st.y / H).toFixed(3)}" stop-color="${st.c}"/>`).join("")}</linearGradient>
          </defs>
          <path class="vz-walk-path" d="${pathD}" fill="none" stroke="#bdbdbd" stroke-width="2" stroke-linecap="round" stroke-dasharray="0.1 8"/>
          <path class="vz-walk-done" d="${pathD}" fill="none" stroke="url(#vzTrail)" stroke-width="2.4" stroke-linecap="round"/>
          ${STOPS.map((st, i) => `
          <g class="vz-ws" data-i="${i}" style="--c:${st.c}">
            <path d="M262 ${st.y}H${st.x - 16}" stroke="#a9a9a9" stroke-width="1.6" stroke-dasharray="0.1 6" stroke-linecap="round"/>
            <circle cx="262" cy="${st.y}" r="3" fill="#a9a9a9"/>
            <g class="vz-scene" transform="translate(${st.x + 104} ${st.y - 4}) scale(.82)">
              <ellipse class="vz-glow" cx="0" cy="8" rx="92" ry="62" fill="url(#vzGlow${i})"/>
              ${DOTS.map(([dx, dy], k) => `<circle class="vz-spark" cx="${dx}" cy="${dy}" r="${k % 3 ? 1.6 : 2.4}" fill="${st.c}"/>`).join("")}
              ${SCENES[i](st.c)}
            </g>
            <circle class="vz-node" cx="${st.x}" cy="${st.y}" r="7" stroke-width="2"/>
          </g>`).join("")}
          <g class="vz-walker" transform="translate(${STOPS[0].x} ${STOPS[0].y})" style="--c:${STOPS[0].c}">
            <ellipse class="vz-shadow" cx="0" cy="0" rx="22" ry="6" opacity=".25"/>
            <ellipse class="vz-shadow" cx="0" cy="0" rx="11" ry="3.2" opacity=".6"/>
            <g class="vz-body" transform="scale(.86)">
              <circle cy="-52" r="8" fill="${INK}"/>
              <path d="M-11-40h22a4 4 0 0 1 4 4v20h-30v-20a4 4 0 0 1 4-4z" fill="${INK}"/>
              <rect class="vz-leg l" x="-9.5" y="-18" width="8" height="18" rx="3" fill="${INK}"/>
              <rect class="vz-leg r" x="1.5" y="-18" width="8" height="18" rx="3" fill="${INK}"/>
            </g>
          </g>
        </svg>
        ${STOPS.map((st, i) => `<p class="vz-wl" data-i="${i}" style="--c:${st.c};top:${(st.y / H * 100).toFixed(2)}%"><i>${i + 1}</i><span>${st.t}</span></p>`).join("")}
      </div>
    </figure>`;
}

// Bind interactive infographics inside a freshly rendered project page.
export function initViz(scope) {
  scope.querySelectorAll("[data-walk]").forEach((fig) => {
    const svg = fig.querySelector("svg");
    const path = svg.querySelector(".vz-walk-path"), done = svg.querySelector(".vz-walk-done");
    const walker = svg.querySelector(".vz-walker"), body = walker.querySelector(".vz-body");
    const groups = [...svg.querySelectorAll(".vz-ws")], labels = [...fig.querySelectorAll(".vz-wl")];
    const L = path.getTotalLength();
    done.style.strokeDasharray = `${L}px ${L}px`;
    // path length at which each stop sits
    const at = STOPS.map((st) => { let best = 0, bd = Infinity; for (let l = 0; l <= L; l += 2) { const p = path.getPointAtLength(l), d = (p.x - st.x) ** 2 + (p.y - st.y) ** 2; if (d < bd) { bd = d; best = l; } } return best; });
    const scroller = fig.closest(".proj") || window;
    let lastLen = at[0], raf = 0, stepT = 0;
    const update = () => {
      raf = 0;
      if (!fig.isConnected) { scroller.removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); return; }
      const r = fig.getBoundingClientRect(), vh = innerHeight;
      if (!r.height) return; // panel still hidden; wait for the first scroll
      const prog = Math.min(1, Math.max(0, (vh * .55 - r.top) / (r.height * .92)));
      const len = Math.max(at[0], Math.min(at[at.length - 1], at[0] + prog * (at[at.length - 1] - at[0])));
      const p = path.getPointAtLength(len), q = path.getPointAtLength(Math.min(L, len + 1));
      const face = q.x < p.x ? -1 : 1;
      walker.setAttribute("transform", `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`);
      body.setAttribute("transform", `scale(${(face * .86).toFixed(2)} .86)`);
      done.style.strokeDashoffset = `${(L - len).toFixed(1)}px`;
      if (Math.abs(len - lastLen) > .5) { fig.classList.add("walking"); clearTimeout(stepT); stepT = setTimeout(() => fig.classList.remove("walking"), 180); }
      lastLen = len;
      let k = 0;
      at.forEach((a, i) => { const on = len >= a - 4; if (on) k = i; groups[i].classList.toggle("on", on); labels[i].classList.toggle("on", on); });
      walker.style.setProperty("--c", STOPS[k].c);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    scroller.addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll, { passive: true });
    update();
  });
}


// ---------- prototype screens: auto-scrolling carousel ----------
// [file, caption, height/width]. Tall screens scroll inside their frame on hover.
const SCREENS = [
  ["01_home.jpg", "Today’s visits", 2.1646],
  ["02_bc_details.jpg", "BC details", 2.5812],
  ["03_checklist_new.jpg", "Inspection checklist", 2.3792],
  ["04_office_empty.jpg", "BC office", 2.9708],
  ["05_office_followup.jpg", "Office follow-up", 3.3583],
  ["06_registers_followups.jpg", "Registers follow-ups", 3.5729],
  ["07_feedback_question.jpg", "Met customers?", 2.1646],
  ["08_feedback_yes_path.jpg", "Feedback: Yes path", 3.6917],
  ["09_feedback_no_path.jpg", "Feedback: No path", 2.3021],
  ["10_awareness_flag.jpg", "Awareness flag", 3.5542],
  ["11_identity_match.jpg", "Identity match", 2.1646],
  ["12_identity_escalation.jpg", "Identity escalation", 3.0542],
  ["13_evidence_empty.jpg", "Evidence", 3.2687],
  ["14_camera_outside.jpg", "Camera: outside", 2.1646],
  ["15_camera_inside.jpg", "Camera: inside", 2.1646],
  ["16_evidence_captured.jpg", "Evidence captured", 3.2687],
  ["17_checklist_progress.jpg", "Checklist progress", 2.3792],
  ["18_review_blocked.jpg", "Review: blocked", 2.1646],
  ["19_review_ready.jpg", "Review: ready", 2.6375],
  ["20_submitted.jpg", "Submitted", 2.1646],
  ["21_home_after.jpg", "Home, after the visit", 2.3083],
];
const FRAME = 2.1653; // phone viewport ratio (750 × 1624)
const shot = ([f, cap, r], i, hidden) => `<li class="vz-shot"${hidden ? ' aria-hidden="true"' : ""}>
    <div class="vz-shot-frame" style="--s:${r > FRAME ? (-(1 - FRAME / r) * 100).toFixed(2) : 0}%;--d:${Math.max(0, (r - FRAME) * 2.2).toFixed(1)}s">
      <img src="/screens/${f}" alt="${hidden ? "" : `Screen ${i + 1}: ${cap}`}" loading="lazy" draggable="false">
    </div>
    <span><i>${String(i + 1).padStart(2, "0")}</i>${cap}</span>
  </li>`;
const screensHTML = () => `
    <figure class="vz vz-car">
      <figcaption class="vz-k">Prototype · ${SCREENS.length} screens</figcaption>
      <div class="vz-car-view">
        <ul class="vz-car-track">${SCREENS.map((s, i) => shot(s, i, false)).join("")}${SCREENS.map((s, i) => shot(s, i, true)).join("")}</ul>
      </div>
    </figure>`;

const HDFC_VIZ = {
  thesis: `
    <figure class="vz vz-quote">
      <span class="vz-k">Core design thesis</span>
      <p class="vz-q">A compliance form should follow the mental model of the person performing the inspection, while preserving the information the bank needs to assess compliance.</p>
      <p class="vz-foot"><b>Simplification should remove friction, not oversight.</b></p>
    </figure>`,

  journey_bc: walkHTML(),
  screens: screensHTML(),

  tension: `
    <figure class="vz">
      <figcaption class="vz-k">The design tension</figcaption>
      <div class="vz-scale">
        <div class="vz-side" style="--c:#6F8FE0"><small>Field officer wants</small><b>Efficiency</b><span>Finish the inspection without unnecessary effort.</span></div>
        <div class="vz-vs">vs</div>
        <div class="vz-side" style="--c:#F15A47"><small>The bank needs</small><b>Evidence &amp; consistency</b><span>Sufficient proof and comparable, reviewable records.</span></div>
      </div>
      <p class="vz-goal">Fewer visible questions at any moment, but <b>every required check and applicable follow-up still captured.</b></p>
    </figure>`,

  journey: `
    <figure class="vz">
      <figcaption class="vz-k">Original inspection journey</figcaption>
      <ol class="vz-flow">
        <li><i>01</i>Visit BC point</li>${arrow}
        <li><i>02</i>Inspect office &amp; records</li>${arrow}
        <li><i>03</i>Gather feedback, verify procedures</li>${arrow}
        <li><i>04</i>Record responses in the app</li>${arrow}
        <li><i>05</i>Capture inside / outside photos</li>${arrow}
        <li class="vz-end"><i>06</i>Submit inspection</li>
      </ol>
      <div class="vz-qrow" aria-label="Original questionnaire structure">
        <span>Q1</span><span>Q2</span><span>Q3</span><span>Q4</span><span>Q5</span><span>Q6</span>
        <em>≈ 40+ questions in broad numbered groups, not in the order work happens</em>
      </div>
    </figure>`,

  sheet: `
    <figure class="vz vz-sheet">
      <figcaption class="vz-k">The original questionnaire · scroll to explore</figcaption>
      <div class="vz-sheet-frame" tabindex="0" aria-label="Original BC visit questionnaire spreadsheet, scrollable">
        <img src="/hdfc-original-questionnaire.jpg" alt="The original BC periodic visit questionnaire: a long spreadsheet of numbered questions, Yes/No responses, next-best-action branches and remarks" loading="lazy">
      </div>
      <p class="vz-goal">Every row mixed a question, a Yes/No response, a branching “next best action” and system remarks, <b>read in spreadsheet order rather than the order of the visit.</b></p>
    </figure>`,

  covered: `
    <figure class="vz">
      <figcaption class="vz-k">What the questionnaire covered</figcaption>
      <div class="vz-grid3">
        <div class="vz-mini"><b>Office</b><span>Signage, certificates, displayed services &amp; charges</span></div>
        <div class="vz-mini"><b>Registers</b><span>Availability and verification of records</span></div>
        <div class="vz-mini"><b>Customer feedback</b><span>Whether customers were met, and their observations</span></div>
        <div class="vz-mini"><b>Awareness &amp; compliance</b><span>KYC/AML, customer rights, complaints, incentives, training</span></div>
        <div class="vz-mini"><b>Identity</b><span>Verification of the BC agent’s identity</span></div>
        <div class="vz-mini"><b>Evidence</b><span>Photos of the interior and exterior</span></div>
      </div>
    </figure>`,

  pains: `
    <figure class="vz">
      <figcaption class="vz-k">Pain points from the questionnaire analysis</figcaption>
      <div class="vz-pains">
        <div><b>Length &amp; density</b><span>More effort just to navigate the form</span></div>
        <div><b>Scattered checks</b><span>Related checks not presented as coherent tasks</span></div>
        <div><b>Unclear wording</b><span>Redundant or ambiguous questions to interpret</span></div>
        <div><b>Irrelevant questions</b><span>Conditional situations created unnecessary prompts</span></div>
        <div><b>Inconsistent data</b><span>Made downstream review harder</span></div>
      </div>
    </figure>
    <figure class="vz vz-quote vz-quote--soft">
      <span class="vz-k">Problem statement</span>
      <p class="vz-q">Field officers need a more intuitive way to complete a compliance-heavy BC inspection on site, because the existing questionnaire creates avoidable cognitive and interaction effort, while the bank still requires complete, accurate and reviewable audit information.</p>
    </figure>`,

  taxonomy: `
    <figure class="vz">
      <figcaption class="vz-k">Task taxonomy: what each question actually asks an officer to do</figcaption>
      <div class="vz-tax">
        <div style="--c:${TASKS.verify.c}"><b>Verify</b><span>Confirm a physical item, document or condition is present or correct.</span></div>
        <div style="--c:${TASKS.document.c}"><b>Document</b><span>Inspect records and capture their status.</span></div>
        <div style="--c:${TASKS.record.c}"><b>Record</b><span>Collect an observation or customer response.</span></div>
        <div style="--c:${TASKS.assess.c}"><b>Assess awareness</b><span>Capture the agent’s understanding of a process.</span></div>
        <div style="--c:${TASKS.evidence.c}"><b>Capture evidence</b><span>Attach photographs as inspection evidence.</span></div>
        <div style="--c:${TASKS.conditional.c}"><b>Handle conditions</b><span>Ask a follow-up only when the previous answer makes it relevant.</span></div>
      </div>
    </figure>`,

  hmw: `
    <figure class="vz vz-quote">
      <span class="vz-k">How might we</span>
      <p class="vz-q">How might we help field officers complete BC inspections efficiently and accurately, by organising the questionnaire around their on-site tasks without compromising the bank’s compliance requirements?</p>
    </figure>`,

  ia: `
    <figure class="vz">
      <figcaption class="vz-k">Before → after: from question groups to inspection tasks</figcaption>
      <div class="vz-ba">
        <div class="vz-before">
          <small>Before</small>
          <span>Q1</span><span>Q2</span><span>Q3</span><span>Q4</span><span>Q5</span><span>Q6</span>
          <p>Navigate numbered groups and interpret what to do next.</p>
        </div>
        <div class="vz-ba-arr">${arrow}</div>
        <ol class="vz-after">
          <small>After</small>
          <li><i>1</i><div><b>BC office</b><span>Location, signage, certificate, services &amp; charges</span></div>${tag("verify")}</li>
          <li><i>2</i><div><b>Registers</b><span>Required registers and documentation</span></div>${tag("document")}</li>
          <li><i>3</i><div><b>Customer feedback</b><span>Only if customers were met</span></div>${tag("record")}</li>
          <li><i>4</i><div><b>Awareness &amp; compliance</b><span>KYC/AML, rights, complaints, incentives, training</span></div>${tag("assess")}</li>
          <li><i>5</i><div><b>Identity</b><span>Verify the agent’s identity</span></div>${tag("verify")}</li>
          <li><i>6</i><div><b>Evidence</b><span>Required inside &amp; outside photographs</span></div>${tag("evidence")}</li>
        </ol>
      </div>
      <p class="vz-goal">Identify the current inspection activity, complete its related checks, <b>move to the next logical activity.</b></p>
    </figure>`,

  decisions: `
    <figure class="vz">
      <figcaption class="vz-k">Five design decisions</figcaption>
      <div class="vz-dec">
        <div><i>01</i><b>Group questions by task</b><span>Checks that happen in the same physical context sit together, e.g. office signage and displayed information.</span></div>
        <div><i>02</i><b>Conditional follow-ups</b><span>Only ask what the previous answer makes relevant.</span></div>
        <div><i>03</i><b>Match the response to the task</b><span>Status for verification, descriptions for observations, photos for evidence.</span></div>
        <div><i>04</i><b>Preserve evidence requirements</b><span>Inside and outside photos stay required; streamlining never drops them.</span></div>
        <div><i>05</i><b>Reduce interpretation effort</b><span>Not just fewer taps: fewer unnecessary decisions and less rework.</span></div>
      </div>
    </figure>`,

  branch: `
    <figure class="vz">
      <figcaption class="vz-k">Conditional follow-up: customer feedback</figcaption>
      <div class="vz-tree">
        <div class="vz-q-node">Met customers?</div>
        <div class="vz-branches">
          <div class="vz-br" style="--c:#3E9C75"><em>Yes</em><div class="vz-node">Show the applicable feedback questions</div></div>
          <div class="vz-br" style="--c:#F15A47"><em>No</em><div class="vz-node">Alternate path: no feedback asked that couldn’t have been collected</div></div>
        </div>
        <div class="vz-merge">Continue to Awareness &amp; compliance</div>
      </div>
      <p class="vz-goal">Separates an <b>unavailable observation</b> from an <b>actual negative response</b>, so the record stays honest.</p>
    </figure>`,

  impact: `
    <figure class="vz">
      <figcaption class="vz-k">Reported outcome</figcaption>
      <div class="vz-impact">
        <div class="vz-big"><b>~20%</b><span>lower task-completion time</span></div>
        <div class="vz-bars" aria-hidden="true">
          <div><small>Original</small><span style="--w:100%"></span></div>
          <div><small>Redesign</small><span class="vz-new" style="--w:80%"></span></div>
          <em>Illustrative, relative to the original. Plus improved data-collection accuracy.</em>
        </div>
      </div>
      <div class="vz-why">
        <div><b>Task grouping</b>${arrow}<span>less mental switching</span></div>
        <div><b>Conditional logic</b>${arrow}<span>no irrelevant follow-ups</span></div>
        <div><b>Clearer wording</b>${arrow}<span>less interpretation effort</span></div>
        <div><b>Explicit evidence tasks</b>${arrow}<span>consistent documentation</span></div>
      </div>
    </figure>`,
};

export default HDFC_VIZ;
