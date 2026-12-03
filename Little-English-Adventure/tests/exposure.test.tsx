// @vitest-environment jsdom
import React,{useState} from 'react';
import {afterEach,it,expect,vi} from 'vitest';
import {render,screen,fireEvent,act,cleanup} from '@testing-library/react';
import {WordLesson,Game} from '../src/components/Activities';
import {Context} from '../src/state';
import {themes} from '../src/data/curriculum';
import {initialProgress,recordEncounter,recordAnswer,type Progress} from '../src/lib/progress';
vi.mock('../src/lib/audio',()=>({audioService:{stop:vi.fn(),source:()=> 'test source'}}));
const speak=vi.fn(async()=>true);
function Harness({explore=false}:{explore?:boolean}){const [progress,setProgress]=useState<Progress>({...initialProgress(),level:1});return <Context.Provider value={{progress,setProgress:setProgress as React.Dispatch<React.SetStateAction<Progress>>,speak,notify:vi.fn(),voicesRevision:0,finish:vi.fn(),answer:(id,correct)=>setProgress(p=>recordAnswer(p,id,correct))}}>{explore?<Game kind="explore" theme={themes[0]} onDone={vi.fn()}/>:<WordLesson theme={themes[0]} onGame={vi.fn()}/>}<output data-testid="reviews">{JSON.stringify(progress.reviews)}</output></Context.Provider>;}
afterEach(()=>{cleanup();vi.clearAllMocks();speak.mockReset().mockResolvedValue(true);});
it('page navigation is not a correct answer; only successfully heard audio records exposure',async()=>{render(<Harness/>);fireEvent.click(screen.getByRole('button',{name:'认识下一个'}));expect(screen.getByTestId('reviews').textContent).toBe('{}');fireEvent.click(screen.getByRole('button',{name:'听一听',exact:true}));await act(async()=>{});const word=themes[0].words[1],rows=JSON.parse(screen.getByTestId('reviews').textContent!);expect(rows[word.id].seen).toBe(1);expect(rows[word.id].streak).toBe(0);expect(rows[word.id].last).toBe(0);speak.mockResolvedValueOnce(false);fireEvent.click(screen.getByRole('button',{name:'听 '+word.zh}));await act(async()=>{});expect(JSON.parse(screen.getByTestId('reviews').textContent!)[word.id].seen).toBe(1);});
it('repeated listening cannot postpone or advance spaced recall',()=>{const time=1700000000000;let p=recordAnswer(initialProgress(),'cat',true,time);const original=p.reviews.cat;p=recordEncounter(p,'cat',time+5000);p=recordEncounter(p,'cat',time+86400000);expect(p.reviews.cat.streak).toBe(original.streak);expect(p.reviews.cat.due).toBe(original.due);expect(p.reviews.cat.last).toBe(original.last);});
it('trying a movement earns participation without inventing recall accuracy',async()=>{render(<Harness explore/>);fireEvent.click(screen.getByRole('button',{name:/我试过啦/}));expect(screen.getByTestId('reviews').textContent).toBe('{}');fireEvent.click(screen.getByRole('button',{name:'听一听',exact:true}));await act(async()=>{});const rows=Object.values(JSON.parse(screen.getByTestId('reviews').textContent!)) as {seen:number;streak:number;last:number}[];expect(rows).toHaveLength(1);expect(rows[0]).toMatchObject({seen:1,streak:0,last:0});});

