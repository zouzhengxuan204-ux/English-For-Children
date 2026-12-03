import {useCallback,useEffect,useReducer,useRef,useState} from 'react';
import {balloonEpisode} from '../content/episodes/momo-balloon';
import {playerInitial,playerReducer,type AnimationAction,type PilotCharacter,type StoryEpisode,validateStory} from '../features/story-engine/model';
import {appendLearning,type LearningEvent} from '../features/learning/pilot';
import {allStoryEvents,getStoryLearning,updateStoryLearning} from '../features/learning/storyRecords';
import {recallActivity} from '../features/learning/recall';
import {StoryBoundary} from './StoryBoundary';
import {HawkerStage,HawkerPreview} from './HawkerArt';
import {audioService} from '../lib/audio';
import {useApp} from '../state';
import type {Accent} from '../data/curriculum';
import {ParkStage,ParkBackdrop,Balloon,Toto} from './ParkArt';
import {Character} from './StoryArt';
import {Icon} from './UI';

export function ShanghaiStory({onStart}:{onStart:()=>void}){
 const {progress}=useApp();const checkpoint=progress.pilot.checkpoint;
 return <section className="shanghai-story"><div className="park-preview"><ParkBackdrop/><div className="preview-momo"><Character id="momo"/></div><div className="preview-toto"><Toto/></div><div className="preview-balloon"><Balloon/></div><span className="park-preview-label">上海 · 家门口的小公园</span></div><div className="pilot-intro"><span className="section-kicker">EPISODE 01 · A LITTLE HELP, A BIG SMILE</span><h2>Momo’s Lost<br/>Red Balloon</h2><p className="pilot-subtitle">Momo 丢失的红色气球</p><p>一阵轻风吹来，Momo 的气球飞走了。<br/>和慢慢走的 Toto 一起，听一听，找一找。</p><div className="pilot-tags"><span>零基础友好</span><span>约 2–4 分钟</span><span>美音 / 英音</span></div><button className="button primary" onClick={onStart}><Icon name="play"/>{checkpoint.completed?'再和 Momo 玩一次':checkpoint.updatedAt?`从第 ${checkpoint.sceneIndex+1} 幕继续`:'走进公园，开始故事'}</button><small>7 幕原创动画 · 不用识字 · 可以随时休息</small></div></section>;
}

export function StoryPlayer({episode=balloonEpisode,onExit,pacingMs=800}:{episode?:StoryEpisode;onExit:()=>void;pacingMs?:number}){
 const errors=validateStory(episode);if(errors.length)return <div className="pilot-error" role="alert"><h3>这个故事暂时没有准备好</h3><p>请先返回故事世界。学习记录仍然保留。</p><button className="button primary" onClick={onExit}>返回故事世界</button></div>;
 return <StoryBoundary key={episode.id} onExit={onExit}><StoryPlayerContent episode={episode} onExit={onExit} pacingMs={pacingMs}/></StoryBoundary>;
}
export const BalloonPlayer=StoryPlayer;
function StoryFriends({episode}:{episode:StoryEpisode}){return episode.region==='singapore'?<><Character id="luna" pose="happy"/><Character id="leo"/></>:<><Character id="momo" pose="happy"/><Toto/></>;}
function StoryPreview({episode}:{episode:StoryEpisode}){return episode.region==='singapore'?<HawkerPreview/>:<div className="pilot-start-art"><ParkBackdrop/><div className="preview-momo"><Character id="momo"/></div><div className="preview-toto"><Toto/></div><div className="preview-balloon"><Balloon/></div></div>;}
function StoryPlayerContent({episode,onExit,pacingMs}:{episode:StoryEpisode;onExit:()=>void;pacingMs:number}){
 const {progress,setProgress,finish,notify}=useApp();const initial=useRef(getStoryLearning(progress,episode.id).checkpoint);
 const [recallKind,setRecallKind]=useState<'story'|'transfer'>('story'),[doneRecalls,setDoneRecalls]=useState<string[]>([]);
 const [mode,setMode]=useState<'watch'|'play'>('play');
 const [state,dispatch]=useReducer(playerReducer,undefined,()=>playerInitial(initial.current.completed?0:Math.min(initial.current.sceneIndex,episode.scenes.length-1)));
 const [started,setStarted]=useState(false),[slow,setSlow]=useState(false),[subtitles,setSubtitles]=useState(false),[continuous,setContinuous]=useState(true),[preparing,setPreparing]=useState(false),[recallSequence,setRecallSequence]=useState<string[]>([]);
 const [action,setAction]=useState<AnimationAction|null>(null),[talking,setTalking]=useState<PilotCharacter|null>(null),[caption,setCaption]=useState(''),[chinese,setChinese]=useState('');
 const [hint,setHint]=useState(0),[picked,setPicked]=useState(false),[recall,setRecall]=useState(false),[recallSolved,setRecallSolved]=useState(false),[feedback,setFeedback]=useState(''),[showSuccess,setShowSuccess]=useState(false),[voiceSpeaker,setVoiceSpeaker]=useState<PilotCharacter>('momo');
 const token=useRef(0),busy=useRef(false),current=useRef(state),latest=useRef(progress),session=useRef(crypto.randomUUID()),attempt=useRef(0),solved=useRef<string[]>(initial.current.completed?[]:[...initial.current.solved]),choices=useRef<Record<string,string>>(initial.current.completed?{}:{...initial.current.choices});
 current.current=state;latest.current=progress;
 const scene=episode.scenes[state.sceneIndex];const StageComponent=episode.region==='singapore'?HawkerStage:ParkStage;const lastScene=episode.scenes.length-1;const memory=recallKind==='transfer'&&episode.transferChallenge?episode.transferChallenge:episode.memoryChallenge;
 function invalidate(){setShowSuccess(false);token.current++;busy.current=false;audioService.stop();setTalking(null);}
 function log(concepts:string[],activityType:LearningEvent['activityType'],outcome:LearningEvent['outcome'],hintUsed=0,key?:string){
  const stamp=Date.now();const serial=key??String(++attempt.current);
  const events=concepts.map(conceptId=>({eventId:`${session.current}:${scene.id}:${activityType}:${serial}:${conceptId}`,sessionId:session.current,timestamp:stamp,storyId:episode.id,sceneId:scene.id,conceptId,activityType,outcome,hintUsed}));
  setProgress(p=>updateStoryLearning(p,episode.id,r=>appendLearning(r,events)));
 }
 function checkpoint(heard=false,completed=false){setProgress(p=>updateStoryLearning(p,episode.id,r=>({...r,checkpoint:{sceneIndex:sceneIndexRef.current,choices:{...choices.current},solved:[...solved.current],heardScenes:heard?[...new Set([...r.checkpoint.heardScenes,episode.scenes[sceneIndexRef.current].id])]:r.checkpoint.heardScenes,completed,updatedAt:Date.now()}})));}
 const sceneIndexRef=useRef(state.sceneIndex);sceneIndexRef.current=state.sceneIndex;
 async function say(text:string,speaker:PilotCharacter=episode.primaryCharacter,start?:()=>void){setCaption(text);setVoiceSpeaker(speaker);setChinese('');return audioService.play(text,latest.current.accent,slow,()=>{setTalking(speaker);start?.();},speaker);}
 async function runScene(from=0){
  invalidate();const run=token.current;busy.current=true;setAction(null);setFeedback('');
  for(let i=from;i<scene.dialogueEvents.length;i++){
   if(run!==token.current)return;const line=scene.dialogueEvents[i];if(line.when&&choices.current[line.when.choice]!==line.when.equals)continue;dispatch({type:'PLAY',lineIndex:i});
   setCaption(line.text);setVoiceSpeaker(line.speaker);setChinese(line.zh);
   const ok=await audioService.play(line.text,latest.current.accent,slow,()=>{if(run!==token.current)return;setAction(line.action);setTalking(line.speaker);log(line.conceptIds,'encounter','heard',0,line.id);},line.speaker);
   if(run!==token.current)return;setTalking(null);
   if(!ok){busy.current=false;dispatch({type:'ERROR',message:'这句英语还没有播放成功。请检查网络或设备音量，再试一次。'});return;}
   if(pacingMs)await new Promise(resolve=>setTimeout(resolve,pacingMs));
  }
  if(run!==token.current)return;busy.current=false;dispatch({type:'HEARD'});checkpoint(true);
  if(mode==='watch'&&scene.interactionEvents&&!solved.current.includes(scene.id)){
   // Watching demonstrates the action; it never creates a recognition success.
   busy.current=true;dispatch({type:'FEEDBACK'});setShowSuccess(true);setAction('happy');if(scene.interactionEvents.type==='choice')choices.current[scene.interactionEvents.id]=scene.interactionEvents.choices![0].id;
   for(const text of scene.interactionEvents.successFeedback){const ok=await say(text,scene.interactionEvents.successSpeaker??episode.primaryCharacter);if(run!==token.current)return;if(!ok){busy.current=false;dispatch({type:'ERROR',message:'反馈语音未播放成功，请重新听这一幕。'});return;}}
   if(run!==token.current)return;busy.current=false;setTalking(null);dispatch({type:'SOLVE'});checkpoint(true);
  }
 }
 const cancelPlayback=useCallback(()=>{token.current++;busy.current=false;audioService.stop();},[]);
 const sceneLifecycle=useRef<()=>void>(()=>{});sceneLifecycle.current=()=>{setAction(null);setShowSuccess(false);setHint(0);setPicked(false);setRecall(false);setRecallSolved(false);setRecallSequence([]);setRecallKind('story');setDoneRecalls([]);setFeedback('');dispatch({type:'LOAD',required:!!scene.interactionEvents&&mode==='play',solved:solved.current.includes(scene.id)});checkpoint();void runScene();};
 // Navigation/settings own playback; record writes must never restart an utterance.
 useEffect(()=>{if(started)sceneLifecycle.current();return cancelPlayback;},[started,state.sceneIndex,progress.accent,slow,cancelPlayback]);
 useEffect(()=>()=>{token.current++;audioService.stop();},[]);
 useEffect(()=>{const hide=()=>{if(document.hidden&&started){invalidate();dispatch({type:'PAUSE'});}};document.addEventListener('visibilitychange',hide);return()=>document.removeEventListener('visibilitychange',hide);},[started]);
 useEffect(()=>{if(!started||!continuous||state.status!=='READY'||!state.heard||recall||state.sceneIndex===lastScene)return;const timer=setTimeout(()=>dispatch({type:'NEXT',count:episode.scenes.length}),scene.transitions.autoDelayMs);return()=>clearTimeout(timer);},[started,continuous,state.status,state.heard,state.sceneIndex,scene.transitions.autoDelayMs,recall,episode.scenes.length,lastScene]);
 async function replayLine(){
  const heard=state.heard;invalidate();const run=token.current;busy.current=true;const line=scene.dialogueEvents[state.lineIndex];dispatch({type:'PLAY',lineIndex:state.lineIndex});setCaption(line.text);setVoiceSpeaker(line.speaker);setChinese(line.zh);
  const ok=await audioService.play(line.text,progress.accent,slow,()=>{setAction(line.action);setTalking(line.speaker);log(line.conceptIds,'replay','used');},line.speaker);
  if(run!==token.current)return;busy.current=false;setTalking(null);if(!ok){dispatch({type:'ERROR',message:'这句英语没有播放成功，请重试。'});return;}dispatch({type:heard?'HEARD':'PAUSE'});
 }
 function pause(){invalidate();dispatch({type:'PAUSE'});}
 function resume(){if(state.heard){dispatch({type:'HEARD'});}else void runScene(state.lineIndex);}
 async function feedbackSpeech(lines:(string|{text:string;speaker:PilotCharacter})[],onDone:()=>void){const run=++token.current;busy.current=true;dispatch({type:'FEEDBACK'});for(const line of lines){const ok=await say(typeof line==='string'?line:line.text,typeof line==='string'?episode.primaryCharacter:line.speaker);if(run!==token.current)return;if(!ok){busy.current=false;dispatch({type:'ERROR',message:'互动语音没有播放成功，请重新听这一幕再试。'});return;}}busy.current=false;setTalking(null);onDone();}
 async function correct(){const interaction=scene.interactionEvents;if(!interaction||busy.current||!state.heard||state.status==='PAUSED'||solved.current.includes(scene.id))return;setAction('happy');setShowSuccess(true);setFeedback(interaction.type==='give'?'你的帮助让朋友开心起来。':'找到啦，谢谢你！');await feedbackSpeech(interaction.successFeedback.map(text=>({text,speaker:interaction.successSpeaker??episode.primaryCharacter})),()=>{log(interaction.conceptIds,interaction.type==='give'?'action':'recognition','correct',hint,interaction.id);solved.current=[...new Set([...solved.current,scene.id])];setPicked(false);dispatch({type:'SOLVE'});checkpoint(true);});}
 async function retry(){const interaction=scene.interactionEvents;if(!interaction)return;const next=Math.min(hint+1,3);setHint(next);log(interaction.conceptIds,'recognition','retry',next);setFeedback(next===1?'再听一次，我们一起找。':interaction.hintSequence[1]);await feedbackSpeech([interaction.retryFeedback,{text:interaction.promptAudio,speaker:interaction.type==='choice'?'leo':episode.primaryCharacter}],()=>dispatch({type:'HEARD'}));}
 async function onItem(id:string){
  if(busy.current||['PAUSED','ERROR','PLAYING','LOADING','COMPLETED'].includes(state.status)||!state.heard)return;
  if(recall&&id.startsWith('recall:')){
   const chosen=id.slice(7);const activity=recallActivity(allStoryEvents(latest.current),episode.id,memory.conceptIds,recallKind==='transfer');const order=memory.type==='sequence'?memory.order:null;const yes=chosen===(order?order[recallSequence.length]:memory.answer);const done=yes&&(!order||recallSequence.length+1===order.length);
   if(!yes){log(memory.conceptIds,activity,'retry',hint+1);setHint(n=>Math.min(n+1,3));}
   if(yes&&order)setRecallSequence(items=>[...items,chosen]);
   await feedbackSpeech([done?memory.success:yes?(memory.nextPrompt??memory.prompt):memory.retry],()=>{if(done){log(memory.conceptIds,activity,'correct',hint,'optional-'+recallKind);setDoneRecalls(previous=>[...new Set([...previous,recallKind])]);setRecallSolved(true);setFeedback('你还记得！谢谢你的帮助。');}dispatch({type:'HEARD'});});return;
  }
  const interaction=scene.interactionEvents;
  if(mode==='play'&&interaction&&!state.solved){
   if(interaction.type==='choice'){const selected=interaction.choices?.find(c=>c.id===id);if(!selected)return;choices.current[interaction.id]=id;setShowSuccess(true);setAction('happy');await feedbackSpeech([selected.reply,...interaction.successFeedback.map(text=>({text,speaker:interaction.successSpeaker??episode.primaryCharacter}))],()=>{solved.current=[...new Set([...solved.current,scene.id])];dispatch({type:'SOLVE'});checkpoint(true);});return;}
   if(interaction.type==='find'){if(id===interaction.targetObject)await correct();else await retry();}
   else if(id===interaction.targetObject){setPicked(true);setFeedback(episode.region==='singapore'?'现在点点桌上的光圈，把水送给 Luna。':'现在点点 Momo，把气球递给她。');}
   else if(id===(interaction.destination??episode.primaryCharacter)&&picked)await correct();else await retry();return;
  }
  const key=id==='red-balloon'?'balloon':id;const text=episode.objectAudio[key];if(text){log(episode.conceptIds.filter(c=>c.endsWith('_'+key)),'replay','used');await feedbackSpeech([text],()=>dispatch({type:'HEARD'}));}else if(id===episode.primaryCharacter){const line=scene.dialogueEvents.find(d=>d.speaker===episode.primaryCharacter&&!d.when);if(line)await feedbackSpeech([line.text],()=>dispatch({type:'HEARD'}));}
 }
 async function give(){if(!busy.current&&state.status==='WAITING_FOR_INPUT')await correct();}
 async function requestHint(){if(busy.current||!state.heard)return;const next=Math.min(hint+1,3);setHint(next);log(recall?memory.conceptIds:scene.interactionEvents?.conceptIds??[],'hint','used',next);await feedbackSpeech([{text:scene.interactionEvents?.promptAudio??memory.prompt,speaker:scene.interactionEvents?.type==='choice'?'leo':episode.primaryCharacter}],()=>dispatch({type:'HEARD'}));}
 function switchAccent(accent:Accent){if(accent===progress.accent)return;invalidate();setProgress(p=>({...p,accent}));}
 function complete(){if(state.sceneIndex!==lastScene||state.status!=='READY'||!state.heard)return;invalidate();checkpoint(true,true);finish('pilot:'+episode.id);dispatch({type:'FINISH',count:episode.scenes.length});}
 function restart(){invalidate();solved.current=[];choices.current={};setRecallSequence([]);initial.current={sceneIndex:0,solved:[],heardScenes:[],completed:false,updatedAt:0};setStarted(false);dispatch({type:'RESTART'});setRecall(false);setDoneRecalls([]);setProgress(p=>updateStoryLearning(p,episode.id,r=>({...r,checkpoint:initial.current})));}
 if(state.status==='COMPLETED')return <div className="pilot-ending"><div className="ending-friends"><StoryFriends episode={episode}/></div><span className="section-kicker">A LITTLE KINDNESS GOES A LONG WAY</span><h2>谢谢你，故事有了温暖的结局。</h2><p>{episode.region==='singapore'?'Luna 吃到了午饭，也收到了你的善意。':'红气球回到了 Momo 身边。你的尝试已经记下来了。'}</p><div className="family-activity"><h3>把英语带回家</h3><p>{episode.familyActivity.zh}</p><button className="button soft" onClick={()=>void audioService.play(episode.familyActivity.text,progress.accent,false,undefined,episode.primaryCharacter).then(ok=>{if(!ok)notify('这句英语还未播放成功，请检查网络后重试。');})}><Icon name="sound"/>{episode.familyActivity.text}</button><small>只观察安全的物品，不用拿起或攀爬。</small></div><div className="pilot-controls"><button className="button primary" onClick={onExit}>今天先到这里</button><button className="button soft" onClick={restart}>再看一遍</button></div></div>;
 if(!started)return <div className="pilot-start"><StoryPreview episode={episode}/><span className="section-kicker">{episode.region==='singapore'?'SINGAPORE HAWKER CENTRE · EPISODE 02':'SHANGHAI PARK · EPISODE 01'}</span><h2>{episode.title}</h2><p>{episode.region==='singapore'?'Luna 饿了，和 Leo 一起帮她点一份午饭吧。':'风把红气球带去了哪里？Momo 和 Toto 等你一起发现。'}</p>{initial.current.updatedAt>0&&!initial.current.completed&&<p>从第 {state.sceneIndex+1} 幕继续</p>}<div className="pilot-mode" role="group" aria-label="故事模式"><button aria-pressed={mode==='play'} onClick={()=>{setMode('play');dispatch({type:'MODE',mode:'play'});}}><Icon name="game"/>一起帮忙<small>听英语，点画面推动故事</small></button><button aria-pressed={mode==='watch'} onClick={()=>{setMode('watch');dispatch({type:'MODE',mode:'watch'});}}><Icon name="play"/>先看一遍<small>自动演示，不要求回答</small></button></div><button className="button primary" disabled={preparing} onClick={async()=>{setPreparing(true);await audioService.init();setPreparing(false);setStarted(true);}}>{preparing?'正在准备语音…':'开始播放'}</button><p className="pilot-source">内置 Kokoro 合成语音 · {progress.accent==='en-US'?'美国英语':'英国英语'} · 点击后播放</p></div>;
 const ready=state.status==='READY'&&state.heard;
 const interactive=state.status==='WAITING_FOR_INPUT';
 return <div className="balloon-player" data-state={state.status}>
  <div className="pilot-heading"><div><span className="section-kicker">{episode.title}</span><strong>第 {state.sceneIndex+1} / {episode.scenes.length} 幕 <span>· {scene.title}</span></strong></div><div className="accent-toggle" role="group" aria-label="故事口音">{(['en-US','en-GB'] as Accent[]).map(a=><button key={a} aria-pressed={progress.accent===a} onClick={()=>switchAccent(a)}>{a==='en-US'?'美音 US':'英音 UK'}</button>)}</div></div>
  <StageComponent transferRecall={recallKind==='transfer'} choices={choices.current} recallSequence={recallSequence} scene={scene} action={action} talking={talking} paused={state.status==='PAUSED'} solved={state.solved||showSuccess} picked={picked} hint={hint} recall={recall} recallSolved={recallSolved} enabled={ready||interactive} onItem={id=>void onItem(id)} onGive={()=>void give()}/>
  <div className="pilot-caption" aria-live="polite">{subtitles&&<p lang="en" className={talking?'is-speaking':''}>{caption}</p>}{progress.chineseHelp&&chinese&&<small>{chinese}</small>}<span>{state.status==='PLAYING'?'听听朋友在说什么…':state.status==='PAUSED'?'故事暂停了，画面和声音都在等你。':state.status==='FEEDBACK'?'听听朋友的回应…':feedback||interactive?(feedback||'轮到你帮忙啦，点点画面。'):'可以重听，也可以继续看。'}</span></div>
  {(interactive||recall&&ready&&!recallSolved)&&<div className="pilot-help"><button className="button soft" onClick={()=>void requestHint()}><Icon name="sound"/>给我一点提示</button>{progress.chineseHelp&&hint>=3&&<p>{scene.interactionEvents?.hintSequence[2]}</p>}</div>}
  {state.status==='ERROR'&&<div className="pilot-error" role="alert"><p>{state.error}</p><button className="button primary" onClick={()=>void runScene()}>重试这一幕的音频</button></div>}
  <div className="pilot-controls"><button className="button soft" disabled={state.status==='ERROR'||state.status==='LOADING'} onClick={()=>state.status==='PAUSED'?resume():pause()}>{state.status==='PAUSED'?'继续播放':'暂停'}</button><button className="button soft" onClick={()=>void replayLine()}><Icon name="sound"/>重听这句</button><button className="button soft" onClick={()=>void runScene()}>重播本幕</button><button className="button primary pilot-next" disabled={!ready} onClick={()=>state.sceneIndex===lastScene?complete():dispatch({type:'NEXT',count:episode.scenes.length})}>{state.sceneIndex===lastScene?'完成故事':interactive?'等你来帮忙':'继续剧情'}<Icon name="play" size={17}/></button></div>
  {state.sceneIndex===lastScene&&ready&&(!recall||recallSolved)&&!doneRecalls.includes('story')&&<button className="button memory-invite" onClick={async()=>{setRecallKind('story');setRecall(true);setRecallSolved(false);setRecallSequence([]);setHint(0);setAction(null);await feedbackSpeech([episode.memoryChallenge.prompt],()=>dispatch({type:'HEARD'}));}}>{episode.memoryChallenge.type==='sequence'?'故事图片排一排（可选）':'再找一次红气球（可选）'}</button>}
  {state.sceneIndex===lastScene&&ready&&episode.transferChallenge&&(!recall||recallSolved)&&!doneRecalls.includes('transfer')&&<button className="button memory-invite" onClick={async()=>{setRecallKind('transfer');setRecall(true);setRecallSolved(false);setHint(0);setAction(null);setFeedback('');await feedbackSpeech([episode.transferChallenge!.prompt],()=>dispatch({type:'HEARD'}));}}>换个画面，找红色（可选）</button>}
  <div className="pilot-options"><label><input type="checkbox" checked={subtitles} onChange={e=>setSubtitles(e.target.checked)}/>英语字幕</label><label><input type="checkbox" checked={slow} onChange={e=>{invalidate();setSlow(e.target.checked);}}/>慢一点听</label><label><input type="checkbox" checked={continuous} onChange={e=>setContinuous(e.target.checked)}/>连续播放</label><button className="text-button" onClick={onExit}>保存并退出</button></div><p className="pilot-source">{audioService.source(progress.accent,caption,voiceSpeaker)} · 暂停后从当前句重听</p>
 </div>;
}

export {StoryLearningReport as PilotReport} from "./StoryLearningReport";
