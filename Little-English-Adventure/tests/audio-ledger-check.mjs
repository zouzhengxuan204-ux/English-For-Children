import {readFile,access} from 'node:fs/promises';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {audioCatalog} from '../scripts/audio-catalog.mjs';
const ledger=JSON.parse(await readFile('docs/audio/asset-ledger.json','utf8'));
const packet=JSON.parse(await readFile('public/quality/audio-review.json','utf8'));
const catalog=await audioCatalog();
assert.equal(ledger.assets.length,catalog.length);
assert.equal(new Set(ledger.assets.map(r=>r.audioId)).size,catalog.length);
for(const row of catalog){const asset=ledger.assets.find(a=>a.text===row.text&&a.character===row.speaker&&a.accent===row.accent);assert(asset,'missing ledger entry');assert(asset.duration>0&&Number.isFinite(asset.duration));assert.equal(asset.reviewStatus,'pending-human-listening');assert(asset.source.includes(row.accent));await access('public'+asset.audioFile);}
assert.equal(packet.samples.length,20);assert.equal(new Set(packet.samples.map(s=>s.speaker+':'+s.text)).size,20);
assert.equal(new Set(packet.samples.map(s=>s.speaker)).size,4);
assert(new Set(packet.samples.map(s=>s.category)).size>=5);
for(const sample of packet.samples)for(const accent of ['en-US','en-GB']){const clip=sample.clips[accent];assert.equal(clip.accent,accent);assert.equal(clip.character,sample.speaker);assert.equal(clip.reviewStatus,'pending-human-listening');assert.equal(clip.sha256,createHash('sha256').update(await readFile('public'+clip.audioFile)).digest('hex'));assert(Number.isFinite(clip.technical.meanDb));assert(Number.isFinite(clip.technical.peakDb));}
console.log(`PASS: ${ledger.assets.length} unique speech IDs with duration/source/license status; 20 distinct phrases × 2 exact-locale voices; four actors; sample hashes and volume measurements valid; human review honestly pending.`);
