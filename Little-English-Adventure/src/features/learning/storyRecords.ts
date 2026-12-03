import type {Progress} from '../../lib/progress';
import {emptyPilot,type PilotLearning} from './pilot';
export function getStoryLearning(progress:Progress,id:string):PilotLearning{return id==='momo-lost-red-balloon'?progress.pilot:(progress.storyLearning[id]??emptyPilot());}
export function updateStoryLearning(progress:Progress,id:string,update:(learning:PilotLearning)=>PilotLearning):Progress{return id==='momo-lost-red-balloon'?{...progress,pilot:update(progress.pilot)}:{...progress,storyLearning:{...progress.storyLearning,[id]:update(getStoryLearning(progress,id))}};}
export function allStoryEvents(progress:Progress){return [...progress.pilot.events,...Object.values(progress.storyLearning).flatMap(r=>r.events)].sort((a,b)=>a.timestamp-b.timestamp);}
