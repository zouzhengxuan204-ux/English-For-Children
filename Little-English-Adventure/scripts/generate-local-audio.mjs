// Offline CPU synthesis. The model/toolchain stays in ignored work/, never in the app bundle.
import {mkdir,readFile,writeFile,rename,copyFile,stat} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {createRequire} from 'node:module';
import {pathToFileURL,fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import path from 'node:path';
import {audioCatalog} from './audio-catalog.mjs';
const root=fileURLToPath(new URL('../',import.meta.url));
process.chdir(root);
const requireTools=createRequire(path.join(root,'work/audio-tools/package.json'));
const {KokoroTTS}=await import(pathToFileURL(requireTools.resolve('kokoro-js')));
const transformers=await import(pathToFileURL(requireTools.resolve('@huggingface/transformers')));
const {env,StyleTextToSpeech2Model,AutoTokenizer}=transformers.env?transformers:transformers.default;
env.cacheDir=path.join(root,'work/audio-model-cache');
const flags=process.argv.slice(2),isSample=flags.includes('--sample'),filesOnly=flags.includes('--files-only');
const accentFilter=flags.includes('--accent')?flags[flags.indexOf('--accent')+1]:null;
if(accentFilter&&!['en-US','en-GB'].includes(accentFilter))throw Error('Invalid accent');
const voices={
 'en-US':{narrator:'af_heart',momo:'af_heart',leo:'am_puck',luna:'af_bella',toto:'am_michael'},
 'en-GB':{narrator:'bf_emma',momo:'bf_emma',leo:'bm_george',luna:'bf_isabella',toto:'bm_fable'}
};
const modelId='onnx-community/Kokoro-82M-v1.0-ONNX';
console.log('Loading Kokoro 82M q8 on CPU; model cache stays on this computer.');
const seen=new Set();
const progress_callback=p=>{const pct=Math.floor((p.progress??0)/20)*20;const key=p.file+':'+pct;if((p.status==='progress'||p.status==='done')&&!seen.has(key)){seen.add(key);console.log('Model',p.file,p.status==='done'?'ready':pct+'%');}};
const [model,tokenizer]=await Promise.all([StyleTextToSpeech2Model.from_pretrained(modelId,{dtype:'q8',device:'cpu',progress_callback,session_options:{intraOpNumThreads:2,interOpNumThreads:1}}),AutoTokenizer.from_pretrained(modelId,{progress_callback})]);
const tts=new KokoroTTS(model,tokenizer);
let rows=isSample?[
 {text:'Today is a sunny day! Look! A red apple!',accent:'en-US',speaker:'momo',key:'sample-us'},
 {text:'Today is a sunny day! Look! A red apple!',accent:'en-GB',speaker:'momo',key:'sample-uk'}
]:(await audioCatalog());
if(accentFilter)rows=rows.filter(r=>r.accent===accentFilter);
if(flags.includes('--reverse'))rows.reverse();
await mkdir('public/audio/generated',{recursive:true});await mkdir('work/audio-render',{recursive:true});
const manifest=JSON.parse(await readFile('public/audio/manifest.json','utf8'));
const report=[];const started=Date.now();
for(const [index,row]of rows.entries()){
 const voice=voices[row.accent][row.speaker];
 if(!voice||tts.voices[voice]?.language.toLowerCase()!==row.accent.toLowerCase())throw Error('Voice locale mismatch');
 const filename=createHash('sha256').update('kokoro-v1-q8|'+row.accent+'|'+voice+'|'+row.text).digest('hex').slice(0,24)+'.mp3';
 const output=isSample?'work/audio-render/'+row.key+'.mp3':'public/audio/generated/'+filename;
 const existing=manifest.clips[row.key]?.[row.accent];
 if(!isSample&&existing?.url==='/audio/generated/'+filename){try{if((await stat(output)).size>500)continue;}catch{/* Missing files are synthesized below. */}}
 let reused=false;try{reused=(await stat(output)).size>500;}catch{/* Missing files are synthesized below. */}
 if(!reused||isSample){
  const text=/[.!?]$/.test(row.text)?row.text:row.text+'.';
  const audio=await tts.generate(text,{voice,speed:0.9});
  const wav=path.join(root,`work/audio-render/current-${process.pid}.wav`);await audio.save(wav);
  const result=spawnSync('ffmpeg',['-hide_banner','-loglevel','error','-y','-i',wav,'-af','apad=pad_dur=0.12','-codec:a','libmp3lame','-b:a','64k','-ar','24000',output],{encoding:'utf8',windowsHide:true});
  if(result.status!==0)throw Error('FFmpeg failed: '+(result.stderr||result.error));
 }
 const size=(await stat(output)).size;if(size<500)throw Error('Empty audio: '+row.key);
 report.push({key:row.key,accent:row.accent,voice,bytes:size,url:output});
 if(!isSample&&!filesOnly){manifest.clips[row.key]??={};manifest.clips[row.key][row.accent]={url:'/audio/generated/'+filename,kind:'tts',source:'Kokoro 合成语音 · '+voice+' · '+row.accent,license:'Kokoro-82M v1.0 / Apache-2.0; original project script. See /audio/NOTICE.txt.'};await writeFile('public/audio/manifest.tmp.json',JSON.stringify(manifest,null,2));await rename('public/audio/manifest.tmp.json','public/audio/manifest.json');}
 if(isSample||(index+1)%10===0||index===rows.length-1)console.log(`${index+1}/${rows.length} · ${row.accent} ${voice} · ${Math.round((Date.now()-started)/1000)}s`);
}
await writeFile(`work/audio-render/report-${process.pid}.json`,JSON.stringify(report,null,2));
await copyFile(path.join(root,'work/audio-tools/node_modules/kokoro-js/LICENSE'),'public/audio/KOKORO-LICENSE.txt');
console.log(isSample?'Both accent samples generated.':'All curriculum speech generated.');
await tts.model.dispose();
