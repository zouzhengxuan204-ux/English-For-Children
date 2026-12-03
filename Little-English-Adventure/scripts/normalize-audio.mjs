// Optional, measured headroom correction. Never changes accent, pitch, timing or review status.
import {readFile,writeFile,mkdir,rename} from 'node:fs/promises';
import {execFile} from 'node:child_process';import {promisify} from 'node:util';import {createHash} from 'node:crypto';
const run=promisify(execFile),hash=b=>createHash('sha256').update(b).digest('hex');
const packet=JSON.parse(await readFile('public/quality/audio-review.json','utf8'));const corrections=[];
const peakOf=async path=>{const {stdout}=await run('ffmpeg',['-v','error','-i',path,'-f','f32le','-acodec','pcm_f32le','-'],{encoding:'buffer',windowsHide:true,maxBuffer:8e6});let peak=0;for(let i=0;i<stdout.length;i+=4)peak=Math.max(peak,Math.abs(stdout.readFloatLE(i)));return peak;};
await mkdir('work/audio-originals',{recursive:true});
for(const sample of packet.samples)for(const clip of Object.values(sample.clips)){
 if(!clip.technical.flags.includes('peak-near-zero-review'))continue;
 if(!/^\/audio\/generated\/[a-f0-9]+\.mp3$/.test(clip.audioFile))throw Error('Unexpected output path');
 const path='public'+clip.audioFile,bytes=await readFile(path),before=await peakOf(path);if(before<=10**(-.5/20))continue;
 const inputHash=hash(bytes),backup='work/audio-originals/'+inputHash+'.mp3';await writeFile(backup,bytes);let gainDb=-3-20*Math.log10(before),after;
 for(let attempt=0;attempt<3;attempt++){
  await run('ffmpeg',['-v','error','-y','-i',backup,'-af',`volume=${gainDb}dB`,'-codec:a','libmp3lame','-b:a','64k','-ar','24000',path+'.tmp.mp3'],{windowsHide:true});
  after=await peakOf(path+'.tmp.mp3');if(after<10**(-1/20))break;gainDb-=1.5;
 }
 if(!(after<10**(-1/20)))throw Error('Could not establish safe headroom');
 await rename(path+'.tmp.mp3',path);corrections.push({audioId:clip.audioId,text:clip.text,accent:clip.accent,inputHash,outputHash:hash(await readFile(path)),gainDb,decodedPeakBefore:before,decodedPeakAfter:after,method:'measured linear attenuation and MP3 re-encode; no pitch, speed, or voice change',reviewStatus:'pending-human-listening'});
}
if(corrections.length){let prior=[];try{prior=JSON.parse(await readFile('docs/audio/headroom-corrections.json','utf8'));}catch{/* The first correction has no prior ledger. */}await writeFile('docs/audio/headroom-corrections.json',JSON.stringify([...prior,...corrections],null,2));}
console.log(JSON.stringify({corrected:corrections.length,corrections},null,2));
