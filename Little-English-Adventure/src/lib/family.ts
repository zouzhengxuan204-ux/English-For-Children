import {initialProgress,parseProgress,STORAGE_KEY,type Progress} from './progress';
export const FAMILY_KEY='little-english-adventure:family:v1';
export const FAMILY_BACKUP=FAMILY_KEY+':backup';
export const FAMILY_RECOVERY=FAMILY_KEY+':unparsed';
export const buddies=[{id:'momo',label:'Momo 小兔子'},{id:'luna',label:'Luna 小猫'},{id:'leo',label:'Leo 小狮子'},{id:'toto',label:'Toto 小乌龟'}] as const;
export type Buddy=typeof buddies[number]['id'];
export interface LocalProfile {id:string;buddy:Buddy;progress:Progress;}
export interface Family {version:1;revision:number;activeId:string;parentPin:string|null;profiles:LocalProfile[];}
const validPin=(pin:unknown):pin is string=>typeof pin==='string'&&/^[a-f0-9]{64}$/.test(pin);
export function createFamily(progress=initialProgress()):Family{return {version:1,revision:0,activeId:'friend-momo',parentPin:progress.parentPin,profiles:[{id:'friend-momo',buddy:'momo',progress:{...progress,parentPin:null}}]};}
export function parseFamily(raw:string|null):Family|null {
 if(!raw)return null;try{const f=JSON.parse(raw) as Family;if(f?.version!==1||!Array.isArray(f.profiles)||!f.profiles.length||f.profiles.length>4||!Number.isSafeInteger(f.revision)||f.revision<0)return null;
 const ids=new Set<string>(),avatars=new Set<string>();const profiles:LocalProfile[]=[];
 for(const p of f.profiles){if(!p||!/^friend-(momo|luna|leo|toto)$/.test(p.id)||!buddies.some(b=>b.id===p.buddy)||p.id!=='friend-'+p.buddy||ids.has(p.id)||avatars.has(p.buddy)||p.progress?.version!==1)return null;ids.add(p.id);avatars.add(p.buddy);profiles.push({id:p.id,buddy:p.buddy,progress:{...parseProgress(JSON.stringify(p.progress)),parentPin:null}});}
 return {version:1,revision:f.revision,activeId:ids.has(f.activeId)?f.activeId:profiles[0].id,parentPin:validPin(f.parentPin)?f.parentPin:null,profiles};
 }catch{return null;}
}
export function activeProgress(f:Family):Progress{return {...f.profiles.find(p=>p.id===f.activeId)!.progress,parentPin:f.parentPin};}
/** Capture the profile ID at dispatch creation: late audio/timer callbacks cannot write into a different child. */
export function changeProgress(f:Family,ownerId:string,update:(p:Progress)=>Progress):Family {
 if(f.activeId!==ownerId)return f;const previous=activeProgress(f),next=update(previous);if(next===previous)return f;
 return {...f,revision:f.revision+1,parentPin:next.parentPin,profiles:f.profiles.map(p=>p.id===ownerId?{...p,progress:{...next,parentPin:null}}:p)};
}
export function addProfile(f:Family,buddy:Buddy):Family {if(f.profiles.length>=4||f.profiles.some(p=>p.buddy===buddy)||!buddies.some(b=>b.id===buddy))return f;const id='friend-'+buddy;return {...f,revision:f.revision+1,activeId:id,profiles:[...f.profiles,{id,buddy,progress:initialProgress()}]};}
export function switchProfile(f:Family,id:string):Family {return f.activeId===id||!f.profiles.some(p=>p.id===id)?f:{...f,revision:f.revision+1,activeId:id};}
export function loadFamily(storage:Pick<Storage,'getItem'>){const raw=storage.getItem(FAMILY_KEY);const parsed=parseFamily(raw);if(parsed)return {family:parsed,raw};const backup=parseFamily(storage.getItem(FAMILY_BACKUP));return {family:backup??createFamily(parseProgress(storage.getItem(STORAGE_KEY))),raw};}
/** Never silently overwrite another tab, or discard an unparseable previous record. */
export function saveFamily(storage:Pick<Storage,'getItem'|'setItem'>,family:Family,expectedRaw:string|null){const current=storage.getItem(FAMILY_KEY);if(current!==expectedRaw)throw Error('另一页面更改了学习记录。本页暂未保存，请家长导出备份后重新打开。');const serialized=JSON.stringify(family);if(current===serialized)return serialized;
 if(current){if(parseFamily(current))storage.setItem(FAMILY_BACKUP,current);else{const recovery=storage.getItem(FAMILY_RECOVERY);if(recovery&&recovery!==current)throw Error('存在尚未处理的损坏备份，请家长先导出记录。');storage.setItem(FAMILY_RECOVERY,current);}}
 storage.setItem(FAMILY_KEY,serialized);return serialized;
}
export function exportFamily(f:Family){return {...f,parentPin:null,profiles:f.profiles.map(p=>({...p,progress:{...p.progress,parentPin:null}}))};}
export function eraseFamily(storage:Pick<Storage,'removeItem'>){for(const key of [FAMILY_KEY,FAMILY_BACKUP,FAMILY_RECOVERY,STORAGE_KEY])storage.removeItem(key);}
