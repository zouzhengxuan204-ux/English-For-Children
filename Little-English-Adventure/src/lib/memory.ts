import type {MemoryPhase} from '../data/episodes';
export interface MemoryTrace {phases:Partial<Record<MemoryPhase,number>>;contexts:string[];events:string[];needsHelp:number;due:number;lastRecall:number;interval:number}
export interface EpisodeProgress {sceneIndex:number;solved:Record<string,string[]>;completed:boolean;updatedAt:number}
export const visualMemoryCatalog:Record<string,{expression:string;visualFeatures:string[];action:string;sceneContexts:string[];reviewTask:string}>={
 apple:{expression:'An apple!',visualFeatures:['round fruit','leaf','red / green / yellow'],action:'find, uncover, pack',sceneContexts:['forest picnic','home table','food shop'],reviewTask:'Find an apple in a new color and place.'},
 red:{expression:'It is red.',visualFeatures:['red apple','red balloon','red flower'],action:'choose by color',sceneContexts:['picnic','birthday','garden'],reviewTask:'Recognize red on a different object.'},
 blue:{expression:'Find blue.',visualFeatures:['blue flower','blue cup','blue control'],action:'find and press',sceneContexts:['garden','home','spaceship'],reviewTask:'Match the color across objects.'},
 jump:{expression:'Jump!',visualFeatures:['feet leave ground','body rises then lands'],action:'tap Momo to jump',sceneContexts:['forest path','garden revisit'],reviewTask:'Choose the action from the spoken prompt.'},
 under:{expression:'Under the leaf.',visualFeatures:['occlusion','apple below leaf'],action:'uncover',sceneContexts:['forest clue'],reviewTask:'Look under an object.'},
 in:{expression:'Put it in.',visualFeatures:['object moves into container'],action:'tap source and destination or drag',sceneContexts:['picnic basket','shopping bag','party tray'],reviewTask:'Pack a new object in a new container.'},
 water:{expression:'Some water.',visualFeatures:['pond','sea','water drop'],action:'water a flower, find a route',sceneContexts:['garden','beach','garden pond'],reviewTask:'Recognize water in a new place.'},
 star:{expression:'A star.',visualFeatures:['pointed shape','different colors'],action:'match sign',sceneContexts:['spaceship','home decoration'],reviewTask:'Find the same shape in a new context.'}
};
export function remember(old:MemoryTrace|undefined,phase:MemoryPhase,context:string,success=true,now=Date.now()):MemoryTrace{
 const m:MemoryTrace=old??{phases:{},contexts:[],events:[],needsHelp:0,due:now+86400000,lastRecall:0,interval:0};
 if(!success)return {...m,needsHelp:m.needsHelp+1,due:now+60000};
 const event=`${context}:${phase}`;if(m.events.includes(event))return m;
 const recall=phase==='recall'||phase==='apply';const advances=recall&&now-m.lastRecall>=12*3600000;const interval=advances?Math.min(m.interval+1,4):m.interval;
 return {...m,phases:{...m.phases,[phase]:(m.phases[phase]??0)+1},contexts:[...new Set([...m.contexts,context])].slice(-120),events:[...m.events,event].slice(-240),interval,lastRecall:advances?now:m.lastRecall,due:advances?now+[1,3,7,14][Math.max(0,interval-1)]*86400000:m.due};
}
export function memoryLabel(m:MemoryTrace){return m.phases.apply?'在新场景中认出过':m.phases.recall?'主动回忆过':m.phases.interact?'参与互动过':m.phases.understand?'通过画面找到过':'在故事里遇见过';}
