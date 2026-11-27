// Playful nav interactions shared by the home page nav and the site nav.
// Hover: letters do a little wave. Click: the link squishes, a burst of
// shapes pops out of the cursor, the nav blob hops, and (for page changes)
// a coloured iris with a waving blob wipes to the next page.

const KEY = "navfx-wipe";
const SHAPES = ["#6F8FE0", "#F15A47", "#F6B8E8", "#FFC9AE", "#9B7FD4", "#FFD96A"];
const BLOB = (c) => `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 4c9 0 15 6 15 14 0 6-4 10-8 12v5a3.5 3.5 0 0 1-7 0v-3h-1v3a3.5 3.5 0 0 1-7 0v-5c-4-2-8-6-8-12C4 10 11 4 20 4Z" fill="${c}"/><circle cx="14.5" cy="16" r="5" fill="#fff"/><circle cx="25.5" cy="16" r="5" fill="#fff"/><circle cx="15.5" cy="15" r="2.3" fill="#111"/><circle cx="26.5" cy="15" r="2.3" fill="#111"/><path d="M16 23q4 4 8 0" stroke="#111" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>`;

const CSS = `
.nfx-l{display:inline-block;transition:transform .35s cubic-bezier(.34,1.56,.64,1)}
a[data-fx]:hover .nfx-l{transform:translateY(-3px) rotate(-6deg)}
a[data-fx]:hover .nfx-l:nth-child(even){transform:translateY(-3px) rotate(6deg)}
a[data-fx].nfx-squish{animation:nfx-squish .42s cubic-bezier(.34,1.56,.64,1)}
@keyframes nfx-squish{0%{transform:scale(1)}30%{transform:scale(1.25,.72)}60%{transform:scale(.88,1.18)}100%{transform:scale(1)}}
.nfx-hop{animation:nfx-hop .6s cubic-bezier(.34,1.56,.64,1)}
@keyframes nfx-hop{0%{transform:none}35%{transform:translateY(-12px) rotate(-14deg) scale(1.1)}70%{transform:translateY(0) scale(1.12,.88)}100%{transform:none}}
.nfx-bit{position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;will-change:transform,opacity}
.nfx-wipe{position:fixed;inset:0;z-index:2147482000;pointer-events:none;display:grid;place-items:center;clip-path:circle(0px at var(--x) var(--y));transition:clip-path .55s cubic-bezier(.7,0,.25,1)}
.nfx-wipe.on{clip-path:circle(150vmax at var(--x) var(--y))}
.nfx-wipe.out{transition:clip-path .6s cubic-bezier(.7,0,.25,1),opacity .2s .5s;clip-path:circle(0px at 50% 50%)}
.nfx-wipe .nfx-wb{width:96px;height:96px;transform:scale(0) rotate(-30deg);transition:transform .5s .12s cubic-bezier(.34,1.56,.64,1)}
.nfx-wipe.on .nfx-wb{transform:scale(1) rotate(0);animation:nfx-wave 1s .5s ease-in-out infinite}
.nfx-wipe.out .nfx-wb{transform:scale(0);transition-delay:0s}
.nfx-wipe .nfx-wb svg{width:100%;height:100%;display:block}
@keyframes nfx-wave{50%{transform:translateY(-8px) rotate(8deg)}}
@media (prefers-reduced-motion:reduce){.nfx-wipe,.nfx-wipe.out{transition:opacity .2s}.nfx-wipe.on{clip-path:none}.nfx-wipe.out{opacity:0}a[data-fx].nfx-squish,.nfx-hop{animation:none}}
`;

const reduced = () => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

function ensureCss() {
  if (document.getElementById("nfx-css")) return;
  const s = document.createElement("style");
  s.id = "nfx-css";
  s.textContent = CSS;
  document.head.appendChild(s);
}

// Split a link's text into letter spans (skipped if already split, e.g. by React).
function split(a) {
  if (a.querySelector(".nfx-l")) return;
  const t = a.textContent;
  a.setAttribute("aria-label", t.trim());
  a.innerHTML = [...t].map((ch, i) => `<span class="nfx-l" aria-hidden="true" style="transition-delay:${i * 25}ms">${ch === " " ? "&nbsp;" : ch}</span>`).join("");
}

export function burst(x, y, n = 12) {
  if (reduced()) return;
  ensureCss();
  for (let i = 0; i < n; i++) {
    const b = document.createElement("span");
    b.className = "nfx-bit";
    const c = SHAPES[i % SHAPES.length];
    const s = 6 + Math.random() * 8;
    const kind = i % 3;
    b.style.cssText = `width:${s}px;height:${s}px;background:${c};border-radius:${kind === 0 ? "50%" : kind === 1 ? "2px" : "50% 0"}`;
    document.body.appendChild(b);
    const a = (Math.PI * 2 * i) / n + Math.random() * 0.5;
    const d = 34 + Math.random() * 40;
    const anim = b.animate(
      [
        { transform: `translate(${x}px,${y}px) scale(0)`, opacity: 1 },
        { transform: `translate(${x + Math.cos(a) * d}px,${y + Math.sin(a) * d}px) rotate(${Math.random() * 360}deg) scale(1)`, opacity: 1, offset: 0.6 },
        { transform: `translate(${x + Math.cos(a) * d * 1.2}px,${y + Math.sin(a) * d * 1.2 + 18}px) scale(.4)`, opacity: 0 },
      ],
      { duration: 650 + Math.random() * 250, easing: "cubic-bezier(.2,.8,.3,1)" }
    );
    anim.onfinish = () => b.remove();
  }
}

function wipeEl(color, x, y) {
  let w = document.querySelector(".nfx-wipe");
  if (!w) {
    w = document.createElement("div");
    w.className = "nfx-wipe";
    w.innerHTML = `<span class="nfx-wb"></span>`;
    document.body.appendChild(w);
  }
  w.style.background = color;
  w.style.setProperty("--x", `${x}px`);
  w.style.setProperty("--y", `${y}px`);
  w.querySelector(".nfx-wb").innerHTML = BLOB(color === "#6F8FE0" ? "#F15A47" : "#6F8FE0");
  return w;
}

// Called by every page when it appears: finishes a wipe started on the previous page.
export function resumeWipe() {
  let raw;
  try { raw = sessionStorage.getItem(KEY); sessionStorage.removeItem(KEY); } catch { /* storage off */ }
  if (!raw) return;
  ensureCss();
  const { c } = JSON.parse(raw);
  const w = wipeEl(c, innerWidth / 2, innerHeight / 2);
  w.classList.add("on");
  w.classList.remove("out");
  requestAnimationFrame(() => setTimeout(() => {
    w.classList.add("out");
    w.classList.remove("on");
    setTimeout(() => w.remove(), 750);
  }, 120));
}

// Wire up a nav. links: anchors with data-fx="#color". navigate(href) does the page change.
export function bindNavFx(nav, { navigate, blob, onSamePage } = {}) {
  if (!nav) return () => {};
  ensureCss();
  const ac = new AbortController();
  const links = [...nav.querySelectorAll("a[data-fx]")];
  links.forEach(split);
  links.forEach((a) => a.addEventListener("click", (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
    e.preventDefault();
    const href = a.getAttribute("href");
    const r = a.getBoundingClientRect();
    const x = e.clientX || r.left + r.width / 2;
    const y = e.clientY || r.top + r.height / 2;
    a.classList.remove("nfx-squish"); void a.offsetWidth; a.classList.add("nfx-squish");
    const bl = typeof blob === "function" ? blob() : blob;
    if (bl) { bl.classList.remove("nfx-hop"); void bl.getBoundingClientRect(); bl.classList.add("nfx-hop"); }
    burst(x, y);
    if (onSamePage && onSamePage(href)) return;
    if (reduced()) { navigate(href); return; }
    const w = wipeEl(a.dataset.fx || "#C5CEF8", x, y);
    requestAnimationFrame(() => requestAnimationFrame(() => w.classList.add("on")));
    try { sessionStorage.setItem(KEY, JSON.stringify({ c: a.dataset.fx })); } catch { /* storage off */ }
    setTimeout(() => {
      navigate(href);
      setTimeout(() => { if (document.querySelector(".nfx-wipe.on")) resumeWipe(); }, 1600);
    }, 560);
  }, { signal: ac.signal }));
  return () => ac.abort();
}
