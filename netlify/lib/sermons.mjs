/* Reads the chapel's YouTube feeds. Shared by tools/fetch-sermons.mjs and netlify/functions/sermons.mjs.
   No packages and no API key. An entry already on the list is never changed, so a title or
   category corrected by hand stays corrected. */
const CHANNELS = [
  'UC-LTVJFUIheyrcAR0iHP_Gg',   // youtube.com/ThornyCroftChapel (TCKstream)
  'UCztUVUyfuGO0J4HIwaXw2VQ'    // youtube.com/@TCKchapel
];
const MAX = 60;

const CATEGORIES = [             // first match wins
  [/\b(children|teens?)\b/i, "Children's Sunday", /chri?stmas|\bcarols?\b/i],
  [/chri?stmas|\bcarols?\b|production/i, 'Christmas'],
  [/worship night/i, 'Worship nights'],
  [/\bmissions?\b/i, 'Missions'],
  [/community worship/i, 'Community Worship'],
  [/sanctuary|construction|groundbreaking/i, 'New sanctuary'],
  [/commissioning|induction|thanksgiving|confirmation/i, 'Special services']
];
const unescapeXml = s => s.replace(/&(amp|lt|gt|quot|apos|#39);/g, (_, e) => ({ amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", '#39': "'" }[e]));
const isSpeaker = s => /\b(rev|canon|prof|dr|rt|mr|mrs|ms|bishop|eng|ssp|capt)\b\.?/i.test(s);

export function parseTitle(raw) {
  const parts = raw.replace(/\s+/g, ' ').split('|').map(s => s.trim()).filter(Boolean);
  let speaker = '';
  if (parts.length > 1 && isSpeaker(parts.at(-1))) speaker = parts.pop();
  const rest = parts.join(' | ');                              // names must not decide the category
  const category = (CATEGORIES.find(([yes, , not]) => yes.test(rest) && !(not && not.test(rest))) || [, 'Sunday messages'])[1];
  if (parts.length > 1 && /^(sunday (service|live)|community worship|mission week|thornycroft chapel live)/i.test(parts[0])) parts.shift();
  let title = parts.join(': ');
  if (title === title.toUpperCase()) title = title.toLowerCase().replace(/(^|[\s:])\p{L}/gu, c => c.toUpperCase());
  return { title, speaker, category };
}

export function parseFeed(xml) {
  return xml.split('<entry>').slice(1).map(e => {
    const id = /<yt:videoId>([\w-]{11})<\/yt:videoId>/.exec(e)?.[1];
    const raw = unescapeXml(/<title>([^<]*)<\/title>/.exec(e)?.[1] || '');
    const at = Date.parse(/<published>([^<]+)<\/published>/.exec(e)?.[1]);
    if (!id || !raw || !at || /^\S* ?(chapel)?\S* ?live ?stream$/i.test(raw.trim())) return null;   // untitled streams
    return { id, ...parseTitle(raw), date: new Date(at + 3 * 36e5).toISOString().slice(0, 10) };   // Kampala date
  }).filter(Boolean);
}

/* The 1st and 2nd services often carry the same sermon: keep one per title per week. */
const key = v => v.title.toLowerCase().replace(/[^a-z0-9]/g, '');
const near = (a, b) => Math.abs(Date.parse(a) - Date.parse(b)) < 6 * 864e5;

export function merge(current, found, hidden = []) {
  const out = [...current];
  for (const v of found) {
    if (hidden.includes(v.id) || out.some(o => o.id === v.id || (key(o) === key(v) && near(o.date, v.date)))) continue;
    out.push(v);
  }
  return out.sort((a, b) => a.date < b.date ? 1 : a.date > b.date ? -1 : 0)
    .filter((v, i) => i < MAX || !/^(Sunday messages|Community Worship)$/.test(v.category));   // special videos never age out
}

/* YouTube answers 401 or 403 when the owner has turned off playing on other websites. */
async function canEmbed(id) {
  try {
    const r = await fetch('https://www.youtube.com/oembed?format=json&url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3D' + id, { signal: AbortSignal.timeout(8000) });
    return r.status !== 401 && r.status !== 403;
  } catch { return true; }                                     // no answer: keep the video
}

export async function readFeeds() {
  const found = []; let failed = 0;
  await Promise.all(CHANNELS.map(async c => {
    try {
      const r = await fetch('https://www.youtube.com/feeds/videos.xml?channel_id=' + c, { signal: AbortSignal.timeout(12000) });
      if (!r.ok) throw Error('HTTP ' + r.status);
      found.push(...parseFeed(await r.text()));
    } catch (e) { failed++; console.warn(`Skipped ${c}: ${e.message}`); }
  }));
  if (failed === CHANNELS.length) throw Error('No feed could be read.');
  const open = await Promise.all(found.map(v => canEmbed(v.id)));
  return found.filter((_, i) => open[i]);
}
