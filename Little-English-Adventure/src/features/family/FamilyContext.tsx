import {createContext,useCallback,useContext,useEffect,useMemo,useRef,useState,type Dispatch,type ReactNode,type SetStateAction} from 'react';
import {activeProgress,addProfile,createFamily,loadFamily,saveFamily,switchProfile,type Buddy,type Family} from '../../lib/family';
import type {Progress} from '../../lib/progress';
import {changeProgress,eraseFamily} from '../../lib/family';
interface FamilyContextValue {family:Family;generation:number;progress:Progress;setProgress:Dispatch<SetStateAction<Progress>>;storageError:string;add:(buddy:Buddy)=>void;switchTo:(id:string)=>void;eraseAll:()=>void;}
const FamilyContext=createContext<FamilyContextValue|null>(null);
export function FamilyProvider({children}:{children:ReactNode}){
 const [loaded]=useState(()=>{try{return {...loadFamily(localStorage),error:''};}catch{return {family:createFamily(),raw:null,error:'浏览器未允许读取本机记录。请关闭无痕模式或检查站点存储权限。'};}});
 const [family,setFamily]=useState(loaded.family),[storageError,setStorageError]=useState(loaded.error),[readBlocked,setReadBlocked]=useState(!!loaded.error),[generation,setGeneration]=useState(0);const expectedRaw=useRef(loaded.raw),epoch=useRef(0);
 useEffect(()=>{if(readBlocked)return;try{expectedRaw.current=saveFamily(localStorage,family,expectedRaw.current);setStorageError('');}catch(error){setStorageError(error instanceof Error&&/^(另一页面|存在尚未)/.test(error.message)?error.message:'本机空间不足或未允许保存，暂时无法保存学习记录。');}},[family,readBlocked]);
 const ownerId=family.activeId;
 const setProgress=useCallback<Dispatch<SetStateAction<Progress>>>(action=>setFamily(f=>epoch.current===generation?changeProgress(f,ownerId,p=>typeof action==='function'?action(p):action):f),[ownerId,generation]);
 const progress=useMemo(()=>activeProgress(family),[family]);
 const add=useCallback((buddy:Buddy)=>setFamily(f=>addProfile(f,buddy)),[]),switchTo=useCallback((id:string)=>setFamily(f=>switchProfile(f,id)),[]);
 const eraseAll=useCallback(()=>{try{eraseFamily(localStorage);epoch.current++;expectedRaw.current=null;setGeneration(epoch.current);setReadBlocked(false);setFamily(createFamily());setStorageError('');}catch{setStorageError('浏览器没有允许完整删除，请家长在浏览器的站点设置中清除本应用数据。');}},[]);
 return <FamilyContext.Provider value={{family,generation,progress,setProgress,storageError,add,switchTo,eraseAll}}>{children}</FamilyContext.Provider>;
}
export function useFamily(){const ctx=useContext(FamilyContext);if(!ctx)throw Error('Missing family provider');return ctx;}
