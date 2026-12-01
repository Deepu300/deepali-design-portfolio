// Infographics for the GestureCAPTCHA case study.
// Style: workflow-builder canvas (dotted grid, cream step cards, orange app
// badges, numbered steps, purple connectors, selected card in purple).
// Referenced from projectData.js by key; styles live in new-home.css under ".gz".

const IMG = "/images/gesture-cs/";

// Small orange line icons used inside badges
const I = {
  globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c3 3.2 3 13.8 0 17M12 3.5c-3 3.2-3 13.8 0 17"/>',
  key: '<circle cx="8" cy="12" r="4"/><path d="M12 12h8.5M17 12v3M20 12v2"/>',
  phone: '<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 17.5h2"/>',
  grid: '<rect x="4" y="4" width="16" height="16" rx="1.5"/><path d="M9.3 4v16M14.7 4v16M4 9.3h16M4 14.7h16"/>',
  loop: '<path d="M19 8a8 8 0 1 0 1 6"/><path d="M19 3.5V8h-4.5"/>',
  door: '<path d="M6 20V4h9v16M15 6h3v14H3"/><circle cx="12.5" cy="12" r=".8" fill="currentColor"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
  users: '<circle cx="9" cy="9" r="3.2"/><path d="M3.5 19c.8-3.4 3-5 5.5-5s4.7 1.6 5.5 5"/><circle cx="16.5" cy="8" r="2.6"/><path d="M15.5 13.2c2.4-.2 4.3 1.2 5 4"/>',
  map: '<rect x="3.5" y="4" width="7" height="7" rx="1"/><rect x="13.5" y="4" width="7" height="5" rx="1"/><rect x="13.5" y="12" width="7" height="8" rx="1"/><rect x="3.5" y="14" width="7" height="6" rx="1"/>',
  bolt: '<path d="M13 3 5 13.5h6L10 21l8-10.5h-6z"/>',
  spark: '<path d="M12 3c.8 4.4 2.6 6.2 7 7-4.4.8-6.2 2.6-7 7-.8-4.4-2.6-6.2-7-7 4.4-.8 6.2-2.6 7-7z"/>',
  hand: '<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V11M11 10V4.5a1.5 1.5 0 0 1 3 0V11M14 10.5V6a1.5 1.5 0 0 1 3 0v8c0 4-2.5 7-6 7-3 0-4.5-1.6-6-4.5L3.6 14a1.4 1.4 0 0 1 2.3-1.6L8 15"/>',
  shield: '<path d="M12 3 5 6v5.5c0 4.4 3 8 7 9.5 4-1.5 7-5.1 7-9.5V6z"/><path d="m9 12 2 2 4-4"/>',
  play: '<circle cx="12" cy="12" r="8.5"/><path d="M10 8.5v7l5.5-3.5z"/>',
  peace: '<path d="M9 13 7 4.5a1.4 1.4 0 0 1 2.7-.7L12 11l2.3-7.2a1.4 1.4 0 0 1 2.7.8L14.6 13"/><path d="M8.5 12.5c-1.8.3-2.8 1.8-2.3 3.8.7 3 2.8 4.7 5.8 4.7 3.2 0 5-2.2 5-5 0-1.6-.8-2.8-2.4-3.3"/>',
  thumb: '<path d="M7 11v9H4v-9zM7 11l4-7c1.4 0 2.3 1 2 2.4L12.5 9H18a2 2 0 0 1 2 2.3l-1.2 6.8A2.3 2.3 0 0 1 16.5 20H7"/>',
  check: '<circle cx="12" cy="12" r="8.5"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
  camera: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8.5 7 10 4.5h4L15.5 7"/><circle cx="12" cy="13.5" r="3.5"/>',
  brain: '<path d="M9 4.5a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 3 2.5V4.5zM15 4.5a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-3 2.5V4.5z"/>',
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>',
  tab: '<rect x="3" y="5" width="18" height="15" rx="2"/><path d="M3 9h18M8 5v4"/>',
  vibe: '<rect x="8" y="4" width="8" height="16" rx="2"/><path d="M4.5 9v6M19.5 9v6M2 10.5v3M22 10.5v3"/>',
};
const ico = (k) => `<svg class="gz-ico" viewBox="0 0 24 24" aria-hidden="true">${I[k]}</svg>`;
const ACTS = `<span class="gz-acts" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="8" y="8" width="11" height="11" rx="1.5"/><path d="M5 15V5h10"/></svg><svg viewBox="0 0 24 24"><path d="m4 20 1-4L16 5l3 3L8 19z"/><path d="m14 7 3 3"/></svg></span>`;
const badge = (icon, label) => `<span class="gz-badge">${ico(icon)}${label}</span>`;
const tag = (t, cls = "") => `<span class="gz-tag ${cls}">${t}</span>`;
// A workflow step card
const node = ({ icon, app, n, t, tg = "", cls = "", attrs = "" }) => `
  <div class="gz-node ${cls}" ${attrs}>
    <div class="gz-node-top">${badge(icon, app)}${tg}${ACTS}</div>
    <p class="gz-step">${n ? `<b>${n}.</b> ` : ""}${t}</p>
  </div>`;
const conn = (cls = "") => `<div class="gz-conn ${cls}" aria-hidden="true"><svg viewBox="0 0 12 34" preserveAspectRatio="none"><path d="M6 0v31M2 26l4 5 4-5"/></svg></div>`;
// Research connector: dashed line + arrowhead, lit and flowing once its stage is reached
const rconn = (st) => `<div class="gz-conn gz-rs-link" data-s="${st}" aria-hidden="true"><svg viewBox="0 0 12 34" preserveAspectRatio="none"><path class="ln" d="M6 0v31"/><path class="hd" d="M2 26l4 5 4-5"/></svg></div>`;
const shot = (src, alt, cap) => `<figure class="gz-shot"><div class="gz-shot-img"><img src="${IMG}${src}" alt="${alt}" loading="lazy"></div>${cap ? `<figcaption>${cap}</figcaption>` : ""}</figure>`;

// ---- frustrated journey ----
const JOURNEY = [
  { icon: "globe", app: "Website", t: "Open a site to do one simple thing", feel: "It should take a second.", lvl: 1 },
  { icon: "key", app: "Password", t: "Type a password", feel: "Reused, reset, then forgotten again.", lvl: 2 },
  { icon: "phone", app: "2FA code", t: "Wait for a six-digit code", tg: "phone in another room", feel: "The code goes to a phone that isn’t in your hand.", lvl: 3 },
  { icon: "grid", app: "CAPTCHA", t: "Find every motorcycle in a blurry grid", feel: "Is that a motorcycle? Or just a few pixels?", lvl: 4 },
  { icon: "loop", app: "CAPTCHA", t: "Failed. It starts over", tg: "attempt 2", feel: "In interviews, up to 70% of CAPTCHA attempts needed a second try.", lvl: 5 },
  { icon: "door", app: "Exit", t: "Close the browser and give up", feel: "The journey is ruined before it even begins.", lvl: 6 },
];
// Timeline that winds once, three stops per row, in an 800×400 box
const ROAD = "M90 110H690A100 100 0 0 1 690 310H80";
const STOPS = [[170, 110], [400, 110], [630, 110], [630, 310], [400, 310], [170, 310]];
const FACES = ["calm", "fine", "uneasy", "annoyed", "frustrated", "done"];


// "Why gestures won" cards: each has a small animated visual (plays while on screen)
const WHY = [
  { k: "human", t: "Human by nature", d: "A bot can’t convincingly perform a live human gesture. 21 points on a real hand, tracked live.",
    vis: `<svg class="gz-hand" viewBox="0 0 200 170"><g class="gz-hand-l"><line x1="100" y1="150" x2="76" y2="136" style="--d:0ms"/><line x1="76" y1="136" x2="60" y2="118" style="--d:45ms"/><line x1="60" y1="118" x2="50" y2="101" style="--d:90ms"/><line x1="50" y1="101" x2="42" y2="86" style="--d:135ms"/><line x1="100" y1="150" x2="82" y2="100" style="--d:180ms"/><line x1="82" y1="100" x2="78" y2="72" style="--d:225ms"/><line x1="78" y1="72" x2="76" y2="52" style="--d:270ms"/><line x1="76" y1="52" x2="74" y2="34" style="--d:315ms"/><line x1="82" y1="100" x2="100" y2="97" style="--d:360ms"/><line x1="100" y1="97" x2="100" y2="66" style="--d:405ms"/><line x1="100" y1="66" x2="100" y2="45" style="--d:450ms"/><line x1="100" y1="45" x2="100" y2="25" style="--d:495ms"/><line x1="100" y1="97" x2="117" y2="100" style="--d:540ms"/><line x1="117" y1="100" x2="121" y2="71" style="--d:585ms"/><line x1="121" y1="71" x2="123" y2="51" style="--d:630ms"/><line x1="123" y1="51" x2="125" y2="35" style="--d:675ms"/><line x1="117" y1="100" x2="132" y2="108" style="--d:720ms"/><line x1="100" y1="150" x2="132" y2="108" style="--d:765ms"/><line x1="132" y1="108" x2="141" y2="85" style="--d:810ms"/><line x1="141" y1="85" x2="146" y2="69" style="--d:855ms"/><line x1="146" y1="69" x2="150" y2="55" style="--d:900ms"/></g><g class="gz-hand-d"><circle cx="100" cy="150" r="3.6" style="--d:300ms"/><circle cx="76" cy="136" r="3.6" style="--d:355ms"/><circle cx="60" cy="118" r="3.6" style="--d:410ms"/><circle cx="50" cy="101" r="3.6" style="--d:465ms"/><circle cx="42" cy="86" r="3.6" style="--d:520ms"/><circle cx="82" cy="100" r="3.6" style="--d:575ms"/><circle cx="78" cy="72" r="3.6" style="--d:630ms"/><circle cx="76" cy="52" r="3.6" style="--d:685ms"/><circle cx="74" cy="34" r="3.6" style="--d:740ms"/><circle cx="100" cy="97" r="3.6" style="--d:795ms"/><circle cx="100" cy="66" r="3.6" style="--d:850ms"/><circle cx="100" cy="45" r="3.6" style="--d:905ms"/><circle cx="100" cy="25" r="3.6" style="--d:960ms"/><circle cx="117" cy="100" r="3.6" style="--d:1015ms"/><circle cx="121" cy="71" r="3.6" style="--d:1070ms"/><circle cx="123" cy="51" r="3.6" style="--d:1125ms"/><circle cx="125" cy="35" r="3.6" style="--d:1180ms"/><circle cx="132" cy="108" r="3.6" style="--d:1235ms"/><circle cx="141" cy="85" r="3.6" style="--d:1290ms"/><circle cx="146" cy="69" r="3.6" style="--d:1345ms"/><circle cx="150" cy="55" r="3.6" style="--d:1400ms"/></g></svg>
      <span class="gz-wpill gz-wpill--live">${ico("check")}Live hand</span>` },
  { k: "fast", t: "Fast and playful", d: "One natural movement replaces a puzzle or a code. No retries, no waiting on a phone.",
    vis: `<div class="gz-fast-old">${["Password", "Code", "Grid", "Retry"].map((t, i) => `<span class="gz-wchip" style="--i:${i}">${t}</span>`).join("")}</div>
      <span class="gz-wpill gz-wpill--go">${ico("peace")}Peace<svg class="gz-cursor" viewBox="0 0 24 24"><path d="M6 3v15l4-3.5 2.6 5.5 2.4-1.1-2.6-5.4H18z"/></svg></span>` },
  { k: "phone", t: "No phone needed", d: "Your hands are always with you, which fixes device fragility.",
    vis: `<svg class="gz-rings" viewBox="0 0 320 170" preserveAspectRatio="xMidYMax meet"><path d="M40 170a120 120 0 0 1 240 0"/><path d="M90 170a70 70 0 0 1 140 0"/></svg>
      <span class="gz-wpill gz-wpill--you">You</span>
      <span class="gz-wnode gz-wnode--hand">${ico("hand")}</span>
      <span class="gz-wnode gz-wnode--phone">${ico("phone")}<i>in another room</i></span>` },
  { k: "access", t: "More accessible", d: "No blurry images to read and no tiny targets to tap.",
    vis: `<div class="gz-blur">${Array.from({ length: 9 }, (_, i) => `<i style="--i:${i}"></i>`).join("")}</div>
      <span class="gz-arrow">${'<svg viewBox="0 0 40 12"><path d="M0 6h36M31 2l5 4-5 4"/></svg>'}</span>
      <span class="gz-clear">${ico("peace")}<b>Peace</b></span>` },
];

const GESTURE_VIZ = {
  g_journey: `
    <figure class="gz gz-journey" data-gz-journey data-lvl="1">
      <figcaption class="gz-k">A frustrated user journey</figcaption>
      <div class="gz-road-wrap">
        <div class="gz-road">
          <svg class="gz-road-svg" viewBox="0 0 800 400" preserveAspectRatio="none" aria-hidden="true">
            <path class="gz-road-base" d="${ROAD}"/>
            <path class="gz-road-prog" d="${ROAD}"/>
            <path class="gz-rloop" d="M612 238C580 196 450 196 418 238M428 226l-10 12 14 2"/>
            <circle class="gz-road-end" cx="80" cy="310" r="4"/>
            <g class="gz-road-dot"><circle r="7"/></g>
          </svg>
          ${JOURNEY.map((j, i) => `
          <div class="gz-stop gz-jstep" role="button" tabindex="0" data-i="${i}" data-tone="${Math.min(i, 4)}" style="left:${STOPS[i][0] / 8}%;top:${STOPS[i][1] / 4}%">
            <span class="gz-stop-ico">${ico(j.icon)}</span>
            <span class="gz-stop-pin"></span>
            <span class="gz-stop-lab"><b>${j.app}</b><em>${j.t}</em>${j.tg ? `<i>${j.tg}</i>` : ""}</span>
          </div>`).join("")}
        </div>
      </div>
    </figure>`,

  g_quote: `
    <figure class="gz gz-quote">
      ${node({ icon: "spark", app: "The question", t: "If security is supposed to make us feel safe, why does it make us feel so frustrated?", cls: "gz-node--sel gz-node--big" })}
    </figure>`,

  g_research: `
    <figure class="gz gz-rs" data-gz-research>
      <figcaption class="gz-k">Research · from raw stories to one question</figcaption>
      <div class="gz-canvas gz-flowv">
        <div class="gz-row3 gz-rs-stage" data-s="0" role="button" tabindex="0">
          ${node({ icon: "eye", app: "Observation", n: 1, t: "Watched real login sessions" })}
          ${node({ icon: "chat", app: "Reddit", n: 2, t: "Read threads where the frustration is raw" })}
          ${node({ icon: "users", app: "Interviews", n: 3, t: "Ran 10 interviews", tg: tag("10 people") })}
        </div>
        <div class="gz-merge gz-rs-link" data-s="1" aria-hidden="true"><svg viewBox="0 0 300 40" preserveAspectRatio="none"><path class="ln" d="M50 0v14c0 8 6 12 14 12h86M250 0v14c0 8-6 12-14 12H150M150 0v35"/><path class="hd" d="M146 30l4 5 4-5"/></svg></div>
        ${node({ icon: "map", app: "Affinity map", n: 4, t: "Grouped every pain point; five themes emerged", cls: "gz-rs-stage", attrs: 'data-s="1" role="button" tabindex="0"' })}
        ${rconn(2)}
        <div class="gz-themes gz-rs-stage" data-s="2" role="button" tabindex="0">
          ${["Login fatigue", "Device fragility", "CAPTCHA frustration", "Distrust of current methods", "Unreliable “remember me” promises"].map((t) => `<span class="gz-theme">${t}</span>`).join("")}
        </div>
        ${rconn(3)}
        ${node({ icon: "bolt", app: "The paradox", n: 5, t: "People want strong protection. What they hate is friction that feels pointless.", cls: "gz-rs-stage", attrs: 'data-s="3" role="button" tabindex="0"' })}
        ${rconn(4)}
        ${node({ icon: "spark", app: "How might we", n: 6, t: "Design an AI-based authentication system that keeps users secure while reducing friction?", tg: tag("challenge"), cls: "gz-rs-stage", attrs: 'data-s="4" role="button" tabindex="0"' })}
      </div>
    </figure>`,

  g_offload: `
    <figure class="gz">
      <figcaption class="gz-k">What the AI should do, and what it shouldn’t</figcaption>
      <div class="gz-offload gz-offload--solo">
        <div class="gz-canvas gz-chain gz-chain--tight">
          ${node({ icon: "users", app: "Person", n: 1, t: "Starts the check", tg: tag("in charge") })}
          ${conn()}
          ${node({ icon: "spark", app: "AI", n: 2, t: "Handles the tedious checking", tg: tag("on-device") })}
          ${conn()}
          ${node({ icon: "check", app: "Person", n: 3, t: "Says yes", cls: "gz-node--sel" })}
        </div>
      </div>
    </figure>`,

  g_ideas: `
    <figure class="gz">
      <figcaption class="gz-k">Three ways to replace CAPTCHAs and 2FA</figcaption>
      <div class="gz-canvas gz-paths">
        <div class="gz-paths-root">${node({ icon: "bolt", app: "Explore", n: 1, t: "Replace CAPTCHAs and 2FA" })}</div>
        <div class="gz-split" aria-hidden="true"><svg viewBox="0 0 300 44" preserveAspectRatio="none"><path d="M150 0v14M150 14c0 6-4 8-10 8H60c-6 0-10 4-10 10v8M150 14c0 6 4 8 10 8h80c6 0 10 4 10 10v8M150 14v26"/></svg></div>
        <div class="gz-row3">
          <div class="gz-path gz-path--win">${node({ icon: "hand", app: "Gesture-based", n: "A", t: "Show a short sequence of hand signs to the camera", tg: tag("Chosen", "gz-tag--win"), cls: "gz-node--sel" })}</div>
          <div class="gz-path">${node({ icon: "vibe", app: "Haptics-based", n: "B", t: "Your phone plays a vibration rhythm and you tap it back, like a memory game", tg: tag("Fallback", "gz-tag--amber") })}<p>Kept as the option for devices without a camera.</p></div>
          <div class="gz-path">${node({ icon: "brain", app: "Adaptive AI", n: "C", t: "Logs you in from trusted places, networks and behaviour, such as typing rhythm", tg: tag("Set aside") })}<p>Powerful, but invisible checks can feel unsettling and give users no sense of control.</p></div>
        </div>
      </div>
    </figure>`,

  g_why: `
    <figure class="gz gz-wins4" data-gz-why>
      <div class="gz-wgrid">
        ${WHY.map((w, i) => `
        <div class="gz-wcard" data-tone="${i}" role="button" tabindex="0" aria-label="${w.t}">
          <div class="gz-wvis gz-wvis--${w.k}" aria-hidden="true">${w.vis}</div>
          <div class="gz-wtxt"><h3>${w.t}</h3><p>${w.d}</p></div>
        </div>`).join("")}
      </div>
    </figure>`,

  g_hood: `
    <figure class="gz">
      <figcaption class="gz-k">From camera to check, all inside the browser</figcaption>
      <div class="gz-canvas gz-hoodrow">
        ${node({ icon: "camera", app: "Camera", n: 1, t: "Video stays in the browser", tg: tag("local") })}
        <div class="gz-connh" aria-hidden="true"><svg viewBox="0 0 34 12"><path d="M0 6h31M26 2l5 4-5 4"/></svg></div>
        ${node({ icon: "spark", app: "ML5.js", n: 2, t: "Tracks 21 hand landmarks", tg: tag("AI"), cls: "gz-node--sel" })}
        <div class="gz-connh" aria-hidden="true"><svg viewBox="0 0 34 12"><path d="M0 6h31M26 2l5 4-5 4"/></svg></div>
        ${node({ icon: "shield", app: "Check", n: 3, t: "Real, live hand + matching gesture" })}
      </div>
    </figure>`,

  g_impact: `
    <figure class="gz">
      <div class="gz-grid2 gz-wins">
        ${[["check", "One natural step", "Replaces puzzles, retries and six-digit codes."], ["loop", "No failure loop", "First-try success means no re-triggered checks and no abandoned sessions."], ["phone", "No phone dependency", "Your hands are always with you."], ["lock", "Private by design", "Nothing is stored, so there’s no video to leak."], ["users", "No one left behind", "Try another method keeps a path open for anyone without a camera."]].map(([ic, t, d]) => `<div class="gz-node gz-why">${badge(ic, t)}<p>${d}</p></div>`).join("")}
      </div>
    </figure>`,
};

// The solution steps and their prototype frames
// The new journey, synced to the edited prototype video (gesture-flow.mp4).
// at: start time in seconds; box: highlight [left, top, right, bottom] in % of the video frame
const FLOW = [
  { icon: "shield", app: "Heads-up", t: "Prove you’re human", tg: "no passwords", d: "No passwords, no puzzles: just three quick gestures.", at: 0, box: [15.5, 13.5, 87.5, 27.5] },
  { icon: "play", app: "Opt in", t: "You start it and allow the camera", d: "Nothing switches on until you press Start verification.", at: 2.85, box: [26.5, 25, 76.5, 67] },
  { icon: "hand", app: "Gesture 1", t: "Show an open palm", tg: "1 of 3", d: "Each prompt shows an icon and a name. Get it right and the screen bursts into confetti and emoji.", at: 5.0, box: [18.5, 60.8, 84.5, 71.5] },
  { icon: "peace", app: "Gesture 2", t: "Make a peace sign", tg: "2 of 3", d: "A random sequence makes it hard to fake with a photo or a recording, and every success gets its own little celebration.", at: 8.0, box: [18.5, 60.8, 84.5, 71.5] },
  { icon: "thumb", app: "Gesture 3", t: "Give a thumbs up", tg: "3 of 3", d: "Each gesture is checked live, right in the browser.", at: 10.75, box: [18.5, 60.8, 84.5, 71.5] },
  { icon: "check", app: "Verified", t: "You’re through", d: "A green tick and one last shower of confetti, without ever leaving the page.", at: 13.5, box: [15.5, 34.5, 87.5, 73] },
];
const MODELS = [
  ["peace", "Clarity", "If I don’t know the name of a gesture, I can’t be expected to perform it.", "Every gesture shows an icon beside its name"],
  ["lock", "Privacy", "If my camera is on for a security check, it could be recording me.", "A plain note: your image isn’t stored; your gesture is verified locally"],
  ["play", "Control", "I want to start the interaction, not have the system surprise me.", "The camera turns on only after you press Start; Try another method is always there"],
  ["tab", "Trust", "If it opens in a new tab, it looks like spam.", "The whole check stays inside the same page"],
  ["globe", "Stay put", "I don’t want to leave the website I’m already on.", "The check is a pop-up on top of the page you came to, so you never leave it"],
  ["eye", "Readiness", "I need to know what’s about to happen before I’m asked to do something.", "A heads-up screen prepares people before the camera starts"],
];

// Templates that use FLOW / MODELS are built once that data exists
function buildLate() {
  GESTURE_VIZ.g_flow = `
    <figure class="gz gz-sol" data-gz-flow>
      <figcaption class="gz-k">The new journey, in the working prototype</figcaption>
      <div class="gz-solcard">
        <div class="gz-vid">
          <div class="gz-vid-frame">
            <video src="${IMG}gesture-flow.mp4" poster="${IMG}gesture-flow-poster.jpg" muted playsinline loop preload="metadata" aria-label="The working GestureCAPTCHA prototype: heads-up, camera opt-in, open palm, peace sign, thumbs up, verified"></video>
            ${FLOW.map((f, i) => `<span class="gz-hl" data-i="${i}" style="left:${f.box[0]}%;top:${f.box[1]}%;width:${f.box[2] - f.box[0]}%;height:${f.box[3] - f.box[1]}%"><em>${i + 1}</em></span>`).join("")}
            <span class="gz-delight" aria-hidden="true">🎉 Confetti, not another puzzle</span>
            <div class="gz-vid-bar" aria-hidden="true">${FLOW.map((f, i) => `<i data-i="${i}"></i>`).join("")}</div>
          </div>
          <a class="gz-try" href="https://deepu300.github.io/Gesture-Based-Model/" target="_blank" rel="noopener">Try the model<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg></a>
        </div>
        <ol class="gz-sollist">
          ${FLOW.map((f, i) => `
          <li class="gz-fstep" data-i="${i}" data-tone="${i % 5}" role="button" tabindex="0">
            <span class="gz-sdot">${ico(f.icon)}</span>
            <div class="gz-stxt">
              <small>${f.app}${f.tg ? ` · ${f.tg}` : ""}</small>
              <b>${f.t}</b>
              <p>${f.d}</p>
              ${i === 0 ? `<i class="gz-alt">or: Try another method</i>` : ""}
            </div>
          </li>`).join("")}
        </ol>
      </div>
    </figure>`;
  GESTURE_VIZ.g_models = `
    <figure class="gz gz-mm" data-gz-mm>
      <figcaption class="gz-k">Six beliefs → six design decisions</figcaption>
      <div class="gz-mmcard">
        <div class="gz-mmhead" aria-hidden="true"><span>What people told me</span><span></span><span>What I designed</span></div>
        ${MODELS.map(([ic, k, q, d], i) => `
        <div class="gz-mmrow" data-tone="${i % 5}" style="--i:${i}">
          <div class="gz-mmq"><span class="gz-mmtag">${ico(ic)}${k}</span><p>“${q}”</p></div>
          <span class="gz-mmarrow" aria-hidden="true"><svg viewBox="0 0 34 12"><path d="M0 6h31M26 2l5 4-5 4"/></svg></span>
          <div class="gz-mmd"><span class="gz-mmchk">${ico("check")}</span><p>${d}</p></div>
        </div>`).join("")}
      </div>
    </figure>`;
}
buildLate();

// Shared stepper: auto-advances while on screen; tapping a step selects it and pauses briefly
function stepper(fig, stepSel, onStep, seq, ms) {
  const steps = [...fig.querySelectorAll(stepSel)];
  let k = 0, t = 0, on = false, hold = 0;
  const set = (i) => { steps.forEach((s, j) => { s.classList.toggle("gz-node--sel", j === i); s.classList.toggle("gz-done", j < i); }); onStep(i); };
  const tick = () => { if (!fig.isConnected || !on) return; set(seq[k]); const wait = Array.isArray(ms) ? ms[k] : ms; k = (k + 1) % seq.length; t = setTimeout(tick, wait); };
  const play = () => { clearTimeout(t); on = true; tick(); };
  steps.forEach((s, j) => {
    const pick = () => { clearTimeout(t); clearTimeout(hold); set(j); k = Math.max(0, seq.indexOf(j)) + 1; if (k >= seq.length) k = 0; hold = setTimeout(() => { if (on) tick(); }, 7000); };
    s.addEventListener("click", pick);
    s.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } });
  });
  set(seq[0]);
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!("IntersectionObserver" in window)) { play(); return; }
  new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting && !on) play();
    else if (!e.isIntersecting && on) { on = false; clearTimeout(t); clearTimeout(hold); }
  }), { threshold: 0.35 }).observe(fig);
}

export function initGestureViz(scope) {
  // pastel tones, cycled per visual (calendar-style cards)
  scope.querySelectorAll(".gz").forEach((g) => g.querySelectorAll(".gz-node:not([data-tone]), .gz-why").forEach((n, i) => { n.dataset.tone = i % 5; }));
  scope.querySelectorAll("[data-gz-journey]").forEach((fig) => {
    const loop = fig.querySelector(".gz-rloop"), road = fig.querySelector(".gz-road-prog"), dot = fig.querySelector(".gz-road-dot");
    const L = road.getTotalLength();
    road.style.strokeDasharray = L;
    // length along the road for each stop
    const at = STOPS.map(([x, y]) => { let best = 0, bd = Infinity; for (let s = 0; s <= L; s += 2) { const p = road.getPointAtLength(s), d = (p.x - x) ** 2 + (p.y - y) ** 2; if (d < bd) { bd = d; best = s; } } return best; });
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cur = at[0], raf = 0;
    const svg = fig.querySelector(".gz-road-svg");
    // the road stretches taller on phones; keep the marker round
    const draw = () => { road.style.strokeDashoffset = L - cur; const p = road.getPointAtLength(cur), r = svg.getBoundingClientRect(); const k = r.width && r.height ? (r.width / 800) / (r.height / 400) : 1; dot.setAttribute("transform", `translate(${p.x} ${p.y}) scale(1 ${k})`); };
    addEventListener("resize", draw);
    const go = (target) => {
      cancelAnimationFrame(raf);
      if (still) { cur = target; draw(); return; }
      const from = cur, t0 = performance.now(), dur = 650 + Math.min(700, Math.abs(target - from) * 0.9);
      const f = (now) => { const k = Math.min(1, (now - t0) / dur), e = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2; cur = from + (target - from) * e; draw(); if (k < 1) raf = requestAnimationFrame(f); };
      raf = requestAnimationFrame(f);
    };
    draw();
    stepper(fig, ".gz-jstep", (i) => {
      const j = JOURNEY[i];
      loop.classList.toggle("on", i === 4);
      fig.dataset.lvl = j.lvl;
      fig.dataset.tone = Math.min(i, 4);
      go(at[i]);
    }, [0, 1, 2, 3, 4, 3, 4, 5], [2100, 2100, 2400, 2200, 1900, 1500, 2100, 3800]);
  });
  // Mental models: rows ease in once, top to bottom
  scope.querySelectorAll("[data-gz-mm]").forEach((fig) => {
    if (!("IntersectionObserver" in window)) { fig.classList.add("in"); return; }
    fig.classList.add("pre");
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { fig.classList.add("in"); io.disconnect(); } }), { threshold: 0.2 });
    io.observe(fig);
  });
  // Why cards: animate while on screen; tap replays a card
  scope.querySelectorAll("[data-gz-why]").forEach((fig) => {
    const cards = [...fig.querySelectorAll(".gz-wcard")];
    const replay = (c) => { c.classList.remove("play"); void c.offsetWidth; c.classList.add("play"); };
    cards.forEach((c) => {
      c.addEventListener("click", () => replay(c));
      c.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); replay(c); } });
    });
    if (!("IntersectionObserver" in window)) { cards.forEach((c) => c.classList.add("play")); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) e.target.classList.add("play"); else e.target.classList.remove("play"); }), { threshold: 0.4 });
    cards.forEach((c) => io.observe(c));
  });
  // Research: stages light up top to bottom, arrows flow downward into each one
  scope.querySelectorAll("[data-gz-research]").forEach((fig) => {
    const stages = [...fig.querySelectorAll(".gz-rs-stage")], links = [...fig.querySelectorAll(".gz-rs-link")];
    const waits = [2200, 2000, 2600, 2200, 4000];
    let cur = 0, t = 0, hold = 0, on = false;
    const set = (c) => {
      cur = c;
      stages.forEach((st) => {
        const k = +st.dataset.s;
        st.classList.toggle("on", k === c); st.classList.toggle("past", k < c); st.classList.toggle("todo", k > c);
        (st.classList.contains("gz-node") ? [st] : [...st.querySelectorAll(".gz-node")]).forEach((n) => n.classList.toggle("gz-node--sel", k === c));
      });
      links.forEach((l) => l.classList.toggle("lit", +l.dataset.s <= c));
    };
    const tick = () => { if (!on || !fig.isConnected) return; t = setTimeout(() => { set((cur + 1) % stages.length); tick(); }, waits[cur]); };
    stages.forEach((st) => {
      const pick = () => { clearTimeout(t); clearTimeout(hold); set(+st.dataset.s); hold = setTimeout(tick, 5000); };
      st.addEventListener("click", pick);
      st.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } });
    });
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { set(stages.length - 1); return; }
    set(0);
    if (!("IntersectionObserver" in window)) { on = true; tick(); return; }
    new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting && !on) { on = true; set(0); tick(); }
      else if (!e.isIntersecting && on) { on = false; clearTimeout(t); clearTimeout(hold); }
    }), { threshold: 0.3 }).observe(fig);
  });
  // New journey: the video drives the highlighted step; tapping a step jumps the video there
  scope.querySelectorAll("[data-gz-flow]").forEach((fig) => {
    const v = fig.querySelector("video"), steps = [...fig.querySelectorAll(".gz-fstep")];
    const hls = [...fig.querySelectorAll(".gz-hl")], bars = [...fig.querySelectorAll(".gz-vid-bar i")], joy = fig.querySelector(".gz-delight");
    // moments in the video where a gesture succeeds and confetti fires
    const PARTY = [[7.0, 7.95], [9.75, 10.7], [12.5, 15.4]];
    let cur = -1;
    const show = (i) => {
      if (i === cur) return; cur = i;
      steps.forEach((s, j) => { s.classList.toggle("on", j === i); s.classList.toggle("past", j < i); });
      hls.forEach((h, j) => h.classList.toggle("on", j === i));
    };
    const stepAt = (t) => { let i = 0; FLOW.forEach((f, j) => { if (t >= f.at) i = j; }); return i; };
    const sync = () => {
      const t = v.currentTime, i = stepAt(t);
      show(i);
      const party = PARTY.some(([a, b]) => t >= a && t < b);
      joy.classList.toggle("on", party);
      fig.classList.toggle("gz-party", party);
      bars.forEach((b, j) => {
        const st = FLOW[j].at, en = j + 1 < FLOW.length ? FLOW[j + 1].at : v.duration || 15.4;
        b.style.setProperty("--p", Math.max(0, Math.min(1, (t - st) / (en - st))));
      });
    };
    v.addEventListener("timeupdate", sync);
    let raf = 0; const loop = () => { sync(); if (!v.paused) raf = requestAnimationFrame(loop); };
    v.addEventListener("play", () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(loop); });
    const pick = (i) => { v.currentTime = FLOW[i].at + 0.05; show(i); sync(); v.play().catch(() => {}); };
    steps.forEach((s, j) => {
      s.addEventListener("click", () => pick(j));
      s.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(j); } });
    });
    bars.forEach((b, j) => b.addEventListener("click", () => pick(j)));
    show(0);
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still) return;
    if (!("IntersectionObserver" in window)) { v.play().catch(() => {}); return; }
    new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }), { threshold: 0.35 }).observe(fig);
  });
}

export default GESTURE_VIZ;
