/* GET  /api/events | announcements | videos   open to everyone: the list the site shows
   GET  /api/videos?edit=1                     editors only: the list with its version
   PUT  /api/events ...                        editors only: replaces the list */
import { getStore } from '@netlify/blobs';
import { getUser, verifyRequestOrigin } from '@netlify/identity';
import { TYPES, read, save } from '../lib/content.mjs';
import events from '../../site/data/events.json' with { type: 'json' };
import announcements from '../../site/data/announcements.json' with { type: 'json' };
import videos from '../../site/data/videos.json' with { type: 'json' };

const SEED = { events, announcements, videos };
const json = (body, status = 200, cache = 'no-store') => Response.json(body, { status, headers: { 'Cache-Control': 'no-store', 'Netlify-CDN-Cache-Control': cache, 'Netlify-Vary': 'query=edit' } });

export default async (req, context) => {
  const type = context.params.type;
  if (!TYPES.includes(type)) return json({ error: 'Not found' }, 404);
  const store = getStore('chapel');
  const edit = req.method === 'PUT' || new URL(req.url).searchParams.has('edit');
  try {
    if (!edit) return json((await read(store, type, SEED[type])).items, 200, 'public, s-maxage=60, stale-while-revalidate=300');
    const user = await getUser();                                  // checked with Netlify Identity, not only decoded
    if (!user) return json({ error: 'Please sign in again.' }, 401);
    if (!user.roles?.includes('editor')) return json({ error: 'This account is not an editor yet. Ask the website owner to give it the "editor" role.' }, 403);
    if (req.method === 'PUT') {
      verifyRequestOrigin(req);
      const raw = await req.text();
      if (raw.length > 300000) return json({ error: 'The list is too long.' }, 413);
      let body; try { body = JSON.parse(raw); } catch { return json({ error: 'The list could not be read.' }, 400); }
      return json(await save(store, type, body, SEED[type], user.email));
    }
    const { items, etag } = await read(store, type, SEED[type]);
    return json({ items, etag });
  } catch (e) {
    if (e.status >= 400 && e.status < 500) return json({ error: e.message }, e.status);
    console.error(e);
    return json({ error: 'Something went wrong. Please try again.' }, 500);
  }
};
export const config = { path: '/api/:type', method: ['GET', 'PUT'] };
