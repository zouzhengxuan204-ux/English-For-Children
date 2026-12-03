import type {LearningEvent} from './pilot';
/** A first exposure in this episode is recall, not evidence of transfer from another story. */
export function recallActivity(events:LearningEvent[],storyId:string,conceptIds:string[],differentPicture:boolean):'recall'|'transfer'{return differentPicture&&conceptIds.length>0&&conceptIds.every(id=>events.some(e=>e.storyId!==storyId&&e.conceptId===id&&e.outcome==='heard'))?'transfer':'recall';}
export function transferEvidence(events:LearningEvent[],conceptId:string){const rows=events.filter(e=>e.conceptId===conceptId&&e.activityType==='transfer'&&e.outcome==='correct');return {independent:rows.filter(e=>e.hintUsed===0).length,assisted:rows.filter(e=>e.hintUsed>0).length,stories:new Set(rows.map(e=>e.storyId)).size};}
