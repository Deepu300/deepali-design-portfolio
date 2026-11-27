// About page: static markup + behaviour (draggable photo pile, cursor-following
// painted eyes, jiggly heading, love chips, click-anywhere stickers).
import { burst } from "../NavFx/navFx";

const C = { ink: "#161B3F", blue: "#6F8FE0", red: "#F15A47", pink: "#F6B8E8", peach: "#FFC9AE", plum: "#9B7FD4", yellow: "#FFD96A", mint: "#A6E6C6", peri: "#A9B6F2" };
const EMAIL = "deepalibabuta@gmail.com";

const starPath = (n, ro, ri) => { let p = ""; for (let i = 0; i < n * 2; i++) { const r = i % 2 ? ri : ro, a = Math.PI * i / n - Math.PI / 2; p += (i ? "L" : "M") + (20 + r * Math.cos(a)).toFixed(1) + " " + (20 + r * Math.sin(a)).toFixed(1); } return p + "Z"; };
const SH = {
  star: (c) => `<svg viewBox="0 0 40 40"><path d="${starPath(5, 19, 8.5)}" fill="${c}" stroke="${c}" stroke-width="2" stroke-linejoin="round"/></svg>`,
  burst: (c) => `<svg viewBox="0 0 40 40"><path d="${starPath(10, 19, 13)}" fill="${c}"/></svg>`,
  sparkle: (c) => `<svg viewBox="0 0 40 40"><path d="M20 2 C22 14 26 18 38 20 C26 22 22 26 20 38 C18 26 14 22 2 20 C14 18 18 14 20 2Z" fill="${c}"/></svg>`,
  flower: (c) => `<svg viewBox="0 0 40 40"><g fill="${c}"><circle cx="20" cy="9" r="8"/><circle cx="31" cy="17" r="8"/><circle cx="27" cy="30" r="8"/><circle cx="13" cy="30" r="8"/><circle cx="9" cy="17" r="8"/></g><circle cx="20" cy="21" r="6" fill="#FFD96A"/></svg>`,
  heart: (c) => `<svg viewBox="0 0 40 40"><path d="M20 35 C6 25 2 18 2 12 A9 9 0 0 1 20 8 A9 9 0 0 1 38 12 C38 18 34 25 20 35Z" fill="${c}"/></svg>`,
  squiggle: (c) => `<svg viewBox="0 0 80 24"><path d="M3 14 Q13 2 23 12 T43 12 T63 12 T78 10" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/></svg>`,
  ring: (c) => `<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="14" fill="none" stroke="${c}" stroke-width="6"/></svg>`,
  smile: (c) => `<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="18" fill="${c}"/><circle cx="14" cy="16" r="2.4" fill="#161B3F"/><circle cx="26" cy="16" r="2.4" fill="#161B3F"/><path d="M12 23 Q20 31 28 23" fill="none" stroke="#161B3F" stroke-width="2.4" stroke-linecap="round"/></svg>`,
};
const BLOB = (c) => `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 4c9 0 15 6 15 14 0 6-4 10-8 12v5a3.5 3.5 0 0 1-7 0v-3h-1v3a3.5 3.5 0 0 1-7 0v-5c-4-2-8-6-8-12C4 10 11 4 20 4Z" fill="${c}"/><circle cx="14.5" cy="16" r="5" fill="#fff"/><circle cx="25.5" cy="16" r="5" fill="#fff"/><circle class="ab-pu" cx="14.5" cy="16" r="2.3" fill="#161B3F"/><circle class="ab-pu" cx="25.5" cy="16" r="2.3" fill="#161B3F"/></svg>`;

const ICON = {
  cup: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5Z"/><path d="M16 11h1.5a2.5 2.5 0 0 1 0 5H16"/><path d="M9 3c0 1.5 1 1.5 1 3M12 3c0 1.5 1 1.5 1 3"/></svg>`,
  paw: `<svg viewBox="0 0 24 24" fill="currentColor"><ellipse cx="7" cy="9" rx="2" ry="2.6"/><ellipse cx="12" cy="6.5" rx="2" ry="2.6"/><ellipse cx="17" cy="9" rx="2" ry="2.6"/><path d="M12 12c3 0 5.5 3 5.5 5.2 0 1.8-1.6 2.3-3 1.8-1-.4-1.6-.6-2.5-.6s-1.5.2-2.5.6c-1.4.5-3-.1-3-1.8C6.5 15 9 12 12 12Z"/></svg>`,
  eye: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>`,
  city: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3 21V10l5-3v14M8 21V4l6 3v14M14 21v-9l7 2v7M2 21h20"/></svg>`,
  fork: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M7 3v7a3 3 0 0 0 6 0V3M10 3v18M17 3c-2 2-2 6 0 8v10"/></svg>`,
};

const PHOTOS = [
  ["/img1.jpg", "my favourite coworkers", C.peach],
  ["/img2.jpeg", "overpriced coffee, again", C.pink],
  ["/img6.jpeg", "brooklyn bridge, obviously", "#fff"],
  ["/img5.jpeg", "yellow cab spotting", C.yellow],
  ["/img8.jpeg", "pasta = happiness", C.mint],
  ["/img4.jpeg", "new shoes, who dis", "#fff"],
  ["/img9.jpeg", "city lights", C.peri],
  ["/img3.jpeg", "people watching", "#fff"],
];

const LIKES = [
  ["Overpriced coffee", ICON.cup, C.peach],
  ["Petting dogs", ICON.paw, C.yellow],
  ["Painting eyes", ICON.eye, C.pink],
  ["NYC walks", ICON.city, C.mint],
  ["Pasta nights", ICON.fork, "#fff"],
];

const WHY = [
  ["I design for emotion.", "I design to evoke emotion and reflection — creating moments that feel as much as they function. From mapping emotions through texture to crafting wellness-centered interactions that pull people away from screens, I’m drawn to how design can deepen our connection with ourselves and the world around us.", "#FFFDF8", "heart"],
  ["I actively seek feedback.", "I see feedback as collaboration, not critique. I actively seek out different perspectives — from mentors, peers, and users — because they challenge my assumptions and help my work grow in directions I might not have seen on my own.", "#FFE3D6", "talk"],
  ["I adapt to the situation.", "I’ve learned to forgo the “perfect” design process — embracing uncertainty, making the most of what’s at hand, and carrying a get-started-and-figure-it-out energy.", "#F9E0F5", "morph"],
];
const WHY_ART = {
  heart: `<span class="ab-art ab-art--heart">${SH.heart(C.red)}</span><span class="ab-art ab-art--s1">${SH.sparkle(C.yellow)}</span>`,
  talk: `<span class="ab-art ab-art--b1"><svg viewBox="0 0 60 44"><path d="M6 4h48a4 4 0 0 1 4 4v20a4 4 0 0 1-4 4H22l-10 9v-9H6a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4Z" fill="${C.blue}"/><circle cx="18" cy="18" r="3" fill="#fff"/><circle cx="30" cy="18" r="3" fill="#fff"/><circle cx="42" cy="18" r="3" fill="#fff"/></svg></span><span class="ab-art ab-art--b2"><svg viewBox="0 0 50 38"><path d="M46 4H6a4 4 0 0 0-4 4v16a4 4 0 0 0 4 4h26l8 7v-7h6a4 4 0 0 0 4-4V8a4 4 0 0 0-4-4Z" fill="${C.plum}"/><path d="M14 16h22" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg></span>`,
  morph: `<span class="ab-art ab-art--morph"></span><span class="ab-art ab-art--s2">${SH.star(C.blue)}</span>`,
};

const EYES = [["#6F8FE0", "#FFC9AE"], ["#8B5E3C", "#F3B9A0"], ["#3E9C6E", "#FFD2BE"]];
const eyeSvg = ([iris, lid], i) => `
<button class="ab-eye" type="button" aria-label="Blink">
  <svg viewBox="0 0 140 84">
    <defs><clipPath id="abEye${i}"><path d="M6 42 Q70 -8 134 42 Q70 92 6 42Z"/></clipPath></defs>
    <path d="M6 42 Q70 -8 134 42 Q70 92 6 42Z" fill="#fff"/>
    <g clip-path="url(#abEye${i})">
      <g class="ab-iris"><circle cx="70" cy="42" r="22" fill="${iris}"/><circle cx="70" cy="42" r="22" fill="none" stroke="rgba(0,0,0,.18)" stroke-width="3"/><circle cx="70" cy="42" r="10" fill="#161B3F"/><circle cx="76" cy="35" r="4" fill="#fff"/></g>
      <rect class="ab-lid" x="0" y="-84" width="140" height="84" fill="${lid}"/>
    </g>
    <path d="M6 42 Q70 -8 134 42 Q70 92 6 42Z" fill="none" stroke="#161B3F" stroke-width="3.5" stroke-linejoin="round"/>
    <g stroke="#161B3F" stroke-width="3.5" stroke-linecap="round"><path d="M30 24 L22 12"/><path d="M50 14 L46 2"/><path d="M70 11 V0"/><path d="M90 14 L94 2"/><path d="M110 24 L118 12"/></g>
  </svg>
</button>`;

const BANDS = ["Product designer", "Eye painter", "Dog petter", "Coffee critic", "NYU", "Storyteller", "Curious human", "Builder"];
const bandRow = (cols) => BANDS.map((t, i) => `<span>${t}</span><i>${SH.star(cols[i % cols.length])}</i>`).join("");

export const ABOUT_HTML = `
<div class="ab" id="ab">
  <section class="ab-hero">
    <div class="ab-float" aria-hidden="true">
      <span class="ab-fl" style="--d:1.4;left:2%;top:6%;width:44px">${SH.sparkle(C.yellow)}</span>
      <span class="ab-fl" style="--d:.8;left:44%;top:2%;width:30px">${SH.star(C.red)}</span>
      <span class="ab-fl" style="--d:1.1;left:38%;bottom:6%;width:70px">${SH.squiggle(C.blue)}</span>
      <span class="ab-fl" style="--d:.6;right:3%;top:4%;width:38px">${SH.flower(C.pink)}</span>
      <span class="ab-fl" style="--d:1.6;right:46%;top:42%;width:22px">${SH.ring(C.plum)}</span>
    </div>
    <div class="ab-hero__txt">
      <span class="ab-tag"><i>${SH.sparkle(C.red)}</i> About me</span>
      <h1 class="ab-h1" aria-label="Hey fellow human bean!">
        <span class="ab-w">Hey</span> <span class="ab-w">fellow</span><br>
        <span class="ab-w">human</span> <span class="ab-nw"><span class="ab-bean"><span class="ab-w">bean</span><button class="ab-beanbud" type="button" aria-label="Say hi to the bean">${BLOB(C.red)}<span class="ab-say">hi!!</span></button></span><span class="ab-w">!</span></span>
      </h1>
      <p class="ab-lead">I’m Deepali Babuta, a Product Designer based in New York, currently in my final year of MS in Integrated Design and Media at NYU.</p>
      <p class="ab-copy">I’m a creative individual passionate about crafting meaningful experiences that stir emotions. When not designing you’ll find me hanging out at an overpriced coffee place, petting dogs or painting eyes <span class="ab-aside">(yes v specific :) )</span></p>
      <div class="ab-likes">
        <p class="ab-mini">Things that make me happy — tap them</p>
        <div class="ab-chips">${LIKES.map(([t, ic, c]) => `<button class="ab-chip" type="button" style="--c:${c}" aria-pressed="false"><i>${ic}</i>${t}</button>`).join("")}</div>
      </div>
    </div>
    <div class="ab-pilewrap">
      <div class="ab-pile" id="abPile">
        ${PHOTOS.map(([src, cap, c], i) => `<figure class="ab-pol" style="--bg:${c}" data-i="${i}"><img src="${src}" alt="${cap}" draggable="false" loading="${i < 4 ? "eager" : "lazy"}"><figcaption>${cap}</figcaption><span class="ab-tape" aria-hidden="true"></span></figure>`).join("")}
      </div>
      <div class="ab-pilebar">
        <span class="ab-hint"><svg viewBox="0 0 60 30" aria-hidden="true"><path d="M4 24 Q20 2 50 10" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M42 4 L51 10 L42 15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>drag the photos around</span>
        <button class="ab-shuffle" type="button"><span aria-hidden="true">↻</span> Shuffle</button>
      </div>
    </div>
  </section>

  <div class="ab-bands" aria-hidden="true">
    <div class="ab-band ab-band--b"><div class="ab-btrack"><div>${bandRow([C.pink, C.yellow, C.peri])}</div><div>${bandRow([C.pink, C.yellow, C.peri])}</div></div></div>
    <div class="ab-band ab-band--a"><div class="ab-btrack"><div>${bandRow([C.red, C.blue, C.plum])}</div><div>${bandRow([C.red, C.blue, C.plum])}</div></div></div>
  </div>

  <section class="ab-sec">
    <div class="ab-head"><p class="ab-mini">The short version</p><h2 class="ab-h2">What makes me, <em>me</em></h2></div>
    <div class="ab-why">
      ${WHY.map(([t, d, bg, art], i) => `<article class="ab-card" style="--bg:${bg};--r:${[-2, 1.5, -1][i]}deg"><div class="ab-cardart" aria-hidden="true">${WHY_ART[art]}</div><span class="ab-num">0${i + 1}</span><h3>${t}</h3><p>${d}</p></article>`).join("")}
    </div>
  </section>

  <section class="ab-sec ab-eyesec">
    <div class="ab-eyetxt">
      <p class="ab-mini">A very specific hobby</p>
      <h2 class="ab-h2">I paint eyes.</h2>
      <p class="ab-copy">Yes, just eyes. These ones are watching your cursor — click one and it’ll blink back at you.</p>
      <div class="ab-eyes">${EYES.map(eyeSvg).join("")}</div>
    </div>
    <figure class="ab-pol ab-pol--static" style="--bg:#fff"><img src="/img10.jpeg" alt="A sketchbook page of painted eyes" loading="lazy"><figcaption>the sketchbook</figcaption><span class="ab-tape" aria-hidden="true"></span></figure>
  </section>

  <section class="ab-sec">
    <div class="ab-head"><p class="ab-mini">Quick facts</p><h2 class="ab-h2">The nitty gritty</h2></div>
    <div class="ab-facts">
      <div class="ab-fact" style="--bg:#FFFDF8;--r:-1.5deg"><span class="ab-dot" style="background:${C.mint}"></span><small>Now</small><b>MS, Integrated Design &amp; Media</b><span>NYU · final year</span></div>
      <div class="ab-fact" style="--bg:#FFE3D6;--r:1deg"><span class="ab-dot" style="background:${C.red}"></span><small>Previously</small><b>Adobe · Bosch · HDFC Bank</b><span>Designing real products</span></div>
      <div class="ab-fact" style="--bg:#F9E0F5;--r:-1deg"><span class="ab-dot" style="background:${C.plum}"></span><small>Studied</small><b>B.Des, Product &amp; Interaction Design</b><span>DTU</span></div>
      <div class="ab-fact ab-fact--say" style="--r:1.5deg">
        <small>Say hi</small>
        <button class="ab-mail" type="button"><b class="m1">${EMAIL}</b><b class="m2">Copied!</b></button>
        <a class="ab-phone" href="tel:+12019936070">+1 201-993-6070</a>
        <span class="ab-sayblob" aria-hidden="true">${BLOB(C.blue)}</span>
      </div>
    </div>
  </section>

  <p class="ab-psst" aria-hidden="true"><span>psst — click any empty spot for a sticker</span></p>
  <div class="ab-stickers" aria-hidden="true"></div>
</div>`;

export function initAbout(root) {
  const ab = root.querySelector("#ab");
  if (!ab || ab.dataset.ready) return () => {};
  ab.dataset.ready = "1";
  const ac = new AbortController();
  const on = (el, t, fn, o = {}) => el && el.addEventListener(t, fn, { ...o, signal: ac.signal });
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const timers = [];

  /* jiggly heading letters */
  ab.querySelectorAll(".ab-h1 .ab-w").forEach((w) => {
    w.setAttribute("aria-hidden", "true");
    w.innerHTML = [...w.textContent].map((ch) => `<span class="ab-ch">${ch}</span>`).join("");
  });
  ab.querySelectorAll(".ab-ch").forEach((ch) => on(ch, "pointerenter", () => {
    if (RM) return;
    ch.classList.remove("j"); void ch.offsetWidth; ch.classList.add("j");
  }));

  /* eyes everywhere follow the cursor */
  const pupils = [...ab.querySelectorAll(".ab-pu")];
  const irises = [...ab.querySelectorAll(".ab-iris")];
  let mx = innerWidth / 2, my = innerHeight / 2, raf = 0;
  const look = () => {
    raf = 0;
    pupils.forEach((p) => {
      const b = p.ownerSVGElement.getBoundingClientRect();
      const a = Math.atan2(my - (b.top + b.height / 2), mx - (b.left + b.width / 2));
      p.setAttribute("transform", `translate(${(Math.cos(a) * 2.4).toFixed(2)} ${(Math.sin(a) * 2.4).toFixed(2)})`);
    });
    irises.forEach((g) => {
      const b = g.ownerSVGElement.getBoundingClientRect();
      const dx = mx - (b.left + b.width / 2), dy = my - (b.top + b.height / 2);
      const a = Math.atan2(dy, dx), d = Math.min(1, Math.hypot(dx, dy) / 300);
      g.setAttribute("transform", `translate(${(Math.cos(a) * 26 * d).toFixed(1)} ${(Math.sin(a) * 12 * d).toFixed(1)})`);
    });
    ab.style.setProperty("--mx", ((mx / innerWidth) - 0.5).toFixed(3));
    ab.style.setProperty("--my", ((my / innerHeight) - 0.5).toFixed(3));
  };
  on(window, "pointermove", (e) => { mx = e.clientX; my = e.clientY; if (!raf) raf = requestAnimationFrame(look); });
  look();

  /* blinking eyes */
  const eyes = [...ab.querySelectorAll(".ab-eye")];
  const blink = (eye) => { eye.classList.remove("blink"); void eye.getBoundingClientRect(); eye.classList.add("blink"); };
  eyes.forEach((eye) => {
    on(eye, "click", (e) => { blink(eye); burst(e.clientX, e.clientY, 8); });
    on(eye, "animationend", () => eye.classList.remove("blink"));
  });
  if (!RM) {
    const auto = () => { blink(eyes[Math.floor(Math.random() * eyes.length)]); timers.push(setTimeout(auto, 1800 + Math.random() * 2600)); };
    timers.push(setTimeout(auto, 1500));
  }

  /* bean buddy says hi */
  const bud = ab.querySelector(".ab-beanbud");
  on(bud, "click", (e) => {
    bud.classList.remove("hop"); void bud.offsetWidth; bud.classList.add("hop");
    const says = ["hi!!", "hello!", "yay!", "boop", "hehe"];
    bud.querySelector(".ab-say").textContent = says[Math.floor(Math.random() * says.length)];
    burst(e.clientX, e.clientY, 10);
  });

  /* love chips */
  ab.querySelectorAll(".ab-chip").forEach((chip) => on(chip, "click", (e) => {
    const p = chip.getAttribute("aria-pressed") !== "true";
    chip.setAttribute("aria-pressed", String(p));
    chip.classList.remove("pop"); void chip.offsetWidth; chip.classList.add("pop");
    if (p) burst(e.clientX || chip.getBoundingClientRect().left + 20, e.clientY || chip.getBoundingClientRect().top + 10, 10);
  }));

  /* draggable photo pile */
  const pile = ab.querySelector("#abPile");
  const pols = [...pile.querySelectorAll(".ab-pol")];
  let z = pols.length + 1;
  const SPOTS = [[.0, .08], [.5, .0], [.24, .34], [.78, .3], [.02, .72], [.52, .7], [.96, .04], [.9, .86]];
  const place = (shuffle) => {
    const W = pile.clientWidth, H = pile.clientHeight;
    pols.forEach((p, i) => {
      const w = p.offsetWidth, h = p.offsetHeight;
      let [fx, fy] = SPOTS[i % SPOTS.length];
      if (shuffle) { fx = Math.random(); fy = Math.random(); }
      const x = Math.round(fx * Math.max(0, W - w)), y = Math.round(fy * Math.max(0, H - h));
      p.style.setProperty("--x", `${x}px`);
      p.style.setProperty("--y", `${y}px`);
      p.style.setProperty("--r", `${(Math.random() * 14 - 7).toFixed(1)}deg`);
      if (shuffle) p.style.zIndex = String(1 + Math.floor(Math.random() * pols.length));
    });
  };
  const ready = () => { place(false); pile.classList.add("ok"); };
  const firstImg = pols[0].querySelector("img");
  if (firstImg.complete) ready(); else { on(firstImg, "load", ready); timers.push(setTimeout(ready, 900)); }
  on(window, "resize", () => place(false));
  pols.forEach((p) => {
    let sx = 0, sy = 0, ox = 0, oy = 0, moved = false, id = null;
    on(p, "pointerdown", (e) => {
      if (e.button) return;
      id = e.pointerId; p.setPointerCapture(id);
      sx = e.clientX; sy = e.clientY; moved = false;
      ox = parseFloat(p.style.getPropertyValue("--x")) || 0; oy = parseFloat(p.style.getPropertyValue("--y")) || 0;
      p.style.zIndex = String(++z);
      p.classList.add("grab");
    });
    on(p, "pointermove", (e) => {
      if (id !== e.pointerId) return;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      if (Math.abs(dx) + Math.abs(dy) > 4) moved = true;
      const W = pile.clientWidth, H = pile.clientHeight;
      const x = Math.max(-p.offsetWidth * .3, Math.min(W - p.offsetWidth * .7, ox + dx));
      const y = Math.max(-p.offsetHeight * .2, Math.min(H - p.offsetHeight * .6, oy + dy));
      p.style.setProperty("--x", `${x}px`); p.style.setProperty("--y", `${y}px`);
      p.style.setProperty("--tilt", `${Math.max(-12, Math.min(12, dx / 14)).toFixed(1)}deg`);
    });
    const up = (e) => {
      if (id !== e.pointerId) return;
      id = null; p.classList.remove("grab"); p.style.setProperty("--tilt", "0deg");
      p.style.setProperty("--r", `${(Math.random() * 12 - 6).toFixed(1)}deg`);
      if (!moved) { p.classList.remove("wig"); void p.offsetWidth; p.classList.add("wig"); }
    };
    on(p, "pointerup", up); on(p, "pointercancel", up);
  });
  on(ab.querySelector(".ab-shuffle"), "click", (e) => { place(true); burst(e.clientX, e.clientY, 10); });

  /* copy email */
  const mail = ab.querySelector(".ab-mail");
  on(mail, "click", (e) => {
    const done = () => { mail.classList.add("done"); timers.push(setTimeout(() => mail.classList.remove("done"), 1600)); };
    burst(e.clientX, e.clientY, 12);
    if (navigator.clipboard) navigator.clipboard.writeText(EMAIL).then(done, () => { location.href = `mailto:${EMAIL}`; });
    else location.href = `mailto:${EMAIL}`;
  });

  /* click any empty spot for a sticker */
  const layer = ab.querySelector(".ab-stickers");
  const kinds = ["star", "flower", "heart", "sparkle", "smile", "burst"];
  const cols = [C.red, C.blue, C.pink, C.yellow, C.plum, C.mint, C.peach];
  const words = ["wow!", "yay!", "cute", "ooh", "hi!"];
  let n = 0;
  on(ab, "click", (e) => {
    if (e.target.closest("a,button,.ab-pol,.ab-card,.ab-fact,p,h1,h2,h3,img")) return;
    const r = ab.getBoundingClientRect();
    const s = document.createElement("span");
    s.className = "ab-stk";
    n++;
    if (n % 5 === 0) { s.classList.add("ab-stk--word"); s.textContent = words[(n / 5) % words.length | 0]; s.style.background = cols[n % cols.length]; }
    else s.innerHTML = SH[kinds[n % kinds.length]](cols[(n * 3) % cols.length]);
    s.style.left = `${e.clientX - r.left}px`;
    s.style.top = `${e.clientY - r.top}px`;
    s.style.setProperty("--r", `${(Math.random() * 40 - 20).toFixed(0)}deg`);
    layer.appendChild(s);
    const all = layer.querySelectorAll(".ab-stk");
    if (all.length > 16) all[0].remove();
    timers.push(setTimeout(() => { s.classList.add("bye"); timers.push(setTimeout(() => s.remove(), 500)); }, 7000));
  });

  /* scroll reveals */
  const io = "IntersectionObserver" in window ? new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: 0.15 }) : null;
  ab.querySelectorAll(".ab-card,.ab-fact,.ab-eyesec,.ab-head").forEach((el, i) => { el.style.setProperty("--i", String(i % 4)); if (io) io.observe(el); else el.classList.add("in"); });

  return () => {
    ac.abort(); timers.forEach(clearTimeout); if (raf) cancelAnimationFrame(raf); io && io.disconnect();
    delete ab.dataset.ready;
  };
}
