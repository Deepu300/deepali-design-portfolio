import PROJECTS from "./projectData";
import HDFC_VIZ, { initViz } from "./hdfcViz";
import ADOBE_VIZ, { initAdobeViz } from "./adobeViz";
import GESTURE_VIZ, { initGestureViz } from "./gestureViz";
import HAPTIC_VIZ, { initHapticViz } from "./hapticViz";
import SOUND_VIZ, { initSoundViz } from "./soundViz";

const VIZ = { ...HDFC_VIZ, ...ADOBE_VIZ, ...GESTURE_VIZ, ...HAPTIC_VIZ, ...SOUND_VIZ };

// New home page behaviour: opener (eyes → typewriter → taxi), nav mascot, work grid and transitions.
// Runs once the static markup is mounted; returns a cleanup function.
export function initNewHome({ root, navigate }) {
  const ac = new AbortController();
  // every window-level listener in here is removed when the page unmounts
  const addEventListener = (type, fn, opts) => window.addEventListener(type, fn, { ...(typeof opts === 'object' ? opts : {}), signal: ac.signal });
  const alive = () => root.isConnected;

const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const C = { red: '#F15A47', blue: '#6F8FE0', pink: '#F2A7E8', plum: '#9B7BC9', peach: '#FFD9C7', ink: '#111' };

/* ---------- shape library ---------- */
const star = (n, ro, ri) => { let p = ''; for (let i = 0; i < n * 2; i++) { const r = i % 2 ? ri : ro, a = Math.PI * i / n - Math.PI / 2; p += (i ? 'L' : 'M') + (20 + r * Math.cos(a)).toFixed(2) + ' ' + (20 + r * Math.sin(a)).toFixed(2); } return p + 'Z'; };
const SH = {
  star5: c => `<path d="${star(5, 19, 8.5)}" fill="${c}" stroke="${c}" stroke-width="1.5" stroke-linejoin="round"/>`,
  star8: c => `<path d="${star(8, 19, 11)}" fill="${c}" stroke="${c}" stroke-width="1.5" stroke-linejoin="round"/>`,
  circle: c => `<circle cx="20" cy="20" r="17" fill="${c}"/>`,
  arc: c => `<path d="M6 30 A16 16 0 0 1 34 30" fill="none" stroke="${c}" stroke-width="8" stroke-linecap="butt"/>`,
  square: c => `<rect x="5" y="5" width="30" height="30" rx="8" fill="${c}"/>`,
  tri: c => `<path d="M20 4 L36 34 H4 Z" fill="${c}" stroke-linejoin="round" stroke="${c}" stroke-width="3"/>`,
  blob: c => `<path d="M20 4c9 0 15 6 15 14 0 6-4 10-8 12v5a3.5 3.5 0 0 1-7 0v-3h-1v3a3.5 3.5 0 0 1-7 0v-5c-4-2-8-6-8-12C4 10 11 4 20 4Z" fill="${c}"/>
    <g class="eyes"><circle cx="14.5" cy="16" r="5" fill="#fff"/><circle cx="25.5" cy="16" r="5" fill="#fff"/>
    <circle class="pu" cx="14.5" cy="16" r="2.3" fill="#111"/><circle class="pu" cx="25.5" cy="16" r="2.3" fill="#111"/></g>`
};
const svg = (type, c) => `<svg viewBox="0 0 40 40">${SH[type](c)}</svg>`;
const esc = s => String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
// Inline highlighter: [[y:text]] → yellow, b blue, p pink, g green (escaped first).
const rich = (t) => esc(t).replace(/\[\[(y|b|p|g):(.+?)\]\]/g, '<mark class="hl hl-$1">$2</mark>');
const SPRING = 'cubic-bezier(.34,1.45,.64,1)';

/* ---------- work (content from deepalibabuta.in) ---------- */
const WORK = PROJECTS;
const grid = document.getElementById('grid');
grid.innerHTML = WORK.map(w => `
  <a class="wcard" href="#${w.id}">
    <div class="wimg" style="--fb:${w.fb}">${w.video
      ? `<video class="cov" src="${esc(w.video)}" poster="${esc(w.img)}" autoplay muted loop playsinline preload="metadata" aria-label="${esc(w.short)}"${w.cardLoopEnd ? ` data-loop-end="${w.cardLoopEnd}"` : ''}></video>`
      : `<img alt="${esc(w.short)}" src="${esc(w.img)}" loading="lazy"><img class="hov" alt="" src="${esc(w.img2)}" loading="lazy">`}</div>
    <h3>${esc(w.card)} <span class="arr" aria-hidden="true">→</span></h3>
    <p class="meta">${w.meta.map(esc).join(' · ')}</p>
  </a>`).join('');
// card previews can loop on just the start of a longer video; once the video flies into the project hero it plays in full
grid.querySelectorAll('video[data-loop-end]').forEach(v => {
  const end = parseFloat(v.dataset.loopEnd);
  v.addEventListener('timeupdate', () => { if (v.closest('.wimg') && v.currentTime >= end) { v.currentTime = 0; v.play().catch(() => {}); } });
});
grid.querySelectorAll('img.hov').forEach(img => { img.addEventListener('load', () => img.classList.add('ok')); if (img.complete && img.naturalWidth) img.classList.add('ok'); img.addEventListener('error', () => img.remove()); });
grid.querySelectorAll('img:not(.hov)').forEach(img => {
  const ok = () => img.classList.add('ok');
  if (img.complete && img.naturalWidth) ok(); else img.addEventListener('load', ok);
  img.addEventListener('error', () => img.remove());
});

/* ---------- nav mascot ---------- */
document.getElementById('navBlobInner').innerHTML = svg('blob', C.blue);
const pupils = [...document.querySelectorAll('#navBlob .pu')];
addEventListener('pointermove', e => {
  pupils.forEach(p => {
    const b = p.ownerSVGElement.getBoundingClientRect();
    const a = Math.atan2(e.clientY - (b.top + b.height / 2), e.clientX - (b.left + b.width / 2));
    p.setAttribute('transform', `translate(${(Math.cos(a) * 2.4).toFixed(2)} ${(Math.sin(a) * 2.4).toFixed(2)})`);
  });
});
document.getElementById('navBlob').addEventListener('mouseenter', e => {
  e.currentTarget.firstElementChild.animate([{ transform: 'none' }, { transform: 'translateY(-6px) rotate(-8deg)' }, { transform: 'none' }], { duration: 450, easing: 'ease-out' });
});

/* ---------- page entrance ---------- */
const h1 = document.getElementById('h1');
h1.querySelectorAll('.l1,.l2').forEach(l => { l.innerHTML = l.textContent.split(' ').map(w => `<span class="w">${esc(w)} </span>`).join(''); });
function intro(fromEyes) {
  if (RM) return;
  const T = fromEyes ? 250 : 0;
  const words = [...h1.querySelectorAll('.w')];
  words.forEach((w, i) => w.animate([{ opacity: 0, transform: 'translateY(.4em)', filter: 'blur(8px)' }, { opacity: 1, transform: 'none', filter: 'blur(0)' }],
    { duration: 700, delay: T + i * 55, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' }));
  const rest = [document.getElementById('sub'), ...document.querySelectorAll('.co')];
  rest.forEach((el, i) => el.animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }],
    { duration: 700, delay: T + 380 + i * 120, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' }));
  [...grid.children].forEach((el, i) => el.animate([{ opacity: 0, transform: 'translateY(40px) scale(.98)' }, { opacity: 1, transform: 'none' }],
    { duration: 900, delay: T + 650 + i * 110, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' }));
}

/* ---------- hero sound toggle (projects with heroSound) ---------- */
if (typeof window !== "undefined" && !window.__pheroSnd) {
  window.__pheroSnd = true;
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest(".phero-snd"); if (!b) return;
    const v = document.querySelector("#pheroImg video"); if (!v) return;
    v.muted = !v.muted; if (!v.muted) v.play().catch(() => {});
    b.setAttribute("aria-pressed", String(!v.muted)); b.classList.toggle("on", !v.muted);
    b.querySelector("span").textContent = v.muted ? "Sound off" : "Sound on";
    b.setAttribute("aria-label", v.muted ? "Turn on the video’s sound" : "Turn off the video’s sound");
  });
}

/* ---------- opener: eyes -> zoom out -> typewriter story -> hero ---------- */
const eyesEl = document.getElementById('eyesIntro'), story = document.getElementById('story');
const lerp = (a, b, t) => a + (b - a) * t;
const backOut = t => { const c1 = 1.6, c3 = c1 + 1; return 1 + c3 * (t - 1) ** 3 + c1 * (t - 1) ** 2; };
const inOut = t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const tw = (ms, fn, e = inOut) => new Promise(res => { const t0 = performance.now(); const f = n => { const t = Math.min(1, (n - t0) / ms); fn(e(t)); t < 1 ? requestAnimationFrame(f) : res(); }; requestAnimationFrame(f); });
const iblob = document.getElementById('iblob');
const lids = iblob ? [...iblob.querySelectorAll('.lid')] : [];
const irises = iblob ? [...iblob.querySelectorAll('.ibp')] : [];
const setRy = v => lids.forEach(e => e.setAttribute('ry', v.toFixed(3)));
const setLook = v => irises.forEach(p => p.setAttribute('cx', (+p.dataset.x + v).toFixed(3)));
const blueShape = document.getElementById('navBlob');
let done = false, heroStarted = false;
const flies = [];

function startHero(fromEyes) { if (heroStarted) return; heroStarted = true; intro(fromEyes); }
function finish() {
  if (done || ac.signal.aborted) return; done = true; markSeen();
  eyesEl?.remove(); iblob?.remove(); story?.remove(); flies.forEach(f => f.remove());
  blueShape.classList.remove('landing'); blueShape.style.visibility = '';
  startHero(false);
}
document.querySelector('.nav .brand')?.addEventListener('click', () => { try { sessionStorage.setItem('nh-skip', '1'); } catch (e) {} });
const markSeen = () => { try { sessionStorage.setItem('nh-intro', '1'); } catch (e) {} };
const guard = async p => { await p; if (done || ac.signal.aborted) throw 0; };
const eyeLid = (g, k) => g.setAttribute('transform', `translate(0 16) scale(1 ${k.toFixed(3)}) translate(0 -16)`);
async function typeInto(line, text, speed) {
  const el = line.querySelector('.type'); el.textContent = '';
  const txt = document.createElement('span'), caret = document.createElement('span');
  caret.className = 'caret'; el.append(txt, caret);
  for (const ch of text) { txt.textContent += ch; await guard(sleep(speed + Math.random() * 40)); }
  return caret;
}

async function run() {
  // A browser reload always replays the intro. Clicking "Dee" (which sets nh-skip) goes straight to home.
  // Otherwise the intro plays once per session.
  let seen = false, skipOnce = false;
  try { seen = sessionStorage.getItem('nh-intro') === '1'; skipOnce = sessionStorage.getItem('nh-skip') === '1'; sessionStorage.removeItem('nh-skip'); } catch (e) {}
  const navType = (performance.getEntriesByType && performance.getEntriesByType('navigation')[0] || {}).type;
  const firstInit = !window.__nhInit; window.__nhInit = true;
  const reloaded = firstInit && navType === 'reload';
  if (RM || skipOnce || (seen && !reloaded) || location.hash === '#work' || WORK.some(w => '#' + w.id === location.hash) || !eyesEl || !iblob || !story) { finish(); if (location.hash === '#work') document.getElementById('work')?.scrollIntoView(); return; }
  [eyesEl, story].forEach(el => el && el.addEventListener('click', finish));
  try {
    /* 1. one continuous character: the red screen is its face, zoomed in close */
    const W = innerWidth, H = innerHeight;
    const B = Math.min(124, Math.max(88, W * .1));               // the character's final size
    const eyeR0 = Math.min(W * .2, H * .19);                      // eye radius on the close-up
    const S0 = eyeR0 / (5 / 40 * B);
    const cover = Math.hypot(W, H);
    iblob.style.cssText = `left:${W / 2 - B / 2}px;top:${H / 2 - B * .4}px;width:${B}px;height:${B}px;opacity:1`;
    const headR = S => 15.2 / 40 * B * S, headY = S => H / 2 + B * S / 40;
    const setScale = S => { iblob.style.transform = `scale(${S})`; };
    const setFace = (R, S) => { eyesEl.style.clipPath = `circle(${R}px at ${W / 2}px ${headY(S)}px)`; };
    setScale(S0); setRy(.12);
    iblob.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 500, easing: 'ease-out' });
    await guard(sleep(650));
    await guard(tw(620, t => setRy(lerp(.12, 1.5, t))));                 // drowsy, half open
    await guard(sleep(160));
    await guard(tw(520, t => setRy(lerp(1.5, 5, t)), backOut));          // pop wide
    await guard(sleep(260));
    await guard(tw(420, t => setLook(lerp(0, -1.5, t)))); await guard(sleep(200));
    await guard(tw(520, t => setLook(lerp(-1.5, 1.5, t)))); await guard(sleep(200));
    await guard(tw(360, t => setLook(lerp(1.5, 0, t)))); await guard(sleep(180));
    await guard(tw(110, t => setRy(lerp(5, .25, t))));                   // blink
    await guard(tw(240, t => setRy(lerp(.25, 5, t)), backOut));
    await guard(sleep(320));

    /* 2. pull back: the red screen shrinks into the head; the same character settles, then hops away */
    await guard(tw(1250, t => {
      const S = S0 * Math.pow(1 / S0, t);
      setScale(S);
      const k = Math.min(1, t / .55), e = 1 - (1 - k) ** 3;
      setFace(lerp(cover, headR(S), e), S);
    }));
    eyesEl.remove();
    await guard(iblob.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.08,.92)' }, { transform: 'scale(.97,1.03)' }, { transform: 'scale(1)' }], { duration: 480, easing: 'ease-out' }).finished);
    await guard(tw(100, t => setRy(lerp(5, .3, t)))); await guard(tw(200, t => setRy(lerp(.3, 5, t)), backOut));
    await guard(sleep(260));
    await guard(iblob.animate([
      { transform: 'scale(1)' }, { transform: 'translateY(8px) scale(1.12,.88)', offset: .15 },
      { transform: `translate(${W * .28}px, ${-H * .22}px) rotate(20deg)`, offset: .55 },
      { transform: `translate(${W * .62}px, ${H * .2}px) rotate(50deg)` }
    ], { duration: 900, easing: 'cubic-bezier(.4,0,.6,1)', fill: 'forwards' }).finished);
    iblob.remove();

    /* 3. typewriter: Hey, I'm Deepali */
    const t1 = document.getElementById('t1'), t2w = document.getElementById('t2w');
    t2w.style.visibility = 'hidden';
    await guard(sleep(150));
    const c1 = await typeInto(t1, "Hey, I'm Deepali", 70);
    await guard(sleep(700));

    /* 4. a blue emoji slides in and shoves the text away */
    const sb = document.getElementById('sblob');
    sb.innerHTML = svg('blob', C.blue);
    const bw = sb.offsetWidth, r1 = t1.getBoundingClientRect();
    const by = r1.top + r1.height / 2 - bw * .55;
    const contactX = r1.left - bw * .9;
    const t2r = (() => { t2w.style.visibility = 'hidden'; return t2w.getBoundingClientRect(); })();
    const restX = t2r.left, restY = by;
    const t2dy = (by + bw * .55) - (t2r.top + t2r.height / 2);
    t2w.style.transform = `translateY(${t2dy}px)`;
    sb.style.transform = `translate(${-bw - 40}px, ${by}px)`;
    await guard(tw(560, t => { sb.style.transform = `translate(${lerp(-bw - 40, contactX, t)}px, ${by}px) rotate(${lerp(-8, 0, t)}deg)`; }, t => t * t));
    c1.remove();
    t1.animate([{ transform: 'none', opacity: 1 }, { transform: 'translateX(-10px) scaleX(.94)', opacity: 1, offset: .12 },
      { transform: `translateX(${W}px) skewX(-8deg)`, opacity: 1 }], { duration: 760, easing: 'cubic-bezier(.3,0,.6,1)', fill: 'forwards' });
    await guard(tw(760, t => {
      const push = Math.min(1, t * 1.6);
      const x = t < .45 ? lerp(contactX, contactX + W * .18, push) : lerp(contactX + W * .18, restX, (t - .45) / .55);
      const y = lerp(by, restY, t);
      sb.style.transform = `translate(${x}px, ${y}px) scale(${t < .12 ? 1 + t : 1.12 - Math.min(.12, (t - .12))},${t < .12 ? 1 - t : .88 + Math.min(.12, (t - .12))})`;
    }, t => t));
    sb.style.transform = `translate(${restX}px, ${restY}px)`;
    t1.style.visibility = 'hidden';

    /* 5. the blue emoji says the second line */
    t2w.style.visibility = '';
    const c2 = await typeInto(t2w, 'A Product and Interaction Designer.', 42);
    await guard(sleep(1100));
    c2.remove();

    /* 5b. a yellow cab drives in, knocks the line away; the blob hops on the roof */
    const taxi = document.getElementById('taxi'), chk = document.getElementById('chk');
    chk.innerHTML = Array.from({ length: 24 }, (_, i) => `<rect x="${16 + i * 8}" y="${i % 2 ? 57 : 61}" width="4" height="4" fill="#26282c"/>`).join('');
    const tW = taxi.offsetWidth, tH = taxi.offsetHeight;
    const tx = W / 2 - tW / 2, ty = H / 2 - tH * .62;
    const roofX = tx + tW * .54 - bw / 2, roofY = ty + tH * .2 - bw * .92;
    taxi.style.transform = `translate(${W + 30}px, ${ty}px)`; taxi.style.visibility = 'visible'; taxi.classList.add('go');
    const drive = taxi.animate([{ transform: `translate(${W + 30}px, ${ty}px)` }, { transform: `translate(${tx}px, ${ty}px)` }],
      { duration: 1100, easing: 'cubic-bezier(.2,.7,.25,1)', fill: 'forwards' });
    t2w.animate([{ transform: `translateY(${t2dy}px)`, opacity: 1 }, { transform: `translate(${-W}px, ${t2dy}px) skewX(8deg)`, opacity: 1 }],
      { duration: 620, delay: 0, easing: 'cubic-bezier(.45,0,.2,1)', fill: 'forwards' });
    await guard(sleep(260));
    await guard(sb.animate([{ transform: `translate(${restX}px, ${restY}px)` },
      { transform: `translate(${(restX + roofX) / 2}px, ${Math.min(restY, roofY) - 150}px) rotate(-14deg)`, offset: .5 },
      { transform: `translate(${roofX}px, ${roofY}px)` }], { duration: 840, easing: 'cubic-bezier(.4,0,.4,1)', fill: 'forwards' }).finished);
    await guard(drive.finished);
    taxi.classList.remove('go');
    taxi.animate([{ transform: `translate(${tx}px, ${ty}px)` }, { transform: `translate(${tx - 6}px, ${ty}px) rotate(-1.5deg)` }, { transform: `translate(${tx}px, ${ty}px)` }], { duration: 360, easing: 'ease-out' });
    sb.animate([{ transform: `translate(${roofX}px, ${roofY}px) scale(1.15,.85)` }, { transform: `translate(${roofX}px, ${roofY}px)` }], { duration: 300, easing: 'ease-out' });
    const beep = document.getElementById('beep');
    beep.style.left = (tx - 20) + 'px'; beep.style.top = (ty - 10) + 'px';
    beep.animate([{ opacity: 0, transform: 'scale(.4) rotate(-12deg)' }, { opacity: 1, transform: 'scale(1.05) rotate(-6deg)', offset: .3 }, { opacity: 1, transform: 'scale(1) rotate(-6deg)', offset: .8 }, { opacity: 0, transform: 'scale(.9) rotate(-6deg)' }], { duration: 1300, fill: 'forwards' });
    const t3 = document.getElementById('t3');
    t3.style.top = (ty + tH + 18) + 'px';
    const c3 = await typeInto(t3, 'Based in NYC', 60);
    await guard(sleep(1100));
    c3.remove();
    const curX = roofX, curY = roofY;

    /* 6. into the hero: the blue emoji flies to its spot, the squares unfold */
    blueShape.classList.add('landing'); blueShape.style.visibility = 'hidden';
    startHero(true);
    story.classList.add('fade');
    t3.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-14px)' }], { duration: 400, fill: 'forwards' });
    taxi.classList.add('go');
    taxi.animate([{ transform: `translate(${tx}px, ${ty}px)` }, { transform: `translate(${-tW - 40}px, ${ty}px)` }], { duration: 900, easing: 'cubic-bezier(.6,0,.9,.6)', fill: 'forwards' });
    story.querySelector('.skip').style.opacity = 0;
    const tr = blueShape.getBoundingClientRect(), s = tr.width / bw;
    // one smooth curved path (quadratic bezier), scaling about the feet, landing exactly on the nav spot
    const ex = tr.left + tr.width / 2 - bw / 2, ey = tr.top + tr.height - bw;
    sb.getAnimations().forEach(a => a.cancel());
    sb.style.transform = `translate(${curX}px, ${curY}px)`;
    const cxp = (curX + ex) / 2 - W * .04, cyp = Math.max(-bw * .35, Math.min(curY, ey) - H * .12);
    await guard(tw(1050, t => {
      const u = 1 - t;
      const x = u * u * curX + 2 * u * t * cxp + t * t * ex;
      const y = u * u * curY + 2 * u * t * cyp + t * t * ey;
      const sc = 1 + (s - 1) * t;
      sb.style.transform = `translate(${x}px, ${y}px) scale(${sc}) rotate(${Math.sin(t * Math.PI) * -10}deg)`;
    }, t => t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2));
    blueShape.classList.remove('landing'); blueShape.style.visibility = '';
    blueShape.firstElementChild.animate([{ transform: 'scale(1.18,.82)' }, { transform: 'scale(.94,1.06)' }, { transform: 'none' }], { duration: 420, easing: 'ease-out' });
    done = true; markSeen(); story.remove();
  } catch (e) { /* skipped */ }
}
run();


/* ---------- project pages (v18 layout): hover pill, grow-from-card open, shrink-back close ---------- */
{
  const shade = document.getElementById('shade');
  const proj = document.getElementById('proj'), pc = document.getElementById('pcontent');
  const tip = document.getElementById('ctip');
  const cardsEls = [...grid.querySelectorAll('.wcard')];
  let tx = 0, ty = 0, cx = 0, cy = 0, started = false, current = -1, busy = false;
  cardsEls.forEach((c, i) => {
    c.addEventListener('mouseenter', () => { tip.textContent = `View ${WORK[i].short} →`; tip.classList.add('on'); });
    c.addEventListener('mouseleave', () => tip.classList.remove('on'));
  });
  addEventListener('pointermove', e => { tx = e.clientX; ty = e.clientY; if (!started) { cx = tx; cy = ty; started = true; } });
  (function tl() { if (!alive()) return; cx += (tx - cx) * .22; cy += (ty - cy) * .22; tip.style.left = cx + 'px'; tip.style.top = cy + 'px'; requestAnimationFrame(tl); })();

  const imgHTML = w => `<img alt="" src="${esc(w.img)}" onerror="this.remove()">`;
  const coverHTML = w => w.video ? `<video src="${esc(w.video)}" poster="${esc(w.img)}" autoplay muted loop playsinline preload="auto"></video>` : imgHTML(w);
  const mediaHTML = list => !list || !list.length ? '' : `<div class="pmedia n${list.length}">${list.map(m => /\.mp4$/i.test(m)
    ? `<video src="${esc(m)}" autoplay muted loop playsinline preload="metadata"></video>`
    : `<img src="${esc(m)}" alt="" loading="lazy">`).join('')}</div>`;
  function render(i) {
    const d = WORK[i], nx = WORK[(i + 1) % WORK.length];
    const sid = t => 's-' + t.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    pc.innerHTML = `
      <header class="phead">
        <p class="eyebrow rv">${esc(d.eyebrow)}</p>
        <h1 id="ptitle">${esc(d.title).split(' ').map(x => `<span class="w">${x} </span>`).join('')}</h1>
        <p class="psub rv">${esc(d.sub)}</p>
        <dl class="pmeta rv">${d.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
      </header>
      <div class="phero rv"><div class="img" id="pheroImg" style="--fb:${d.fb}">${coverHTML(d)}</div>${d.heroSound && d.video ? `<button type="button" class="phero-snd" aria-pressed="false" aria-label="Turn on the video’s sound"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path class="w" d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path class="x" d="M16 9l5 6M21 9l-5 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><span>Sound off</span></button>` : ""}</div>
      ${d.stats.length ? `<div class="stats rv">${d.stats.map(([n, l]) => `<div class="stat"><b>${esc(n)}</b><span>${esc(l)}</span></div>`).join('')}</div>` : ''}
      <div class="pbody">
        <nav class="toc" aria-label="Sections">${d.secs.filter(([h]) => !(d.tocHide || []).includes(h)).map(([h]) => `<a href="#${d.id}" data-s="${sid(h)}">${esc(h)}</a>`).join('')}</nav>
        <div>${d.secs.map(([h, ps, media, viz]) => `<section class="psec rv" id="${sid(h)}"><h2>${esc(h)}</h2>${ps[0] === '__cta__'
          ? `<p>The full process, research and visuals live on Behance.</p><a class="pcta" href="${esc(d.href)}" target="_blank" rel="noopener noreferrer">View on Behance ↗</a>`
          : ps.map(t => Array.isArray(t) ? `<ul>${t.map(li => `<li>${rich(li)}</li>`).join('')}</ul>` : t && t.hl ? `<p><mark class="hl">${rich(t.hl)}</mark></p>` : `<p>${rich(t)}</p>`).join('')}${mediaHTML(media)}${viz ? [].concat(viz).map(k => VIZ[k] || '').join('') : ''}</section>`).join('')}</div>
      </div>
      <div class="pnext"><button id="nextB"><span><span class="lbl">Next project</span><span class="nt">${esc(nx.title)} →</span></span><span class="nimg" style="--fb:${nx.fb}">${coverHTML(nx)}</span></button></div>`;
    document.getElementById('pcount').textContent = `${String(i + 1).padStart(2, '0')} / ${String(WORK.length).padStart(2, '0')}`;
    initViz(pc);
    initAdobeViz(pc);
    initGestureViz(pc);
    initHapticViz(pc);
    initSoundViz(pc);
    pc.querySelectorAll('.toc a').forEach(a => a.addEventListener('click', e => { e.preventDefault(); document.getElementById(a.dataset.s).scrollIntoView({ behavior: 'smooth' }); }));
    document.getElementById('nextB').addEventListener('click', () => switchTo((i + 1) % WORK.length));
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { root: proj, threshold: .08 });
    pc.querySelectorAll('.rv').forEach(el => io.observe(el));
    const secs = [...pc.querySelectorAll('.psec')], links = [...pc.querySelectorAll('.toc a')];
    proj.onscroll = () => { let id = links[0] && links[0].dataset.s; secs.forEach(sct => { if (sct.getBoundingClientRect().top < 160 && links.some(l => l.dataset.s === sct.id)) id = sct.id; }); links.forEach(l => l.classList.toggle('on', l.dataset.s === id)); };
  }
  function revealTitle(delay) {
    const words = [...pc.querySelectorAll('#ptitle .w')];
    if (RM) { pc.querySelectorAll('.rv').forEach(el => el.classList.add('in')); return; }
    words.forEach((w, i) => w.animate([{ opacity: 0, filter: 'blur(10px)', transform: 'translateY(.3em)' }, { opacity: 1, filter: 'blur(0)', transform: 'none' }],
      { duration: 650, delay: delay + i * 70, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' }));
  }
  const EASE = 'cubic-bezier(.7,0,.2,1)', DUR = 760;
  const rectClip = (r, rad) => `inset(${r.top}px ${innerWidth - r.right}px ${innerHeight - r.bottom}px ${r.left}px round ${rad}px)`;
  const flyBox = (w, src) => {
    const f = document.createElement('div'); f.className = 'flyimg'; f.style.setProperty('--fb', w.fb);
    if (src && src.tagName === 'VIDEO') {
      const v = document.createElement('video');
      v.src = src.currentSrc || src.src; v.muted = true; v.loop = true; v.playsInline = true; v.poster = src.poster || '';
      v.currentTime = src.currentTime || 0; f.appendChild(v); v.play().catch(() => {});
    } else if (src && src.naturalWidth) f.innerHTML = `<img alt="" src="${esc(src.src)}">`;
    root.appendChild(f); return f;
  };
  const syncVideo = (from, to) => { const a = from && from.querySelector('video'), b = to && to.querySelector('video'); if (a && b) { try { b.currentTime = a.currentTime; b.play().catch(() => {}); } catch (e) {} } };
  const box = r => ({ left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' });
  const headRV = () => [...pc.querySelectorAll('.phead .rv')];
  async function open(i, fromHash) {
    if (busy || current === i) return; busy = true; current = i;
    tip.classList.remove('on');
    if (location.hash !== '#' + WORK[i].id) history.replaceState(null, '', '#' + WORK[i].id);
    render(i);
    proj.classList.add('show'); proj.scrollTop = 0; document.documentElement.style.overflow = 'hidden';
    if (RM || fromHash) {
      revealTitle(0); pc.querySelectorAll('.rv').forEach(el => el.classList.add('in')); busy = false; proj.focus({ preventScroll: true }); return;
    }
    const card = cardsEls[i].querySelector('.wimg'), hero = document.getElementById('pheroImg');
    const from = card.getBoundingClientRect(), to = hero.getBoundingClientRect();
    hero.parentElement.classList.add('in'); hero.style.visibility = 'hidden';
    const cardVid = card.querySelector('video');
    let f;
    if (cardVid) {
      // move the live video itself, so the frame keeps playing through the transition
      f = flyBox(WORK[i], null); hero.querySelector('video')?.remove();
      const keep = cardVid.cloneNode(); keep.currentTime = cardVid.currentTime; card.prepend(keep);
      f.appendChild(cardVid); cardVid.play().catch(() => {});
    } else f = flyBox(WORK[i], card.querySelector('img:not(.hov)'));
    card.style.visibility = 'hidden';
    shade.classList.add('on');
    const grow = proj.animate([{ clipPath: rectClip(from, 16) }, { clipPath: 'inset(0px 0px 0px 0px round 0px)' }], { duration: DUR, easing: EASE });
    const glide = f.animate([{ ...box(from), borderRadius: '16px' }, { ...box(to), borderRadius: '20px' }], { duration: DUR, easing: EASE, fill: 'forwards' });
    revealTitle(DUR * .55);
    setTimeout(() => headRV().forEach((el, k) => setTimeout(() => el.classList.add('in'), k * 90)), DUR * .6);
    await Promise.all([grow.finished, glide.finished]);
    const flying = f.querySelector('video');
    if (cardVid && flying) { hero.prepend(flying); flying.play().catch(() => {}); const k = card.querySelector('video'); if (k) { try { k.currentTime = flying.currentTime; k.play().catch(() => {}); } catch (e) {} } }
    hero.style.visibility = ''; f.remove(); card.style.visibility = ''; shade.classList.remove('on');
    busy = false; proj.focus({ preventScroll: true });
  }
  async function close() {
    if (busy || current < 0) return; busy = true;
    const i = current;
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);
    if (RM) { finishClose(); return; }
    const cardWrap = cardsEls[i], card = cardWrap.querySelector('.wimg'), hero = document.getElementById('pheroImg');
    const cr0 = card.getBoundingClientRect();
    if (cr0.top < 70 || cr0.bottom > innerHeight) { document.documentElement.style.overflow = ''; card.scrollIntoView({ block: 'center' }); document.documentElement.style.overflow = 'hidden'; }
    const from = hero.getBoundingClientRect(), to = card.getBoundingClientRect();
    const heroVid = hero.querySelector('video');
    if (heroVid) heroVid.muted = true; // leaving the project: never carry the hero sound back to the card
    document.querySelector('.phero-snd')?.remove();
    let f;
    if (heroVid) { f = flyBox(WORK[i], null); f.appendChild(heroVid); heroVid.play().catch(() => {}); }
    else f = flyBox(WORK[i], hero.querySelector('img'));
    hero.style.visibility = 'hidden'; card.style.visibility = 'hidden';
    pc.animate([{ opacity: 1 }, { opacity: 0 }], { duration: DUR * .35, easing: 'ease-out', fill: 'forwards' });
    const shrink = proj.animate([{ clipPath: 'inset(0px 0px 0px 0px round 0px)' }, { clipPath: rectClip(to, 16) }], { duration: DUR, easing: EASE, fill: 'forwards' });
    const glide = f.animate([{ ...box(from), borderRadius: '20px' }, { ...box(to), borderRadius: '16px' }], { duration: DUR, easing: EASE, fill: 'forwards' });
    await Promise.all([shrink.finished, glide.finished]);
    const back = f.querySelector('video');
    if (heroVid && back) { card.querySelector('video')?.remove(); back.className = 'cov'; card.prepend(back); back.play().catch(() => {}); }
    card.style.visibility = ''; f.remove();
    finishClose();
    proj.getAnimations().forEach(a => a.cancel()); pc.getAnimations().forEach(a => a.cancel());
    cardWrap.focus({ preventScroll: true });
  }
  function finishClose() {
    proj.classList.remove('show'); document.documentElement.style.overflow = '';
    pc.querySelectorAll('video').forEach(v => v.pause());
    shade.classList.remove('on'); current = -1; busy = false;
  }
  async function switchTo(i) {
    if (busy) return; busy = true;
    await pc.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-24px)' }], { duration: 300, easing: 'ease-in', fill: 'forwards' }).finished;
    current = i; render(i); proj.scrollTop = 0;
    history.replaceState(null, '', '#' + WORK[i].id);
    pc.getAnimations().forEach(a => a.cancel());
    pc.animate([{ opacity: 0, transform: 'translateY(30px)' }, { opacity: 1, transform: 'none' }], { duration: 500, easing: 'cubic-bezier(.22,1,.36,1)' });
    revealTitle(120);
    setTimeout(() => headRV().forEach((el, k) => setTimeout(() => el.classList.add('in'), k * 110)), 250);
    busy = false;
  }
  cardsEls.forEach((c, i) => c.addEventListener('click', e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
    e.preventDefault(); open(i);
  }));
  document.getElementById('backB').addEventListener('click', () => close());
  addEventListener('keydown', e => { if (e.key === 'Escape' && current >= 0) close(); });
  // deep links (#adobe, #gesture, …) open that project directly
  const k0 = WORK.findIndex(w => '#' + w.id === location.hash);
  if (k0 >= 0) open(k0, true);
  addEventListener('hashchange', () => {
    const k = WORK.findIndex(w => '#' + w.id === location.hash);
    if (k < 0) return;
    if (current < 0) open(k, true); else if (current !== k) switchTo(k);
  });
}

  return () => ac.abort();
}
