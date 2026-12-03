import {readFile,stat,writeFile,mkdir} from 'node:fs/promises';
import {spawnSync} from 'node:child_process';
import assert from 'node:assert/strict';
import {audioCatalog} from './audio-catalog.mjs';
const manifest=JSON.parse(await readFile('public/audio/manifest.json','utf8'));
const rows=await audioCatalog(),files=new Set();let bytes=0;
for(const row of rows){const clip=manifest.clips[row.key]?.[row.accent];assert(clip,`Missing ${row.accent}: ${row.key}`);assert(clip.url.startsWith('/audio/generated/')&&clip.url.endsWith('.mp3'));assert(clip.source.includes(row.accent));const file='public'+clip.url;if(files.has(file))continue;files.add(file);const info=await stat(file);assert(info.size>500,`Empty ${file}`);bytes+=info.size;const data=await readFile(file);assert(data.subarray(0,3).toString()==='ID3'||data[0]===255,`Invalid MP3 header ${file}`);}
console.log(`PASS: ${rows.length} required accent/phrase mappings; ${files.size} MP3 files; ${(bytes/1048576).toFixed(2)} MiB; no missing curriculum speech.`);
if(process.argv.includes('--decode')){
 await mkdir('work/audio-render',{recursive:true});
 // Paths come solely from the generated manifest and are fixed hexadecimal basenames.
 const list=[...files].map(f=>`file '../../${f}'`).join('\n');await writeFile('work/audio-render/decode-list.txt',list);
 const result=spawnSync('ffmpeg',['-hide_banner','-loglevel','error','-f','concat','-safe','0','-i','work/audio-render/decode-list.txt','-f','null','-'],{encoding:'utf8',windowsHide:true});
 assert.equal(result.status,0,result.stderr||'MP3 decode failure');console.log('PASS: every generated MP3 decoded successfully with FFmpeg.');
}
