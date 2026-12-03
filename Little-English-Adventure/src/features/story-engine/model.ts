export type PilotCharacter = 'momo' | 'toto' | 'luna' | 'leo';
export type AnimationAction = 'wave' | 'point' | 'surprise' | 'fly' | 'under' | 'happy' | 'leave' | 'hungry' | 'serve' | 'eat' | 'look';
export interface DialogueEvent { id: string; speaker: PilotCharacter; text: string; zh: string; action: AnimationAction; conceptIds: string[]; when?:{choice:string;equals:string} }
export interface InteractionSpec { id: string; type: 'find' | 'give' | 'choice'; targetObject: string; acceptedActions: ('tap' | 'drag')[]; promptAudio: string; successFeedback: string[]; retryFeedback: string; hintSequence: string[]; conceptIds: string[]; choices?:{id:string;reply:string}[]; destination?:string; successSpeaker?:PilotCharacter }
export interface PilotScene { id: string; title: string; backgroundId: string; composition: 'welcome' | 'friends' | 'flight' | 'search' | 'under' | 'return' | 'goodbye' | 'hawker-arrival' | 'hawker-discover' | 'hawker-order' | 'hawker-water' | 'hawker-fruit' | 'hawker-ending'; characterPositions: {momo:number;toto:number}; showToto: boolean; dialogueEvents: DialogueEvent[]; interactionEvents?: InteractionSpec; transitions: {nextScene: string|null; autoDelayMs:number}; conditions: {requiresAudio:boolean}; }
export interface StoryEpisode {id:string;version:number;title:string;zh:string;locationId:string;region:'shanghai'|'singapore';ageBands:string[];englishLevel:string;learningObjectives:string[];conceptIds:string[];characters:string[];primaryCharacter:PilotCharacter;scenes:PilotScene[];reviewLinks:{storyId:string;conceptId:string;status:string}[];completionRules:{lastScene:string;recallOptional:boolean;watchModeCountsAsRecognition:boolean};checkpoints:string;memoryChallenge:{type?:'choose'|'sequence';prompt:string;choices:string[];answer:string;order?:string[];success:string;retry:string;nextPrompt?:string;conceptIds:string[];optional:boolean};transferChallenge?:StoryEpisode['memoryChallenge'];familyActivity:{text:string;zh:string;prompt:string};objectAudio:Record<string,string>;}
export function validateStory(value:unknown):string[]{
 const errors:string[]=[];if(!value||typeof value!=='object')return ['故事数据不是对象'];const ep=value as StoryEpisode;
 if(typeof ep.id!=='string'||!ep.id.match(/^[a-z0-9-]+$/))errors.push('故事 ID 无效');
 if(!['shanghai','singapore'].includes(ep.region))errors.push('地域未配置');
 if(!ep.title||!ep.zh||!Array.isArray(ep.learningObjectives)||!ep.learningObjectives.length)errors.push('缺少标题或教学目标');
 const actors=['momo','toto','luna','leo'];if(!actors.includes(ep.primaryCharacter))errors.push('主角未配置');
 if(!Array.isArray(ep.conceptIds)||ep.conceptIds.some(c=>typeof c!=='string'))return [...errors,'概念列表无效'];
 if(!Array.isArray(ep.characters)||ep.characters.some(c=>!actors.includes(c))||!ep.characters.includes(ep.primaryCharacter))errors.push('角色列表无效');
 if(!ep.objectAudio||typeof ep.objectAudio!=='object'||Object.values(ep.objectAudio).some(t=>typeof t!=='string'||!t))errors.push('物品语音无效');
 if(!Array.isArray(ep.scenes)||ep.scenes.length<2)return [...errors,'缺少完整分镜'];
 const ids=new Set<string>();const actions=['wave','point','surprise','fly','under','happy','leave','hungry','serve','eat','look'];
 const backgrounds={shanghai:'shanghai_park_day_01',singapore:'singapore_hawker_day_01'};
 for(const [i,s]of ep.scenes.entries()){
  if(!s||typeof s!=='object'){errors.push(`第 ${i+1} 幕无效`);continue;}
  if(!s.id||ids.has(s.id))errors.push('场景 ID 缺失或重复');ids.add(s.id);
  if(s.backgroundId!==backgrounds[ep.region])errors.push('背景与地域不匹配');
  const validCompositions=ep.region==='shanghai'?['welcome','friends','flight','search','under','return','goodbye']:['hawker-arrival','hawker-discover','hawker-order','hawker-water','hawker-fruit','hawker-ending'];if(!validCompositions.includes(s.composition))errors.push('场景合成方式未实现');
  if(!s.characterPositions||!Number.isFinite(s.characterPositions.momo)||!Number.isFinite(s.characterPositions.toto)||s.conditions?.requiresAudio!==true)errors.push('角色布局或音频要求无效');
  const lineIds=new Set<string>();
  if(!Array.isArray(s.dialogueEvents)||!s.dialogueEvents.length)errors.push('场景缺少对白');else for(const d of s.dialogueEvents){
   if(!d||typeof d!=='object'){errors.push('对白无效');continue;}
   if(!d.id||lineIds.has(d.id)||typeof d.text!=='string'||!d.text||typeof d.zh!=='string'||!actors.includes(d.speaker)||!actions.includes(d.action))errors.push('对白或动画事件无效');lineIds.add(d.id);
   if(!Array.isArray(d.conceptIds)||d.conceptIds.some(c=>!ep.conceptIds.includes(c)))errors.push('对白引用未知概念');
   if(d.when){const branch=ep.scenes.slice(0,i).find(previous=>previous?.interactionEvents?.id===d.when?.choice)?.interactionEvents;if((!Array.isArray(branch?.choices)||!branch.choices.some(choice=>choice?.id===d.when?.equals)))errors.push('对白引用不存在或尚未发生的分支');}
  }
  if(s.transitions?.nextScene!==(ep.scenes[i+1]?.id??null)||!Number.isFinite(s.transitions?.autoDelayMs)||s.transitions.autoDelayMs<0)errors.push('场景跳转或等待时间无效');
  const t=s.interactionEvents;if(t&&(!['find','give','choice'].includes(t.type)||!t.targetObject||!t.promptAudio||(!Array.isArray(t.successFeedback)||!t.successFeedback.length)||!t.retryFeedback||(!Array.isArray(t.acceptedActions)||!t.acceptedActions.includes('tap'))))errors.push('互动缺少反馈或点击替代');
  if(t?.type==='choice'&&(!Array.isArray(t.choices)||t.choices.length<2||t.choices.some(c=>!c?.id||!c.reply)))errors.push('选择分支未完整配置');
  if(t&&(!Array.isArray(t.conceptIds)||t.conceptIds.some(c=>!ep.conceptIds.includes(c))||!Array.isArray(t.hintSequence)||t.hintSequence.length<3))errors.push('互动概念或提示不完整');
 }
 if(ep.completionRules?.lastScene!==ep.scenes.at(-1)?.id||!ep.completionRules?.recallOptional||ep.completionRules?.watchModeCountsAsRecognition)errors.push('结尾规则不符合自主回忆要求');
 const memory=ep.memoryChallenge;
 if(!memory?.prompt||!memory.optional||!Array.isArray(memory.choices)||!memory.choices.length||!ep.familyActivity?.text||!memory.success||!memory.retry||!Array.isArray(memory.conceptIds))return [...errors,'缺少回忆或亲子活动'];
 if(memory.type==='sequence'&&(!Array.isArray(memory.order)||memory.order.length!==memory.choices.length||new Set(memory.order).size!==memory.choices.length||memory.order.some(id=>!memory.choices.includes(id))))errors.push('排序活动缺少正确顺序');
 if(memory.type!=='sequence'&&!memory.choices.includes(memory.answer))errors.push('回忆答案不在选项中');
 const transfer=ep.transferChallenge;if(transfer&&(!transfer.optional||!transfer.prompt||!transfer.success||!transfer.retry||!Array.isArray(transfer.choices)||!transfer.choices.includes(transfer.answer)||!Array.isArray(transfer.conceptIds)||transfer.conceptIds.some(c=>!ep.conceptIds.includes(c))))errors.push('跨画面回忆配置无效');
 return errors;
}
export type PlayerStatus='INITIAL'|'LOADING'|'READY'|'PLAYING'|'PAUSED'|'WAITING_FOR_INPUT'|'FEEDBACK'|'COMPLETED'|'ERROR';
export interface PlayerState {status:PlayerStatus;sceneIndex:number;lineIndex:number;heard:boolean;solved:boolean;required:boolean;mode:'watch'|'play';error:string;}
export type PlayerEvent={type:'MODE';mode:'watch'|'play'}|{type:'LOAD';required:boolean;solved:boolean}|{type:'READY'}|{type:'PLAY';lineIndex:number}|{type:'HEARD'}|{type:'PAUSE'}|{type:'FEEDBACK'}|{type:'SOLVE'}|{type:'ERROR';message:string}|{type:'NEXT';count:number}|{type:'FINISH';count:number}|{type:'RESTART'};
export const playerInitial=(sceneIndex=0,mode:PlayerState['mode']='play'):PlayerState=>({status:'INITIAL',sceneIndex,lineIndex:0,heard:false,solved:false,required:false,mode,error:''});
export function playerReducer(state:PlayerState,event:PlayerEvent):PlayerState {
 switch(event.type){
  case 'MODE':return state.status==='INITIAL'?{...state,mode:event.mode}:state;
  case 'LOAD':return {...state,status:'LOADING',lineIndex:0,heard:false,required:event.required,solved:event.solved,error:''};
  case 'READY':return state.status==='LOADING'?{...state,status:'READY'}:state;
  case 'PLAY':return {...state,status:'PLAYING',lineIndex:event.lineIndex,error:''};
  case 'HEARD':return {...state,heard:true,status:state.required&&!state.solved&&state.mode==='play'?'WAITING_FOR_INPUT':'READY'};
  case 'PAUSE':return ['PLAYING','READY','WAITING_FOR_INPUT','FEEDBACK'].includes(state.status)?{...state,status:'PAUSED'}:state;
  case 'FEEDBACK':return state.heard?{...state,status:'FEEDBACK'}:state;
  case 'SOLVE':return state.heard?{...state,solved:true,status:'READY'}:state;
  case 'ERROR':return {...state,status:'ERROR',error:event.message};
  case 'NEXT':return state.status==='READY'&&state.heard&&(!state.required||state.solved||state.mode==='watch')&&state.sceneIndex<event.count-1?{...playerInitial(state.sceneIndex+1,state.mode),status:'LOADING'}:state;
  case 'FINISH':return state.sceneIndex===event.count-1&&state.heard&&state.status==='READY'&&(!state.required||state.solved||state.mode==='watch')?{...state,status:'COMPLETED'}:state;
  case 'RESTART':return playerInitial(0,state.mode);
 }
}
