/* ThornyCroft Chapel Kyaggwe - behaviour for every page. No dependencies. */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (n, a = 0, b = 1) => Math.min(b, Math.max(a, n));
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const getJSON = u => fetch(u).then(r => { if (!r.ok) throw Error(u); return r.json(); });
  /* The live list from the admin page, or the copy that ships with the site */
  const getList = t => getJSON(`/api/${t}`).catch(() => getJSON(`data/${t}.json`));

  /* Links in admin emails open the home page: pass them on */
  if (/^#(invite|recovery|confirmation|email_change)_token=/.test(location.hash)) location.replace('/admin/' + location.hash);

  /* ---------- Menu ---------- */
  const menu = $('.menu'), nav = $('.nav');
  const setMenu = o => {
    menu.setAttribute('aria-expanded', o); nav.classList.toggle('open', o);
    document.documentElement.style.overflow = o ? 'hidden' : '';
  };
  menu?.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
  addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); } });
  nav?.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });

  /* ---------- Weekly programme (East Africa Time, UTC+3) ----------
     day: 0 = Sunday. `last:true` = only the last one of the month. */
  const P = [
    { day: 0, s: '07:30', e: '09:30', n: 'Sunday 1st Service', v: 'Nkoyoyo Hall' },
    { day: 0, s: '09:30', e: '11:30', n: 'Sunday 2nd Service', v: 'Nkoyoyo Hall' },
    { day: 0, s: '09:30', e: '11:30', n: 'Children’s & Teens Church', v: 'Bishop Tucker Building' },
    { day: 1, s: '13:00', n: 'Lunch Hour Fellowship', v: 'UCU Chapel' },
    { day: 2, s: '12:00', e: '13:00', n: 'Community Worship', v: 'Nkoyoyo Hall' },
    { day: 3, s: '13:00', n: 'Lunch Hour Fellowship', v: 'UCU Chapel' },
    { day: 4, s: '12:00', e: '13:00', n: 'Community Worship', v: 'Nkoyoyo Hall' },
    { day: 5, s: '13:00', n: 'Lunch Hour Fellowship', v: 'UCU Chapel' },
    { day: 5, s: '19:30', n: 'MUCUF Fellowship', v: 'Nkoyoyo Hall', last: true }
  ];
  const EAT = 3 * 36e5, DAY = 864e5;
  const DN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const MN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const mins = t => { const [h, m] = t.split(':'); return h * 60 + +m; };
  const nice = t => { let [h, m] = t.split(':'); h = +h; return `${h % 12 || 12}:${m} ${h < 12 ? 'am' : 'pm'}`; };
  const span = p => !p.e ? nice(p.s) : `${nice(p.s).slice(-2) === nice(p.e).slice(-2) ? nice(p.s).slice(0, -3) : nice(p.s)} to ${nice(p.e)}`;
  const local = () => new Date(Date.now() + EAT);              // read with getUTC*
  function occurrences(days) {
    const now = local(), base = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()), out = [];
    for (let i = 0; i < days; i++) {
      const d = new Date(base + i * DAY);
      for (const p of P) {
        if (p.day !== d.getUTCDay()) continue;
        if (p.last && new Date(+d + 7 * DAY).getUTCMonth() === d.getUTCMonth()) continue;
        if (p.last && d.getUTCMonth() === 11 && d.getUTCDate() === 25) continue;   // not on Christmas Day
        const start = +d + mins(p.s) * 6e4 - EAT;
        out.push({ ...p, d, start, end: p.e ? +d + mins(p.e) * 6e4 - EAT : start });
      }
    }
    return out.sort((a, b) => a.start - b.start);
  }

  const nx = $('.next');
  if (nx) {
    const tick = () => {
      const t = Date.now(), all = occurrences(9);
      const now = all.filter(o => o.start <= t && t < o.end).pop();
      const o = now || all.find(o => o.start > t);
      const today = o.d.getUTCDate() === local().getUTCDate();
      $('.soon .lab', nx).textContent = now ? 'Happening now' : 'Next gathering';
      $('strong', nx).textContent = o.n;
      $('.soon .w', nx).textContent = `${today ? 'Today' : DN[o.day]}, ${nice(o.s)}${o.v ? ` at ${o.v}` : ''}`;
      const c = $('.count', nx);
      if (now) { c.innerHTML = '<a class="btn gold" href="https://www.youtube.com/@tckstream/live">Watch the stream</a>'; return; }
      let m = Math.ceil((o.start - t) / 6e4);
      const d = Math.floor(m / 1440), h = Math.floor(m % 1440 / 60); m %= 60;
      c.innerHTML = (d ? `<span><b>${d}</b> ${d > 1 ? 'days' : 'day'}</span>` : '') + `<span><b>${h}</b> hr</span><span><b>${m}</b> min</span>`;
    };
    tick(); setInterval(tick, 15000);
  }
  const days = $('.days');
  if (days) {
    days.innerHTML = DN.map((n, i) => {
      const li = P.filter(p => p.day === i).map(p => `<li><time>${span(p)}</time><b>${p.n}</b>${p.v ? `${p.v}` : ''}${p.last ? '<br>Last Friday of the month' : ''}</li>`).join('');
      return `<div class="day${local().getUTCDay() === i ? ' today' : ''}"><h3>${n}</h3>${li ? `<ul>${li}</ul>` : '<p class="none">No regular gathering</p>'}</div>`;
    }).join('');
  }

  /* ---------- Coming up: chapel events first, then the regular rhythm ---------- */
  const up = $('.up');
  if (up) {
    const draw = ev => {
      const today = local().toISOString().slice(0, 10);
      const list = ev.filter(e => e.date >= today).map(e => ({ k: e.date + (e.time || ''), d: new Date(e.date + 'T00:00Z'), n: e.title, w: e.time ? nice(e.time) : '', v: e.place || '' }));
      occurrences(35).filter(o => o.start > Date.now()).forEach(o => list.push({ k: o.d.toISOString().slice(0, 10) + o.s, d: o.d, n: o.n, w: nice(o.s), v: o.v, reg: o }));
      const seen = {};
      up.innerHTML = list.sort((a, b) => a.k < b.k ? -1 : 1)
        .filter(x => !x.reg || !(seen[x.n] = (seen[x.n] || 0) + 1, seen[x.n] > 1)).slice(0, 8)
        .map(x => `<li><div class="dt"><b>${x.d.getUTCDate()}</b> ${MN[x.d.getUTCMonth()]}</div><div><h3>${esc(x.n)}</h3><span class="mut">${DN[x.d.getUTCDay()]}${x.w ? `, ${x.w}` : ''}</span></div><span class="mut v">${esc(x.v)}</span></li>`).join('');
    };
    getList('events').then(draw).catch(() => draw([]));
  }

  /* ---------- Announcements ---------- */
  const news = $('.news');
  if (news) getList('announcements').then(a => {
    const now = local().toISOString().slice(0, 10), l = a.filter(x => !x.until || x.until >= now);
    if (!l.length) return;
    $('ul', news).innerHTML = l.map(x => `<li><h3>${esc(x.title)}</h3>${x.text ? `<p>${esc(x.text)}</p>` : ''}${/^https:\/\//.test(x.link) ? `<a class="tlink" href="${esc(x.link)}">Find out more</a>` : ''}</li>`).join('');
    news.hidden = false;
  }).catch(() => { });

  /* ---------- Copy buttons (email, giving) ---------- */
  document.addEventListener('click', async e => {
    const b = e.target.closest('[data-copy]');
    if (!b) return;
    const was = b.dataset.was || (b.dataset.was = b.textContent);
    try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = 'Copied'; }
    catch { b.textContent = b.dataset.copy; }
    clearTimeout(b.t); b.t = setTimeout(() => { b.textContent = was; }, 2500);
  });

  /* ---------- Videos: thumbnail first, player only when tapped ---------- */
  const nd = d => { const [y, m, a] = d.split('-'); return `${+a} ${MN[m - 1]} ${y}`; };
  const card = v => `<a class="vid" data-yt="${esc(v.id)}" data-c="${esc(v.category)}"${v.list ? ` data-list="${esc(v.list)}"` : ''} href="https://www.youtube.com/watch?v=${esc(v.id)}"><span class="fr"><img src="https://i.ytimg.com/vi/${esc(v.id)}/hqdefault.jpg" alt="" loading="lazy" width="480" height="270"><span class="pl"><svg viewBox="0 0 20 22" aria-hidden="true"><path fill="#fff" d="M0 0l20 11L0 22z"/></svg></span></span><span><span class="t">${esc(v.title)}</span><span class="d">${esc([v.speaker, nd(v.date)].filter(Boolean).join(', '))}</span></span></a>`;
  document.addEventListener('click', e => {
    const a = e.target.closest('.vid');
    if (!a || e.ctrlKey || e.metaKey || location.protocol === 'file:') return;   // a file:// page cannot host the player
    e.preventDefault();
    if ($('iframe', a)) return;
    const title = $('.t', a)?.textContent || 'Chapel video';
    $('.fr', a).innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${a.dataset.list ? `videoseries?list=${encodeURIComponent(a.dataset.list)}&` : `${encodeURIComponent(a.dataset.yt)}?`}autoplay=1&rel=0" title="${esc(title)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
  });
  const wm = $('.watch .main'), vg = $('.vgrid');
  if (wm || vg) getList('videos').then(vs => {
    vs.sort((a, b) => a.date < b.date ? 1 : -1);
    if (wm && vs.length && Date.now() - Date.parse(vs[0].date) > 12 * DAY) {
      /* List not refreshed lately: the player opens the channel's uploads, newest first */
      vs.unshift({ ...vs[0], list: 'UU-LTVJFUIheyrcAR0iHP_Gg', title: 'Newest from the channel', speaker: '' });
    }
    if (wm && vs.length) { wm.innerHTML = card(vs[0]); $('.watch .side').innerHTML = vs.slice(1, 5).map(card).join(''); }
    if (vg) { vg.innerHTML = vs.map(card).join(''); chips($('#vchips'), vs.map(v => v.category), $$('.vid', vg)); }
  }).catch(() => { });
  function chips(box, cats, items) {
    if (!box) return;
    const set = ['All', ...new Set(cats)];
    box.innerHTML = set.map((c, i) => `<button type="button" aria-pressed="${!i}">${esc(c)}</button>`).join('');
    box.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      $$('button', box).forEach(x => x.setAttribute('aria-pressed', x === b));
      const go = () => items.forEach(i => i.hidden = b.textContent !== 'All' && i.dataset.c !== b.textContent);
      document.startViewTransition && !still ? document.startViewTransition(go) : go();
    });
  }

  /* ---------- Gallery + lightbox ---------- */
  const pics = $$('.pics button');
  if (pics.length) {
    chips($('#pchips'), pics.map(p => p.dataset.c), pics);
    const lb = $('.lb'), im = $('img', lb), tx = $('p', lb); let cur = 0;
    const vis = () => pics.filter(p => !p.hidden);
    const show = i => {
      const v = vis(); cur = (i + v.length) % v.length;
      const t = $('img', v[cur]); im.src = t.src.replace('-s.webp', '.webp'); im.alt = t.alt; tx.textContent = t.alt;
    };
    pics.forEach(p => p.addEventListener('click', () => { show(vis().indexOf(p)); lb.showModal(); }));
    $('.x', lb).onclick = () => lb.close();
    $('.pv', lb).onclick = () => show(cur - 1);
    $('.nx', lb).onclick = () => show(cur + 1);
    lb.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') show(cur - 1); if (e.key === 'ArrowRight') show(cur + 1); });
    lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
    let tx0 = 0;
    lb.addEventListener('touchstart', e => tx0 = e.touches[0].clientX, { passive: true });
    lb.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - tx0; if (Math.abs(d) > 50) show(cur + (d < 0 ? 1 : -1)); });
  }

  /* ---------- Reveals ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: .05 });
  /* clip-path hides an arch from the observer, so watch its parent instead */
  const archParents = new Map();
  const io2 = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { archParents.get(e.target).forEach(a => a.classList.add('in')); io2.unobserve(e.target); } }), { threshold: .12 });
  $$('[data-r=arch]').forEach(a => { const p = a.parentElement; if (!archParents.has(p)) { archParents.set(p, []); io2.observe(p); } archParents.get(p).push(a); });
  $$('[data-r]:not([data-r=arch]),.meter').forEach(e => io.observe(e));

  /* ---------- Hero window ---------- */
  const slides = $$('.rose .slide');
  if (slides.length) {
    const isV = s => s.tagName === 'VIDEO', ready = s => isV(s) ? s.readyState > 2 : s.complete && s.naturalWidth;
    const load = s => { if (s && s.dataset.src) { s.preload = 'auto'; s.src = s.dataset.src; delete s.dataset.src; } };
    load(slides[0]); if (still) $('.rose .hold').remove();
    if (!still) {
      let i = 0, hold = false; setTimeout(() => load(slides[1]), 2500);
      setInterval(() => {
        if (document.hidden || hold) return;
        const n = (i + 1) % slides.length;
        if (!ready(slides[n])) { load(slides[n]); return; }
        slides[i].classList.remove('on'); slides[n].classList.add('on'); if (isV(slides[n])) { slides[n].currentTime = 0; slides[n].play().catch(() => { }); } if (isV(slides[i])) slides[i].pause(); i = n; load(slides[(n + 1) % slides.length]);
      }, 5200);
      const hb = $('.rose .hold');
      hb.onclick = () => { hold = !hold; hb.classList.toggle('off', hold); hb.setAttribute('aria-label', hold ? 'Play' : 'Pause'); if (isV(slides[i])) hold ? slides[i].pause() : slides[i].play(); };
      const rose = $('.rose'), hero = $('.hero');
      if (matchMedia('(hover:hover)').matches) hero.addEventListener('pointermove', e => {
        rose.style.transform = `translate(${(e.clientX / innerWidth - .5) * -16}px,${(e.clientY / innerHeight - .5) * -12}px)`;
      });
    }
  }

  /* ---------- Ministry arcade ---------- */
  const doors = $$('.arcade .door');
  const openDoor = d => doors.forEach(x => x.classList.toggle('open', x === d));
  if (doors.length) {
    openDoor(doors[1]);
    doors.forEach(d => { d.addEventListener('pointerenter', () => openDoor(d)); d.addEventListener('focus', () => openDoor(d)); });
  }

  /* ---------- Reel ---------- */
  const clips = $$('.reels video');
  if (clips.length) {
    const b = $('.motion .pz'); let off = still;
    const label = () => { b.classList.toggle('off', off); b.setAttribute('aria-label', off ? 'Play videos' : 'Pause videos'); };
    const vis = new Set(), run = v => !off && vis.has(v) ? v.play().catch(() => { }) : v.pause();
    b.onclick = () => { off = !off; label(); clips.forEach(run); }; label();
    const o = new IntersectionObserver(es => es.forEach(e => { e.isIntersecting ? vis.add(e.target) : vis.delete(e.target); run(e.target); }), { threshold: .2 });
    const po = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.poster = e.target.dataset.poster; po.unobserve(e.target); } }), { rootMargin: '600px' });
    clips.forEach(v => { o.observe(v); po.observe(v); });
  }

  /* ---------- Directions ---------- */
  $$('.dirs').forEach(d => {
    const bs = $$('.chips button', d), hows = $$('.how', d), f = $('iframe', d);
    const pick = (i, map) => {
      bs.forEach((b, j) => b.setAttribute('aria-pressed', i === j)); hows.forEach((h, j) => h.classList.toggle('on', i === j));
      const [la, lo] = bs[i].dataset.q.split(',').map(Number);
      if (map) f.src = `https://www.openstreetmap.org/export/embed.html?bbox=${lo - .0035},${la - .00265},${lo + .0035},${la + .00265}&layer=mapnik&marker=${la},${lo}`;
    };
    bs.forEach((b, i) => b.onclick = () => pick(i, true)); pick(0);
    const byHash = () => { if (location.hash === '#bishop-tucker') { pick(1, true); d.scrollIntoView(); } };
    byHash(); addEventListener('hashchange', byHash); addEventListener('load', () => setTimeout(byHash, 60));
  });

  /* ---------- Vision and mission light up word by word ---------- */
  const words = $$('.creed p').map(p => {
    p.innerHTML = p.textContent.trim().split(/\s+/).map(w => `<span class="w">${esc(w)}</span>`).join(' ');
    return { p, ws: $$('.w', p) };
  });

  /* ---------- Photo rivers ---------- */
  const rows = $$('.river .row').map((r, i) => {
    r.innerHTML += r.innerHTML.replace(/alt="[^"]*"/g, 'alt="" aria-hidden="true"');
    return { r, x: 0, dir: i % 2 ? 1 : -1 };
  });
  let riverOn = false;
  if (rows.length && !still) {
    const rv = $('.river');
    let push = 0, ly = scrollY, hold = false;
    addEventListener('scroll', () => { push = clamp(push + Math.abs(scrollY - ly) * .05, 0, 9); ly = scrollY; }, { passive: true });
    rv.addEventListener('pointerenter', e => { hold = e.pointerType === 'mouse'; }); rv.addEventListener('pointerleave', () => hold = false);
    const step = () => {
      if (!riverOn) return;
      push *= .94;
      for (const o of rows) {
        const half = (o.r.scrollWidth + 18) / 2;
        o.x += ((hold ? .08 : .55) + push) * o.dir;
        if (o.x <= -half) o.x += half; if (o.x > 0) o.x -= half;
        o.r.style.transform = `translate3d(${o.x}px,0,0)`;
      }
      requestAnimationFrame(step);
    };
    new IntersectionObserver(([e]) => { const was = riverOn; riverOn = e.isIntersecting; if (riverOn && !was) step(); }).observe(rv);
  }

  /* ---------- Sanctuary drawing ---------- */
  const groups = $$('.bld [data-g]');
  const setG = (g, p) => { g.style.setProperty('--d', clamp(p * 1.4)); g.style.setProperty('--f', clamp((p - .5) * 2)); };
  const steps = $$('.build .step'), vistas = $$('[data-par] > img');
  if (steps.length && !still) groups.forEach(g => setG(g, 0));

  /* ---------- A thousand seats ---------- */
  const cv = $('.seats canvas'); let seats = [], lit = -1, drawSeats = () => { };
  if (cv) {
    const cx = cv.getContext('2d'); let W, H, mx = -999, my = -999;
    const lay = () => {
      const k = Math.min(devicePixelRatio || 1, 2), r = cv.getBoundingClientRect();
      W = r.width; H = r.height; cv.width = W * k; cv.height = H * k; cx.setTransform(k, 0, 0, k, 0, 0);
      seats = [];
      /* 20 curved pews sharing exactly 1,000 seats, facing the cross */
      const R = [], a0 = Math.PI * .13, a1 = Math.PI * .87; let sum = 0;
      for (let i = 0; i < 20; i++) { const q = .26 + i * .037; R.push(q); sum += q; }
      let left = 1000, acc = 0;
      R.forEach((q, i) => {
        acc += q; const n = i === 19 ? left : Math.round(1000 * acc / sum) - (1000 - left); left -= n;
        for (let j = 0; j < n; j++) {
          let t = j / (n - 1); t = t < .5 ? t * .97 : .03 + t * .97;         // centre aisle
          const a = a0 + (a1 - a0) * t;
          seats.push([W / 2 + Math.cos(a) * q * W * .52, H * .02 + Math.sin(a) * q * H * 1.0 - H * .0]);
        }
      });
      drawSeats();
    };
    drawSeats = () => {
      cx.clearRect(0, 0, W, H);
      const s = Math.max(1.5, W / 270), n = Math.round((lit < 0 ? 1 : lit) * 1000);
      seats.forEach(([x, y], i) => {
        const near = Math.hypot(x - mx, y - my) < W * .06;
        cx.fillStyle = near ? '#d31c67' : i < n ? (i % 3 ? '#035fa5' : '#2567b8') : '#cfdde9';
        cx.beginPath(); cx.arc(x, y, near ? s * 1.7 : s, 0, 7); cx.fill();
      });
      cx.fillStyle = '#ddac5d';                                             // the cross
      const u = W / 60; cx.fillRect(W / 2 - u * .45, H * .02, u * .9, u * 6); cx.fillRect(W / 2 - u * 1.9, H * .02 + u * 1.5, u * 3.8, u * .9);
    };
    cv.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; drawSeats(); });
    cv.addEventListener('pointerleave', () => { mx = my = -999; drawSeats(); });
    addEventListener('resize', lay); lay();
  }

  /* ---------- One scroll loop for everything scroll-linked ---------- */
  let queued = false;
  const onScroll = () => {
    queued = false;
    const vh = innerHeight, max = document.documentElement.scrollHeight - vh;
    document.documentElement.style.setProperty('--read', max > 0 ? clamp(scrollY / max).toFixed(4) : 0);
    for (const { p, ws } of words) {
      const r = p.getBoundingClientRect(), t = still ? 1 : clamp((vh * .86 - r.top) / (vh * .3 + r.height));
      ws.forEach((w, i) => w.classList.toggle('lit', (i + .5) / ws.length <= t));
    }
    if (still) return;
    if (steps.length) {
      let best = 0, bd = 1e9; const small = innerWidth <= 960;
      steps.forEach((s, i) => {
        const r = s.getBoundingClientRect(), c = Math.abs(r.top + r.height / 2 - vh * (small ? .72 : .55)); if (c < bd) { bd = c; best = i; }
        const p = small ? clamp((vh * .9 - r.top) / (vh * .42)) : clamp((vh * .72 - r.top) / (vh * .55));
        groups.filter(g => +g.dataset.g === i).forEach(g => setG(g, p));
      });
      steps.forEach((s, i) => s.classList.toggle('act', i === best));
    }
    for (const v of vistas) {
      const r = v.parentElement.getBoundingClientRect();
      if (r.bottom > 0 && r.top < vh) v.style.transform = `scale(${(1 + clamp((vh - r.top) / (vh + r.height)) * .12).toFixed(4)})`;
    }
    if (cv) {
      const r = cv.getBoundingClientRect(), t = clamp((vh * .95 - r.top) / (vh * .75));
      if (t !== lit) { lit = t; drawSeats(); const b = $('.seats .big'); b.textContent = Math.round(t * 1000).toLocaleString('en'); }
    }
  };
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener('resize', onScroll); onScroll();
})();
