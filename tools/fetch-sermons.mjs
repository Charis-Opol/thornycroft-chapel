/* Refreshes the copy of the video list that ships with the site, site/data/videos.json.
   The live site refreshes itself every three hours (netlify/functions/sermons.mjs),
   so this is only needed now and then.   Run:  node tools/fetch-sermons.mjs */
import fs from 'node:fs';
import { readFeeds, merge } from '../netlify/lib/sermons.mjs';

const FILE = new URL('../site/data/videos.json', import.meta.url);
const before = fs.readFileSync(FILE, 'utf8'), current = JSON.parse(before);
const next = merge(current, await readFeeds());
const text = '[\n' + next.map(v => '  ' + JSON.stringify(v)).join(',\n') + '\n]\n';
if (text !== before) fs.writeFileSync(FILE, text);
const added = next.filter(v => !current.some(o => o.id === v.id));
console.log(added.map(v => `Added ${v.date} [${v.category}] ${v.title}`).join('\n') || 'Nothing new.');
