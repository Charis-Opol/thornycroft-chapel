/* Every three hours: adds new YouTube videos to the live list. It never changes an entry already there. */
import { getStore } from '@netlify/blobs';
import { read, write, clean } from '../lib/content.mjs';
import { readFeeds, merge } from '../lib/sermons.mjs';
import seed from '../../site/data/videos.json' with { type: 'json' };

export default async () => {
  const store = getStore('chapel'), found = await readFeeds();
  const old = await read(store, 'videos', seed), items = clean('videos', merge(old.items, found, old.hidden));
  const added = items.filter(v => !old.items.some(o => o.id === v.id));
  if (!added.length) return;
  await write(store, 'videos', { items, hidden: old.hidden || [], by: 'youtube', at: new Date().toISOString() }, old.etag);
  console.log('Added', added.map(v => v.title).join('; '));
};
export const config = { schedule: '15 */3 * * *' };
