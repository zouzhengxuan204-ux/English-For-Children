import {useApp} from '../state';
import {balloonEpisode,balloonConcepts} from '../content/episodes/momo-balloon';
import {lunchEpisode} from '../content/episodes/luna-lunch';
import {allStoryEvents,getStoryLearning} from '../features/learning/storyRecords';
import {transferEvidence} from '../features/learning/recall';
import {reviewSuggestion} from '../features/learning/pilot';

const concepts=[...balloonConcepts,...[
 ['concept_state_hungry','hungry','饿了'],['concept_food_rice','rice','米饭'],['concept_food_noodles','noodles','面条'],['concept_drink_water','water','水'],['concept_expression_please','please','礼貌请求']
].map(([id,expression,zh])=>({id,expression,zh}))];
export function StoryLearningReport(){
 const {progress}=useApp();const events=allStoryEvents(progress);
 return <section className="pilot-report"><h3>故事里的学习足迹</h3><div className="parent-themes">{[balloonEpisode,lunchEpisode].map(ep=>{const {checkpoint,events:rows}=getStoryLearning(progress,ep.id);return <div key={ep.id}><strong>{ep.zh}</strong><p>{progress.completed.includes('pilot:'+ep.id)?(checkpoint.completed?'已完成整集':`已完成过 · 本次第 ${checkpoint.sceneIndex+1} 幕`):checkpoint.updatedAt?`上次来到第 ${checkpoint.sceneIndex+1} 幕`:'还没有开始'} · {rows.filter(e=>e.activityType==='encounter').length} 次声音与画面关联</p></div>;})}</div><div className="pilot-learning-grid">{concepts.map(concept=>{const rows=events.filter(e=>e.conceptId===concept.id);const successes=rows.filter(e=>e.outcome==='correct');const hints=rows.filter(e=>e.activityType==='hint'||e.outcome==='retry');const contexts=new Set(rows.filter(e=>e.activityType==='encounter').map(e=>e.storyId));const review=reviewSuggestion(events,concept.id);const transfer=transferEvidence(events,concept.id);return <div key={concept.id}><strong>{concept.expression}<small>{concept.zh}</small></strong><p>{!rows.length?'等你来发现':successes.length?`回应 ${successes.length} 次 · 提示 / 再试 ${hints.length} 次`:'在故事中听过，尚无独立回忆记录'}</p>{contexts.size>1&&<p>在 {contexts.size} 个故事画面中听过；不等于已能迁移理解。</p>}{transfer.independent+transfer.assisted>0&&<p>跨故事画面回应：无提示 {transfer.independent} 次，借助提示 {transfer.assisted} 次。</p>}<span>{review?(review.isDue?'可以温柔地再见一次':`建议 ${new Date(review.due).toLocaleDateString('zh-CN')} 再见`):'从画面开始理解'}</span></div>;})}</div><p className="muted">这是参与记录，不是能力诊断。观看模式不算独立识别；水果偏好没有对错，不记为识别成功。red 会在红气球和红苹果两个情境中出现。只有听过另一故事且实际回应新图，才记录跨故事画面回应。</p></section>;
}
