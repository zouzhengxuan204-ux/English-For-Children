export interface LearningEvent {eventId:string;sessionId:string;timestamp:number;storyId:string;sceneId:string;conceptId:string;activityType:'encounter'|'recognition'|'action'|'recall'|'hint'|'replay'|'transfer';outcome:'heard'|'correct'|'retry'|'used';hintUsed:number;}
export interface PilotCheckpoint {sceneIndex:number;choices?:Record<string,string>;solved:string[];heardScenes:string[];completed:boolean;updatedAt:number;}
export interface PilotLearning {checkpoint:PilotCheckpoint;events:LearningEvent[];}
export const emptyPilot=():PilotLearning=>({checkpoint:{sceneIndex:0,solved:[],heardScenes:[],completed:false,updatedAt:0},events:[]});
export function parsePilot(value:unknown,sceneCount=7):PilotLearning {const initial=emptyPilot();if(!value||typeof value!=='object')return initial;const p=value as Partial<PilotLearning>;const c=p.checkpoint;if(c&&Number.isInteger(c.sceneIndex)&&c.sceneIndex>=0&&c.sceneIndex<sceneCount)initial.checkpoint={sceneIndex:c.sceneIndex,choices:c.choices&&typeof c.choices==='object'?Object.fromEntries(Object.entries(c.choices).filter(([key,value])=>/^[a-z0-9-]+$/.test(key)&&typeof value==='string').slice(0,30)):undefined,solved:Array.isArray(c.solved)?c.solved.filter(x=>typeof x==='string').slice(0,sceneCount):[],heardScenes:Array.isArray(c.heardScenes)?c.heardScenes.filter(x=>typeof x==='string').slice(0,sceneCount):[],completed:c.completed===true,updatedAt:Number.isFinite(c.updatedAt)?c.updatedAt:0};if(Array.isArray(p.events))initial.events=p.events.filter(e=>e&&typeof e.eventId==='string'&&typeof e.sessionId==='string'&&Number.isFinite(e.timestamp)&&typeof e.storyId==='string'&&typeof e.sceneId==='string'&&typeof e.conceptId==='string'&&['encounter','recognition','action','recall','hint','replay','transfer'].includes(e.activityType)&&['heard','correct','retry','used'].includes(e.outcome)&&Number.isFinite(e.hintUsed)&&e.hintUsed>=0).slice(-500);return initial;}
export function appendLearning(p:PilotLearning,events:LearningEvent[]):PilotLearning {const ids=new Set(p.events.map(e=>e.eventId));return {...p,events:[...p.events,...events.filter(e=>{if(ids.has(e.eventId))return false;ids.add(e.eventId);return true;})].slice(-500)};}
export function reviewSuggestion(events:LearningEvent[],conceptId:string,now=Date.now()){
 const relevant=events.filter(e=>e.conceptId===conceptId).sort((a,b)=>a.timestamp-b.timestamp);
 // A replay is useful input, but provides no new evidence of understanding.
 // Anchor an unanswered concept to its first encounter, never its latest replay.
 const responses=relevant.filter(e=>e.outcome==='correct'||e.outcome==='retry'||e.activityType==='hint');
 const last=responses.at(-1)??relevant.find(e=>e.outcome==='heard');if(!last)return null;
 const successDays=new Set(responses.filter(e=>e.outcome==='correct'&&!e.hintUsed).map(e=>new Date(e.timestamp).toLocaleDateString('en-CA',{timeZone:'Asia/Shanghai'})));
 const days=last.outcome==='retry'||last.hintUsed?1:[1,3,7,14][Math.max(0,Math.min(successDays.size-1,3))];
 const due=last.timestamp+days*86400000;return {due,isDue:now>=due,days};
}
