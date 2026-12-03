// @vitest-environment jsdom
import React from 'react';
import {afterEach,beforeEach,it,expect,vi} from 'vitest';
import {render,screen,fireEvent,cleanup,act} from '@testing-library/react';
import App from '../src/App';
import {FAMILY_KEY} from '../src/lib/family';
vi.mock('../src/lib/audio',()=>({audioService:{init:vi.fn(async()=>{}),stop:vi.fn(),play:vi.fn(async()=>true),source:vi.fn(()=> 'Kokoro'),effect:vi.fn(),voices:vi.fn(()=>[])}}));
beforeEach(()=>{localStorage.clear();window.scrollTo=vi.fn();});afterEach(cleanup);
it('starts Shanghai from the primary button after independent age and level selection',async()=>{render(<App/>);fireEvent.click(screen.getByRole('button',{name:'开始故事冒险'}));fireEvent.change(screen.getByRole('combobox',{name:'孩子的年龄段'}),{target:{value:'9–10'}});fireEvent.click(screen.getByRole('button',{name:/LEVEL 1.*小小探索家/}));await act(async()=>{});expect(screen.getByRole('button',{name:'开始播放'})).toBeTruthy();const saved=JSON.parse(localStorage.getItem(FAMILY_KEY)!).profiles[0].progress;expect(saved.ageBand).toBe('9–10');expect(saved.level).toBe(1);});
it('opens Singapore from home and keeps that selection through first-time setup',async()=>{render(<App/>);fireEvent.click(screen.getByRole('button',{name:/SINGAPORE · 02 新加坡冒险世界/}));fireEvent.click(screen.getByRole('button',{name:'和 Luna 一起吃午饭'}));fireEvent.click(screen.getByRole('button',{name:/LEVEL 2.*勇敢冒险家/}));await act(async()=>{});expect(screen.getByText('SINGAPORE HAWKER CENTRE · EPISODE 02')).toBeTruthy();fireEvent.click(screen.getByRole('button',{name:'关闭',exact:true}));expect(screen.queryByRole('button',{name:'开始播放'})).toBeNull();expect(screen.getByRole('heading',{name:'热热闹闹的小贩中心'})).toBeTruthy();});
