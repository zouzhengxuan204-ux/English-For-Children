const status=document.querySelector('#status'),host=document.querySelector('#samples'),exportButton=document.querySelector('#export');
const make=(tag,text)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;return e;};
let packet,records={},key;
function summary(){const entries=Object.values(records);status.textContent=`已填写 ${entries.filter(r=>r.result!=='pending').length} / 40 个音频结论；未听审不会计为通过。`;}
function save(){try{localStorage.setItem(key,JSON.stringify(records));summary();}catch{status.textContent='浏览器未允许保存草稿，请导出记录后再关闭。';}}
try{
 const response=await fetch('./audio-review.json');if(!response.ok)throw Error('packet unavailable');packet=await response.json();key='lea-audio-review:'+packet.reviewId;
 try{records=JSON.parse(localStorage.getItem(key)||'{}');if(!records||Array.isArray(records)||typeof records!=='object')records={};}catch{records={};}
 for(const item of packet.instructions)document.querySelector('#instructions').append(make('li',item));
 for(const [i,sample]of packet.samples.entries()){
  const article=make('article'),heading=make('h2',`${i+1}. ${sample.text}`),meta=make('p',`${sample.speaker} · ${sample.category} · ${sample.contexts.map(c=>[c.storyId,c.sceneId].filter(Boolean).join(' / ')).join('；')}`);meta.className='meta';article.append(heading,meta);const pair=make('div');pair.className='pair';
  for(const accent of ['en-US','en-GB']){
   const clip=sample.clips[accent],box=make('div');box.className='clip';const audio=make('audio');audio.controls=true;audio.preload='none';audio.src=clip.audioFile;audio.setAttribute('aria-label',`${sample.text} ${accent}`);audio.addEventListener('play',()=>document.querySelectorAll('audio').forEach(other=>{if(other!==audio)other.pause();}));audio.addEventListener('error',()=>{status.textContent='这条音频加载失败，请联网后重新加载本页。';});
   box.append(make('h3',accent==='en-US'?'American English':'British English'),audio,make('small',`${clip.source} · ${clip.duration}s`),make('small',`技术抽查：均值 ${clip.technical.meanDb} dB，峰值 ${clip.technical.peakDb} dB；${clip.technical.flags.join(' / ')||'没有触发音量/时长异常阈值'}。不等于音质通过。`));
   const label=make('label','人工听审结论'),select=make('select');select.setAttribute('aria-label',`${sample.text} ${accent} 听审结论`);for(const [value,text]of [['pending','未审核'],['needs-fix','需要修改'],['listening-pass-sync-pending','声音听审通过；画面同步未检查'],['reviewed-pass','声音和对应画面已人工检查通过']]){const option=make('option',text);option.value=value;select.append(option);}const draft=records[clip.audioId];select.value=['pending','needs-fix','listening-pass-sync-pending','reviewed-pass'].includes(draft?.result)?draft.result:'pending';
   const notesLabel=make('label','问题与审核备注（不要填写儿童姓名）'),notes=make('textarea');notes.rows=3;notes.maxLength=2000;notes.value=typeof draft?.notes==='string'?draft.notes:'';notes.setAttribute('aria-label',`${sample.text} ${accent} 审核备注`);
   const update=()=>{records[clip.audioId]={result:select.value,notes:notes.value,updatedAt:new Date().toISOString(),sha256:clip.sha256};save();};select.addEventListener('change',update);notes.addEventListener('input',update);label.append(select);notesLabel.append(notes);box.append(label,notesLabel,make('small',clip.audioId));pair.append(box);
  }article.append(pair);host.append(article);
 }summary();exportButton.disabled=false;
 exportButton.addEventListener('click',()=>{const exportData={schemaVersion:1,reviewId:packet.reviewId,exportedAt:new Date().toISOString(),records:packet.samples.flatMap(s=>Object.entries(s.clips).map(([accent,c])=>({audioId:c.audioId,text:s.text,accent,character:s.speaker,sha256:c.sha256,...(records[c.audioId]??{result:'pending',notes:''})})))};const url=URL.createObjectURL(new Blob([JSON.stringify(exportData,null,2)],{type:'application/json'}));const link=make('a');link.href=url;link.download='little-english-audio-review.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});
}catch{status.textContent='听审包暂时无法打开。请检查网络并刷新；没有任何条目会被自动标记通过。';}
