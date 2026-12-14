// Soundscape Navigation case-study visuals (.gx), used by initNewHome.js.
// Google-presentation style: one idea per card, big readable type, white space,
// flat Google-colour icons, and small micro-interactions (count-ups, hover motion).

const IMG = "/images/sound-cs/";
const G = { blue: "#1A73E8", red: "#EA4335", yellow: "#F9AB00", green: "#34A853" };
const TXT = { blue: "#1A73E8", red: "#D93025", yellow: "#E37400", green: "#188038" };
const TINT = { blue: "#E8F0FE", red: "#FCE8E6", yellow: "#FEF7E0", green: "#E6F4EA" };

// Flat, geometric icons in the spirit of Google's product icons. Each has its own hover motion.
const I = (name, body) => `<svg class="gi gi-${name}" viewBox="0 0 48 48" aria-hidden="true">${body}</svg>`;
const ICON = {
  phone: I("phone", '<rect x="13" y="4" width="22" height="40" rx="5" fill="#1A73E8"/><rect x="16" y="9" width="16" height="27" rx="2" fill="#E8F0FE"/><circle class="m" cx="24" cy="23" r="3.4" fill="#1A73E8"/><circle cx="24" cy="40" r="1.6" fill="#E8F0FE"/>'),
  headphones: I("headphones", '<path d="M9 30v-5a15 15 0 0 1 30 0v5" fill="none" stroke="#EA4335" stroke-width="5" stroke-linecap="round"/><rect class="m" x="5" y="27" width="10" height="15" rx="4" fill="#EA4335"/><rect class="m2" x="33" y="27" width="10" height="15" rx="4" fill="#C5221F"/>'),
  eye: I("eye", '<path d="M3 24C9 14 16 10 24 10s15 4 21 14c-6 10-13 14-21 14S9 34 3 24z" fill="#E6F4EA"/><circle class="m" cx="24" cy="24" r="8" fill="#34A853"/><circle cx="27" cy="21" r="2.4" fill="#fff"/>'),
  screen: I("screen", '<rect x="13" y="4" width="22" height="40" rx="5" fill="#EA4335"/><rect x="16" y="9" width="16" height="27" rx="2" fill="#FCE8E6"/><path class="m" d="M19 20h10M19 25h6" stroke="#EA4335" stroke-width="2.6" stroke-linecap="round"/>'),
  speaker: I("speaker", '<path d="M7 19h8l10-8v26l-10-8H7z" fill="#1A73E8"/><path class="m" d="M31 18c3 3 3 9 0 12" fill="none" stroke="#1A73E8" stroke-width="3.2" stroke-linecap="round"/><path class="m2" d="M36 14c5 5 5 15 0 20" fill="none" stroke="#AECBFA" stroke-width="3.2" stroke-linecap="round"/>'),
  pin: I("pin", '<path class="m" d="M24 45S9 29 9 19a15 15 0 0 1 30 0c0 10-15 26-15 26z" fill="#34A853"/><circle cx="24" cy="19" r="6" fill="#fff"/><path d="M22 17.5a2.3 2.3 0 1 1 3 2.2c-.7.3-1 .8-1 1.5" fill="none" stroke="#34A853" stroke-width="1.8" stroke-linecap="round"/>'),
  ping: I("ping", '<circle cx="24" cy="24" r="6" fill="#EA4335"/><circle class="r1" cx="24" cy="24" r="12" fill="none" stroke="#EA4335" stroke-width="3"/><circle class="r2" cx="24" cy="24" r="19" fill="none" stroke="#F6AEA9" stroke-width="3"/>'),
  landmark: I("landmark", '<rect x="8" y="16" width="22" height="28" rx="2" fill="#1A73E8"/><path d="M13 22h4M21 22h4M13 29h4M21 29h4M17 44v-7h4v7" stroke="#E8F0FE" stroke-width="2.4" stroke-linecap="round"/><g class="m"><rect x="25" y="4" width="19" height="13" rx="4" fill="#FBBC04"/><path d="M29 17l-2 5 6-5" fill="#FBBC04"/></g>'),
  waves: I("waves", '<circle cx="24" cy="24" r="20" fill="#E6F4EA"/><path class="m" d="M9 22c4-4 8-4 12 0s8 4 12 0 6-3 8-1M9 30c4-4 8-4 12 0s8 4 12 0 6-3 8-1" fill="none" stroke="#34A853" stroke-width="3.4" stroke-linecap="round"/>'),
  vibrate: I("vibrate", '<rect class="m" x="15" y="6" width="18" height="36" rx="4" fill="#F9AB00"/><rect x="18" y="11" width="12" height="22" rx="1.5" fill="#FEF7E0"/><path class="m2" d="M8 17v14M4 20v8M40 17v14M44 20v8" stroke="#F9AB00" stroke-width="3" stroke-linecap="round"/>'),
  brain: I("brain", '<path d="M8 22a10 10 0 0 1 16-11 10 10 0 0 1 16 11 9 9 0 0 1-3 16H11a9 9 0 0 1-3-16z" fill="#FCE8E6"/><path class="m" d="M16 30l5-6 5 4 6-8" fill="none" stroke="#EA4335" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>'),
  check: I("check", '<circle cx="24" cy="24" r="20" fill="#34A853"/><path class="m" d="M15 24.5l6 6 12-13" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'),
  map: I("map", '<path d="M5 11l12-5v31l-12 5z" fill="#34A853"/><path d="M17 6l14 5v31l-14-5z" fill="#FBBC04"/><path d="M31 11l12-5v31l-12 5z" fill="#1A73E8"/><circle class="m" cx="24" cy="22" r="4" fill="#EA4335"/>'),
  people: I("people", '<circle cx="17" cy="16" r="7" fill="#1A73E8"/><path d="M4 40a13 13 0 0 1 26 0z" fill="#1A73E8"/><circle class="m" cx="33" cy="18" r="6" fill="#AECBFA"/><path class="m" d="M24 40a11 11 0 0 1 22 0z" fill="#AECBFA"/>'),
};

const waffle = (on, color) => `<div class="gx-waffle" style="--c:${color}">${Array.from({ length: 12 }, (_, i) => `<i class="${i < on ? "on" : ""}" style="--d:${i * 45}ms"></i>`).join("")}</div>`;
const num = (v, suffix = "") => `<b class="gx-num" data-to="${v}" data-suffix="${suffix}">${v}${suffix}</b>`;

export const SOUND_VIZ = {
  s_poster: `
    <figure class="gx gxp" data-gxp>
      <div class="gxp-stage">
        <div class="gxp-copy">
          <p class="gxp-h"><span class="gxp-rise" style="animation-delay:.2s">Everywhere,</span> <span class="gxp-rise" style="animation-delay:.35s">Yet Nowhere</span></p>
          <p class="gxp-sub gxp-rise" style="animation-delay:.55s">We still walk the same streets, though we no longer see them.</p>
        </div>
        <div class="gxp-scene" aria-hidden="true"><svg class="gxp-sc" viewBox="0 50 1024 770" preserveAspectRatio="xMidYMid slice"></svg></div>
      </div>
    </figure>`,

  s_recall: `
    <figure class="gx gxd"><svg class="gxd-sc" viewBox="0 0 1660 640" aria-label="Flowchart: the city, a screen, one blue line, a fading mental map, which affects our sense of place, ideas and memories."></svg></figure>
    <div class="gx gx-two gx-two-s" data-gx>
      <div class="gx-card" style="--t:${TINT.red}">
        <div class="gx-card-top">${ICON.map}<span class="gx-src">Ishikawa</span></div>
        <p class="gx-big" style="color:${TXT.red}">${num(20, "%")}</p>
        <p class="gx-line">less recall of their surroundings, for GPS users compared with paper-map users</p><span class="gx-cite">Ishikawa</span>
        <div class="gx-bars"><span><small>Paper map</small><i style="--w:100%;--b:#AECBFA"></i></span><span><small>GPS</small><i style="--w:80%;--b:${G.red}"></i></span></div>
      </div>
      <div class="gx-card" style="--t:${TINT.red}">
        <div class="gx-card-top">${ICON.brain}<span class="gx-src">Dahmani &amp; Bohbot, 2020</span></div>
        <p class="gx-big gx-big-s">Poorer spatial memory</p>
        <p class="gx-line">for heavy GPS users, once the app is gone</p><span class="gx-cite">Dahmani &amp; Bohbot, 2020</span>
      </div>
      <div class="gx-card">
        <p class="gx-big gx-big-s">A less-used hippocampus</p>
        <p class="gx-line">Following turn-by-turn directions leaves the brain’s map-maker with less to do, which may limit its growth or weaken it over time. In London taxi drivers, who navigate from memory, it’s larger.</p><span class="gx-cite">Griesbauer et al., 2022</span>
      </div>
    </div>`,


  s_research: `
    <div class="gx gx-res" data-gx>
      <div class="gx-res-head">
        <div class="gx-card gx-card-row">${ICON.people}<div><p class="gx-big gx-big-m" style="color:${TXT.blue}">${num(12)}</p><p class="gx-line">people interviewed, on real walking routes</p></div></div>
        <div class="gx-card gx-card-row">${ICON.map}<div><p class="gx-big gx-big-m" style="color:${TXT.green}">~${num(50)}×</p><p class="gx-line">a month people open Google Maps, far more than any rival</p></div></div>
      </div>
      <div class="gx-res-grid">
        ${[[9, 75, "use GPS even for places they already know", "red"], [10, 83, "struggle to orient themselves", "blue"], [6, 50, "rely on landmarks to find their way", "green"], [7, 58, "fall back on screenshots when the signal drops", "yellow"]].map(([on, p, t, c], i) => `
        <div class="gx-card gx-stat" style="--i:${i}"><p class="gx-big" style="color:${TXT[c]}">${num(p, "%")}</p><p class="gx-line">${t}</p>${waffle(on, G[c])}<small class="gx-of">${on} of 12 people</small></div>`).join("")}
      </div>
    </div>`,

  s_gaps: `
    <div class="gx gx-gaps" data-gx>
      <div class="gx-three">
        ${[["screen", "Screen fatigue", "People stare at their screens instead of the street.", "red"], ["speaker", "Limited audio", "Voice guidance only says “turn left”.", "blue"], ["pin", "Missed context", "People arrive knowing nothing about where they’ve been.", "green"]].map(([ic, t, d, c], i) => `
        <div class="gx-card gx-gap" style="--i:${i};--t:${TINT[c]}"><span class="gx-ico">${ICON[ic]}</span><b style="color:${TXT[c]}">${t}</b><p class="gx-line">${d}</p></div>`).join("")}
      </div>
      <div class="gx-hmw"><span class="gx-eyebrow">How might we</span><p>help people navigate <span class="u" style="--c:${G.blue}">without depending on their screens</span>, while building <span class="u" style="--c:${G.green}">their own mental map</span>?</p></div>
    </div>`,

  s_ideation: `
    <figure class="gx gxi"><div class="gxi-wrap"><svg class="gxi-sc" viewBox="60 160 1560 580" role="img" aria-label="Flowchart. Of three modalities, visual is ruled out and auditory and touch are kept. A user insight, 50% like the audio feature and 50% don’t, leads to: is audio the problem, or the sound of it? Then: calming sound? An insight that landmarks are most commonly used in navigating without phones. All three lead to Soundscapes."></svg></div></figure>`,

  s_modes: `
    <figure class="gx gxm">
      <div class="gxm-nav" role="group" aria-label="Soundscape modes"></div>
      <div class="gxm-lay"><div>
        <p class="gxm-eye"></p><p class="gxm-ttl"></p><p class="gxm-d"></p>
        <div class="gxm-ctl"><button type="button" class="gxm-btn gxm-play" aria-pressed="false"><i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="#fff"/><path class="w" d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/><path class="x" d="M16 9l5 6M21 9l-5 6" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg></i><span class="gxm-playL">Sound off</span></button></div>
      </div><svg class="gxm-sc" viewBox="0 0 700 370" role="img"></svg></div>
    </figure>
    <figure class="gx gxv">
      <video src="${IMG}sound-minimal.mp4" muted loop playsinline preload="metadata" aria-label="Minimal Mode prototype: choosing the mode, picking a tone for each cue, and walking with soft tones guiding the turns"></video>
    </figure>`,

  s_testing: `
    <div class="gx gx-test" data-gx>
      <div class="gx-photo"><img src="/walking-demo.gif" alt="A participant testing the prototype on a real street, phone in hand, walking past parked cars" width="426" height="240"></div>
      <div class="gx-test-r">
        ${["People found the headphone icon easily and could tell the four modes apart", "Landmark mode cut down how often they checked the screen", "Immersive mode turned navigation into exploration"].map((t, i) => `<div class="gx-ok" style="--i:${i}">${ICON.check}<p>${t}</p></div>`).join("")}
        <span class="gx-eyebrow gx-fix">What to fix next</span>
        <div class="gx-quotes">${["Can I still play my music?", "Can I change these tones?", "I wouldn’t have noticed the icon."].map((q, i) => `<span class="gx-quote" style="--i:${i + 3}">“${q}”</span>`).join("")}</div>
      </div>
    </div>`,

  s_next: `
    <div class="gx gx-next" data-gx>
      ${[["speaker", "Explore sound engineering, so every mode has sounds that are perfectly tailored to it", "blue"], ["brain", "Gather KPMs to see how the feature can adapt for long-term use, and run surveys to learn whether people feel their spatial cognitive skills improving", "red"], ["vibrate", "Thoroughly build out Accessible mode, with input from the people who will use it", "yellow"]].map(([ic, t, c], i) => `
      <div class="gx-card gx-step${i === 1 ? " goal" : ""}" style="--i:${i};--t:${TINT[c]}"><span class="gx-stepn" style="color:${TXT[c]}">0${i + 1}</span><span class="gx-ico">${ICON[ic]}</span><p>${t}</p></div>`).join("")}
    </div>`,
};

// ---------- problem: “Everywhere, Yet Nowhere” (Deepali's own infographic, drawn into the page) ----------
function initProblem(root, fig) {

const NS='http://www.w3.org/2000/svg', sc=root.querySelector('.gxp-sc');
const LINE='#3c7bf4', HAND='#c6dafc', GH='#c6cdd9';
const mk=(tag,a={},p=sc)=>{const e=document.createElementNS(NS,tag);for(const k in a)e.setAttribute(k,a[k]);p.appendChild(e);return e};
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const ss=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)};
const eo=t=>1-Math.pow(1-clamp(t),3);
const bounce=t=>{t=clamp(t);const n=7.5625,d=2.75;if(t<1/d)return n*t*t;if(t<2/d)return n*(t-=1.5/d)*t+.75;if(t<2.5/d)return n*(t-=2.25/d)*t+.9375;return n*(t-=2.625/d)*t+.984375};

/* ---------- defs ---------- */
sc.innerHTML=`<defs>
<filter id="gxp-grainf" filterUnits="userSpaceOnUse" x="0" y="0" width="1024" height="900" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="1" stitchTiles="stitch" result="n"/><feColorMatrix in="n" type="saturate" values="0" result="g"/><feComponentTransfer in="g" result="l"><feFuncR type="linear" slope=".22" intercept=".82"/><feFuncG type="linear" slope=".22" intercept=".82"/><feFuncB type="linear" slope=".22" intercept=".82"/></feComponentTransfer><feBlend in="SourceGraphic" in2="l" mode="multiply" result="m"/><feComposite in="m" in2="SourceGraphic" operator="in"/></filter>
<linearGradient id="gxp-fg" x1="0" x2="1"><stop offset="0" stop-color="#000"/><stop offset=".16" stop-color="#fff"/><stop offset=".88" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>
<mask id="gxp-fade" maskUnits="userSpaceOnUse" x="0" y="0" width="1024" height="900"><rect width="1024" height="900" fill="url(#gxp-fg)"/></mask>
<clipPath id="gxp-lens"><circle cx="0" cy="0" r="116"/></clipPath>
<radialGradient id="gxp-halo"><stop offset=".6" stop-color="#e8f0fe"/><stop offset="1" stop-color="#e8f0fe" stop-opacity="0"/></radialGradient>
<linearGradient id="gxp-beam" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#aecbfa" stop-opacity=".55"/><stop offset="1" stop-color="#aecbfa" stop-opacity="0"/></linearGradient>
<style>.gxp-gh{fill:none;stroke:${GH};stroke-width:2;stroke-dasharray:6 7;stroke-linecap:round}.gxp-gb{fill:none;stroke:#dde2ea;stroke-width:2;stroke-dasharray:5 8;stroke-linecap:round}</style>
</defs>`;

/* ---------- city ---------- */
const world=mk('g',{mask:'url(#gxp-fade)'});
const backG=mk('g',{},world), frontG=mk('g',{},world);

function building(o,back){
  const {w,h,c,win='#fff',roof='flat'}=o; const g=back?'gxp-gb':'gxp-gh';
  let s=`<rect y="${-h}" width="${w}" height="${h}" rx="4" fill="${c}"/>`, q=`<rect y="${-h}" width="${w}" height="${h}" rx="4" class="${g}"/>`;
  const cols=Math.max(1,Math.floor((w-16)/30)), rows=Math.max(1,Math.floor((h-60)/38)), gx=(w-cols*14)/(cols+1);
  for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){const x=gx+i*(14+gx),y=-h+24+j*38;s+=`<rect x="${x.toFixed(1)}" y="${y}" width="14" height="19" rx="2" fill="${win}"/>`;if(!back&&(i+j)%3==0)q+=`<rect x="${x.toFixed(1)}" y="${y}" width="14" height="19" rx="2" class="${g}" style="stroke-dasharray:3 5"/>`}
  if(!back){s+=`<rect x="${w/2-11}" y="-34" width="22" height="34" rx="3" fill="#fff" opacity=".85"/>`;q+=`<rect x="${w/2-11}" y="-34" width="22" height="34" rx="3" class="${g}"/>`}
  if(roof=='step'){s+=`<rect x="${w*.22}" y="${-h-18}" width="${w*.56}" height="20" rx="3" fill="${c}"/>`;q+=`<path d="M${w*.22} ${-h}v-18h${w*.56}v18" class="${g}"/>`}
  if(roof=='peak'){s+=`<path d="M0 ${-h+1}L${w/2} ${-h-38}L${w} ${-h+1}z" fill="${c}"/>`;q+=`<path d="M0 ${-h}L${w/2} ${-h-38}L${w} ${-h}" class="${g}"/>`}
  if(roof=='ant'){s+=`<path d="M${w*.7} ${-h}v-34" stroke="${c}" stroke-width="5" stroke-linecap="round"/><circle cx="${w*.7}" cy="${-h-38}" r="6" fill="#ea4335"/>`;q+=`<path d="M${w*.7} ${-h}v-34" class="${g}"/>`}
  if(o.awn){let a='';for(let x=0;x<w;x+=16)a+=`<rect x="${x}" y="-92" width="8" height="20" fill="#ea4335"/><rect x="${x+8}" y="-92" width="8" height="20" fill="#fff"/><circle cx="${x+4}" cy="-72" r="4" fill="#ea4335"/><circle cx="${x+12}" cy="-72" r="4" fill="#fff"/>`;s+=`<g>${a}</g><rect x="-6" y="-96" width="${w+12}" height="6" rx="3" fill="#c5221f"/>`;q+=`<path d="M-6 -94H${w+6}v22H-6z" class="${g}"/>`}
  return {s,q};
}
const tree=h=>({s:`<path d="M0 0v${-h+30}" stroke="#188038" stroke-width="6" stroke-linecap="round"/><circle cy="${-h+20}" r="30" fill="#34a853"/><circle cx="-14" cy="${-h+34}" r="18" fill="#34a853"/><circle cx="10" cy="${-h+10}" r="10" fill="#81c995"/>`,q:`<path d="M0 0v${-h+50}" class="gxp-gh"/><circle cy="${-h+20}" r="30" class="gxp-gh"/>`});
const lamp=()=>({s:`<path d="M0 0v-150q0-14 14-14h10" stroke="#5f6368" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="26" cy="-152" r="16" fill="#fde293" opacity=".7"/><rect x="18" y="-166" width="16" height="9" rx="3" fill="#fbbc04"/>`,q:`<path d="M0 0v-150q0-14 14-14h10" class="gxp-gh"/><rect x="18" y="-166" width="16" height="9" rx="3" class="gxp-gh"/>`});
const sign=()=>({s:`<path d="M0 0v-130" stroke="#5f6368" stroke-width="5" stroke-linecap="round"/><rect x="-46" y="-150" width="92" height="24" rx="5" fill="#188038"/><path d="M-34 -138h50m-8-6 8 6-8 6" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,q:`<path d="M0 0v-126" class="gxp-gh"/><rect x="-46" y="-150" width="92" height="24" rx="5" class="gxp-gh"/>`});
const bench=()=>({s:`<rect x="0" y="-34" width="60" height="9" rx="4" fill="#4285f4"/><rect x="0" y="-50" width="60" height="8" rx="4" fill="#4285f4"/><path d="M8 0v-25m44 25v-25" stroke="#1a73e8" stroke-width="5" stroke-linecap="round"/>`,q:`<rect x="0" y="-50" width="60" height="25" rx="4" class="gxp-gh"/>`});

const FRONT=[
  [building({w:150,h:230,c:'#4285f4',win:'#aecbfa',roof:'step'}),150,36,1],
  [tree(150),0,46],
  [building({w:176,h:168,c:'#fbbc04',win:'#fef7e0',awn:1}),176,30,1],
  [lamp(),40,40],
  [building({w:124,h:290,c:'#ea4335',win:'#f6aea9',roof:'peak'}),124,24,1],
  [sign(),0,70],
  [building({w:184,h:196,c:'#34a853',win:'#ceead6'}),184,30,1],
  [bench(),60,30],
  [tree(130),0,44],
  [building({w:140,h:256,c:'#aecbfa',win:'#fff',roof:'ant'}),140,40,1],
  [lamp(),40,36],
  [building({w:160,h:186,c:'#fde293',win:'#fff',roof:'step'}),160,40,1],
];
const BACK=[
  [{w:190,h:380,c:'#e8f0fe'},150],[{w:150,h:320,c:'#fef7e0'},120],[{w:210,h:420,c:'#e6f4ea'},180],[{w:170,h:350,c:'#fce8e6'},140],[{w:200,h:400,c:'#e8f0fe'},150],[{w:160,h:330,c:'#fef7e0'},160]
];
function layer(list,parent,back){
  let x=0;const out=[];
  for(const it of list){
    let p,w,gap,isB;
    if(back){p=building({...it[0],win:'#fff'},1);w=it[0].w;gap=it[1]-it[0].w*.4;isB=0}
    else{[p,w,gap,isB]=it}
    const g=mk('g',{},parent), s=mk('g',{},g), q=mk('g',{},g);
    s.innerHTML=p.s;q.innerHTML=p.q;
    let qq=null;
    if(isB){qq=mk('g',{opacity:0},g);const h=(list===FRONT?it[0]:0);qq.innerHTML=`<g transform="translate(${w/2},-${(p.s.match(/height="(\d+)"/)||[0,200])[1]*1+64})"><circle r="17" fill="#fff" stroke="${GH}" stroke-width="2"/><text y="6" text-anchor="middle" font-size="18" font-weight="600" fill="#9aa0a6" font-family="Google Sans Flex,Outfit,sans-serif">?</text></g>`;qq.firstChild.dataset.base=qq.firstChild.getAttribute('transform')}
    out.push({g,s,q,qq,x0:x,w});x+=w+gap;
  }
  return {items:out,L:x};
}
const BL=layer(BACK,backG,1), FL=layer(FRONT,frontG,0);

/* ground */
const gnd=mk('g',{mask:'url(#gxp-fade)'});
mk('rect',{x:0,y:726,width:1024,height:62,fill:'#f1f3f4'},gnd);
mk('path',{d:'M0 726H1024',stroke:'#dadce0','stroke-width':2},gnd);
mk('path',{d:'M0 788H1024',stroke:'#e8eaed','stroke-width':2},gnd);
const dots=mk('g',{},gnd);
for(let x=-30;x<1100;x+=26)mk('circle',{cx:x,cy:757,r:5.5,fill:'#4285f4'},dots);

/* ---------- callout lens ---------- */
const LX=806,LY=250;
const conn=mk('path',{stroke:'#aecbfa','stroke-width':2.5,'stroke-dasharray':'2 8','stroke-linecap':'round',fill:'none'});
const connDot=mk('circle',{r:5,fill:'#4285f4'});
const lens=mk('g',{transform:`translate(${LX},${LY})`});
mk('circle',{r:160,fill:'url(#gxp-halo)'},lens);
mk('circle',{r:118,fill:'#f8f9fa',stroke:LINE,'stroke-width':4},lens);
const lensIn=mk('g',{'clip-path':'url(#gxp-lens)'},lens);
const map=mk('g',{},lensIn);
let tile='';
for(const oy of [-480,-240,0,240,480]){
  tile+=`<g transform="translate(0,${oy})">
  <rect x="-130" y="-120" width="260" height="240" fill="#f8f9fa"/>
  <rect x="-118" y="-102" width="96" height="74" rx="8" fill="#e8eaed"/><rect x="22" y="-102" width="100" height="74" rx="8" fill="#ceead6"/>
  <rect x="-118" y="-2" width="96" height="94" rx="8" fill="#e8eaed"/><rect x="22" y="-2" width="44" height="94" rx="8" fill="#e8eaed"/><rect x="74" y="-2" width="48" height="94" rx="8" fill="#fef7e0"/>
  <path d="M-130 -15H130M-130 105H130" stroke="#fff" stroke-width="14"/>
  <path d="M0 -120V120" stroke="#fff" stroke-width="22"/>
  <path d="M0 -120V120" stroke="#1a73e8" stroke-width="11"/><path d="M0 -120V120" stroke="#4285f4" stroke-width="7"/></g>`;
}
map.innerHTML=tile;
const pulse=mk('circle',{r:10,fill:'#4285f4',opacity:.25},lensIn);
mk('path',{d:'M0 0L-22 -58A60 60 0 0 1 22 -58Z',fill:'url(#gxp-beam)'},lensIn);
mk('circle',{r:11,fill:'#4285f4',stroke:'#fff','stroke-width':4},lensIn);
const pin=mk('g',{opacity:0},lensIn);
pin.innerHTML=`<ellipse cy="2" rx="9" ry="3" fill="#000" opacity=".15"/><path d="M0 0c-4-9-16-17-16-29a16 16 0 0 1 32 0c0 12-12 20-16 29z" fill="#ea4335"/><circle cy="-29" r="6" fill="#a50e0e"/>`;
const pinG=pin;
const nav=mk('g',{},lensIn);
nav.innerHTML=`<rect x="-74" y="-104" width="148" height="34" rx="17" fill="#188038"/><path d="M-50 -78v-15m-6 6 6-6 6 6" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><text x="-32" y="-81" fill="#fff" font-size="14" font-weight="500" font-family="Google Sans Flex,Outfit,sans-serif">Head north</text>`;
mk('circle',{r:118,fill:'none',stroke:LINE,'stroke-width':4},lens);

/* ---------- floating shapes ---------- */
const FLO=[
  {x:300,y:170,s:`<path d="M0-26 26 20H-26z" fill="#34a853" stroke-linejoin="round"/>`,a:.9},
  {x:395,y:118,s:`<rect x="-14" y="-34" width="28" height="68" rx="14" fill="none" stroke="#ea4335" stroke-width="5" transform="rotate(-28)"/>`,a:1.2},
  {x:610,y:98,s:`<circle r="24" fill="#fbbc04"/>`,a:.7},
  {x:236,y:318,s:`<rect x="-13" y="-13" width="26" height="26" rx="3" fill="#f48fb1" opacity=".85"/>`,a:1.1},
  {x:968,y:432,s:`<path d="M-16 0c0-14 32-14 32 0s-32 14-32 0z" fill="none" stroke="#aecbfa" stroke-width="5"/>`,a:.8},
  {x:950,y:86,s:`<circle r="8" fill="#4285f4"/>`,a:1.4},
  {x:660,y:440,s:`<circle r="6" fill="#34a853"/>`,a:1.6},
];
const floG=mk('g',{});
FLO.forEach((f,i)=>{f.g=mk('g',{},floG);f.g.innerHTML=f.s;f.d=.4+i*.12});

/* ---------- walker ---------- */
const wk=mk('g',{});
mk('ellipse',{cx:470,cy:730,rx:64,ry:7,fill:'#000',opacity:.06},sc).parentNode.insertBefore(sc.lastChild,wk);
const body=mk('g',{},wk);
const tube=(o,iw,ic,oc=LINE)=>{const g=mk('g',{fill:'none','stroke-linecap':'round','stroke-linejoin':'round'},body);return[mk('path',{stroke:oc,'stroke-width':o},g),ic?mk('path',{stroke:ic,'stroke-width':iw},g):null]};
const farArm=tube(24,17,'#eef3fe');
const farHand=mk('circle',{r:10,fill:'#afc8f5',stroke:LINE,'stroke-width':3},body);
const farLeg=tube(28,0,null,'#2b4fb8');
const farShoe=mk('path',{stroke:'#3c4043','stroke-width':13,'stroke-linecap':'round',fill:'none'},body);
const nearLeg=tube(29,0,null,'#3b63d6');
const nearShoe=mk('path',{stroke:'#202124','stroke-width':13,'stroke-linecap':'round',fill:'none'},body);
mk('path',{d:'M-26 -2Q-30 16 -14 20L24 20Q32 12 28 -2Z',fill:'#3b63d6'},body);
mk('path',{d:'M-25 6C-31 -46 -35 -108 -20 -140C-10 -158 14 -161 25 -149C35 -128 35 -60 29 6Z',fill:'#fff',stroke:LINE,'stroke-width':3.5,'stroke-linejoin':'round'},body);
mk('path',{d:'M-14 -122C-20 -104 -21 -86 -19 -70',fill:'none',stroke:LINE,'stroke-width':2.5,'stroke-linecap':'round',opacity:.5},body);
const neck=tube(17,11,'#fff');
mk('path',{d:'M3 -151L14 -139L25 -151',fill:'#fff',stroke:LINE,'stroke-width':3,'stroke-linejoin':'round'},body);
const head=mk('g',{},body);
let blob='';for(let i=0;i<=72;i++){const a=i/72*Math.PI*2,r=27+3.6*Math.sin(a*9);blob+=(i?'L':'M')+(Math.cos(a)*r-9).toFixed(1)+' '+(Math.sin(a)*r-9).toFixed(1)}
head.innerHTML=`<path d="${blob}Z" fill="${LINE}"/>
<circle cx="3" cy="2" r="21" fill="#fff" stroke="${LINE}" stroke-width="3.5"/>
<path d="M-15 -12C-8 -26 14 -26 22 -10C12 -16 2 -12 -4 -6C-8 -10 -12 -10 -15 -12Z" fill="${LINE}"/>
<circle cx="-7" cy="6" r="5.5" fill="${HAND}" stroke="${LINE}" stroke-width="2.5"/>
<circle cx="-7" cy="16" r="4" fill="none" stroke="#fbbc04" stroke-width="2.5"/>
<path d="M9 4q5 4 10 0" fill="none" stroke="${LINE}" stroke-width="3" stroke-linecap="round"/>
<path d="M23 2l3 7-4 1" fill="none" stroke="${LINE}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M14 15q3 2 6 0" fill="none" stroke="${LINE}" stroke-width="2.5" stroke-linecap="round"/>`;
const glow=mk('path',{fill:'#aecbfa',opacity:.3},body);
const nearArm=tube(25,18,'#fff');
const ripG=mk('g',{fill:'none','stroke-width':3},body);
const rip=[mk('circle',{stroke:'#fbbc04'},ripG),mk('circle',{stroke:'#34a853'},ripG)];
const phone=mk('g',{},body);
phone.innerHTML=`<rect x="-8" y="-17" width="16" height="31" rx="3.5" fill="#202124"/><rect x="-6" y="-14" width="12" height="24" rx="1.5" fill="#4285f4"/><circle cx="0" cy="-2" r="2.4" fill="#fff"/>`;
const hand=mk('g',{},body);
hand.innerHTML=`<path d="M-11 -2C-12 -10 -6 -14 1 -12L9 -9C13 -7 12 -2 8 -2L4 -2C9 0 10 5 6 7C10 8 9 13 4 13L-4 12C-10 11 -12 6 -11 -2Z" fill="${HAND}" stroke="${LINE}" stroke-width="3" stroke-linejoin="round"/>`;

const P=(x,y)=>x.toFixed(1)+' '+y.toFixed(1);
const L1=92,L2=92;
function leg(phi){
  const th=.4*Math.sin(phi), sw=Math.max(0,Math.cos(phi)), be=.1+.95*sw*sw;
  const kx=L1*Math.sin(th),ky=L1*Math.cos(th), sa=th-be, ax=kx+L2*Math.sin(sa), ay=ky+L2*Math.cos(sa);
  const ta=.55*sw*Math.sin(phi+.6)-.05*(1-sw);
  return {kx,ky,ax,ay,tx:ax+24*Math.cos(ta),ty:ay+24*Math.sin(ta)+2};
}
function walker(t){
  const ph=t/1.22*Math.PI*2;
  const n=leg(ph+Math.PI), f=leg(ph);
  const hip=730-10-Math.max(n.ay,f.ay);
  body.setAttribute('transform',`translate(470,${hip.toFixed(1)}) rotate(4)`);
  const ld=(l,dx)=>`M${P(dx,0)}L${P(l.kx+dx,l.ky)}L${P(l.ax+dx,l.ay)}`;
  farLeg[0].setAttribute('d',ld(f,-5)); nearLeg[0].setAttribute('d',ld(n,5));
  farShoe.setAttribute('d',`M${P(f.ax-11,f.ay+4)}L${P(f.tx-5,f.ty+2)}`);
  nearShoe.setAttribute('d',`M${P(n.ax-1,n.ay+4)}L${P(n.tx+5,n.ty+2)}`);
  const b=Math.sin(ph*2);
  // far arm swings with near leg
  const u=-.34*Math.sin(ph+Math.PI), sx=4,sy=-136, ex=sx+58*Math.sin(u), ey=sy+58*Math.cos(u), fa=u+.5+.15*Math.sin(ph), hx=ex+50*Math.sin(fa), hy=ey+50*Math.cos(fa);
  const fad=`M${P(sx,sy)}L${P(ex,ey)}L${P(hx,hy)}`;farArm.forEach(p=>p.setAttribute('d',fad));
  farHand.setAttribute('cx',hx.toFixed(1));farHand.setAttribute('cy',hy.toFixed(1));
  const nd=`M${P(12,-150)}L${P(32,-170)}`;neck.forEach(p=>p.setAttribute('d',nd));
  const hdx=44,hdy=-190+b*1.2;
  head.setAttribute('transform',`translate(${hdx},${hdy.toFixed(1)}) rotate(${(22+b*1.5).toFixed(1)})`);
  // near arm holding phone
  const px=74+Math.sin(t*1.3)*1.2, py=-108+b*1.6+Math.sin(t*.9)*1.2;
  const ad=`M${P(16,-138)}L${P(28,-74+b)}L${P(px-6,py+10)}`;nearArm.forEach(p=>p.setAttribute('d',ad));
  phone.setAttribute('transform',`translate(${P(px,py)}) rotate(-34)`);
  hand.setAttribute('transform',`translate(${P(px-4,py+8)}) rotate(-20)`);
  glow.setAttribute('d',`M${P(px-9,py-14)}L${P(px+8,py-2)}L${P(hdx+22,hdy+16)}L${P(hdx+12,hdy-6)}Z`);
  glow.setAttribute('opacity',(.26+.06*Math.sin(t*3.1)).toFixed(3));
  ripG.setAttribute('transform',`translate(${P(px,py)})`);
  // world coords of phone for connector (rotate(4) about hip)
  const r=4*Math.PI/180, wx=470+px*Math.cos(r)-py*Math.sin(r), wy=hip+px*Math.sin(r)+py*Math.cos(r);
  return {wx,wy};
}

/* ---------- timeline & copy ---------- */
const CYC=15, ST=[0,2.8,5.6,8.0];
function copy(tc){
  const si=tc<ST[1]?0:tc<ST[2]?1:tc<ST[3]?2:3;
  return {si,ps:si<3?(tc-ST[si])/(ST[si+1]-ST[si]):0,rec:ss(8.6,9.6,tc)*(1-ss(CYC-1,CYC-.3,tc))};
}

/* ---------- frame ---------- */
const mod=(a,b)=>((a%b)+b)%b;
function place(L,items,scroll,spd,rec,front){
  for(const e of items){
    const x=mod(e.x0-scroll*spd,L.L)-260;
    e.g.setAttribute('transform',`translate(${x.toFixed(1)},${front?726:726})`);
    const cx=x+e.w/2, s=front?ss(250,540,cx):ss(200,520,cx);
    e.s.style.opacity=s.toFixed(3); e.q.style.opacity=(1-s).toFixed(3);
    if(e.qq){e.qq.style.opacity=(rec*(1-s)*ss(70,150,cx)).toFixed(3)}
  }
}
function frame(t){
  const tc=mod(t,CYC), st=copy(tc), scroll=t*232;
  place(BL,BL.items,scroll,.42,0,0); place(FL,FL.items,scroll,1,st.rec,1);
  dots.setAttribute('transform',`translate(${(-mod(scroll,26)).toFixed(1)},0)`);
  const ph=walker(t);
  // lens
  map.setAttribute('transform',`translate(0,${mod(t*34,240).toFixed(1)})`);
  const pp=mod(t,1.6)/1.6;pulse.setAttribute('r',(10+38*eo(pp)).toFixed(1));pulse.setAttribute('opacity',(.3*(1-pp)).toFixed(3));
  const arr=st.si===2?st.ps:st.si===3?1:0, fadeOut=1-ss(CYC-1,CYC-.4,tc);
  pinG.setAttribute('opacity',(clamp(arr*4)*fadeOut).toFixed(3));
  pinG.setAttribute('transform',`translate(0,${(-30-70*(1-bounce(arr*1.6))).toFixed(1)})`);
  // connector
  const dx=LX-ph.wx, dy=LY-ph.wy, d=Math.hypot(dx,dy), ex=LX-dx/d*122, ey=LY-dy/d*122, sx=ph.wx+dx/d*18, sy=ph.wy+dy/d*18;
  conn.setAttribute('d',`M${P(sx,sy)}Q${P((sx+ex)/2-30,(sy+ey)/2+10)} ${P(ex,ey)}`);
  connDot.setAttribute('cx',ex.toFixed(1));connDot.setAttribute('cy',ey.toFixed(1));
  // ripples while typing
  const ty=st.si===0?1:0;
  rip.forEach((c,i)=>{const q=mod(t*1.1+i*.5,1);c.setAttribute('r',(10+30*eo(q)).toFixed(1));c.setAttribute('opacity',(ty*(1-q)*ss(0,.15,st.ps)).toFixed(3))});
  // floaters: pop in, then drift
  FLO.forEach((f,i)=>{const k=eo((t-f.d)/.9), pop=k<1?1+.25*Math.sin(k*Math.PI):1;
    f.g.setAttribute('transform',`translate(${(f.x+Math.sin(t*.55*f.a+i)*7).toFixed(1)},${(f.y+Math.sin(t*.8*f.a+i*1.7)*9).toFixed(1)}) rotate(${(Math.sin(t*.4*f.a+i)*10).toFixed(1)}) scale(${(clamp(k)*pop).toFixed(3)})`)});
  // intro for scene
  sc.style.opacity=eo(t/1.2).toFixed(3);
}

/* grain */
/* grain: only on the drawn shapes, so the page around them stays pure white */
sc.style.filter='url(#gxp-grainf)';

const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let t=0,last=performance.now(),vis=false,started=false;
function loop(now){if(vis){t+=Math.min(.05,(now-last)/1000);frame(t)}last=now;requestAnimationFrame(loop)}
frame(0);
if(reduce){fig.classList.add('go');frame(10.2);sc.style.opacity=1}
else if('IntersectionObserver' in window){new IntersectionObserver(es=>{vis=es[0].isIntersecting;last=performance.now();if(vis&&!started){started=true;fig.classList.add('go');requestAnimationFrame(loop)}},{threshold:.15}).observe(root)}
else{fig.classList.add('go');vis=true;requestAnimationFrame(loop)}

}

// ---------- why it matters: spatial cognitive deskilling flow (Deepali's own infographic, drawn into the page) ----------
function initDeskill(root) {

const NS='http://www.w3.org/2000/svg', sc=root;
const mk=(tag,a={},p=sc)=>{const e=document.createElementNS(NS,tag);for(const k in a)e.setAttribute(k,a[k]);p.appendChild(e);return e};
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)), f1=v=>v.toFixed(1), mod=(a,b)=>((a%b)+b)%b;
const ss=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)};
const eo=t=>1-Math.pow(1-clamp(t),3);
const pop=t=>{t=clamp(t);const c=1.7;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2)};
const GH='#c6cdd9';

/* layout */
const Y=250, MAIN=[[130,'The city'],[460,'A screen'],[790,'One blue line'],[1120,'A fading map']];
const BR=[[1370,80,'Sense of place'],[1370,250,'Ideas'],[1370,420,'Memories']];

/* connectors (drawn under nodes) */
const conG=mk('g',{});
function connector(d){
  const base=mk('path',{d,fill:'none',stroke:'#e8eaed','stroke-width':4,'stroke-linecap':'round'},conG);
  const on=mk('path',{d,fill:'none',stroke:'#4285f4','stroke-width':4,'stroke-linecap':'round'},conG);
  const L=on.getTotalLength();on.setAttribute('stroke-dasharray',L);on.setAttribute('stroke-dashoffset',L);
  return {on,L};
}
const lines=[0,1,2].map(i=>connector(`M${MAIN[i][0]+92} ${Y}H${MAIN[i+1][0]-92}`));
const bl=BR.map(([x,y])=>connector(y===Y?`M1212 ${Y}H${x-50}`:(d=>`M1212 ${Y}H1250Q1280 ${Y} 1280 ${Y+d*30}V${y-d*30}Q1280 ${y} 1310 ${y}H${x-50}`)(y>Y?1:-1)));
// arrowheads
const arrows=[...MAIN.slice(1).map(([x])=>[x-92,Y]),...BR.map(([x,y])=>[x-50,y])].map(([x,y])=>mk('path',{d:`M${x-12} ${y-9}L${x} ${y}L${x-12} ${y+9}`,fill:'none',stroke:'#4285f4','stroke-width':4,'stroke-linecap':'round','stroke-linejoin':'round',opacity:0}));
const runner=mk('circle',{r:8,fill:'#4285f4',stroke:'#fff','stroke-width':3,opacity:0});

/* nodes */
function node(x,y,r,label,icon,small){
  const g=mk('g',{transform:`translate(${x},${y})`});
  const inner=mk('g',{},g);
  mk('circle',{r,fill:'#f1f3f4'},inner);
  const ic=mk('g',{},inner);ic.innerHTML=icon;
  const t=mk('text',{y:r+(small?0:46),x:small?r+16:0,'text-anchor':small?'start':'middle','dominant-baseline':small?'middle':'auto','font-size':small?30:31,'font-weight':500,fill:'#202124'},g);
  if(small){t.setAttribute('y',0)}
  t.textContent=label;
  return {g,inner,ic,t};
}
const ICON={
 city:`<rect x="-40" y="-36" width="40" height="72" rx="5" fill="#4285f4"/><rect x="6" y="-12" width="34" height="48" rx="5" fill="#fbbc04"/>${[-30,-14].map(x=>[-24,-6,12].map(y=>`<rect x="${x}" y="${y}" width="9" height="10" rx="2" fill="#fff"/>`).join('')).join('')}<rect x="14" y="0" width="18" height="8" rx="2" fill="#fff"/><rect x="14" y="16" width="18" height="8" rx="2" fill="#fff"/><path d="M-48 37H48" stroke="#34a853" stroke-width="5" stroke-linecap="round"/>`,
 phone:`<rect x="-28" y="-46" width="56" height="92" rx="12" fill="#4285f4"/><rect x="-21" y="-36" width="42" height="68" rx="5" fill="#fff"/><circle id="gxd-pp" r="7" fill="#4285f4" opacity=".25"/><circle r="7" fill="#4285f4" stroke="#fff" stroke-width="0"/>`,
 line:`<path id="gxd-rl" d="M-34 34V8Q-34 -4 -22 -4H22Q34 -4 34 -16V-30" fill="none" stroke="#4285f4" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-34" cy="34" r="7" fill="#fff" stroke="#4285f4" stroke-width="4"/><g id="gxd-pin" transform="translate(34,-34)"><path d="M0 0c-3-7-12-12-12-21a12 12 0 0 1 24 0c0 9-9 14-12 21z" fill="#ea4335"/><circle cy="-21" r="4.5" fill="#fff"/></g>`,
 head:`<path d="M-6 -48C-30 -48 -44 -30 -44 -8L-52 8Q-54 14 -46 14V26Q-46 36 -34 36H-22V50H26V28C38 20 44 6 44 -8C44 -32 22 -48 -6 -48Z" fill="#d2e3fc"/>
 <g id="gxd-mm"><path d="M-22 -14L2 -28L22 -8L-2 6Z" fill="none" stroke="#7baaf7" stroke-width="3"/><circle cx="-22" cy="-14" r="7" fill="#fbbc04"/><circle cx="2" cy="-28" r="7" fill="#ea4335"/><circle cx="22" cy="-8" r="7" fill="#34a853"/><circle cx="-2" cy="6" r="7" fill="#4285f4"/></g>
 <g id="gxd-mg" opacity="0"><path d="M-22 -14L2 -28L22 -8L-2 6Z" fill="none" stroke="${GH}" stroke-width="2.5" stroke-dasharray="3 5"/>${[[-22,-14],[2,-28],[22,-8],[-2,6]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="#fff" stroke="${GH}" stroke-width="2.5" stroke-dasharray="3 3"/>`).join('')}</g>`,
};
const BIC=[
 `<path d="M0 22s-15-14-15-25a15 15 0 0 1 30 0c0 11-15 25-15 25z" fill="#ea4335"/><circle cy="-3" r="5.5" fill="#fff"/>`,
 `<path d="M-12 -10L12 -4L-4 14Z" fill="none" stroke="#34a853" stroke-width="3"/><circle cx="-12" cy="-10" r="7" fill="#34a853"/><circle cx="12" cy="-4" r="7" fill="#fbbc04"/><circle cx="-4" cy="14" r="7" fill="#4285f4"/>`,
 `<rect x="-19" y="-15" width="38" height="30" rx="6" fill="#4285f4"/><path d="M-15 11l10-10 6 6 4-4 9 8" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><circle cx="8" cy="-5" r="3.5" fill="#fff"/>`,
];
const nodes=[node(MAIN[0][0],Y,80,MAIN[0][1],ICON.city),node(MAIN[1][0],Y,80,MAIN[1][1],ICON.phone),node(MAIN[2][0],Y,80,MAIN[2][1],ICON.line),node(MAIN[3][0],Y,80,MAIN[3][1],ICON.head)];
const bnodes=BR.map(([x,y,l],i)=>{const n=node(x,y,46,l,BIC[i],1);const q=mk('g',{opacity:0},n.inner);q.innerHTML=`<circle r="30" fill="none" stroke="${GH}" stroke-width="2.5" stroke-dasharray="4 5"/><text y="8" text-anchor="middle" font-size="22" font-weight="600" fill="#9aa0a6">?</text>`;n.q=q;return n});
const pp=sc.querySelector('#gxd-pp'), rl=sc.querySelector('#gxd-rl'), pin=sc.querySelector('#gxd-pin'), mm=sc.querySelector('#gxd-mm'), mg=sc.querySelector('#gxd-mg');
const rlL=rl.getTotalLength();rl.setAttribute('stroke-dasharray',rlL);

const CYC=11.5;
function show(n,k){const s=pop(k);n.inner.setAttribute('transform',`scale(${f1(Math.max(0,s)*100/100)})`);n.inner.style.opacity=clamp(k*3);n.t.style.opacity=ss(.3,1,k)}
function frame(t){
  const tc=mod(t,CYC), out=1-ss(CYC-.9,CYC-.2,tc);
  sc.style.opacity=f1(out);
  // nodes appear as the line reaches them
  const nodeT=[.2,1.5,2.9,4.3];
  nodes.forEach((n,i)=>{const k=clamp((tc-nodeT[i])/.6);show(n,k);n.inner.setAttribute('transform',`scale(${pop(k).toFixed(3)}) translate(0,${f1(Math.sin(t*1.2+i)*2*k)})`)});
  const segT=[[.7,1.5],[2.1,2.9],[3.5,4.3]];
  let run=null;
  lines.forEach((l,i)=>{const k=ss(...segT[i],tc);l.on.setAttribute('stroke-dashoffset',f1(l.L*(1-k)));arrows[i].setAttribute('opacity',f1(ss(.9,1,k)));if(k>0&&k<1)run=[l,k]});
  // branches
  bl.forEach((l,i)=>{const s0=5.8+i*.25,k=ss(s0,s0+.8,tc);l.on.setAttribute('stroke-dashoffset',f1(l.L*(1-k)));arrows[3+i].setAttribute('opacity',f1(ss(.9,1,k)));if(k>0&&k<1&&i===1)run=[l,k];
    const n=bnodes[i],kk=clamp((tc-(s0+.8))/.5);n.inner.setAttribute('transform',`scale(${pop(kk).toFixed(3)})`);n.inner.style.opacity=clamp(kk*3);n.t.style.opacity=ss(.3,1,kk);
    const g=ss(7.6+i*.45,8.3+i*.45,tc);[...n.ic.children].forEach(c=>c.style.opacity=1-g);n.q.setAttribute('opacity',f1(g));n.t.style.fill=g>.5?'#bdc1c6':'#202124'});
  if(run){const p=run[0].on.getPointAtLength(run[0].L*run[1]);runner.setAttribute('cx',f1(p.x));runner.setAttribute('cy',f1(p.y));runner.setAttribute('opacity',1)}else runner.setAttribute('opacity',0);
  // icon life
  const q=mod(t,1.4)/1.4;pp.setAttribute('r',f1(7+18*eo(q)));pp.setAttribute('opacity',f1(.35*(1-q)));
  const rk=ss(3.0,3.9,tc);rl.setAttribute('stroke-dashoffset',f1(rlL*(1-rk)));
  pin.setAttribute('transform',`translate(34,${f1(-30-14*(1-eo((tc-3.8)/.5)))}) scale(${clamp((tc-3.8)/.3).toFixed(2)})`);
  const mk2=ss(4.9,6.0,tc);mm.setAttribute('opacity',f1(1-mk2));mg.setAttribute('opacity',f1(mk2));
}

const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let t=0,last=performance.now(),vis=false,started=false;
function loop(now){if(vis){t+=Math.min(.05,(now-last)/1000);frame(t)}last=now;requestAnimationFrame(loop)}
frame(0);
if(reduce){frame(9.6)}
else if('IntersectionObserver' in window){new IntersectionObserver(es=>{vis=es[0].isIntersecting;last=performance.now();if(vis&&!started){started=true;requestAnimationFrame(loop)}},{threshold:.2}).observe(root)}
else{vis=true;requestAnimationFrame(loop)}

}

// ---------- ideation: three lanes into Soundscapes (Deepali's own infographic, drawn into the page) ----------
function initIdea(root) {

const NS='http://www.w3.org/2000/svg', sc=root;
const mk=(tag,a={},p=sc)=>{const e=document.createElementNS(NS,tag);for(const k in a)e.setAttribute(k,a[k]);p.appendChild(e);return e};
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)), f1=v=>v.toFixed(1), mod=(a,b)=>((a%b)+b)%b;
const ss=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)};
const eo=t=>1-Math.pow(1-clamp(t),3);
const pop=t=>{t=clamp(t);const c=1.6;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2)};
const BL='#4285f4',GR='#34a853',RD='#ea4335',YE='#fbbc04',MU='#5f6368',GH='#dadce0';
sc.innerHTML=`<defs><filter id="gxi-sh" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="6" stdDeviation="10" flood-color="#3c4043" flood-opacity=".08"/></filter></defs>`;

/* connectors (under cards) */
const conG=mk('g',{});
function con(d){const base=mk('path',{d,fill:'none',stroke:'#e8eaed','stroke-width':3.5,'stroke-linecap':'round'},conG);
  const on=mk('path',{d,fill:'none',stroke:BL,'stroke-width':3.5,'stroke-linecap':'round','stroke-linejoin':'round'},conG);
  const L=on.getTotalLength();on.setAttribute('stroke-dasharray',L);on.setAttribute('stroke-dashoffset',L);
  const end=on.getPointAtLength(L), pre=on.getPointAtLength(L-6), a=Math.atan2(end.y-pre.y,end.x-pre.x);
  const ah=mk('path',{d:`M${f1(end.x-12*Math.cos(a)+9*Math.sin(a))} ${f1(end.y-12*Math.sin(a)-9*Math.cos(a))}L${f1(end.x)} ${f1(end.y)}L${f1(end.x-12*Math.cos(a)-9*Math.sin(a))} ${f1(end.y-12*Math.sin(a)+9*Math.cos(a))}`,fill:'none',stroke:BL,'stroke-width':3.5,'stroke-linecap':'round','stroke-linejoin':'round',opacity:0},conG);
  const dots=[0,1].map(()=>mk('circle',{r:4.5,fill:BL,opacity:0},conG));
  return {on,L,ah,dots,base};}
const SX=1400,SY=430,SR=112;
const C={
  top:con(`M612 250H${SX-40}Q${SX} 250 ${SX} 290V${SY-SR-8}`),
  m1:con(`M440 430H498`),
  m2:con(`M812 430H868`),
  m3:con(`M1112 430H${SX-SR-10}`),
  bot:con(`M1234 640H${SX-40}Q${SX} 640 ${SX} 600V${SY+SR+8}`),
};

/* cards */
function card(x,y,w,h){const g=mk('g',{});const inner=mk('g',{},g);mk('rect',{x,y,width:w,height:h,rx:22,fill:'#fff',stroke:'#e8eaed','stroke-width':1.5,filter:'url(#gxi-sh)'},inner);return {g,inner,cx:x+w/2,cy:y+h/2}}
function txt(p,x,y,lines,size=21,fill='#202124',w=500){const t=mk('text',{x,y,'font-size':size,'font-weight':w,fill},p);lines.forEach((l,i)=>{const s=mk('tspan',{x,dy:i?size*1.3:0},t);s.textContent=l});return t}

/* lane 1 — modalities */
mk('text',{x:100,y:204,'font-size':17,'font-weight':500,fill:MU},sc).textContent='3 modalities';
const hl=mk('rect',{x:256,y:206,width:356,height:88,rx:28,fill:'#e6f4ea',stroke:GR,'stroke-width':2.5,opacity:0});
const hlL=2*(356+88);hl.setAttribute('stroke-dasharray',hlL);
const MODS=[
 {x:100,l:'Visual',c:MU,bg:'#f1f3f4',i:`<path d="M-11 0Q0 -10 11 0Q0 10 -11 0Z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/><circle r="3.6" fill="currentColor"/>`},
 {x:270,l:'Auditory',c:BL,bg:'#e8f0fe',i:`<path d="M-10 -4H-5L2 -10V10L-5 4H-10Z" fill="currentColor"/><path d="M6 -5Q9 0 6 5M10 -9Q15 0 10 9" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>`},
 {x:440,l:'Touch',c:GR,bg:'#e6f4ea',i:`<circle r="4.5" fill="currentColor"/><circle r="9.5" fill="none" stroke="currentColor" stroke-width="2.2" opacity=".55"/><path d="M-12 8A14 14 0 0 1 -12 -8M12 -8A14 14 0 0 1 12 8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" opacity=".35"/>`},
];
MODS.forEach(m=>{const g=mk('g',{transform:`translate(${m.x+80},250)`});const inner=mk('g',{},g);
  mk('rect',{x:-72,y:-32,width:144,height:64,rx:32,fill:'#fff',stroke:'#e8eaed','stroke-width':1.5,filter:'url(#gxi-sh)'},inner);
  mk('circle',{cx:-40,r:20,fill:m.bg},inner);const ic=mk('g',{transform:'translate(-40,0)',color:m.c},inner);ic.innerHTML=m.i;
  const t=mk('text',{x:-12,y:7,'font-size':19,'font-weight':500,fill:'#202124'},inner);t.textContent=m.l;m.g=g;m.inner=inner;m.t=t;m.ic=ic});
const strike=mk('path',{d:'M128 268L232 232',stroke:RD,'stroke-width':3.5,'stroke-linecap':'round','stroke-dasharray':112,'stroke-dashoffset':112});
const checks=[350,520].map(x=>{const g=mk('g',{transform:`translate(${x+62},222)`,opacity:0});g.innerHTML=`<circle r="11" fill="${GR}"/><path d="M-5 0l3.5 3.5L5 -4" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;return g});

/* lane 2 */
const k1=card(100,355,340,150);
mk('text',{x:126,y:392,'font-size':16,'font-weight':600,fill:BL},k1.inner).textContent='User insight';
const dn=mk('g',{transform:'translate(170,450)'},k1.inner);
mk('circle',{r:30,fill:'none',stroke:'#e8eaed','stroke-width':12},dn);
const dA=mk('circle',{r:30,fill:'none',stroke:BL,'stroke-width':12,transform:'rotate(-90)','stroke-dasharray':`0 ${2*Math.PI*30}`},dn);
const dB=mk('circle',{r:30,fill:'none',stroke:'#aecbfa','stroke-width':12,transform:'rotate(90)','stroke-dasharray':`0 ${2*Math.PI*30}`},dn);
txt(k1.inner,220,440,['50% like the','audio feature'],18,'#202124',500);
txt(k1.inner,220,490,['50% don’t'],18,MU,500);

const k2=card(500,355,312,150);
const q=mk('g',{transform:'translate(548,430)'},k2.inner);q.innerHTML=`<circle r="26" fill="#fef7e0"/><text y="9" text-anchor="middle" font-size="27" font-weight="700" fill="#e37400">?</text>`;
txt(k2.inner,590,412,['Is audio the problem,','or the sound of it?'],20);

const k3=card(870,375,242,110);
const cw=mk('g',{transform:'translate(918,430)'},k3.inner);mk('circle',{r:26,fill:'#e6f4ea'},cw);
const calm=mk('path',{fill:'none',stroke:GR,'stroke-width':3,'stroke-linecap':'round'},cw);
txt(k3.inner,958,437,['Calming sound?'],20);

/* lane 3 */
const k4=card(800,580,434,120);
const lmk=mk('g',{transform:'translate(852,640)'},k4.inner);lmk.innerHTML=`<circle r="28" fill="#fef7e0"/><path d="M-13 12V-2L0 -13L13 -2V12Z" fill="${YE}"/><rect x="-4" y="2" width="8" height="10" rx="1.5" fill="#fff"/>`;
mk('text',{x:896,y:618,'font-size':16,'font-weight':600,fill:BL},k4.inner).textContent='User insight';
txt(k4.inner,896,648,['Landmarks are most commonly used','in navigating without phones'],18);

/* goal */
const goal=mk('g',{transform:`translate(${SX},${SY})`});
const rips=[0,1,2].map(()=>mk('circle',{r:SR,fill:'none',stroke:'#aecbfa','stroke-width':2,opacity:0},goal));
const gIn=mk('g',{},goal);
mk('circle',{r:SR,fill:BL},gIn);
const gw=mk('g',{transform:'translate(0,-28)'},gIn);
const bars=[-24,-12,0,12,24].map(x=>mk('rect',{x:x-3.5,width:7,rx:3.5,fill:'#fff'},gw));
const gt=mk('text',{y:30,'text-anchor':'middle','font-size':27,'font-weight':600,fill:'#fff'},gIn);gt.textContent='Soundscapes';

/* timeline */
const T={head:.1,mods:.5,strike:1.4,hl:1.9,k1:2.5,m1:3.3,k2:3.7,m2:4.3,k3:4.7,top:5.0,k4:5.3,bot:5.8,m3:5.6,goal:6.9};
function show(o,s){const k=clamp((tcl-s)/.6);o.inner.setAttribute('transform',`translate(${f1(o.cx*(1-pop(k)))},${f1(o.cy*(1-pop(k))+8*(1-eo(k)))}) scale(${pop(k).toFixed(3)})`);o.inner.style.opacity=clamp(k*2.5);return k}
function draw(c,s,d){const k=ss(s,s+d,tcl);c.on.setAttribute('stroke-dashoffset',f1(c.L*(1-eo(k))));c.on.setAttribute('opacity',k>0?1:0);c.ah.setAttribute('opacity',f1(ss(.85,1,k)));
  c.dots.forEach((dt,i)=>{const q=mod(t*.35+i*.5,1),p=c.on.getPointAtLength(c.L*q);dt.setAttribute('cx',f1(p.x));dt.setAttribute('cy',f1(p.y));dt.setAttribute('opacity',f1(.7*Math.sin(q*Math.PI)*ss(s+d,s+d+.6,tcl)))});
  return k}
let t=0,tcl=0;
function frame(){
  tcl=t;
  MODS.forEach((m,i)=>{const k=clamp((tcl-T.mods-i*.15)/.6);m.inner.setAttribute('transform',`scale(${pop(k).toFixed(3)})`);m.inner.style.opacity=clamp(k*2.5)});
  const sk=ss(T.strike,T.strike+.4,tcl);strike.setAttribute('stroke-dashoffset',f1(112*(1-sk)));MODS[0].inner.style.opacity=f1(clamp((tcl-T.mods)/.24)*(1-.55*sk));
  const hk=ss(T.hl,T.hl+.8,tcl);hl.setAttribute('opacity',f1(clamp(hk*3)));hl.setAttribute('stroke-dashoffset',f1(hlL*(1-eo(hk))));hl.setAttribute('fill-opacity',f1(hk*.6));
  checks.forEach((c,i)=>{const k=clamp((tcl-T.hl-.6-i*.12)/.45);c.setAttribute('opacity',f1(clamp(k*3)));c.setAttribute('transform',`translate(${[412,582][i]},218) scale(${pop(k).toFixed(3)})`)});
  show(k1,T.k1);const dk=eo((tcl-T.k1-.4)/1.1),C2=2*Math.PI*30;dA.setAttribute('stroke-dasharray',`${f1(C2/2*dk)} ${C2}`);dB.setAttribute('stroke-dasharray',`${f1(C2/2*dk)} ${C2}`);
  draw(C.m1,T.m1,.4);show(k2,T.k2);
  q.setAttribute('transform',`translate(548,${f1(430+Math.sin(t*2)*2)}) rotate(${f1(Math.sin(t*1.4)*5)})`);
  draw(C.m2,T.m2,.4);show(k3,T.k3);
  let d='';for(let x=-14;x<=14;x+=1)d+=(x>-14?'L':'M')+x+' '+f1(Math.sin(x*.42+t*2.2)*4.5);calm.setAttribute('d',d);
  draw(C.top,T.top,1.3);draw(C.m3,T.m3,.6);show(k4,T.k4);draw(C.bot,T.bot,.8);
  lmk.setAttribute('transform',`translate(852,${f1(640+Math.sin(t*1.6)*1.5)})`);
  const gk=clamp((tcl-T.goal)/.8);gIn.setAttribute('transform',`scale(${pop(gk).toFixed(3)})`);gIn.style.opacity=clamp(gk*2.5);
  bars.forEach((b,i)=>{const h=10+ (8+6*Math.sin(t*3.1+i*1.3)+5*Math.sin(t*1.7+i*2.1))*gk;b.setAttribute('y',f1(-h/2));b.setAttribute('height',f1(h))});
  rips.forEach((r,i)=>{const q=mod((t-T.goal-.5)/4.2+i/3,1),on=ss(T.goal+.5,T.goal+1.2,tcl);r.setAttribute('r',f1(SR+60*eo(q)));r.setAttribute('opacity',f1(on*.8*(1-q)))});
}
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let last=performance.now(),vis=false,started=false;
function loop(now){if(vis){t+=Math.min(.05,(now-last)/1000);frame()}last=now;requestAnimationFrame(loop)}
frame();
if(reduce){t=20;frame()}
else if('IntersectionObserver' in window){new IntersectionObserver(es=>{vis=es[0].isIntersecting;last=performance.now();if(vis&&!started){started=true;requestAnimationFrame(loop)}},{threshold:.25}).observe(root)}
else{vis=true;requestAnimationFrame(loop)}

}

// ---------- solution: mode walks (Deepali's own infographic, drawn into the page) ----------
function initModes(root) {
const q = (k) => root.querySelector('.gxm-' + k);

const NS='http://www.w3.org/2000/svg';
const mk=(tag,a={},p)=>{const e=document.createElementNS(NS,tag);for(const k in a)e.setAttribute(k,a[k]);p.appendChild(e);return e};
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)), f1=v=>v.toFixed(1), mod=(a,b)=>((a%b)+b)%b;
const ss=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)};
const eo=t=>1-Math.pow(1-clamp(t),3);
const pop=t=>{t=clamp(t);const c=1.6;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2)};
const P=(x,y)=>f1(x)+' '+f1(y);
const IC={
 pocket:c=>`<rect x="-11" y="-80" width="22" height="38" rx="4" class="ln"/><circle cx="0" cy="-72" r="1.6" fill="#202124"/>
  <path d="M-28 -60H28L24 -16Q0 -2 -24 -16Z" fill="#fff" class="ln"/><path d="M-22 -52H22L19 -20Q0 -10 -19 -20Z" fill="none" stroke="#9aa0a6" stroke-width="1.4" stroke-dasharray="3 3"/>
  <g class="float"><text x="20" y="-76" font-size="11" font-weight="700" fill="${c}">z</text><text x="27" y="-86" font-size="9" font-weight="700" fill="${c}" opacity=".6">z</text></g>`,
 ping:c=>`<path d="M0 0V-58" class="ln"/><rect x="-32" y="-78" width="64" height="20" rx="3" class="ln" fill="#fff"/><text y="-64" text-anchor="middle" font-size="10" font-weight="700" fill="#202124">Smith St</text>
  <circle cx="0" cy="-36" r="14" fill="none" stroke="${c}" stroke-width="2" class="ring"/><circle cx="0" cy="-36" r="14" fill="none" stroke="${c}" stroke-width="2" class="ring b"/><circle cx="0" cy="-36" r="4" fill="${c}"/>`,
 turn:c=>`<path d="M-26 0V-42Q-26 -58 -10 -58H36" class="ln"/><path d="M10 0V-16Q10 -24 18 -24H36" class="ln"/><path d="M-8 -4V-34Q-8 -40 -2 -40H22" fill="none" stroke="${c}" stroke-width="2.4" stroke-dasharray="4 5" stroke-linecap="round"/><path d="M16 -46L24 -40L16 -34" fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="slide"/>`,
 sun:c=>`<g transform="translate(0,-34)"><g class="spin">${[0,45,90,135,180,225,270,315].map(a=>`<path d="M0 -22V-28" transform="rotate(${a})" stroke="${c}" stroke-width="2.2" stroke-linecap="round"/>`).join('')}</g><circle r="15" fill="none" stroke="${c}" stroke-width="2.2"/></g>
  <rect x="-38" y="-40" width="24" height="40" class="ln" fill="#fff"/><rect x="14" y="-30" width="26" height="30" class="ln" fill="#fff"/><path d="M-31 -31h4m4 0h4M-31 -21h4m4 0h4M20 -21h4m4 0h4" stroke="#202124" stroke-width="2" stroke-linecap="round"/>`,
 cal:c=>`<rect x="-32" y="-72" width="64" height="62" rx="6" class="ln"/><path d="M-32 -56H32M-18 -78V-66M18 -78V-66" class="ln"/>
  ${[0,1,2,3,4,5].map(i=>{const x=-20+(i%3)*20,y=-44+Math.floor(i/3)*20,o=[1,.85,.65,.45,.25,0][i];return o?`<path d="M${x-5} ${y}l4 4 7-8" fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`:`<circle cx="${x}" cy="${y}" r="5" fill="none" stroke="#9aa0a6" stroke-width="1.6" stroke-dasharray="2 2.5"/>`}).join('')}`,
 done:c=>`${[[-30,-6],[-22,-16],[-30,-26],[-22,-36],[-16,-48],[-4,-52],[8,-48],[20,-52]].map(([x,y],i)=>`<ellipse cx="${x}" cy="${y}" rx="3.6" ry="5.5" transform="rotate(${i>3?70:0} ${x} ${y})" fill="#202124" opacity="${.25+i*.1}"/>`).join('')}
  <g class="bob"><circle cx="26" cy="-20" r="12" fill="${c}"/><path d="M20 -20l4 4 8-8" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g>`,
 sign:c=>`<path d="M0 0V-56" class="ln"/><rect x="-34" y="-80" width="68" height="24" rx="4" class="ln" fill="#fff"/><path d="M-22 -68H22" stroke="#9aa0a6" stroke-width="3" stroke-linecap="round" stroke-dasharray="7 4"/><path d="M-28 -60L28 -82" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/>`,
 market:c=>`<rect x="-36" y="-50" width="72" height="50" class="ln" fill="#fff"/><path d="M-40 -50H40L36 -62H-36Z" class="ln" fill="#fff"/>${[-30,-18,-6,6,18,30].map(x=>`<path d="M${x-6} -50a6 6 0 0 0 12 0" class="ln"/>`).join('')}
  <rect x="-28" y="-30" width="24" height="30" class="ln"/><rect x="6" y="-32" width="22" height="16" class="ln"/><circle cx="10" cy="-8" r="2.4" fill="#ea4335"/><circle cx="17" cy="-8" r="2.4" fill="#fbbc04"/><circle cx="24" cy="-8" r="2.4" fill="#34a853"/>
  <g class="bob"><path d="M18 -100H52Q58 -100 58 -94V-80Q58 -74 52 -74H34L28 -66V-74H18Q12 -74 12 -80V-94Q12 -100 18 -100Z" fill="${c}"/><path d="M22 -91H46M22 -83H38" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></g>`,
 go:c=>`<path d="M-40 -18H40" class="ln"/><path d="M-40 -2H40" stroke="#9aa0a6" stroke-width="1.6" stroke-dasharray="6 6"/>${[-24,-6,12].map((x,i)=>`<path class="slide" style="animation-delay:${i*.25}s" d="M${x} -46l10 9-10 9" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}
  <g transform="translate(30,-64)" class="bob"><circle r="10" fill="${c}"/><path d="M-4 -3h6l-3 -3M2 -3v8" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g>`,
 places:c=>`<g class="sway"><path d="M-32 0V-26" class="ln"/><circle cx="-32" cy="-38" r="13" class="ln" fill="#fff"/></g>
  <path d="M-10 -26H10V-8Q10 0 2 0H-2Q-10 0 -10 -8Z" class="ln"/><path d="M10 -20H14Q18 -20 18 -15Q18 -10 12 -10" class="ln"/><path class="blink" d="M-4 -34Q-6 -38 -3 -42M3 -34Q1 -38 4 -42" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round"/>
  <rect x="24" y="-58" width="18" height="58" class="ln" fill="#fff"/><path d="M22 -58L33 -70L44 -58" class="ln"/><circle cx="33" cy="-44" r="5.5" class="ln"/><path d="M33 -44V-47M33 -44H35" stroke="${c}" stroke-width="1.8" stroke-linecap="round"/>`,
 mind:c=>`<path d="M-6 -84C-30 -84 -40 -66 -40 -50L-46 -38Q-48 -34 -42 -33V-24Q-42 -16 -34 -16H-24V0M24 0V-20C34 -28 38 -38 38 -50C38 -70 22 -84 -6 -84Z" class="ln"/>
  <path d="M-20 -60L-2 -68L16 -54L-4 -42Z" fill="none" stroke="${c}" stroke-width="1.8" stroke-dasharray="3 3"/>${[[-20,-60],[-2,-68],[16,-54],[-4,-42]].map(([x,y],i)=>`<circle class="blink ${['','b','c',''][i]}" cx="${x}" cy="${y}" r="5" fill="${c}"/>`).join('')}`,
 compass:c=>`<circle cx="0" cy="-40" r="32" class="ln"/><circle cx="0" cy="-40" r="25" fill="none" stroke="#9aa0a6" stroke-width="1.2" stroke-dasharray="2 4"/><text x="0" y="-60" text-anchor="middle" font-size="9" font-weight="700" fill="#202124">N</text>
  <g transform="translate(0,-40)"><g class="spin" style="animation-duration:9s"><path d="M0 -18L5 0L0 18L-5 0Z" fill="#fff" stroke="#202124" stroke-width="1.6"/><path d="M0 -18L5 0H-5Z" fill="${c}"/></g></g><circle cx="0" cy="-40" r="2.4" fill="#202124"/>`,
 phones:c=>`<path d="M-26 -30V-42A26 26 0 0 1 26 -42V-30" class="ln"/><rect x="-34" y="-36" width="14" height="26" rx="6" class="ln" fill="#fff"/><rect x="20" y="-36" width="14" height="26" rx="6" class="ln" fill="#fff"/>
  ${[0,1,2].map(i=>`<path class="blink ${['','b','c'][i]}" d="M${42+i*7} ${-30-i*4}Q${46+i*9} -23 ${42+i*7} ${-16+i*4}" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round"/>`).join('')}`,
 story:c=>`<path d="M0 -14C-12 -22 -26 -22 -38 -16V-60C-26 -66 -12 -66 0 -58C12 -66 26 -66 38 -60V-16C26 -22 12 -22 0 -14Z" class="ln" fill="#fff"/><path d="M0 -58V-14" class="ln"/>
  <path d="M-30 -48Q-18 -52 -8 -48M-30 -38Q-18 -42 -8 -38M8 -48Q18 -52 30 -48M8 -38Q18 -42 30 -38" fill="none" stroke="#9aa0a6" stroke-width="1.6" stroke-linecap="round"/>
  <g class="float">${[[-22,-80],[4,-90],[26,-78]].map(([x,y],i)=>`<path d="M${x} ${y-6}L${x+2} ${y-2}L${x+6} ${y}L${x+2} ${y+2}L${x} ${y+6}L${x-2} ${y+2}L${x-6} ${y}L${x-2} ${y-2}Z" fill="${i===1?c:'#fbbc04'}"/>`).join('')}</g>`,
 city:c=>`<rect x="-40" y="-56" width="26" height="56" class="ln" fill="#fff"/><rect x="-10" y="-36" width="30" height="36" class="ln" fill="#fff"/><path d="M-33 -46h4m4 0h4M-33 -34h4m4 0h4M-33 -22h4m4 0h4M-3 -26h5m6 0h5M-3 -14h5m6 0h5" stroke="#202124" stroke-width="2" stroke-linecap="round"/>
  ${[0,1,2].map(i=>`<path class="blink ${['','b','c'][i]}" d="M${28+i*8} ${-52-i*4}Q${34+i*10} -40 ${28+i*8} ${-28+i*4}" fill="none" stroke="${c}" stroke-width="2.2" stroke-linecap="round"/>`).join('')}
  <path d="M-20 -72v-6l8-2v6" fill="none" stroke="#202124" stroke-width="1.8"/><circle cx="-22" cy="-71" r="2.6" fill="#202124"/><circle cx="-14" cy="-73" r="2.6" fill="#202124"/>`,
 water:c=>`${[0,1,2,3].map(i=>`<rect class="grow ${['','b','c','d'][i]}" x="${-30+i*10}" y="${-62+[18,10,4,0][i]*-0+[22,16,10,4][i]}" width="6" height="${[12,18,24,30][i]}" rx="3" fill="${c}" opacity="${.4+i*.2}"/>`).join('')}
  <g class="wav"><path d="M-40 -14Q-30 -22 -20 -14T0 -14T20 -14T40 -14" class="ln" stroke="#4285f4"/></g><path d="M-40 -2Q-30 -10 -20 -2T0 -2T20 -2T40 -2" class="ln" stroke="#7baaf7"/>
  <path d="M24 -62c-5 7-8 11-8 15a8 8 0 0 0 16 0c0-4-3-8-8-15z" class="ln" fill="#e8f0fe" stroke="#4285f4"/>`,
 louder:c=>`<path d="M-34 -50H-24L-10 -62V-22L-24 -34H-34Z" class="ln" fill="#fff"/>${[0,1,2].map(i=>`<path class="blink ${['','b','c'][i]}" d="M${-2+i*9} ${-52-i*6}Q${4+i*12} -42 ${-2+i*9} ${-32+i*6}" fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round"/>`).join('')}
  <g class="wav"><path d="M-40 -6Q-30 -16 -20 -6T0 -6T20 -6T40 -6" class="ln" stroke="#4285f4"/></g>`,
 pier:c=>`<path d="M-44 -22H44" class="ln" stroke-width="3.2"/><path d="M-34 -22V0M0 -22V0M34 -22V0" class="ln"/>
  <g class="wav"><path d="M-44 -8Q-35 -14 -26 -8T-8 -8T10 -8T28 -8T46 -8" fill="none" stroke="#4285f4" stroke-width="2" stroke-linecap="round"/></g>
  <g class="bob"><path d="M14 -30V-74L36 -32Z" fill="#fff" class="ln"/><path d="M16 -72L36 -32H16Z" fill="${c}" opacity=".85"/><path d="M2 -30H44L38 -24H8Z" class="ln" fill="#fff"/></g>
  <circle cx="-24" cy="-46" r="7" class="ln" fill="#fff"/><path d="M-24 -39V-24M-24 -34L-30 -28M-24 -34L-18 -30" class="ln"/>`,
 three:c=>`<g transform="translate(-30,0)" class="buzz"><rect x="-8" y="-46" width="16" height="28" rx="3" class="ln" fill="#fff"/><path d="M-13 -40v16M13 -40v16" stroke="${c}" stroke-width="2.2" stroke-linecap="round"/></g>
  <rect x="-10" y="-44" width="30" height="20" rx="10" fill="#202124"/><path d="M-3 -34h8m3 0h5" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
  <g transform="translate(40,-34)"><path d="M-8 -4H-4L1 -8V8L-4 4H-8Z" fill="none" stroke="#9aa0a6" stroke-width="1.8" stroke-linejoin="round" stroke-dasharray="3 2"/><path d="M5 -4Q8 0 5 4" fill="none" stroke="#9aa0a6" stroke-width="1.8" stroke-dasharray="2 2"/></g>
  <path d="M-44 -6H52" stroke="#e8eaed" stroke-width="2"/><circle cx="-30" cy="-6" r="3" fill="${c}"/><circle cx="5" cy="-6" r="3" fill="#202124"/><circle cx="40" cy="-6" r="3" fill="none" stroke="#9aa0a6" stroke-width="1.6"/>`,
 buzz:c=>`<path d="M-30 0C-28 -16 -26 -28 -18 -36L-4 -40" class="ln"/><path d="M14 0C16 -10 20 -18 22 -28" class="ln"/>
  <g class="buzz"><rect x="-12" y="-82" width="28" height="50" rx="5" class="ln" fill="#fff"/><path d="M-6 -72H10" stroke="#9aa0a6" stroke-width="2" stroke-linecap="round"/></g>
  <path d="M-16 -42Q-24 -38 -22 -30Q-14 -30 -6 -34M18 -46Q24 -40 20 -32" class="ln" fill="#fff"/>
  ${[0,1].map(i=>`<path class="blink ${i?'b':''}" d="M${-20-i*7} ${-74+i*-3}Q${-26-i*9} -58 ${-20-i*7} ${-42+i*3}M${24+i*7} ${-74+i*-3}Q${30+i*9} -58 ${24+i*7} ${-42+i*3}" fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round"/>`).join('')}`,
 caption:c=>`<rect x="-24" y="-84" width="48" height="84" rx="8" class="ln" fill="#fff"/><path d="M-6 -78H6" stroke="#202124" stroke-width="2" stroke-linecap="round"/>
  <g class="bob"><rect x="-58" y="-50" width="116" height="24" rx="12" fill="#202124"/><path d="M-46 -33V-38Q-46 -41 -43 -41H-38M-40 -44L-37 -41L-40 -38" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><text x="-31" y="-34" font-size="10" font-weight="600" fill="#fff">Turn right in 20 m</text></g>
  <circle cx="0" cy="-10" r="3" fill="${c}"/>`,
 toggle:c=>`<path d="M-38 -48H-28L-14 -60V-22L-28 -34H-38Z" class="ln" fill="#fff"/><path d="M-6 -50Q2 -41 -6 -32" fill="none" stroke="#9aa0a6" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="3 3"/>
  <rect x="8" y="-52" width="36" height="22" rx="11" fill="${c}" opacity=".18"/><rect x="8" y="-52" width="36" height="22" rx="11" class="ln"/><circle class="knob" cx="19" cy="-41" r="7.5" fill="${c}"/>
  <text x="8" y="-14" font-size="9" font-weight="600" fill="#9aa0a6">off</text><text x="44" y="-14" font-size="9" font-weight="600" fill="#9aa0a6" text-anchor="end">on</text>`,
 tone:c=>`<g class="bob"><path d="M-30 -30V-66L-14 -70V-38" class="ln"/><circle cx="-34" cy="-30" r="5.5" fill="#202124"/><circle cx="-18" cy="-38" r="5.5" fill="#202124"/></g>
  <path d="M-4 -52H8M-4 -44H8" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/>
  <circle cx="34" cy="-48" r="18" fill="${c}"/><path d="M28 -40V-48Q28 -53 33 -53H38M35 -57L39 -53L35 -49" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`,
 arrive:c=>`<g class="bob"><path d="M0 -8C-6 -22 -26 -34 -26 -54A26 26 0 0 1 26 -54C26 -34 6 -22 0 -8Z" fill="${c}"/><path d="M-9 -54l6 6 12-12" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g><ellipse cx="0" cy="-2" rx="14" ry="3.5" fill="#202124" opacity=".12"/>`,
};
IC.quiet=c=>`<rect x="-36" y="-56" width="26" height="56" class="ln" fill="#fff"/><rect x="-4" y="-38" width="30" height="38" class="ln" fill="#fff"/><path d="M-29 -46h4m4 0h4M-29 -34h4m4 0h4M-29 -22h4m4 0h4M3 -28h5m6 0h5M3 -16h5m6 0h5" stroke="#202124" stroke-width="2" stroke-linecap="round"/><g class="float"><circle cx="34" cy="-58" r="10" fill="${c}" opacity=".15"/><path d="M29 -58h10" stroke="${c}" stroke-width="2.4" stroke-linecap="round"/></g>`;
const HAIR={
 bun:c=>`<path d="M-9 -70Q-10 -86 3 -85Q13 -85 14 -76Q8 -80 0 -79Q-4 -76 -5 -69Z" fill="${c}"/><circle cx="-6" cy="-85" r="5.5" fill="${c}"/>`,
 short:c=>`<path d="M-9 -69Q-12 -87 3 -87Q15 -87 14 -76Q9 -81 2 -80Q-3 -78 -4 -69Z" fill="${c}"/>`,
 cap:c=>`<path d="M-9 -69Q-11 -78 -6 -80L-3 -70Z" fill="${c}"/><path d="M-9 -77Q-8 -89 4 -89Q14 -89 14 -79Z" fill="#ea4335"/><path d="M10 -80H22Q22 -77 18 -76H10Z" fill="#b31412"/>`,
 long:c=>`<path d="M-9 -70Q-12 -87 3 -86Q15 -86 14 -76Q8 -80 1 -79Q-3 -74 -4 -62Q-6 -50 -12 -47Q-14 -60 -9 -70Z" fill="${c}"/>`,
};
function walker(p,o){
  const g=mk('g',{},p), body=mk('g',{},g);
  const S=(c,w)=>mk('path',{fill:'none',stroke:c,'stroke-width':w,'stroke-linecap':'round','stroke-linejoin':'round'},body);
  const fa=S(o.skinD,5.5), fs=S(o.shirtD,8.5), fl=S(o.pantsD,10), fsh=S(o.shoes,7);
  const nl=S(o.pants,10.5), nsh=S(o.shoes,7);
  mk('path',{d:'M-10 -56Q-12 -22 -10 2L12 2Q14 -22 11 -56Q0 -62 -10 -56Z',fill:o.shirt},body);
  mk('rect',{x:-10,y:-6,width:22,height:10,rx:3,fill:o.pants},body);
  const head=mk('g',{},body);
  head.innerHTML=`<rect x="-1.5" y="-64" width="7" height="10" rx="2" fill="${o.skin}"/><circle cx="3" cy="-72" r="11" fill="${o.skin}"/>${HAIR[o.hair](o.hairC)}<circle cx="10" cy="-73" r="1.4" fill="#202124"/>`;
  const na=S(o.skin,5.5), ns=S(o.shirt,8.5);
  const phone=o.phone?mk('g',{},body):null;
  if(phone)phone.innerHTML=`<rect x="-3" y="-6" width="7" height="12" rx="1.6" fill="#202124" transform="rotate(-25)"/><rect x="-1.8" y="-4.4" width="4.6" height="8" rx="1" fill="#8ab4f8" transform="rotate(-25)"/>`;
  const L1=35,L2=35;
  let stand=false;const leg=phi=>{const th=stand?.06*Math.sign(Math.sin(phi)||1):.42*Math.sin(phi),sw=stand?0:Math.max(0,Math.cos(phi)),be=stand?.08:.1+.9*sw*sw,kx=L1*Math.sin(th),ky=L1*Math.cos(th),sa=th-be;return{kx,ky,ax:kx+L2*Math.sin(sa),ay:ky+L2*Math.cos(sa),sw}};
  const arm=(sx,sy,u,bend)=>{const ex=sx+20*Math.sin(u),ey=sy+20*Math.cos(u),f=u+bend,hx=ex+18*Math.sin(f),hy=ey+18*Math.cos(f);return{d:`M${P(sx,sy)}L${P(ex,ey)}L${P(hx,hy)}`,sl:`M${P(sx,sy)}L${P(sx+9*Math.sin(u),sy+9*Math.cos(u))}`,hx,hy}};
  let shake=0;
  return {g,phone,set shake(v){shake=v},update(x,gy,t,a=1,walking=true){
    stand=!walking;const ph=walking?t/.95*Math.PI*2:Math.PI/2;
    const n=leg(ph+Math.PI),f=leg(ph);
    const hip=gy-5-Math.max(n.ay,f.ay);
    g.setAttribute('transform',`translate(${f1(x)},${f1(gy)}) scale(.7) translate(0,${f1(hip-gy)})`);g.style.opacity=a;
    const ld=(l,dx)=>`M${P(dx,0)}L${P(l.kx+dx,l.ky)}L${P(l.ax+dx,l.ay)}`;
    fl.setAttribute('d',ld(f,-2));nl.setAttribute('d',ld(n,2));
    fsh.setAttribute('d',`M${P(f.ax-4,f.ay+3)}L${P(f.ax+5,f.ay+3-2*f.sw)}`);nsh.setAttribute('d',`M${P(n.ax,n.ay+3)}L${P(n.ax+9,n.ay+3-2*n.sw)}`);
    const sw=walking?.38*Math.sin(ph):0;
    const A=arm(0,-50,sw,.35);fa.setAttribute('d',A.d);fs.setAttribute('d',A.sl);
    head.setAttribute('transform',o.phone?`rotate(12 2 -58)`:`translate(0,${f1(Math.abs(Math.sin(ph))*-.8)})`);
    if(o.phone){const sx=Math.sin(t*60)*shake*1.4;na.setAttribute('d',`M3 -50L8 -32L${f1(19+sx)} -40`);ns.setAttribute('d','M3 -50L5 -42');phone.setAttribute('transform',`translate(${f1(21+sx)},-42)`)}
    else{const B=arm(3,-50,-sw,.35);na.setAttribute('d',B.d);ns.setAttribute('d',B.sl)}
    return {hip};
  }};
}


const MODES={
 minimal:{c:'#d93025',t:'#fce8e6',eye:'FOR THE DAILY COMMUTE',title:'Minimal',desc:'Soft tones at turns, nothing else. A ping at Smith St every morning, until one day you turn right without it.',btn:'Hear the turn ping',snd:'ping',
  who:{skin:'#8d5524',skinD:'#6f4119',shirt:'#34a853',shirtD:'#1e8e3e',pants:'#f9ab00',pantsD:'#e37400',shoes:'#d93025',hair:'short',hairC:'#202124'},
  stops:[['Smith St',['A soft ping marks the turn.'],'ping','ping'],['Turn right',['No screen,','no voice.'],'turn',null],['Just the street',['Quiet until','the next turn.'],'quiet',null]]},
 landmark:{c:'#1a73e8',t:'#e8f0fe',eye:'FOR FINDING YOUR BEARINGS',title:'Landmark',desc:'Short narration that uses the places around you instead of street names.',btn:'Hear the narration',snd:'narr',
  who:{skin:'#e0ac69',skinD:'#c68642',shirt:'#ea4335',shirtD:'#c5221f',pants:'#4285f4',pantsD:'#1a73e8',shoes:'#fbbc04',hair:'bun',hairC:'#5d4037'},
  stops:[['Pass a place',['“You’re passing Trader Joe’s','at Atlantic Ave.”'],'market','narr1'],['Keep going',['“Keep going','along Atlantic.”'],'go','narr2'],['Your bearings',['Places, not','street names.'],'compass',null]]},
 immersive:{c:'#188038',t:'#e6f4ea',eye:'FOR EXPLORING',title:'Immersive',desc:'Ambient sound and storytelling become the guide. Near a pier, gentle water rises to tell you you’re close.',btn:'Hear the water rise',snd:'water',
  who:{skin:'#f1c27d',skinD:'#d9a066',shirt:'#e8f0fe',shirtD:'#c6dafc',pants:'#34a853',pantsD:'#188038',shoes:'#4285f4',hair:'cap',hairC:'#5d4037'},
  stops:[['Stories on the way',['Storytelling becomes','the guide.'],'story','chime'],['Getting close',['Gentle water','starts to rise.'],'water','water'],['The pier',['The water tells you','you’re close.'],'pier',null]]},
 accessible:{c:'#e8710a',t:'#feefe3',eye:'FOR NAVIGATING BY FEEL',title:'Accessible',desc:'Every cue works through haptics and captions. Sound is optional, and each tone has one clear meaning.',btn:'Feel the cue',snd:'feel',
  who:{skin:'#8d5524',skinD:'#6f4119',shirt:'#fbbc04',shirtD:'#f29900',pants:'#3c4043',pantsD:'#202124',shoes:'#34a853',hair:'long',hairC:'#202124',phone:true},
  stops:[['Feel it',['A tap before the turn.'],'buzz','feel'],['Read it',['“Turn right','in 20 m.”'],'caption',null],['Sound is optional',['Each tone,','one meaning.'],'toggle','tone']]},
};

/* ---------- sound ---------- */
let AC=null;const ac=()=>{if(!AC){const C=window.AudioContext||window.webkitAudioContext;if(C)AC=new C()}if(AC&&AC.state==='suspended')AC.resume();return AC};
function tone(f,start,dur,vol=.16,type='sine'){const c=ac();if(!c)return;const o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.value=f;const t=c.currentTime+start;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g).connect(c.destination);o.start(t);o.stop(t+dur+.05)}
function say(txt){try{if('speechSynthesis' in window){speechSynthesis.cancel();const s=new SpeechSynthesisUtterance(txt);s.rate=.98;speechSynthesis.speak(s);return 3200}}catch(e){}tone(784,0,.5,.12);tone(1175,.18,.7,.12);return 900}
function water(len=4.6){const c=ac();if(!c)return 0;const n=Math.floor(c.sampleRate*len),b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<n;i++){l=(l+.02*(Math.random()*2-1))/1.02;d[i]=l*3.2}
  const s=c.createBufferSource();s.buffer=b;const lp=c.createBiquadFilter(),now=c.currentTime;lp.type='lowpass';lp.frequency.setValueAtTime(380,now);lp.frequency.linearRampToValueAtTime(1500,now+len*.75);
  const g=c.createGain();g.gain.setValueAtTime(0,now);g.gain.linearRampToValueAtTime(.5,now+len*.75);g.gain.linearRampToValueAtTime(0,now+len);
  const lfo=c.createOscillator(),lg=c.createGain();lfo.frequency.value=.35;lg.gain.value=.12;lfo.connect(lg).connect(g.gain);lfo.start();lfo.stop(now+len);s.connect(lp).connect(g).connect(c.destination);s.start();return len*1000}
const SND={
  ping(){tone(1046.5,0,1.4);tone(2093,0,.6,.04);return 1400},
  narr(){return say('You’re passing Trader Joe’s at Atlantic Ave. Keep going along Atlantic.')+1600},
  narr1(){return say('You’re passing Trader Joe’s at Atlantic Ave.')},
  narr2(){return say('Keep going along Atlantic.')},
  water(){return water()},
  chime(){tone(659,0,.9,.1);tone(988,.14,1.1,.09);tone(1319,.28,1.3,.07);return 1400},
  feel(){try{navigator.vibrate&&navigator.vibrate([70,90,70])}catch(e){}tone(180,0,.09,.2,'triangle');tone(180,.16,.09,.2,'triangle');return 900},
  tone(){tone(880,0,.25,.12);tone(1320,.18,.35,.1);return 700},
};

/* ---------- scene ---------- */
const sc=q('sc'), Y1=212, Y2=292, XA=270, XB=380, X0=20, X1=678;
const gy=x=>Y1+(Y2-Y1)*ss(XA,XB,x);
const ROAD=`M${X0} ${Y1}H${XA}C${XA+60} ${Y1} ${XB-60} ${Y2} ${XB} ${Y2}H${X1}`;
const SX=[140,452,616];
let st=null;
function build(key){
  const M=MODES[key];
  for(const [k,v] of Object.entries({'--c':M.c,'--t':M.t}))root.style.setProperty(k,v);
  q('eye').textContent=M.eye;q('ttl').textContent=M.title;q('d').textContent=M.desc;
  sc.setAttribute('aria-label',`${M.title}: a person walks past three cues: `+M.stops.map(s=>s[0]+', '+s[1].join(' ')).join('; '));
  sc.innerHTML=`<path d="${ROAD}" fill="none" stroke="#dfe3e8" stroke-width="5" stroke-linecap="round"/>
   <path id="done" d="${ROAD}" fill="none" stroke="${M.c}" stroke-width="5" stroke-linecap="round" opacity=".85"/>
   <circle cx="${X0}" cy="${Y1}" r="6" fill="#fff" stroke="#202124" stroke-width="2.2"/><circle cx="${X1}" cy="${Y2}" r="6" fill="${M.c}"/>
   <path class="float" d="M268 120h10m-5-5v10" stroke="#9aa0a6" stroke-width="1.8" stroke-linecap="round"/><path class="float" style="animation-delay:1s" d="M330 160l8 8m0-8l-8 8" stroke="#9aa0a6" stroke-width="1.8" stroke-linecap="round"/><circle class="float" style="animation-delay:2s" cx="688" cy="160" r="5" fill="none" stroke="#9aa0a6" stroke-width="1.6"/><path class="float" style="animation-delay:.5s" d="M230 330l6 6 6-6" fill="none" stroke="#9aa0a6" stroke-width="1.8" stroke-linecap="round"/>`;
  const done=sc.querySelector('#done'),L=done.getTotalLength();done.setAttribute('stroke-dasharray',L);
  const stops=M.stops.map(([t,lines,ic,snd],i)=>{const x=SX[i],y=gy(x),cy=y-150;
    const g=mk('g',{class:'stop',tabindex:0,role:'button','aria-label':`${t}. ${lines.join(' ')}${snd?' Play its cue.':''}`},sc);
    mk('path',{d:`M${x} ${y-10}V${cy+38}`,stroke:'#dadce0','stroke-width':2,'stroke-dasharray':'2 5','stroke-linecap':'round'},g);
    const ring=mk('circle',{cx:x,cy,r:38,fill:'none',stroke:M.c,'stroke-width':2,opacity:0},g);
    const disc=mk('circle',{class:'disc',cx:x,cy,r:36,fill:'#fff',stroke:'#e6e9ed','stroke-width':1.5},g);
    const icg=mk('g',{transform:`translate(${x},${cy+26}) scale(.6)`},g);icg.innerHTML=IC[ic](M.c);
    if(snd){const pb=mk('g',{transform:`translate(${x+27},${cy-27})`},g);pb.innerHTML=`<circle r="11" fill="${M.c}"/><path d="M-3 -5l8 5-8 5z" fill="#fff"/>`}
    const dot=mk('circle',{cx:x,cy:y,r:7,fill:'#fff',stroke:M.c,'stroke-width':3},g);
    const tt=mk('text',{x,y:y+30,'text-anchor':'middle','font-size':14,'font-weight':700,fill:'#202124'},g);tt.textContent=t;
    lines.forEach((l,j)=>{const e=mk('text',{x,y:y+48+j*16,'text-anchor':'middle','font-size':12.5,fill:'#5f6368'},g);e.textContent=l});
    const fire=()=>{if(snd)SND[snd]();g._hit=performance.now()};
    g.addEventListener('click',fire);g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();fire()}});
    return {g,x,y,cy,ring,disc,dot,snd}});
  let meter=null;
  if(key==='immersive'){const g=mk('g',{transform:'translate(398,22)'},sc);g.innerHTML=`<rect width="290" height="44" rx="22" fill="#fff" stroke="#e6e9ed"/><path d="M22 13c-5 7-8 11-8 15a8 8 0 0 0 16 0c0-4-3-8-8-15z" fill="#4285f4"/>`;
    meter={bars:Array.from({length:14},(_,i)=>mk('rect',{x:44+i*13,width:7,rx:3.5,fill:'#dadce0'},g)),txt:mk('text',{x:272,y:27,'font-size':12,'font-weight':700,fill:'#9aa0a6','text-anchor':'end'},g)}}
  const wk=walker(sc,M.who);
  // schedule: walk -> pause at each stop -> walk on
  const V=118, PAUSE=1.8, plan=[];let x=X0+10,t=0;
  for(const s of stops){const d=(s.x-14-x)/V;plan.push({t0:t,t1:t+d,x0:x,x1:s.x-14,walk:true});t+=d;plan.push({t0:t,t1:t+PAUSE,x0:s.x-14,x1:s.x-14,walk:false,stop:s});t+=PAUSE;x=s.x-14}
  plan.push({t0:t,t1:t+(X1-x)/V,x0:x,x1:X1,walk:true});t+=(X1-x)/V;
  st={M,stops,wk,done,L,plan,meter,cycle:t+1.2,start:performance.now(),last:-1,lastStop:null};
}
let vis=true;try{new IntersectionObserver(es=>{vis=es[0].isIntersecting}).observe(root)}catch(e){}
function frame(now){
  if(!st)return;if(!vis){requestAnimationFrame(frame);return}const {plan,stops,wk,done,L,cycle}=st;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const T=reduce?plan[3].t0+.5:(now-st.start)/1000, u=mod(T,cycle);
  if(u<st.last){stops.forEach(s=>s.visited=false)}st.last=u;
  let seg=plan[plan.length-1];for(const p of plan)if(u>=p.t0&&u<p.t1){seg=p;break}
  const x=u>=plan[plan.length-1].t1?X1:seg.x0+(seg.x1-seg.x0)*clamp((u-seg.t0)/(seg.t1-seg.t0));
  const a=ss(0,.4,u)*(1-ss(cycle-1.1,cycle-.4,u));
  wk.update(x,gy(x),T,a,seg.walk);
  // walked part of the road
  const frac=clamp((x-X0)/(X1-X0));done.setAttribute('stroke-dashoffset',f1(L*(1-frac)));done.style.opacity=a;
  if(!seg.walk&&seg.stop&&st.lastStop!==seg.stop){st.lastStop=seg.stop;seg.stop.visited=true;seg.stop._arr=now;if(auto&&seg.stop.snd)SND[seg.stop.snd]()}
  if(seg.walk)st.lastStop=null;
  stops.forEach(s=>{const on=s.visited&&x>=s.x-20, k=s._arr?clamp((now-s._arr)/600):0, hk=s.g._hit?clamp((now-s.g._hit)/900):1;
    s.dot.setAttribute('fill',on?st.M.c:'#fff');
    s.disc.setAttribute('fill',on?st.M.t:'#fff');
    const pk=on?Math.max(k<1?1-k:0,hk<1?1-hk:0):(hk<1?1-hk:0);
    s.ring.setAttribute('r',f1(38+16*(1-pk)));s.ring.setAttribute('opacity',f1(pk*.8));
  });
  if(st.meter){const pr=ss(170,602,x)*a,n=Math.round(pr*14);st.meter.bars.forEach((b,i)=>{const on=i<n,h=on?8+10*pr*(.6+.4*Math.sin(T*6+i*1.7)):6;b.setAttribute('height',f1(h));b.setAttribute('y',f1(22-h/2));b.setAttribute('fill',on?'#34a853':'#dadce0')});
    st.meter.txt.textContent=pr>.85?'Close':pr>.35?'Nearer':'Far';st.meter.txt.setAttribute('fill',pr>.35?'#188038':'#9aa0a6')}
  if(st.M.who.phone){const near=stops[0];const dt=near._arr?(now-near._arr)/1000:9;wk.shake=dt<1.2?Math.max(0,Math.sin(dt*Math.PI*4)):0}
  if(!reduce)requestAnimationFrame(frame);
}

/* ---------- controls ---------- */
const auto=false;
const nav=q('nav');
const NI={
 minimal:`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="1.6" opacity=".45"/><circle cx="12" cy="12" r="6.5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3.2" fill="currentColor"/></svg>`,
 landmark:`<svg viewBox="0 0 24 24"><rect x="4" y="8" width="10" height="14" rx="1" fill="currentColor"/><path d="M6.5 11h2m2 0h1M6.5 14h2m2 0h1" stroke="#fff" stroke-width="1.4"/><rect x="8" y="18" width="2.6" height="4" fill="#fff"/><rect x="13" y="2" width="9" height="6" rx="2" fill="currentColor" opacity=".55"/></svg>`,
 immersive:`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="currentColor" opacity=".12"/><path d="M4 10q2-2 4 0t4 0 4 0 4 0M4 14.5q2-2 4 0t4 0 4 0 4 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
 accessible:`<svg viewBox="0 0 24 24"><rect x="8" y="3" width="8" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M5 9v6M2.5 10.5v3M19 9v6M21.5 10.5v3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`};
nav.innerHTML=Object.entries(MODES).map(([k,m])=>`<button type="button" data-k="${k}" style="--mc:${m.c};--mt:${m.t}">${NI[k]}${m.title}</button>`).join('');
nav.addEventListener('click',e=>{const b=e.target.closest('button[data-k]');if(b)route(b.dataset.k)});
function route(k='minimal'){nav.querySelectorAll('button').forEach(a=>{a.setAttribute('aria-pressed',a.dataset.k===k)});try{speechSynthesis.cancel()}catch(e){}build(k);if(matchMedia('(prefers-reduced-motion: reduce)').matches)frame(performance.now());else if(!looping){looping=true;requestAnimationFrame(frame)}}
let looping=false;
route('minimal');


}

/* ---------- behaviour ---------- */
const RM = () => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
const onView = (el, fn, threshold = 0.25) => {
  if (!("IntersectionObserver" in window)) { fn(); return; }
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { fn(); io.disconnect(); } }), { threshold });
  io.observe(el);
};
const countUp = (root) => root.querySelectorAll(".gx-num").forEach((n) => {
  const to = +n.dataset.to, suf = n.dataset.suffix || "";
  if (RM()) return;
  const t0 = performance.now(), dur = 1100;
  const f = (now) => { const k = Math.min(1, (now - t0) / dur), e = 1 - (1 - k) ** 3; n.textContent = Math.round(to * e) + suf; if (k < 1) requestAnimationFrame(f); };
  n.textContent = "0" + suf; requestAnimationFrame(f);
});

export function initSoundViz(scope) {
  // prototype video: plays while on screen, muted until asked
  scope.querySelectorAll(".gxv").forEach((fig) => {
    const v = fig.querySelector("video"), modes = fig.previousElementSibling;
    const b = modes && modes.querySelector(".gxm-play"), l = b && b.querySelector(".gxm-playL");
    // one prototype video per mode; follows the mode tabs above (modes without a recording hide it)
    const VIDS = { minimal: ["sound-minimal.mp4", "Minimal Mode prototype: choosing the mode, picking a tone for each cue, and walking with soft tones guiding the turns"], landmark: ["sound-landmark.mp4", "Landmark Mode prototype: directions anchored to places you can see, a spoken story for each landmark, and every cue tied to something on the street"], immersive: ["sound-immersive.mp4", "Immersive Mode prototype: ambient sound and stories guide the walk, and the water grows as Pier 1 gets closer"], accessible: ["sound-accessible.mp4", "Accessible Mode prototype: high-contrast map and large type, with every cue as a caption and its own vibration pattern, sound optional"] };
    let inView = false;
    const nav = fig.previousElementSibling && fig.previousElementSibling.querySelector(".gxm-nav");
    if (nav) nav.addEventListener("click", (e) => {
      const k = (e.target.closest("button[data-k]") || {}).dataset?.k; if (!k) return;
      const it = VIDS[k]; fig.hidden = !it; if (!it) { v.pause(); return; }
      const src = IMG + it[0];
      if (!v.src.endsWith(it[0])) { v.src = src; v.setAttribute("aria-label", it[1]); v.load(); }
      if (inView && !RM()) v.play().catch(() => {});
    });
    const label = () => { if (!b) return; b.setAttribute("aria-pressed", !v.muted); b.classList.toggle("on", !v.muted); l.textContent = v.muted ? "Sound off" : "Sound on"; b.setAttribute("aria-label", (v.muted ? "Turn on" : "Turn off") + " the prototype video's sound"); };
    if (b) b.addEventListener("click", () => { v.muted = !v.muted; label(); if (!v.muted) v.play().catch(() => {}); });
    label();
    if (RM()) { v.controls = true; return; }
    if (!("IntersectionObserver" in window)) { v.play().catch(() => {}); return; }
    new IntersectionObserver((es) => es.forEach((e) => { inView = e.isIntersecting; if (inView) v.play().catch(() => {}); else v.pause(); }), { threshold: 0.3 }).observe(v);
  });
  scope.querySelectorAll(".gxm").forEach((fig) => { try { initModes(fig); } catch (e) { /* static fallback */ } });
  scope.querySelectorAll(".gxi-sc").forEach((sv) => { try { initIdea(sv); } catch (e) { /* static fallback */ } });
  scope.querySelectorAll(".gxd-sc").forEach((sv) => { try { initDeskill(sv); } catch (e) { /* static fallback */ } });
  scope.querySelectorAll("[data-gxp]").forEach((fig) => { try { initProblem(fig.querySelector(".gxp-stage"), fig); } catch (e) { /* leave the copy visible */ fig.classList.add("go"); } });

  if (RM()) scope.querySelectorAll(".gx svg").forEach((svg) => { try { svg.pauseAnimations(); svg.setCurrentTime(5.5); } catch (e) { /* no SMIL */ } });


  scope.querySelectorAll("[data-gx]").forEach((el) => {
    el.classList.add("pre");
    onView(el, () => { el.classList.add("in"); countUp(el); });
  });

}

export default SOUND_VIZ;
