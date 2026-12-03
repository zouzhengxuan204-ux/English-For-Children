import {createContext,useContext,type Dispatch,type SetStateAction} from 'react';
import type {Progress} from './lib/progress';
import type {Accent} from './data/curriculum';
export interface AppContext {progress:Progress;setProgress:Dispatch<SetStateAction<Progress>>;speak:(text:string,accent?:Accent,slow?:boolean)=>Promise<boolean>;notify:(text:string)=>void;voicesRevision:number;finish:(id:string)=>void;answer:(id:string,correct:boolean)=>void}
export const Context=createContext<AppContext|null>(null);
export function useApp(){const value=useContext(Context);if(!value)throw Error('Missing app context');return value;}
