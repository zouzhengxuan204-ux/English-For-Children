import type { Accent } from '../data/curriculum';
export interface AudioClip {url:string;source:string;kind:'human'|'tts'|'system-demo';license?:string}
export type AudioManifest={version:1;clips:Record<string,Partial<Record<Accent,AudioClip>>>};
export function chooseVoice(voices:SpeechSynthesisVoice[],accent:Accent){return voices.filter(v=>v.lang.replace('_','-').toLowerCase()===accent.toLowerCase()).sort((a,b)=>Number(b.localService)-Number(a.localService))[0];}
class AudioService {
 manifest:AudioManifest={version:1,clips:{}};
 private media:HTMLAudioElement|null=null;
 private resolve:((ok:boolean)=>void)|null=null;
 async init(){const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),8000);try{const response=await fetch('/audio/manifest.json',{signal:controller.signal});if(response.ok){const m=await response.json();if(m.version===1&&m.clips)this.manifest=m;}}catch{/* Optional assets: exact-locale system voices remain usable. */}finally{clearTimeout(timer);}}
 voices(){return typeof speechSynthesis==='undefined'?[]:speechSynthesis.getVoices();}
 source(accent:Accent,text?:string,speaker?:string){const clip=text?(this.manifest.clips[speaker?'@'+speaker+':'+text:text]?.[accent]??this.manifest.clips[text]?.[accent]):Object.values(this.manifest.clips).find(clips=>clips[accent])?.[accent];if(clip)return clip.source;const v=chooseVoice(this.voices(),accent);return v?`${v.localService?'设备语音':'系统在线语音'} · ${v.name} (${v.lang})`:'此设备暂未提供 '+accent+' 语音';}
 available(accent:Accent,text:string){return !!this.manifest.clips[text]?.[accent]||!!chooseVoice(this.voices(),accent);}
 stop(){this.media?.pause();this.media=null;if(typeof speechSynthesis!=='undefined')speechSynthesis.cancel();this.resolve?.(false);this.resolve=null;}
 async play(text:string,accent:Accent,slow=false,onStart?:()=>void,speaker?:string):Promise<boolean>{
  this.stop(); const clip=this.manifest.clips[speaker?'@'+speaker+':'+text:text]?.[accent]??this.manifest.clips[text]?.[accent];
  if(clip){try{const url=new URL(clip.url,location.origin);if(url.origin!==location.origin)throw new Error('Audio must be same-origin');
   return await new Promise<boolean>(resolve=>{const audio=new Audio(url.href);this.media=audio;audio.playbackRate=slow?0.78:1;audio.preservesPitch=true;const finish=(ok:boolean)=>{clearTimeout(watchdog);if(this.media===audio){this.media=null;this.resolve=null;}resolve(ok);};this.resolve=finish;audio.onplaying=()=>onStart?.();audio.onended=()=>finish(true);audio.onerror=()=>finish(false);const watchdog=setTimeout(()=>{audio.pause();finish(false);},45000);audio.play().catch(()=>finish(false));});
  }catch{return false;}}
  // Isolated phonemes must use reviewed recordings, never alphabet-name TTS.
  if(text.startsWith('phoneme:'))return false;
  const voice=chooseVoice(this.voices(),accent);if(!voice)return false;
  return new Promise(resolve=>{const utterance=new SpeechSynthesisUtterance(text);utterance.voice=voice;utterance.lang=accent;utterance.rate=slow?0.68:0.9;const timeout=setTimeout(()=>{speechSynthesis.cancel();finish(false);},45000);const finish=(ok:boolean)=>{clearTimeout(timeout);if(this.resolve===finish)this.resolve=null;resolve(ok);};this.resolve=finish;utterance.onstart=()=>onStart?.();utterance.onend=()=>finish(true);utterance.onerror=()=>finish(false);speechSynthesis.speak(utterance);});
 }
 effect(enabled:boolean){if(!enabled)return;try{const context=new AudioContext();const o=context.createOscillator(),g=context.createGain();o.connect(g);g.connect(context.destination);o.type='sine';o.frequency.setValueAtTime(660,context.currentTime);o.frequency.setValueAtTime(880,context.currentTime+.1);g.gain.setValueAtTime(.05,context.currentTime);g.gain.exponentialRampToValueAtTime(.001,context.currentTime+.28);o.start();o.stop(context.currentTime+.3);o.onended=()=>void context.close();}catch{/* Effects are optional. */}}
}
export const audioService=new AudioService();
