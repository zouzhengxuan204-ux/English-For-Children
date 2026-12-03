// @vitest-environment jsdom
import React from 'react';
import axe from 'axe-core';
import {afterEach,beforeEach,expect,it,vi} from 'vitest';
import {act,cleanup,fireEvent,render,screen} from '@testing-library/react';
import App from '../src/App';
import {FamilyProvider} from '../src/features/family/FamilyContext';
import {FamilyProfiles} from '../src/components/FamilyProfiles';
vi.mock('../src/lib/audio',()=>({audioService:{init:vi.fn(async()=>{}),stop:vi.fn(),play:vi.fn(async(_t,_a,_s,onStart)=>{onStart?.();return true;}),source:()=> '测试音源',available:()=>true,effect:vi.fn(),voices:()=>[],manifest:{version:1,clips:{}}}}));
beforeEach(()=>{localStorage.clear();vi.stubGlobal('scrollTo',vi.fn());document.documentElement.lang='zh-CN';document.title='Little English Adventure';});
afterEach(()=>{cleanup();vi.unstubAllGlobals();});
async function semantics(){
 // jsdom has no rendered pixels. Contrast, target geometry and animation require browser/device checks.
 const result=await axe.run(document.body,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']},rules:{'color-contrast':{enabled:false}}});
 expect(result.violations.map(v=>({id:v.id,help:v.help,targets:v.nodes.map(n=>n.target)}))).toEqual([]);
}
it('home, level selection and active story expose labelled, valid controls',async()=>{
 render(<App/>);await semantics();fireEvent.click(screen.getByRole('button',{name:'开始故事冒险'}));fireEvent.click(screen.getByRole('button',{name:'走进公园，开始故事'}));await semantics();fireEvent.click(screen.getByRole('button',{name:/LEVEL 1.*小小探索家/}));fireEvent.click(await screen.findByRole('button',{name:'开始播放'}));await act(async()=>{});fireEvent.click(screen.getByRole('checkbox',{name:'连续播放'}));await semantics();
},20000);
it('local family profile and explicit deletion controls have accessible names',async()=>{render(<main><FamilyProvider><FamilyProfiles/></FamilyProvider></main>);fireEvent.click(screen.getByText('家庭数据管理'));await semantics();});
