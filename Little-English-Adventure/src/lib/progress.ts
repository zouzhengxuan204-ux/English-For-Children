import {emptyPilot,parsePilot,type PilotLearning} from '../features/learning/pilot';
import type { Accent, Level } from '../data/curriculum';
import type {EpisodeProgress,MemoryTrace} from './memory';
export interface Review {seen:number; misses:number; streak:number; due:number; last:number}
export interface Progress {version:1;ageBand:'5–6'|'7–8'|'9–10'|null;pilot:PilotLearning;storyLearning:Record<string,PilotLearning>;level:Level|null;accent:Accent;sounds:boolean;dailyMinutes:number;stars:number;completed:string[];reviews:Record<string,Review>;day:string;seconds:number;parentPin:string|null;chineseHelp:boolean;episodes:Record<string,EpisodeProgress>;memory:Record<string,MemoryTrace>}
export const STORAGE_KEY='little-english-adventure:v1';
export function today(){ return new Date().toLocaleDateString('en-CA'); }
export function initialProgress():Progress {return {version:1,ageBand:null,pilot:emptyPilot(),storyLearning:{},level:null,accent:'en-US',sounds:true,dailyMinutes:8,stars:0,completed:[],reviews:{},day:today(),seconds:0,parentPin:null,chineseHelp:false,episodes:{},memory:{}};}
export function parseProgress(raw:string|null):Progress {
 const d=initialProgress(); if(!raw)return d;
 try {const p=JSON.parse(raw); if(p?.version!==1)return d;
 const reviews:Record<string,Review>={};
 if(p.reviews&&typeof p.reviews==='object')for(const [key,value] of Object.entries(p.reviews).slice(0,1000)){const r=value as Review;if(r&&['seen','misses','streak','due','last'].every(k=>Number.isFinite(r[k as keyof Review])&&r[k as keyof Review]>=0))reviews[key]=r;}
 const episodes:Record<string,EpisodeProgress>={};
 for(const [key,v] of Object.entries(p.episodes??{}).slice(0,100)){const e=v as EpisodeProgress;if(!e||!Number.isInteger(e.sceneIndex)||e.sceneIndex<0||e.sceneIndex>100||!e.solved||typeof e.solved!=='object')continue;const solved:Record<string,string[]>={};for(const [scene,ids]of Object.entries(e.solved))if(Array.isArray(ids))solved[scene]=ids.filter(i=>typeof i==='string').slice(0,20);episodes[key]={sceneIndex:e.sceneIndex,solved,completed:e.completed===true,updatedAt:Number(e.updatedAt)||0};}
 const memory:Record<string,MemoryTrace>={};for(const[key,v]of Object.entries(p.memory??{}).slice(0,1000)){const m=v as MemoryTrace;if(!m||!Array.isArray(m.contexts)||!Array.isArray(m.events)||!m.phases||!Number.isFinite(m.due))continue;const phases:MemoryTrace['phases']={};for(const phase of ['encounter','understand','interact','recall','revisit','apply'] as const){const n=m.phases[phase];if(Number.isFinite(n)&&Number(n)>=0)phases[phase]=Number(n);}memory[key]={phases,contexts:m.contexts.filter(x=>typeof x==='string').slice(-120),events:m.events.filter(x=>typeof x==='string').slice(-240),needsHelp:Math.max(0,Number(m.needsHelp)||0),due:m.due,lastRecall:Math.max(0,Number(m.lastRecall)||0),interval:Math.min(4,Math.max(0,Number(m.interval)||0))};}
 return {...d,ageBand:['5–6','7–8','9–10'].includes(p.ageBand)?p.ageBand:null,pilot:parsePilot(p.pilot),storyLearning:p.storyLearning&&typeof p.storyLearning==='object'?Object.fromEntries(Object.entries(p.storyLearning).filter(([key])=>/^[a-z0-9-]+$/.test(key)).slice(0,30).map(([key,value])=>[key,parsePilot(value,key==='luna-lunch-adventure'?6:100)])):{},episodes,memory,chineseHelp:p.chineseHelp===true,level:[1,2,3].includes(p.level)?p.level:null,accent:p.accent==='en-GB'?'en-GB':'en-US',sounds:p.sounds!==false,dailyMinutes:[5,8,10,15].includes(p.dailyMinutes)?p.dailyMinutes:8,completed:Array.isArray(p.completed)?[...new Set<string>(p.completed.filter((s:unknown)=>typeof s==='string'))].slice(0,1000):[],stars:Number.isFinite(p.stars)?Math.min(9999,Math.max(0,Math.floor(p.stars))):0,reviews,day:today(),seconds:p.day===today()&&Number.isFinite(p.seconds)?Math.max(0,Math.min(86400,p.seconds)):0,parentPin:typeof p.parentPin==='string'&&/^[a-f0-9]{64}$/.test(p.parentPin)?p.parentPin:null};
 }catch{return d;}
}
export function recordAnswer(p:Progress,id:string,correct:boolean,now=Date.now()):Progress{
 const old=p.reviews[id]??{seen:0,misses:0,streak:0,due:now,last:0};
 // Repeated taps cannot move an item through several spacing intervals in one day.
 const advances=correct&&(!old.last||now-old.last>12*60*60*1000);
 const streak=correct?old.streak+(advances?1:0):0;
 const days=[1,3,7,14][Math.min(Math.max(streak-1,0),3)];
 return {...p,reviews:{...p.reviews,[id]:{seen:old.seen+1,misses:old.misses+(correct?0:1),streak,due:correct?Math.max(old.due,now+days*86400000):now+60000,last:advances?now:old.last}}};
}
/** Listening is exposure. It must not advance a success streak or masquerade as an answer. */
export function recordEncounter(p:Progress,id:string,now=Date.now()):Progress {const previous=p.reviews[id]??{seen:0,misses:0,streak:0,due:now+86400000,last:0};return {...p,reviews:{...p.reviews,[id]:{...previous,seen:previous.seen+1}}};}
export function completeActivity(p:Progress,id:string):Progress {if(p.completed.includes(id))return p;return {...p,completed:[...p.completed,id],stars:p.stars+3};}
export function dueWords(p:Progress,now=Date.now()){return Object.entries(p.reviews).filter(([,r])=>r.due<=now).sort((a,b)=>a[1].due-b[1].due).map(([id])=>id);}
export async function hashPin(pin:string){const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('lea-parent:'+pin));return [...new Uint8Array(hash)].map(b=>b.toString(16).padStart(2,'0')).join('');}
