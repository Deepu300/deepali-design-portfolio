// Fun footer: markup + behaviour, shared by the home page (static markup) and every other page (React wrapper).
const EMAIL = "deepalibabuta@gmail.com";
const RESUME = "https://drive.google.com/file/d/1HYdBx19D3dtI-s927BtNuoEf9ACDUmiX/view";
const C = { red: "#F15A47", blue: "#6F8FE0", pink: "#F2A7E8", plum: "#9B7BC9", peach: "#FFD9C7" };

const star = (n, ro, ri) => {
  let p = "";
  for (let i = 0; i < n * 2; i++) {
    const r = i % 2 ? ri : ro, a = (Math.PI * i) / n - Math.PI / 2;
    p += (i ? "L" : "M") + (20 + r * Math.cos(a)).toFixed(2) + " " + (20 + r * Math.sin(a)).toFixed(2);
  }
  return p + "Z";
};
const SHAPES = {
  star: (c) => `<svg viewBox="0 0 40 40"><path d="${star(5, 19, 8.5)}" fill="${c}" stroke="${c}" stroke-width="1.5" stroke-linejoin="round"/></svg>`,
  burst: (c) => `<svg viewBox="0 0 40 40"><path d="${star(8, 19, 11)}" fill="${c}" stroke="${c}" stroke-width="1.5" stroke-linejoin="round"/></svg>`,
  circle: (c) => `<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="17" fill="${c}"/></svg>`,
  square: (c) => `<svg viewBox="0 0 40 40"><rect x="5" y="5" width="30" height="30" rx="8" fill="${c}"/></svg>`,
  arc: (c) => `<svg viewBox="0 0 40 40"><path d="M6 30 A16 16 0 0 1 34 30" fill="none" stroke="${c}" stroke-width="7"/></svg>`,
};
const BLOB = (c) => `<svg viewBox="0 0 40 40"><path d="M20 4c9 0 15 6 15 14 0 6-4 10-8 12v5a3.5 3.5 0 0 1-7 0v-3h-1v3a3.5 3.5 0 0 1-7 0v-5c-4-2-8-6-8-12C4 10 11 4 20 4Z" fill="${c}"/><circle cx="14.5" cy="16" r="5" fill="#fff"/><circle cx="25.5" cy="16" r="5" fill="#fff"/><circle class="ff-pu" cx="14.5" cy="16" r="2.3" fill="#111"/><circle class="ff-pu" cx="25.5" cy="16" r="2.3" fill="#111"/></svg>`;

const TRAITS = ["Curious", "Builder", "AI-native", "Coder", "Storyteller", "Artist", "Based in NYC"];
const tickerRow = () => TRAITS.map((t, i) => `${t}<i aria-hidden="true">${SHAPES[["star", "circle", "burst", "square"][i % 4]]([C.peach, C.pink, C.red, "#fff"][i % 4])}</i>`).join("");

export const FOOTER_HTML = `
<footer id="footer" class="ff" aria-label="Say hi">
  <div class="ff-panel">
    <div class="ff-clip" aria-hidden="true">
      <span class="ff-shape" data-d="1.2" style="width:120px;height:120px;right:-30px;top:-34px">${SHAPES.burst(C.plum)}</span>
      <span class="ff-shape" data-d=".8" style="width:46px;height:46px;left:46%;bottom:86px">${SHAPES.star(C.peach)}</span>
      <span class="ff-shape" data-d=".6" style="width:150px;height:150px;left:-40px;bottom:-60px">${SHAPES.arc(C.red)}</span>
      <span class="ff-shape" data-d="1" style="width:22px;height:22px;right:32%;top:118px">${SHAPES.circle(C.pink)}</span>
    </div>
    <div class="ff-crew">
      <button class="ff-buddy" style="left:9%" data-say="hi!" aria-label="Say hi">${BLOB(C.red)}<span class="ff-bubble">hi!</span></button>
      <button class="ff-buddy" style="left:calc(9% + 54px);width:46px;height:46px" data-say="hey!" aria-label="Say hey">${BLOB(C.pink)}<span class="ff-bubble">hey!</span></button>
      <button class="ff-buddy" style="right:10%" data-say="yo!" aria-label="Say yo">${BLOB(C.plum)}<span class="ff-bubble">yo!</span></button>
    </div>
    <div class="ff-ticker" aria-hidden="true"><div class="ff-track"><span>${tickerRow()}</span><span>${tickerRow()}</span></div></div>
    <div class="ff-main">
      <div>
        <p class="ff-eyebrow">Say hi</p>
        <h2 class="ff-title"><span class="w">Let's </span><span class="w">make </span><span class="w">something </span><span class="w">that </span><span class="w hl">feels<svg viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true"><path d="M4 14 C 40 4, 70 18, 104 10 S 170 4, 196 12"/></svg></span><span class="w"> </span><span class="w hl">good.<svg viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true"><path d="M4 12 C 50 4, 90 18, 130 9 S 180 6, 196 12"/></svg></span></h2>
        <div class="ff-actions">
          <button class="ff-btn ff-copy" type="button" aria-label="Copy email address ${EMAIL}"><span class="ico" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="5" y="5" width="9" height="9" rx="2"/><path d="M11 5V3.5A1.5 1.5 0 0 0 9.5 2h-6A1.5 1.5 0 0 0 2 3.5v6A1.5 1.5 0 0 0 3.5 11H5"/></svg></span><span class="lbl1">${EMAIL}</span><span class="lbl2">Copied! Talk soon</span></button>
          <a class="ff-btn ff-ghost" href="${RESUME}" target="_blank" rel="noopener noreferrer">Resume ↗</a>
        </div>
      </div>
      <nav class="ff-socials" aria-label="Elsewhere">
        <a class="ff-tile" style="--r:-3deg;background:${C.peach}" href="https://www.linkedin.com/in/deepali-babuta-33165920a/" target="_blank" rel="noopener noreferrer"><small>Connect</small><b>LinkedIn <em>↗</em></b></a>
        <a class="ff-tile" style="--r:2.5deg;background:${C.pink}" href="https://www.behance.net/deepalibabuta" target="_blank" rel="noopener noreferrer"><small>More work</small><b>Behance <em>↗</em></b></a>
        <a class="ff-tile" style="--r:2deg;background:#fff" href="https://github.com/Deepu300" target="_blank" rel="noopener noreferrer"><small>Code</small><b>GitHub <em>↗</em></b></a>
        <a class="ff-tile" style="--r:-2.5deg;background:${C.red};color:#fff" href="mailto:${EMAIL}"><small>Write</small><b>Email <em>↗</em></b></a>
      </nav>
    </div>
    <div class="ff-bottom">
      <span>© ${new Date().getFullYear()} Deepali Babuta · Designed &amp; built in NYC</span>
      <span class="ff-clock"><span class="dot" aria-hidden="true"></span><span>NYC <b class="ff-time">--<span class="colon">:</span>--</b></span></span>
      <button class="ff-top" type="button">Back to top <span aria-hidden="true">↑</span></button>
    </div>
  </div>
  <div class="ff-toast" role="status" aria-live="polite"></div>
</footer>`;

// Behaviour. Returns a cleanup function.
export function initFunFooter(root) {
  const el = root.querySelector(".ff");
  if (!el || el.dataset.ready) return () => {};
  el.dataset.ready = "1";
  const ac = new AbortController();
  const on = (t, f, o) => window.addEventListener(t, f, { ...(o || {}), signal: ac.signal });
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const timers = [];

  // underline draws when the footer comes into view
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { el.classList.add("in"); io.disconnect(); } }), { threshold: 0.25 });
  io.observe(el);

  // characters: eyes follow the cursor; click to hop and say something
  const pupils = [...el.querySelectorAll(".ff-pu")];
  const shapes = [...el.querySelectorAll(".ff-shape")];
  const panel = el.querySelector(".ff-panel");
  on("pointermove", (e) => {
    pupils.forEach((p) => {
      const b = p.ownerSVGElement.getBoundingClientRect();
      const a = Math.atan2(e.clientY - (b.top + b.height / 2), e.clientX - (b.left + b.width / 2));
      p.setAttribute("transform", `translate(${(Math.cos(a) * 2.4).toFixed(2)} ${(Math.sin(a) * 2.4).toFixed(2)})`);
    });
    if (RM) return;
    const r = panel.getBoundingClientRect();
    if (e.clientY < r.top - 200 || e.clientY > r.bottom + 100) return;
    const mx = (e.clientX - r.left) / r.width - 0.5, my = (e.clientY - r.top) / r.height - 0.5;
    shapes.forEach((s) => { const d = +s.dataset.d * 18; s.style.transform = `translate(${(-mx * d).toFixed(1)}px, ${(-my * d).toFixed(1)}px)`; });
  }, { passive: true });
  el.querySelectorAll(".ff-buddy").forEach((b, i) => {
    const bubble = b.querySelector(".ff-bubble");
    const hop = () => {
      if (!RM) b.animate([{ transform: "none" }, { transform: "translateY(4px) scale(1.15,.85)", offset: 0.15 }, { transform: "translateY(-30px) scale(.92,1.08) rotate(-6deg)", offset: 0.5 }, { transform: "translateY(2px) scale(1.08,.92)", offset: 0.82 }, { transform: "none" }], { duration: 700, easing: "ease-out" });
      bubble.classList.add("on");
      clearTimeout(b._t); b._t = setTimeout(() => bubble.classList.remove("on"), 1300); timers.push(b._t);
    };
    b.addEventListener("click", hop, { signal: ac.signal });
    b.addEventListener("mouseenter", () => !RM && b.animate([{ transform: "none" }, { transform: "rotate(-8deg)" }, { transform: "rotate(6deg)" }, { transform: "none" }], { duration: 500, easing: "ease-in-out" }), { signal: ac.signal });
    // a little idle hop now and then
    if (!RM) { const t = setInterval(() => { if (Math.random() < 0.35) b.animate([{ transform: "none" }, { transform: "translateY(-10px)" }, { transform: "none" }], { duration: 420, easing: "ease-out" }); }, 2600 + i * 900); timers.push(t); }
  });

  // copy email + confetti
  const toast = el.querySelector(".ff-toast");
  const say = (msg) => { toast.textContent = msg; toast.classList.add("on"); clearTimeout(toast._t); toast._t = setTimeout(() => toast.classList.remove("on"), 1900); };
  const copyBtn = el.querySelector(".ff-copy");
  copyBtn.addEventListener("click", async () => {
    let ok = false;
    try { await navigator.clipboard.writeText(EMAIL); ok = true; } catch (e) { ok = false; }
    if (!ok) { say(EMAIL); return; }
    copyBtn.classList.add("done"); say("Email copied to clipboard");
    clearTimeout(copyBtn._t); copyBtn._t = setTimeout(() => copyBtn.classList.remove("done"), 2200);
    if (RM) return;
    const kinds = ["star", "circle", "burst", "square"], cols = [C.red, C.pink, C.peach, C.plum, C.blue];
    for (let k = 0; k < 14; k++) {
      const c = document.createElement("span"); c.className = "ff-confetti";
      c.innerHTML = SHAPES[kinds[k % 4]](cols[k % 5]); copyBtn.appendChild(c);
      const a = Math.random() * Math.PI * 2, d = 50 + Math.random() * 70;
      c.animate([{ transform: "translate(-50%,-50%) scale(.3)", opacity: 1 }, { transform: `translate(calc(-50% + ${Math.cos(a) * d}px), calc(-50% + ${Math.sin(a) * d - 20}px)) rotate(${Math.random() * 360}deg) scale(1)`, opacity: 1, offset: 0.6 }, { transform: `translate(calc(-50% + ${Math.cos(a) * d * 1.1}px), calc(-50% + ${Math.sin(a) * d + 30}px)) rotate(${Math.random() * 540}deg) scale(.8)`, opacity: 0 }], { duration: 1100, easing: "cubic-bezier(.22,1,.36,1)" }).finished.then(() => c.remove());
    }
  }, { signal: ac.signal });

  // social stickers lean toward the cursor
  el.querySelectorAll(".ff-tile").forEach((t) => {
    t.addEventListener("mousemove", (e) => {
      if (RM) return;
      const r = t.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      t.style.transform = `translate(${x * 8}px, ${y * 8 - 6}px) rotate(${x * 4}deg) scale(1.03)`;
    }, { signal: ac.signal });
    t.addEventListener("mouseleave", () => { t.style.transform = ""; }, { signal: ac.signal });
  });

  // live NYC time
  const timeEl = el.querySelector(".ff-time");
  const fmt = new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", hour: "numeric", minute: "2-digit" });
  const tick = () => {
    const parts = fmt.formatToParts(new Date());
    const h = parts.find((p) => p.type === "hour")?.value, m = parts.find((p) => p.type === "minute")?.value, ap = parts.find((p) => p.type === "dayPeriod")?.value || "";
    timeEl.innerHTML = `${h}<span class="colon">:</span>${m} ${ap}`;
  };
  tick(); timers.push(setInterval(tick, 15000));

  // back to top
  el.querySelector(".ff-top").addEventListener("click", () => window.scrollTo({ top: 0, behavior: RM ? "auto" : "smooth" }), { signal: ac.signal });

  return () => { ac.abort(); io.disconnect(); timers.forEach((t) => { clearTimeout(t); clearInterval(t); }); delete el.dataset.ready; };
}
