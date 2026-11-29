/* Run:  npm test */
import test from 'node:test';
import assert from 'node:assert/strict';
import { clean, read, save } from '../netlify/lib/content.mjs';
import { parseTitle, merge } from '../netlify/lib/sermons.mjs';

const memory = () => {
  const m = new Map(); let n = 0;
  return {
    async getWithMetadata(k) { return m.has(k) ? structuredClone(m.get(k)) : null; },
    async setJSON(k, data, o) {
      const cur = m.get(k);
      if (o.onlyIfNew ? cur : cur?.etag !== o.onlyIfMatch) return { modified: false };
      const etag = 'e' + ++n; m.set(k, { data, etag }); return { modified: true, etag };
    }
  };
};
const ev = { title: 'Carols', date: '2026-12-20', time: '17:00', place: 'Nkoyoyo Hall' };
const v = id => ({ id, title: 'T ' + id, speaker: '', category: 'Christmas', date: '2026-11-01' });

test('events are sorted and trimmed', () => assert.deepEqual(clean('events', [ev, { title: ' A ', date: '2026-12-01', time: 'x', junk: 1 }]), [{ title: 'A', date: '2026-12-01', time: '', place: '' }, ev]));
test('bad input is refused', () => {
  assert.throws(() => clean('events', [{ title: 'x', date: '2026-02-31' }]), /date/);
  assert.throws(() => clean('events', [{ date: '2026-02-01' }]), /name/);
  assert.throws(() => clean('announcements', [{ title: 'x', link: 'javascript:alert(1)' }]), /https/);
  assert.throws(() => clean('videos', [v('short')]), /YouTube/);
  assert.throws(() => clean('videos', [v('aaaaaaaaaaa'), v('aaaaaaaaaaa')]), /already/);
  assert.throws(() => clean('events', 'x'), /read/);
});
test('the shipped list shows until the first save, then the saved list', async () => {
  const s = memory();
  assert.deepEqual((await read(s, 'events', [ev])).items, [ev]);
  assert.ok((await save(s, 'events', { items: [], etag: '' }, [ev], 'a@b')).etag);
  assert.deepEqual((await read(s, 'events', [ev])).items, []);
});
test('an out-of-date save is refused', async () => {
  const s = memory(); await save(s, 'events', { items: [ev], etag: '' }, [], 'a');
  await assert.rejects(save(s, 'events', { items: [], etag: '' }, [], 'b'), e => e.status === 409);
});
test('a removed video stays off, and can be added back', async () => {
  const s = memory(), a = v('aaaaaaaaaaa'), b = v('bbbbbbbbbbb');
  const r = await save(s, 'videos', { items: [a], etag: '' }, [a, b], 'x');
  let d = await read(s, 'videos', []);
  assert.deepEqual(d.hidden, [b.id]);
  assert.equal(merge(d.items, [b], d.hidden).length, 1);
  await save(s, 'videos', { items: [a, b], etag: r.etag }, [], 'x');
  d = await read(s, 'videos', []);
  assert.deepEqual(d.hidden, []);
});
test('video titles are tidied', () => assert.deepEqual(parseTitle('Community Worship | Do Not Fear | Rev. Caroline Adul'), { title: 'Do Not Fear', speaker: 'Rev. Caroline Adul', category: 'Community Worship' }));
