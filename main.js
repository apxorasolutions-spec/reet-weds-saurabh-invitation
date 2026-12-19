{
/* ---------------- content ---------------- */
const EVENTS = [
  { name: 'Ring Ceremony',   date: 'Saturday, 13 Feb 2027', time: '6:00 pm',    g: '20270213T123000Z/20270213T163000Z' },
  { name: 'Haldi & Mehendi', date: 'Sunday, 14 Feb 2027',   time: '11:00 am',   g: '20270214T053000Z/20270214T093000Z' },
  { name: 'Mayra',           date: 'Monday, 15 Feb 2027',   time: '11:00 am',   g: '20270215T053000Z/20270215T083000Z' },
  { name: 'Sangeet Night',   date: 'Monday, 15 Feb 2027',   time: '7:30 pm',    g: '20270215T140000Z/20270215T180000Z' },
  { name: 'Wedding',         date: 'Tuesday, 16 Feb 2027',  time: '12:00 noon', g: '20270216T063000Z/20270216T113000Z' },
  { name: 'Reception',       date: 'Tuesday, 16 Feb 2027',  time: '7:30 pm',    g: '20270216T140000Z/20270216T180000Z' },
];
const VENUE = { name: 'Udaipur Field Club', city: 'Udaipur, Rajasthan',
  maps: 'https://www.google.com/maps/dir//Field+Club,+Sahelion+ki+bari,+Fatehpura+Rd,+New+Fatehpura,+Fatehpura,+Udaipur+(M+Corp.)+(Part),+Rajasthan+313004/@24.5828406,73.6889375,12z/data=!4m8!4m7!1m0!1m5!1m1!1s0x3967e51ac8e233fb:0x2498eff97f262e9e!2m2!1d73.6889518!2d24.6078052?entry=ttu' };
const WEDDING_AT = new Date('2027-02-16T12:00:00+05:30');
const MUSIC = { src: 'art/music.mp3', volume: 0.7 };
const PHOTOS = 7;

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = n => String(n).padStart(2, '0');
const roman = ['I', 'II', 'III', 'IV', 'V', 'VI'];

/* ---------------- photos ---------------- */
function loadPhoto(el) {
  const exts = ['webp', 'jpg', 'png'];
  const tryNext = i => {
    if (i >= exts.length) return;
    const img = new Image();
    img.onload = () => { el.style.backgroundImage = `url("${img.src}")`; };
    img.onerror = () => tryNext(i + 1);
    img.src = `art/${el.dataset.art}.${exts[i]}`;
  };
  tryNext(0);
}

/* ---------------- render lists ---------------- */
$('.cards').innerHTML = EVENTS.map((e, i) => `<div class="hang"><div class="swing"><div class="card">
  <img src="art/D01.webp" alt="">
  <div class="card-in"><p class="no">${roman[i]}</p><h3>${esc(e.name)}</h3><p class="d">${esc(e.date)}</p><p class="t">${esc(e.time)} onwards</p></div>
  </div></div></div>`).join('');

$('.checks').innerHTML = EVENTS.map((e, i) => `<label><input type="checkbox" id="r-ev${i}" name="ev" value="${esc(e.name)}" checked><span>${esc(e.name)}</span></label>`).join('');

const LEFT = [6, 76, 18, 84, 2, 62, 32, 90], TOP = [24, 20, 60, 64, 82, 86, 98, 102];
$('.floaters').innerHTML = LEFT.map((l, i) =>
  `<div class="polar" style="left:${l}%;top:${TOP[i]}%"><div class="art" data-art="P${pad(i % PHOTOS + 1)}"></div></div>`).join('');
$('.track').innerHTML = Array.from({ length: PHOTOS }, (_, i) =>
  `<div class="shot${i === 4 ? ' land' : ''}"><div class="art" data-art="P${pad(i + 1)}"></div></div>`).join('');
$$('.art').forEach(loadPhoto);

const tabs = $('.tabs'), panel = $('.vpanel');
tabs.innerHTML = EVENTS.map((e, i) => `<button role="tab" type="button" aria-selected="${i === 4}" data-i="${i}">${esc(e.name)}</button>`).join('');
const calUrl = e => 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(`${e.name}: Reet & Saurabh`) +
  '&dates=' + e.g + '&location=' + encodeURIComponent(`${VENUE.name}, Sahelion ki Bari, Fatehpura Rd, Udaipur, Rajasthan 313004`) + '&details=' + encodeURIComponent('#RabDiReet');
$('#v-dir').href = VENUE.maps;
function showVenue(i) {
  const e = EVENTS[i];
  $$('button', tabs).forEach(b => b.setAttribute('aria-selected', b.dataset.i == i));
  panel.innerHTML = `<h4>${esc(e.name)}</h4><p>${esc(e.date)} · ${esc(e.time)}</p>`;
  $('#v-cal').href = calUrl(e);
  if (window.gsap && !reduce) gsap.fromTo(panel, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: .45, ease: 'power2.out' });
}
tabs.addEventListener('click', ev => { const b = ev.target.closest('button'); if (b) showVenue(+b.dataset.i); });
tabs.addEventListener('keydown', ev => {
  if (ev.key !== 'ArrowRight' && ev.key !== 'ArrowLeft') return;
  const cur = +$('[aria-selected=true]', tabs).dataset.i;
  const n = (cur + (ev.key === 'ArrowRight' ? 1 : -1) + EVENTS.length) % EVENTS.length;
  showVenue(n); $(`[data-i="${n}"]`, tabs).focus();
});
showVenue(4);

/* ---------------- RSVP ---------------- */
const form = $('#rsvp-form');
form.addEventListener('change', () => {
  const no = $('#r-no').checked;
  [$('#r-guests').closest('.fld'), $('fieldset.fld', form)].forEach(x => x.style.display = no ? 'none' : '');
});
form.addEventListener('submit', ev => {
  ev.preventDefault();
  const name = $('#r-name');
  if (!name.value.trim()) { name.classList.add('err'); name.focus(); return; }
  name.classList.remove('err');
  $$('.choice,.row2,.fld,button,.note,.eyebrow:not(.thanks .eyebrow)', form).forEach(x => x.hidden = true);
  $('.ttl', form).hidden = true;
  $('.thanks', form).hidden = false;
  form.reset();
  burst();
  window.ScrollTrigger && ScrollTrigger.refresh();
});

/* ---------------- countdown ---------------- */
function tick() {
  let s = Math.max(0, Math.floor((WEDDING_AT - Date.now()) / 1000));
  const d = Math.floor(s / 86400); s -= d * 86400;
  const h = Math.floor(s / 3600); s -= h * 3600;
  const m = Math.floor(s / 60); s -= m * 60;
  [['#cd-d', d], ['#cd-h', h], ['#cd-m', m], ['#cd-s', s]].forEach(([id, v]) => { const el = $(id); if (el.textContent !== pad(v)) el.textContent = pad(v); });
}
tick(); setInterval(tick, 1000);

/* ---------------- music: starts on the tap that opens the doors ---------------- */
const btn = $('.music'), audio = new Audio(MUSIC.src);
audio.loop = true; audio.preload = 'auto'; audio.volume = 0;
function setBtn(on) { btn.setAttribute('aria-pressed', on); btn.setAttribute('aria-label', on ? 'Pause music' : 'Play music'); }
function fadeTo(v, ms = 1800) {
  const from = audio.volume, t0 = performance.now();
  const step = t => { const k = Math.min(1, (t - t0) / ms); audio.volume = from + (v - from) * k; if (k < 1) requestAnimationFrame(step); else if (v === 0) audio.pause(); };
  requestAnimationFrame(step);
}
async function playMusic() {
  try { await audio.play(); fadeTo(MUSIC.volume); setBtn(true); return true; } catch (e) { setBtn(false); return false; }
}
let userPaused = false;
btn.addEventListener('click', () => { if (audio.paused) { userPaused = false; playMusic(); } else { userPaused = true; fadeTo(0, 600); setBtn(false); } });
document.addEventListener('visibilitychange', () => { if (document.hidden && !audio.paused) { audio.pause(); audio.dataset.resume = 1; } else if (!document.hidden && audio.dataset.resume) { delete audio.dataset.resume; audio.play().catch(() => {}); } });

/* ---------------- canvases: twinkling stars + falling petals ---------------- */
function rng(seed) { return () => (seed = (seed * 16807) % 2147483647) / 2147483647; }
function fit(c) { const r = Math.min(devicePixelRatio || 1, 2); c.width = c.clientWidth * r; c.height = c.clientHeight * r; }
const starC = $('.stars'), sx = starC.getContext('2d');
let stars = [];
function makeStars() { fit(starC); const r = rng(42); stars = Array.from({ length: 150 }, () => ({ x: r(), y: r() * 0.75, s: r() * 1.4 + 0.3, p: r() * 6.28 })); }
const petC = $('.petals'), px = petC.getContext('2d');
const petImg = new Image(); petImg.src = 'art/petals.webp';
let petals = [];
const newPetal = (y = Math.random()) => ({ x: Math.random(), y, v: 0.0008 + Math.random() * 0.0012, w: Math.random() * 6.28, s: 14 + Math.random() * 16, r: Math.random() * 6.28, k: Math.floor(Math.random() * 6) });
function makePetals() { fit(petC); petals = Array.from({ length: innerWidth < 640 ? 12 : 22 }, () => newPetal()); }
function burst() { for (let i = 0; i < 40; i++) petals.push({ ...newPetal(-0.1 - Math.random() * 0.5), v: 0.002 + Math.random() * 0.003, burst: 1 }); petalAlpha = 1; }
makeStars(); makePetals();
addEventListener('resize', () => { makeStars(); makePetals(); });
let petalAlpha = 1, starsOn = false, cleared = true;
function frame(t) {
  const k = Math.min(devicePixelRatio || 1, 2);
  if (starsOn) {
    const W = starC.width, H = starC.height; sx.clearRect(0, 0, W, H); sx.fillStyle = '#fff';
    for (const s of stars) { sx.globalAlpha = 0.3 + 0.7 * Math.sin(t / 650 + s.p) ** 2; sx.beginPath(); sx.arc(s.x * W, s.y * H, s.s * k, 0, 6.28); sx.fill(); }
  }
  const PW = petC.width, PH = petC.height;
  if (petalAlpha > 0.01 && !reduce && petImg.complete && petImg.naturalWidth) {
    px.clearRect(0, 0, PW, PH); cleared = false;
    const cw = petImg.naturalWidth / 3, ch = petImg.naturalHeight / 2;
    px.globalAlpha = petalAlpha;
    for (let i = petals.length - 1; i >= 0; i--) {
      const p = petals[i];
      p.y += p.v; p.x += Math.sin(t / 900 + p.w) * 0.0008 + 0.0004; p.r += 0.012;
      if (p.y > 1.05) { if (p.burst) { petals.splice(i, 1); continue; } p.y = -0.05; p.x = Math.random() * 0.9; }
      if (p.x > 1.05) p.x = -0.05;
      const sz = p.s * k;
      px.save(); px.translate(p.x * PW, p.y * PH); px.rotate(p.r); px.scale(1, 0.75 + 0.25 * Math.sin(t / 400 + p.w));
      px.drawImage(petImg, (p.k % 3) * cw, Math.floor(p.k / 3) * ch, cw, ch, -sz / 2, -sz / 2, sz, sz);
      px.restore();
    }
  } else if (!cleared) { px.clearRect(0, 0, PW, PH); cleared = true; }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

/* ---------------- motion ---------------- */
const intro = $('#intro'), openBtn = $('.open-btn');
let lenis = null;

if (!(window.gsap && window.ScrollTrigger)) {
  // no animation library: still let people in
  openBtn.addEventListener('click', () => { playMusic(); intro.remove(); document.body.classList.remove('locked'); btn.classList.add('on-page'); });
} else {
  gsap.registerPlugin(ScrollTrigger, SplitText);
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 1, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    lenis.stop();
  }
  const scrub = reduce ? true : 0.6;
  const pinned = (sel, len, extra = {}) => ({ trigger: sel, start: 'top top', end: '+=' + len, pin: true, scrub, anticipatePin: 1, ...extra });

  gsap.set('.m-near,.temple,.river,.t-back,.linga,.lehenga,.pk-wrap,.peak .trishul,.fin-wrap,.fin-frame,.glimpse', { xPercent: -50 });
  gsap.set('.cloud', { xPercent: -50, yPercent: -50, opacity: 0 });
  gsap.set('.arch', { xPercent: -50, yPercent: -50 });
  gsap.set('.joined', { xPercent: -50, yPercent: -50, scale: .7 });
  gsap.set('.peak', { yPercent: 60, opacity: 0 });
  gsap.set('.track', { yPercent: -50 });
  gsap.set('.veil img', { yPercent: -50, opacity: 0 });
  gsap.set('.v-c', { xPercent: -50 });

  /* intro: seal fades, doors swing open, music fades in, the gate scene settles */
  gsap.set('.arch', { scale: .82, opacity: 0 });
  gsap.set('.arch-text > *, .hint', { opacity: 0, y: 14 });
  gsap.from('.seal > *', { opacity: 0, y: 18, duration: 1, stagger: .09, ease: 'power3.out', delay: .2 });
  let opened = false;
  const openInvite = () => {
    if (opened) return; opened = true;
    playMusic();
    openBtn.disabled = true;
    ['wheel', 'touchmove', 'keydown'].forEach(e => intro.removeEventListener(e, openInvite));
    gsap.timeline({ onComplete: () => { intro.remove(); document.body.classList.remove('locked'); lenis && lenis.start(); ScrollTrigger.refresh(); } })
      .to('.seal', { opacity: 0, scale: .96, duration: .6, ease: 'power2.in' })
      .to('.door-l', { rotationY: -108, duration: 1.8, ease: 'power3.inOut' }, .35)
      .to('.door-r', { rotationY: 108, duration: 1.8, ease: 'power3.inOut' }, .35)
      .to('#intro', { backgroundColor: 'rgba(0,0,0,0)', duration: .1 }, .35)
      .to('.door', { opacity: 0, duration: .5 }, 1.6)
      .to('.arch', { scale: 1, opacity: 1, duration: 1.6, ease: 'power3.out' }, .8)
      .to('.arch-text > *', { opacity: 1, y: 0, duration: .9, stagger: .12, ease: 'power2.out' }, 1.4)
      .to('.hint', { opacity: 1, y: 0, duration: .8 }, 2)
      .add(() => btn.classList.add('on-page'), 1.6);
  };
  openBtn.addEventListener('click', openInvite);
  intro.addEventListener('wheel', openInvite, { passive: true });
  intro.addEventListener('touchmove', openInvite, { passive: true });
  addEventListener('keydown', e => { if (!opened && ['ArrowDown', 'PageDown', ' '].includes(e.key)) openInvite(); });
  /* scrolling with a mouse wheel doesn't let browsers start sound, so the first tap or key anywhere does */
  const firstTouch = () => { if (audio.paused && !userPaused) playMusic(); };
  ['pointerdown', 'keydown', 'touchend'].forEach(e => addEventListener(e, firstTouch, { once: true, capture: true }));

  /* scroll progress */
  gsap.to('.progress i', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: 'main', start: 'top top', end: 'bottom bottom', scrub: true } });

  /* cloud veil: between every section the clouds close in, a wash in the page's own colour covers everything, then it all dissolves */
  const cover = new Map();
  const vl = $('.v-l'), vr = $('.v-r'), vc = $('.v-c'), vw = $('.v-wash');
  let lastC = -1;
  const smooth = x => x * x * (3 - 2 * x);
  const drawVeil = () => {
    let c = 0, p = 0;
    cover.forEach(v => { if (v.c > c) { c = v.c; p = v.p; } });
    if (Math.abs(c - lastC) < 0.002) return; lastC = c;
    const k = smooth(Math.min(1, c * 1.15)), grow = 1 + p * 0.9;
    gsap.set(vw, { opacity: smooth(Math.min(1, Math.max(0, (c - 0.72) / 0.28))) });
    gsap.set(vl, { xPercent: -70 * (1 - k), opacity: k, scale: grow });
    gsap.set(vr, { xPercent: 70 * (1 - k), opacity: k, scale: grow });
    gsap.set(vc, { opacity: k * 0.95, scale: 0.8 + p * 1.1 });
  };
  gsap.ticker.add(drawVeil);
  /* only once per chapter, right where one section hands over to the next */
  ['#kailash', '#temple', '#hands', '#bride', '#finale'].map(q => $(q)).forEach(sec => {
    ScrollTrigger.create({ trigger: sec, start: 'top 85%', end: 'top 5%', scrub: true, refreshPriority: -1, /* measure after every pin above is laid out */
      onUpdate: st => cover.set(sec, { c: Math.sin(st.progress * Math.PI), p: st.progress }),
      onLeave: () => cover.delete(sec), onLeaveBack: () => cover.delete(sec) });
  });

  /* 1. gate: push through the arch, clouds, tilt up to night, names rise */
  const split = new SplitText('.big-names .nm', { type: 'chars' });
  gsap.set('.big-names', { visibility: 'visible' });
  gsap.set(split.chars, { yPercent: 110, opacity: 0, rotation: 8 });
  gsap.set('.big-names .wd', { opacity: 0, letterSpacing: '1.2em' });
  gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: pinned('#gate', '280%', {
      onUpdate: s => { petalAlpha = Math.max(0, 1 - s.progress * 3); starsOn = s.progress > 0.25; } }) })
    .fromTo('.hint', { opacity: 1, y: 0 }, { opacity: 0, duration: .08, immediateRender: false }, 0)
    .fromTo('.arch', { scale: 1, opacity: 1 }, { scale: 3.4, opacity: 0, duration: .7, ease: 'power2.in', immediateRender: false }, 0)
    .to('.branch', { x: '-30vw', y: '-30vh', scale: 1.5, opacity: 0, duration: .6 }, 0)
    /* layered clouds: far drift slowly, mid rise past, near part around the camera */
    .fromTo('.c-far', { xPercent: i => i ? -30 : -70, yPercent: -75, opacity: 0, scale: .9 }, { xPercent: i => i ? -10 : -90, opacity: .55, scale: 1, duration: .4, ease: 'sine.out' }, .1)
    .to('.c-far', { xPercent: i => i ? 10 : -110, opacity: 0, duration: .4, ease: 'sine.in' }, .55)
    .fromTo('.c-mid', { xPercent: i => i ? -20 : -80, yPercent: 10, opacity: 0, scale: 1 }, { yPercent: -55, opacity: .8, scale: 1.15, duration: .4, ease: 'sine.out' }, .15)
    .to('.c-mid', { yPercent: -120, opacity: 0, scale: 1.3, duration: .3, ease: 'sine.in' }, .55)
    .fromTo('.c-near', { xPercent: i => i ? 20 : -120, yPercent: -45, opacity: 0, scale: 1.1 }, { xPercent: i => i ? -30 : -70, opacity: .95, scale: 1.3, duration: .3, ease: 'power1.out' }, .3)
    .to('.c-near', { xPercent: i => i ? 40 : -140, opacity: 0, scale: 2, duration: .3, ease: 'power2.in' }, .62)
    .to('#gate .sky', { scale: 1.25, duration: 1 }, 0)
    .to('.m-near', { scale: 1.6, duration: 1 }, 0)
    /* a cloud wash in the page colour covers the screen while day turns to night behind it */
    .fromTo('.c-wash', { opacity: 0 }, { opacity: 1, duration: .1, ease: 'sine.inOut' }, .56)
    .set('.night', { opacity: 1 }, .68)
    .set('.mtns', { yPercent: 80 }, .68)
    .set('#gate .sky', { yPercent: 30 }, .68)
    .set('.moon', { opacity: 0 }, .68)
    .to('.c-wash', { opacity: 0, duration: .2, ease: 'sine.inOut' }, .69)
    .to('.peak', { yPercent: 0, opacity: 1, duration: .6, ease: 'power2.out' }, .95)
    .fromTo('.pk-mist', { xPercent: i => i ? 20 : -20 }, { xPercent: 0, duration: 1 }, .95)
    .to(split.chars, { yPercent: 0, opacity: 1, rotation: 0, stagger: .03, duration: .4, ease: 'power3.out' }, 1.05)
    .to('.big-names .wd', { opacity: 1, letterSpacing: '.6em', duration: .4 }, 1.3)
    .to({}, { duration: .5 });

  /* 2. kailash */
  const mm = gsap.matchMedia();
  mm.add('(max-aspect-ratio: 1/1)', () => {
    const kv = $('.kv');
    gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: pinned('#kailash', '170%', { invalidateOnRefresh: true }) })
      .fromTo(kv, { y: 0 }, { y: () => -(kv.offsetHeight - innerHeight), duration: 1 })
      .to('.k-glow', { opacity: 1, duration: .4 }, .5)
      ;
  });
  mm.add('(min-aspect-ratio: 1/1)', () => {
    gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: pinned('#kailash', '150%') })
      .fromTo('.kv img', { scale: 1.1, transformOrigin: '50% 50%' }, { scale: 1, duration: 1, ease: 'power2.out' })
      .to('.k-glow', { opacity: 1, duration: .5 }, .3)
      .to({}, { duration: .15 });
  });

  /* 3. blessing frame rises and unveils */
  gsap.fromTo('.mframe', { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', ease: 'none',
    scrollTrigger: { trigger: '#blessing', start: 'top 85%', end: 'center 55%', scrub: true } });
  gsap.from('.ganesh', { scale: .4, opacity: 0, rotation: -10, ease: 'back.out(1.6)', duration: 1.2, scrollTrigger: { trigger: '.ganesh', start: 'top 85%' } });

  /* text reveals: play once on entry, crisp and cheap */
  $$('.rv').forEach(el => gsap.from(el, { opacity: 0, y: 28, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 92%' } }));
  $$('.split, .split-ttl').forEach(el => {
    const s = new SplitText(el, { type: 'words,chars' });
    gsap.from(s.chars, { opacity: 0, yPercent: 60, rotation: 6, duration: .9, stagger: .045, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%' } });
  });

  /* 5. temple world, built one layer at a time and never two at once:
     mountains settle, Kedarnath rises out of the ground, the river flows in from the left, then Nandi walks up.
     Every layer stays fully solid and is revealed with a feathered mask, so nothing ever shows through anything else. */
  gsap.set('.temple,.river,.nandi', { opacity: 1 });
  gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: pinned('#temple', '320%') })
    .fromTo('.t-back', { scale: 1.25, yPercent: 8 }, { scale: 1, yPercent: 0, duration: 1, ease: 'power1.out' }, 0)
    /* temple: rises from the ground line; the part still below ground is clipped away */
    .fromTo('.temple', { yPercent: 100, '--tg': '100%' }, { yPercent: 0, '--tg': '-10%', duration: 1, ease: 'power2.out' }, .6)
    .to('.t-glow', { opacity: 1, duration: .6 }, 1.3)
    /* river: the water pours in from left to right */
    .fromTo('.river', { '--rv': '0%' }, { '--rv': '120%', duration: 1, ease: 'power1.inOut' }, 2)
    .fromTo('.river', { x: 0 }, { x: () => -innerWidth * .03, duration: 2.6 }, 2)
    /* nandi walks in from the left edge and settles */
    .fromTo('.nandi', { x: () => -(innerWidth * .6), y: 18, rotation: -3 }, { x: 0, y: 0, rotation: 0, duration: 1, ease: 'power2.out' }, 3.3)
    .to('.temple', { scale: 1.03, duration: .8 }, 4.3)
    .to({}, { duration: .5 });

  /* 6. event cards drop in on their threads */
  $$('.hang').forEach((h, i) => gsap.from($('.card', h), { y: -240, rotation: i % 2 ? 14 : -14, opacity: 0, duration: 1.4, ease: 'elastic.out(1, .55)', delay: (i % 3) * .12,
    scrollTrigger: { trigger: h, start: 'top 88%' } }));

  /* 7. shivling: start close, pull back to the waterfall, light blooms */
  gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: pinned('#shivling', '160%') })
    .fromTo('.sv-world', { scale: 1.5 }, { scale: 1, duration: .9, ease: 'power2.out' }, 0)
    .fromTo('.linga', { yPercent: 25 }, { yPercent: 0, duration: .7 }, 0)
    .to('.sv-light', { opacity: 1, duration: .4 }, .55)
    .to({}, { duration: .6 });

  /* 8. couple portrait */
  gsap.from('.pair-frame', { clipPath: 'inset(100% 0 0 0 round 50% 50% 18px 18px)', duration: 1.4, ease: 'power3.inOut', scrollTrigger: { trigger: '.pair', start: 'top 80%' } });
  gsap.from('.pair-frame img', { scale: 1.25, duration: 1.8, ease: 'power3.out', scrollTrigger: { trigger: '.pair', start: 'top 80%' } });
  gsap.from('.floral', { opacity: 0, scale: .92, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: '.floral', start: 'top 82%' } });
  gsap.from('.pair figcaption', { opacity: 0, y: 20, duration: 1, delay: .6, scrollTrigger: { trigger: '.pair', start: 'top 80%' } });

  /* 9. hands glide in until the fingertips touch, a golden spark, then the photos rise */
  gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: pinned('#hands', '220%') })
    .fromTo('.hand-l', { x: '-55vw' }, { x: 4, duration: 1, ease: 'power2.out' }, 0)
    .fromTo('.hand-r', { x: '55vw' }, { x: -4, duration: 1, ease: 'power2.out' }, 0)
    .to('.spark i', { opacity: 1, scale: 1.3, duration: .25, ease: 'power2.out' }, .95)
    .to('.spark i', { scale: .9, opacity: .85, duration: .25 }, 1.2)
    .fromTo('.glimpse', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: .35 }, 1.05)
    .fromTo('.polar', { y: '45vh', rotationY: i => (i % 2 ? 40 : -40), rotationX: 20, rotationZ: i => (i % 3 - 1) * 12, opacity: 0 },
                      { y: '-120vh', rotationY: i => (i % 2 ? -25 : 25), rotationX: -8, opacity: 1, duration: 1.8, stagger: .07 }, 1.3)
    .to('.hands-stage', { scale: .92, yPercent: 8, duration: .6 }, 1.9)
    .to('.spark i', { opacity: 0, duration: .4 }, 2);

  /* 10. horizontal gallery with depth */
  const track = $('.track');
  const gal = gsap.to(track, { x: () => -(track.scrollWidth - innerWidth), ease: 'none',
    scrollTrigger: pinned('#gallery', 0, { end: () => '+=' + (track.scrollWidth - innerWidth) * 1.1, invalidateOnRefresh: true }) });
  $$('.shot').forEach(s => gsap.fromTo(s, { rotationY: -18, scale: .86, opacity: .6 }, { rotationY: 18, scale: .86, opacity: .6, ease: 'none',
    keyframes: { '50%': { rotationY: 0, scale: 1, opacity: 1 } },
    scrollTrigger: { trigger: s, containerAnimation: gal, start: 'left right', end: 'right left', scrub: true } }));
  gsap.fromTo('.g-head', { opacity: 0, y: 20 }, { opacity: 1, y: 0, scrollTrigger: { trigger: '#gallery', start: 'top 60%', end: 'top 10%', scrub: true } });

  /* 12. bridal reveal: lehenga descends, then the joined hands with the varmala */
  gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: pinned('#bride', '180%', { invalidateOnRefresh: true }) })
    .fromTo('.lehenga', { yPercent: -30, opacity: .2 }, { yPercent: 0, y: () => Math.max(0, innerHeight - $('.lehenga').offsetHeight), duration: 1, ease: 'power1.out' })
    .to('.lehenga', { opacity: 1, duration: .3 }, 0)
    .to('.lehenga', { opacity: 0, scale: 1.1, duration: .35 })
    .to('.joined', { opacity: 1, scale: 1, duration: .6, ease: 'power2.out' }, '-=.2')
    .to({}, { duration: .25 });

  /* 13. rsvp banner */
  gsap.from('.banner', { y: -40, opacity: 0, duration: 1.2, ease: 'back.out(1.6)', scrollTrigger: { trigger: '#rsvp-form', start: 'top 80%' } });

  /* 14. countdown: sky settles, tiles flip in one by one */
  gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: pinned('#countdown', '110%') })
    .fromTo('.cd-bg', { scale: 1.3, yPercent: 8 }, { scale: 1, yPercent: 0, duration: 1 }, 0)
    .fromTo('.cd-in .hd', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: .3 }, .1)
    .fromTo('.tile', { rotationX: -95, opacity: 0, y: 30 }, { rotationX: 0, opacity: 1, y: 0, duration: .3, stagger: .1, ease: 'back.out(1.4)' }, .35)
    .to({}, { duration: .2 });

  /* 15. finale: the scene opens in an arch, light rays, names write in, petal shower */
  const fs = new SplitText('.fin-script .split', { type: 'words,chars' });
  gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: pinned('#finale', '160%', {
      onUpdate: s => { if (s.progress > .55) petalAlpha = Math.min(1, (s.progress - .55) * 4); },
      onEnter: () => {}, onLeaveBack: () => { petalAlpha = 0; } }) })
    .fromTo('.fin-wrap', { clipPath: 'inset(46% 36% 0% 36% round 50% 50% 8px 8px / 32% 32% 8px 8px)' }, { clipPath: 'inset(0% 0% 0% 0% round 50% 50% 16px 16px / 32% 32% 16px 16px)', duration: 1, ease: 'power2.inOut' }, 0)
    .fromTo('.fin', { scale: 1.35 }, { scale: 1, duration: 1.3 }, 0)
    .fromTo('.fin-frame', { opacity: 0, scale: .96 }, { opacity: 1, scale: 1, duration: .35, ease: 'power2.out' }, .75)
    .to('.rays', { opacity: 1, duration: .5 }, .6)
    .fromTo('.fin-text', { opacity: 0 }, { opacity: 1, duration: .2 }, .8)
    .from('.fin-text .eyebrow', { opacity: 0, y: 20, duration: .2 }, .85)
    .from(fs.chars, { opacity: 0, yPercent: 50, rotation: 8, stagger: .025, duration: .3, ease: 'power3.out' }, .9)
    .from('.fin-names, .fin-text .tag', { opacity: 0, y: 20, stagger: .08, duration: .25 }, 1.25)
    .to({}, { duration: .3 });

  addEventListener('load', () => ScrollTrigger.refresh());
  if (document.fonts) document.fonts.ready.then(() => ScrollTrigger.refresh());
}
}
