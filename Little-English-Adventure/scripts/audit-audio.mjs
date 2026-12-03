// Technical inspection is deliberately separate from human listening approval.
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {audioCatalog,moduleFromTs} from './audio-catalog.mjs';
const run=promisify(execFile),hash=text=>createHash('sha256').update(text).digest('hex');
const catalog=await audioCatalog(),manifest=JSON.parse(await readFile('public/audio/manifest.json','utf8'));
const {balloonEpisode}=await moduleFromTs('../src/content/episodes/momo-balloon.ts');
const {lunchEpisode}=await moduleFromTs('../src/content/episodes/luna-lunch.ts');
const episodes=[balloonEpisode,lunchEpisode],usage=new Map();
const add=(text,speaker,category,context)=>{const key='@'+speaker+':'+text;const old=usage.get(key)??{text,speaker,category,contexts:[]};old.contexts.push(context);usage.set(key,old);};
for(const ep of episodes){for(const s of ep.scenes){for(const d of s.dialogueEvents)add(d.text,d.speaker,'dialogue',{storyId:ep.id,sceneId:s.id,action:d.action,dialogueId:d.id});const t=s.interactionEvents;if(t){add(t.promptAudio,t.type==='choice'?'leo':ep.primaryCharacter,'instruction',{storyId:ep.id,sceneId:s.id,interaction:t.id});for(const text of t.successFeedback)add(text,t.successSpeaker??ep.primaryCharacter,'feedback',{storyId:ep.id,sceneId:s.id});add(t.retryFeedback,ep.primaryCharacter,'feedback',{storyId:ep.id,sceneId:s.id});for(const c of t.choices??[])add(c.reply,ep.primaryCharacter,'branch',{storyId:ep.id,sceneId:s.id,choice:c.id});}}
 for(const text of Object.values(ep.objectAudio))add(text,ep.primaryCharacter,'object',{storyId:ep.id});for(const text of [ep.memoryChallenge.prompt,ep.memoryChallenge.nextPrompt,ep.memoryChallenge.success,ep.memoryChallenge.retry,ep.transferChallenge?.prompt,ep.transferChallenge?.success,ep.transferChallenge?.retry].filter(Boolean))add(text,ep.primaryCharacter,'recall',{storyId:ep.id,sceneId:ep.scenes.at(-1).id});add(ep.familyActivity.text,ep.primaryCharacter,'family',{storyId:ep.id});}
const seed='2026-11-30-mature-d1',pool=[...usage.entries()].map(([key,data])=>({key,...data,rank:hash(seed+'|'+key)})).sort((a,b)=>a.rank.localeCompare(b.rank));
const selected=[];const take=predicate=>{const entry=pool.find(r=>!selected.includes(r)&&predicate(r));if(entry)selected.push(entry);};
for(const speaker of ['momo','toto','luna','leo'])take(r=>r.speaker===speaker);
for(const category of ['dialogue','instruction','feedback','branch','object','recall','family'])take(r=>r.category===category);
while(selected.length<20)take(()=>true);
const physical=new Map();for(const row of catalog){const clip=manifest.clips[row.key]?.[row.accent];if(!clip||!/^\/audio\/generated\/[a-f0-9]+\.mp3$/.test(clip.url))throw Error('Missing or unsafe audio mapping: '+row.key);physical.set(clip.url,null);}
const urls=[...physical.keys()];let cursor=0,done=0;
await Promise.all(Array.from({length:3},async()=>{while(cursor<urls.length){const url=urls[cursor++];const {stdout}=await run('ffprobe',['-v','error','-show_entries','format=duration,size:stream=codec_name,sample_rate,channels','-of','json','public'+url],{windowsHide:true});const data=JSON.parse(stdout),duration=Number(data.format.duration);if(!Number.isFinite(duration)||duration<=0||data.streams[0]?.codec_name!=='mp3')throw Error('Invalid audio '+url);physical.set(url,{duration:Number(duration.toFixed(3)),bytes:Number(data.format.size),sampleRate:Number(data.streams[0].sample_rate),channels:data.streams[0].channels,sha256:hash(await readFile('public'+url))});if(++done%250===0)console.log('Probed',done,'/',urls.length);}}));
const ledger=catalog.map(row=>{const clip=manifest.clips[row.key][row.accent];return {audioId:'speech_'+hash(row.accent+'|'+row.key).slice(0,24),text:row.text,accent:row.accent,character:row.speaker,audioFile:clip.url,...physical.get(clip.url),source:clip.source,kind:clip.kind,license:clip.license,licenseStatus:'Apache-2.0 notice and model attribution included; generated original script',reviewStatus:'pending-human-listening',episodes:row.episodes,contexts:usage.get(row.key)?.contexts??[]};});
const packet={schemaVersion:1,seed,reviewId:'',status:'pending-human-listening',instructions:['核对美音 / 英音与清楚、自然的发音','检查停顿、句尾截断、音量异常和人物音色一致性','到对应场景实际播放，核对画面动作；仅听音频不能核验同步','用耳机和普通扬声器各检查，合成语音不是可靠口语评分依据'],samples:[]};
for(const item of selected){const clips={};for(const accent of ['en-US','en-GB']){const row=ledger.find(r=>r.text===item.text&&r.character===item.speaker&&r.accent===accent);if(!row)throw Error('Missing review clip');const {stderr}=await run('ffmpeg',['-hide_banner','-nostats','-i','public'+row.audioFile,'-af','volumedetect','-f','null','-'],{windowsHide:true});const number=key=>Number(new RegExp(key+': (-?[0-9.]+) dB').exec(stderr)?.[1]);const meanDb=number('mean_volume'),peakDb=number('max_volume');const flags=[];if(!Number.isFinite(meanDb)||meanDb< -40)flags.push('quiet-or-unmeasured');if(peakDb>= -.2)flags.push('peak-near-zero-review');if(row.duration<.2||row.duration>25)flags.push('duration-review');clips[accent]={...row,technical:{meanDb,peakDb,flags},reviewStatus:'pending-human-listening'};}packet.samples.push({text:item.text,speaker:item.speaker,category:item.category,contexts:item.contexts,clips});}
packet.reviewId=hash(JSON.stringify(packet.samples)).slice(0,20);
await mkdir('docs/audio',{recursive:true});await mkdir('public/quality',{recursive:true});
await writeFile('docs/audio/asset-ledger.json',JSON.stringify({schemaVersion:1,generatedAt:new Date().toISOString(),reviewStatus:'pending-human-listening',assets:ledger},null,2));
await writeFile('public/quality/audio-review.json',JSON.stringify(packet,null,2));
const report={mappings:ledger.length,files:physical.size,samples:packet.samples.length,clips:packet.samples.length*2,reviewId:packet.reviewId,flaggedSamples:packet.samples.flatMap(s=>Object.entries(s.clips).filter(([,c])=>c.technical.flags.length).map(([accent,c])=>({text:s.text,accent,flags:c.technical.flags}))),humanReview:'NOT PERFORMED'};
await writeFile('docs/audio/technical-audit.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report,null,2));
