/* The admin page. `npm run build` bundles this file to site/admin/admin.js */
import { login, logout, getUser, handleAuthCallback, acceptInvite, updateUser, requestPasswordRecovery } from '@netlify/identity';

const $ = (s, r = document) => r.querySelector(s);
const app = $('#app'), who = $('.who');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const MN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const day = d => { if (!d) return ''; const [y, m, a] = d.split('-'); return `${+a} ${MN[m - 1]} ${y}`; };
const clock = t => { if (!t) return ''; const [h, m] = t.split(':'); return `${h % 12 || 12}:${m} ${h < 12 ? 'am' : 'pm'}`; };
const today = () => new Date(Date.now() + 3 * 36e5).toISOString().slice(0, 10);       // Kampala date
let timer;
const toast = (m, bad) => { const t = $('#toast'); t.textContent = m; t.className = 'on' + (bad ? ' bad' : ''); clearTimeout(timer); timer = setTimeout(() => t.className = '', bad ? 7000 : 3500); };

/* ---------- Signing in ---------- */
const gate = (title, intro, fields, button, extra, submit) => {
  who.hidden = true;
  app.innerHTML = `<section class="card gate"><h1>${title}</h1><p style="margin-top:14px">${intro}</p><form>${fields}<p class="err" role="alert" hidden></p><div class="acts"><button class="btn">${button}</button>${extra}</div></form></section>`;
  const f = $('form'), err = $('.err');
  f.onsubmit = async e => {
    e.preventDefault(); err.hidden = true; $('.btn', f).disabled = true;
    try { await submit(Object.fromEntries(new FormData(f))); } catch (x) { err.textContent = plain(x); err.hidden = false; }
    if (f.isConnected) $('.btn', f).disabled = false;
  };
  $('input', f)?.focus();
};
const plain = e => {
  const m = String(e?.message || e);
  if (/no user found|invalid|not found.*password|grant/i.test(m)) return 'The email or password is not right, or the link has expired.';
  if (/not confirmed/i.test(m)) return 'Open the invitation email first and set your password.';
  if (/fetch|network|identity/i.test(m)) return 'Signing in is not available here. Open the admin page on the published website.';
  return m;
};
const EMAIL = '<label>Email<input name="email" type="email" autocomplete="username" required></label>';
const PASS = (auto, l = 'Password') => `<label>${l}<input name="password" type="password" autocomplete="${auto}" required minlength="${auto === 'new-password' ? 10 : 1}"></label>`;
const signIn = () => {
  gate('Chapel admin', 'Sign in to change events, announcements and videos.', EMAIL + PASS('current-password'), 'Sign in', '<button class="lk" type="button" id="forgot">Forgot password</button>', async v => { await login(v.email, v.password); await start(); });
  $('#forgot').onclick = forgot;
};
const forgot = () => {
  gate('Reset password', 'We will email you a link to choose a new password.', EMAIL, 'Send the link', '<button class="lk" type="button" id="back">Back</button>', async v => { await requestPasswordRecovery(v.email); signIn(); toast('If that account exists, the link has been sent.'); });
  $('#back').onclick = signIn;
};
const choose = (title, done) => gate(title, 'Choose a password of at least 10 characters.', PASS('new-password', 'New password'), 'Save password', '', async v => { await done(v.password); await start(); toast('Your password is saved.'); });

/* ---------- The three lists ---------- */
const ytId = s => { const t = String(s).trim(); return /^[\w-]{11}$/.test(t) ? t : /(?:youtu\.be\/|[?&]v=|\/(?:live|shorts|embed)\/)([\w-]{11})(?![\w-])/.exec(t)?.[1] || ''; };
const CATS = ['Sunday messages', 'Community Worship', "Children's Sunday", 'Christmas', 'Worship nights', 'Missions', 'New sanctuary', 'Special services'];
const field = (n, label, type, v, o = '') => `<label>${label}<input name="${n}" type="${type}" value="${esc(v)}" ${o}></label>`;
const LISTS = {
  events: {
    name: 'Events', one: 'event', add: 'Add an event', note: 'Weekly services appear on the site by themselves. Past events disappear from the site.',
    row: i => [i.title, [day(i.date), clock(i.time), i.place].filter(Boolean).join(', ')], past: i => i.date < today(),
    form: i => field('title', 'Event name', 'text', i.title, 'required maxlength="120"') + `<div class="two">${field('date', 'Date', 'date', i.date, 'required')}${field('time', 'Start time <small>(optional)</small>', 'time', i.time)}</div>` + field('place', 'Place <small>(optional)</small>', 'text', i.place, 'maxlength="120"')
  },
  announcements: {
    name: 'Announcements', one: 'announcement', add: 'Add an announcement', note: 'Announcements show near the top of the home page until the date you choose.',
    row: i => [i.title, [i.text, i.until ? `Shows until ${day(i.until)}` : 'Shows until you delete it'].filter(Boolean).join(' · ')], past: i => i.until && i.until < today(),
    form: i => field('title', 'Heading', 'text', i.title, 'required maxlength="120"') + `<label>Message <small>(optional)</small><textarea name="text" rows="4" maxlength="600">${esc(i.text)}</textarea></label>` + field('until', 'Last day to show it <small>(optional)</small>', 'date', i.until) + field('link', 'Link for more information <small>(optional)</small>', 'url', i.link, 'placeholder="https://"')
  },
  videos: {
    name: 'Videos', one: 'video', add: 'Add a video', note: 'New videos from the chapel YouTube channels are added every three hours. A video you delete here stays off the site.',
    row: i => [i.title, [i.speaker, i.category, day(i.date)].filter(Boolean).join(', ')], pic: i => `https://i.ytimg.com/vi/${esc(i.id)}/mqdefault.jpg`, past: () => false,
    form: i => field('id', 'YouTube link', 'text', i.id ? `https://youtu.be/${i.id}` : '', 'required') + field('title', 'Title', 'text', i.title, 'required maxlength="200"') + field('speaker', 'Speaker <small>(optional)</small>', 'text', i.speaker, 'maxlength="120"') + `<div class="two"><label>Group<select name="category">${[...new Set([...CATS, i.category].filter(Boolean))].map(c => `<option${c === (i.category || CATS[0]) ? ' selected' : ''}>${esc(c)}</option>`).join('')}</select></label>${field('date', 'Date', 'date', i.date || today(), 'required')}</div>`,
    fix: v => { const id = ytId(v.id); if (!id) throw Error('Paste a YouTube link, for example https://youtu.be/abc123def45'); return { ...v, id }; }
  }
};
const data = {};
let tab = 'events';
const api = async (type, opt) => {
  const r = await fetch(`/api/${type}?edit=1`, { credentials: 'same-origin', ...opt });
  const body = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(Error(body.error || 'The website could not be reached.'), { status: r.status });
  return body;
};
const load = async t => { data[t] = await api(t); };
const put = async (t, items) => {
  try { data[t] = await api(t, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items, etag: data[t].etag }) }); }
  catch (e) {
    if (e.status === 401) { signIn(); toast(e.message, true); return false; }
    if (e.status === 409) { await load(t); list(); toast(e.message, true); return false; }
    throw e;
  }
  return true;
};

function shell() {
  app.innerHTML = `<h1>Chapel admin</h1><div class="tabs" role="tablist">${Object.entries(LISTS).map(([k, l]) => `<button type="button" role="tab" data-t="${k}" aria-selected="${k === tab}">${l.name}</button>`).join('')}</div><section class="card ed" id="pane"></section>`;
  $('.tabs').onclick = async e => {
    const b = e.target.closest('button'); if (!b) return;
    tab = b.dataset.t; document.querySelectorAll('.tabs button').forEach(x => x.setAttribute('aria-selected', x === b));
    $('#pane').innerHTML = '<p>Loading.</p>';
    try { await load(tab); list(); } catch (x) { $('#pane').innerHTML = `<p class="err">${esc(x.message)}</p>`; }
  };
}
function list() {
  const L = LISTS[tab], items = data[tab].items;
  $('#pane').innerHTML = `<div class="bar"><h2>${L.name}</h2><button class="btn" type="button" id="add">${L.add}</button></div><p style="margin-top:12px">${L.note}</p>` +
    (items.length ? `<ul class="list">${items.map((i, n) => { const [a, b] = L.row(i); return `<li class="${L.past(i) ? 'past' : ''}">${L.pic ? `<img src="${L.pic(i)}" alt="" loading="lazy">` : ''}<div><b>${esc(a)}</b><span>${esc(b)}${L.past(i) ? ' · Finished' : ''}</span></div><div class="act"><button class="lk" type="button" data-e="${n}" aria-label="Edit ${esc(a)}">Edit</button><button class="lk del" type="button" data-d="${n}" aria-label="Delete ${esc(a)}">Delete</button></div></li>`; }).join('')}</ul>` : `<p style="margin-top:22px">Nothing here yet.</p>`);
  $('#add').onclick = () => edit(-1);
  $('#pane').onclick = async e => {
    const b = e.target.closest('[data-e],[data-d]'); if (!b) return;
    if (b.dataset.e) return edit(+b.dataset.e);
    const n = +b.dataset.d;
    if (!confirm(`Delete “${items[n].title}” from the website?`)) return;
    b.disabled = true;
    try { if (await put(tab, items.filter((_, x) => x !== n))) { list(); toast('Deleted.'); } } catch (x) { b.disabled = false; toast(x.message, true); }
  };
}
function edit(n) {
  const L = LISTS[tab], items = data[tab].items, old = n < 0 ? {} : items[n];
  const p = $('#pane'); p.onclick = null;
  p.innerHTML = `<h2>${n < 0 ? L.add : `Edit this ${L.one}`}</h2><form>${L.form(old)}<p class="err" role="alert" hidden></p><div class="acts"><button class="btn">Save</button><button class="lk" type="button" id="cancel">Cancel</button></div></form>`;
  const f = $('form', p), err = $('.err', p);
  $('#cancel').onclick = list; $('input', f).focus();
  f.onsubmit = async e => {
    e.preventDefault(); err.hidden = true; $('.btn', f).disabled = true;
    try {
      let v = Object.fromEntries(new FormData(f)); if (L.fix) v = L.fix(v);
      const next = n < 0 ? [v, ...items] : items.map((x, k) => k === n ? { ...x, ...v } : x);
      if (await put(tab, next)) { list(); toast('Saved. It will be on the website in about a minute.'); }
    } catch (x) { err.textContent = x.message; err.hidden = false; }
    if (f.isConnected) $('.btn', f).disabled = false;
  };
}

/* ---------- Start ---------- */
async function start() {
  const u = await getUser();
  if (!u) return signIn();
  who.hidden = false; $('span', who).textContent = u.email;
  try { await load(tab); shell(); list(); }
  catch (e) {
    if (e.status === 401) return signIn();
    app.innerHTML = `<section class="card gate"><h1>Signed in</h1><p class="err" style="margin-top:16px">${esc(e.message)}</p></section>`;
  }
}
$('#out').onclick = async () => { await logout().catch(() => { }); signIn(); };
(async () => {
  try {
    const r = await handleAuthCallback();
    if (r?.type === 'invite') return choose('Welcome', p => acceptInvite(r.token, p));
    if (r?.type === 'recovery') return choose('New password', p => updateUser({ password: p }));
  } catch { signIn(); return toast('That link has expired. Ask for a new one.', true); }
  await start().catch(signIn);
})();
