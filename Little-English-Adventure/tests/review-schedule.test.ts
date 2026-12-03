import {expect,it} from 'vitest';
import {reviewSuggestion,type LearningEvent} from '../src/features/learning/pilot';
const at=(timestamp:number,overrides:Partial<LearningEvent>={}):LearningEvent=>({eventId:String(timestamp),sessionId:'test',timestamp,storyId:'story',sceneId:'scene',conceptId:'red',activityType:'encounter',outcome:'heard',hintUsed:0,...overrides});
const day=86400000,time=Date.parse('2026-12-01T09:00:00+08:00');
it('hearing and replay cannot postpone a needed review',()=>{
 const first=at(time),retry=at(time+1000,{activityType:'recognition',outcome:'retry',hintUsed:1});
 const passive=[at(time+day),at(time+day*2,{activityType:'replay',outcome:'used'})];
 expect(reviewSuggestion([first,retry,...passive],'red',time+day*3)).toEqual({due:retry.timestamp+day,isDue:true,days:1});
 expect(reviewSuggestion([first,...passive],'red',time+day*3)?.due).toBe(time+day);
});
it('reviews use response timestamps, Shanghai calendar days and hints',()=>{
 const correct=(iso:string)=>at(Date.parse(iso),{activityType:'recall',outcome:'correct'});
 const morning=correct('2026-12-01T07:00:00+08:00'),evening=correct('2026-12-01T22:00:00+08:00');
 expect(reviewSuggestion([evening,morning],'red')?.days).toBe(1);
 const tomorrow=correct('2026-12-02T08:00:00+08:00');
 expect(reviewSuggestion([morning,tomorrow,evening],'red')?.days).toBe(3);
 const hint=at(tomorrow.timestamp+1000,{activityType:'hint',outcome:'used',hintUsed:1});
 expect(reviewSuggestion([morning,tomorrow,hint],'red')?.days).toBe(1);
 expect(reviewSuggestion([morning],'unknown')).toBeNull();
});
