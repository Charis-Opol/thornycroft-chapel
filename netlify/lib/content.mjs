/* What the chapel may edit, and the rules every saved item must pass. */
export const TYPES = ['events', 'announcements', 'videos'];
const bad = m => { throw Object.assign(Error(m), { status: 422 }); };
const text = (v, max) => typeof v === 'string' ? v.replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, ' ').trim().slice(0, max) : '';
const date = v => /^\d{4}-\d\d-\d\d$/.test(v) && !isNaN(Date.parse(v)) && new Date(v).toISOString().slice(0, 10) === v ? v : '';
const time = v => /^([01]\d|2[0-3]):[0-5]\d$/.test(v) ? v : '';
const link = v => { try { const u = new URL(v); return u.protocol === 'https:' ? u.href.slice(0, 500) : ''; } catch { return ''; } };

const RULES = {
  events: i => ({ title: text(i.title, 120) || bad('Every event needs a name.'), date: date(i.date) || bad('Every event needs a date.'), time: time(i.time), place: text(i.place, 120) }),
  announcements: i => ({ title: text(i.title, 120) || bad('Every announcement needs a heading.'), text: text(i.text, 600), until: date(i.until), link: !i.link ? '' : link(i.link) || bad('A link must start with https://') }),
  videos: i => ({ id: /^[\w-]{11}$/.test(i.id) ? i.id : bad('That is not a YouTube link.'), title: text(i.title, 200) || bad('Every video needs a title.'), speaker: text(i.speaker, 120), category: text(i.category, 60) || 'Sunday messages', date: date(i.date) || bad('Every video needs a date.') })
};
const KEY = { events: e => e.date + e.time, videos: v => v.date };

export function clean(type, items) {
  if (!Array.isArray(items) || items.length > 500) bad('The list could not be read.');
  const out = items.map(i => RULES[type](i && typeof i === 'object' ? i : {}));
  if (type === 'videos' && new Set(out.map(v => v.id)).size !== out.length) bad('That video is already on the list.');
  const k = KEY[type], way = type === 'videos' ? -1 : 1;
  if (k) out.sort((a, b) => (k(a) < k(b) ? -1 : k(a) > k(b) ? 1 : 0) * way);
  return out;
}

export async function read(store, type, seed) {
  const r = await store.getWithMetadata(type, { type: 'json', consistency: 'strong' });
  return r ? { ...r.data, etag: r.etag } : { items: seed, hidden: [], etag: '' };
}

const stale = () => Object.assign(Error('Someone else saved a change first. The list has been reloaded, please try again.'), { status: 409 });

/* Writes only if nobody saved in between. An empty etag means nothing has been saved yet. */
export async function write(store, type, doc, etag) {
  const w = await store.setJSON(type, doc, etag ? { onlyIfMatch: etag } : { onlyIfNew: true });
  if (!w.modified) throw stale();
  return w.etag;
}

export async function save(store, type, body, seed, by) {
  const items = clean(type, body?.items), old = await read(store, type, seed);
  if ((body.etag || '') !== (old.etag || '')) throw stale();
  const doc = { items, by, at: new Date().toISOString() };
  /* A video taken off the list stays off, even though YouTube still has it */
  if (type === 'videos') doc.hidden = [...new Set([...(old.hidden || []), ...old.items.map(v => v.id)])].filter(id => !items.some(v => v.id === id)).slice(-1000);
  return { items, etag: await write(store, type, doc, old.etag) };
}
