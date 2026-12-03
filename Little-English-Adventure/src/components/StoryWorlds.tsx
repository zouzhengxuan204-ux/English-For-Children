import {HawkerPreview} from './HawkerArt';
import {ParkBackdrop,Balloon} from './ParkArt';
import {Character} from './StoryArt';
import {Icon} from './UI';
import {useApp} from '../state';
import {lunchEpisode} from '../content/episodes/luna-lunch';
import {getStoryLearning} from '../features/learning/storyRecords';

export function StoryWorlds({onOpen}:{onOpen:(region:'shanghai'|'singapore')=>void}){return <section aria-label="选择故事世界" className="story-worlds"><button onClick={()=>onOpen('shanghai')} className="world-portal"><div className="portal-art park-preview"><ParkBackdrop/><div className="preview-momo"><Character id="momo"/></div><div className="preview-balloon"><Balloon/></div></div><div><small>SHANGHAI · 01</small><h2>上海冒险世界</h2><p>去公园，帮 Momo 找气球</p><Icon name="play"/></div></button><button onClick={()=>onOpen('singapore')} className="world-portal"><HawkerPreview/><div><small>SINGAPORE · 02</small><h2>新加坡冒险世界</h2><p>去小贩中心，和 Luna 吃午饭</p><Icon name="play"/></div></button></section>;}
export function SingaporeStory({onStart}:{onStart:()=>void}){const {progress}=useApp();const c=getStoryLearning(progress,lunchEpisode.id).checkpoint;return <section className="shanghai-story singapore-story"><HawkerPreview/><div className="pilot-intro"><span className="section-kicker">EPISODE 02 · A KIND LITTLE LUNCH</span><h2>Luna’s Lunch<br/>Adventure</h2><p className="pilot-subtitle">Luna 的午餐小冒险</p><p>新加坡的小贩中心热热闹闹。<br/>Luna 饿了，帮她点一份午饭吧。</p><div className="pilot-tags"><span>基础句子 · 可亲子陪伴</span><span>约 3–5 分钟</span><span>美音 / 英音</span></div><button className="button primary" onClick={onStart}><Icon name="play"/>{c.completed?'再和 Luna 吃一次午饭':c.updatedAt?`从第 ${c.sceneIndex+1} 幕继续`:'和 Luna 一起吃午饭'}</button><small>6 幕原创动画 · 送水 / 点餐 / 水果分支 / 图片排序</small></div></section>;}
