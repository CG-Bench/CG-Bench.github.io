'use strict';
const $=s=>document.querySelector(s);
const all=s=>[...document.querySelectorAll(s)];
const percent=(count,n)=>100*count/n;
const fmt=x=>x.toFixed(2);
const totals=r=>[percent(r.correct,r.n),r.miou,percent(r.passed,r.n)];
const rows=benchmark.agents;
const svg=id=>`<svg aria-hidden="true"><use href="#${id}"/></svg>`;
// Only aggregate human scores are available for the full CG-Bench 1.1 release.
const human=benchmark.human;
const overall=[{name:'Human',result:human},...rows.map(a=>({...a,result:a.metrics['All domains']}))];
const chart=$('#bars tbody');
chart.innerHTML=overall.map(({name,harness,result:r})=>{
  const cells=totals(r).map((v,i)=>`<td class="m${i}"><span>${fmt(v)}<small>%</small></span><div class="meter" aria-hidden="true"><i class="bar" style="width:${v}%"></i></div></td>`).join('');
  const sub=harness?`<span>+ ${harness}</span>`:'';
  return `<tr${r===human?' class="human"':''}><th scope="row">${name}${sub}</th>${cells}</tr>`;
}).join('');

// Condition on correct choices for each participant. The overview uses all questions.
$('#evidenceRows').innerHTML=overall.map(({name,harness,result})=>{
  const rate=percent(result.passed,result.correct);
  const label=harness?`<small>+ ${harness}</small>`:'';
  return `<li><span>${name}${label}</span><span class="pass-band" aria-hidden="true"><i style="width:${rate}%"></i></span><b>${fmt(rate)}%</b></li>`;
}).join('');

// Reference playback, the timeline and the scoring widget use the same interval.
const demo=$('#evaluation').dataset;
const originSeconds=Number(demo.excerptStart);
const refStart=(Number(demo.start)-originSeconds)*10;
const refEnd=(Number(demo.end)-originSeconds)*10;
const refLabel=stamp(refStart/10)+'–'+stamp(refEnd/10);
const refButton=$('#playReference');
for(const el of all('#playReference time, #evaluation .gold b, .track.ref + .range-title span:last-child')){
  el.textContent=refLabel;
}
refButton.onclick=()=>{
  openClip('Human annotation  ·  '+refLabel,refButton.dataset.src,$('.hero-still img').getAttribute('src'),
    $('.inspect-head p').textContent+'   '+$('#answer option[selected]').textContent+'.');
};

// Local excerpts begin at 07:45 and 27:30 of the source recording.
const viewer=$('#viewer'), player=$('#viewerVideo'), excerpt=$('#excerpt');
const sources={astra:'assets/video/astra.mp4',sand:'assets/video/sand.mp4'};
const clips={
  gpt:['GPT-6.3 Astra + Codex','astra','07:49–07:51.5','The U.S. flag is on the left. The citation shares 1.5 seconds with the annotation, giving an IoU of 1.5 / 4 = 0.375.'],
  claude:['Claude Opus 5.5 + Claude Code','sand','27:30–27:40','In this wider shot, the Texas flag is on the left. This clip has no overlap with the annotated upward shot at 07:50–07:53.']
};

function openClip(name,src,poster,note){
  excerpt.pause();
  $('#viewerTitle').textContent=name;
  $('#viewerNote').textContent=note;
  player.src=src;
  player.poster=poster;
  viewer.showModal();
  player.play().catch(()=>{});
}
for(const button of all('[data-clip]')) button.addEventListener('click',()=>{
  const [name,file,time,note]=clips[button.dataset.clip];
  openClip(name,sources[file],button.querySelector('img').getAttribute('src'),time+' · '+note);
});
viewer.addEventListener('close',()=>{player.pause();player.removeAttribute('src');player.load()});
viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close()});
$('#close').onclick=()=>viewer.close();

const left=$('#start'),right=$('#end'),answer=$('#answer');
function stamp(s){
  const d=originSeconds*10+Math.round(s*10);
  return String(Math.floor(d/600)).padStart(2,'0')+':'+String(Math.floor(d%600/10)).padStart(2,'0')+(d%10?'.'+d%10:'');
}
function score(event){
  let a=Math.round(10*Number(left.value)),b=Math.round(10*Number(right.value));
  if(event?.target===left)a=Math.min(a,b-1);
  else b=Math.max(b,a+1);
  left.value=a/10;right.value=b/10;
  left.setAttribute('aria-valuetext',stamp(a/10));right.setAttribute('aria-valuetext',stamp(b/10));
  left.style.zIndex=a>112?4:2;
  const lo=Math.max(a,refStart),hi=Math.min(b,refEnd),inter=Math.max(0,hi-lo),union=b-a+(refEnd-refStart)-inter;
  const iou=inter/union,correct=answer.selectedIndex===4,pass=correct&&10*inter>3*union;
  for(const [id,x,y] of [['citation',a,b],['reference',refStart,refEnd]]){
    const bar=$('#'+id);
    bar.style.left=x/1.2+'%';bar.style.width=(y-x)/1.2+'%';
    bar.firstChild.style.left=(lo-x)*100/(y-x)+'%';bar.firstChild.style.width=inter*100/(y-x)+'%';
  }
  $('#times').textContent=stamp(a/10)+'–'+stamp(b/10);
  $('#math').textContent='IoU = '+inter/10+' s / '+union/10+' s = '+iou.toFixed(3);
  $('#outcome').textContent=pass?'Joint pass':correct?'Fail · IoU ≤ 0.3':'Fail · wrong answer';
  $('#outcome').className=pass?'pass':'miss';
}
let playing=false;
let anim;
function stopAtEnd(){
  if(!playing)return;
  if(excerpt.currentTime>=Number(right.value)){excerpt.pause();return}
  anim=requestAnimationFrame(stopAtEnd);
}
function resetPlay(){cancelAnimationFrame(anim);playing=false;$('#review').innerHTML=svg('play')+'Play selection'}
for(const control of [left,right,answer]) control.addEventListener('input',e=>{
  excerpt.pause();score(e);
  if(control!==answer)excerpt.currentTime=Math.min(11.95,Number(control.value));
});
$('#reset').onclick=()=>{
  excerpt.pause();left.value=4;right.value=6.5;answer.selectedIndex=4;score();excerpt.currentTime=4;
};
$('#review').onclick=()=>{
  if(playing){excerpt.pause();return}
  playing=true;excerpt.currentTime=Number(left.value);
  $('#review').textContent='Pause selection';excerpt.play().then(stopAtEnd).catch(resetPlay);
};
excerpt.addEventListener('pause',resetPlay);
excerpt.addEventListener('timeupdate',()=>{if(playing&&excerpt.currentTime>=Number(right.value))excerpt.pause()});
score();

const domain=$('#domain');
for(const name of Object.keys(rows[0].metrics)){
  domain.add(new Option(name.replace('Electonic','Electronic'),name));
}
let release='hard',sortKey=4,order=-1,displayRows,columns;
function showRank(){
  const hard=release==='hard',d=domain.value;
  columns=hard?['Participant','Harness','MCQ Acc.','mIoU','Joint Acc.','Joint passes']:['Model','Clue Acc.','Long Acc.','mIoU','Rec.@IoU','Acc.@IoU','CRR','Open Acc.'];
  const source=hard?rows.map(r=>{
    const a=r.metrics[d];return [r.name,r.harness,...totals(a),a.passed];
  }):benchmark.original.map(([model,params,cf,lf,...values])=>[model,...values]);
  if(hard&&d==='All domains') source.push(['Human','',...totals(human),human.passed]);
  displayRows=source.sort((a,b)=>order*(typeof a[sortKey]==='number'?a[sortKey]-b[sortKey]:a[sortKey].localeCompare(b[sortKey])));
  $('#rankHead').innerHTML='<tr>'+columns.map((h,i)=>`<th scope="col" aria-sort="${i===sortKey?(order>0?'ascending':'descending'):'none'}"><button data-col="${i}">${h} <span>${i===sortKey?(order>0?'↑':'↓'):'↕'}</span></button></th>`).join('')+'</tr>';
  const n=rows[0].metrics[d].n;
  $('#rankRows').innerHTML=displayRows.map(r=>'<tr>'+r.map((v,i)=>{
    if(i===0)return '<th scope="row">'+v+'</th>';
    if(i===1&&hard&&!v)return '<td>—</td>';
    const label=typeof v==='string'?v:(hard&&i===5?v.toLocaleString('en-US')+' / '+n.toLocaleString('en-US'):fmt(v)+'%');
    return `<td class="${i===sortKey?'sorted':''}">${label}</td>`;
  }).join('')+'</tr>').join('');
  $('#population').innerHTML=hard?n.toLocaleString('en-US')+' questions · Joint passes require the correct option and temporal IoU &gt; 0.3.':'Original mini-set · 3,000 questions across 1,118 videos. Metrics follow the published CG-Bench leaderboard.';
  $('#splitInfo').hidden=!hard;$('#diagnostics').hidden=!hard;$('#archiveInfo').hidden=hard;
  domain.hidden=!hard;
  $('#hard').setAttribute('aria-pressed',String(hard));$('#original').setAttribute('aria-pressed',String(!hard));
}
$('#rankHead').onclick=e=>{
  const button=e.target.closest('button');if(!button)return;
  const i=Number(button.dataset.col);
  order=i===sortKey?-order:(typeof displayRows[0][i]==='string'?1:-1);sortKey=i;
  showRank();$('#rankHead [data-col="'+i+'"]').focus({preventScroll:true});
};
domain.onchange=showRank;
function switchRelease(id){
  release=id;sortKey=id==='hard'?4:5;order=-1;
  $('#tableView').scrollLeft=0;showRank();
}
for(const id of ['hard','original'])$('#'+id).onclick=()=>switchRelease(id);
$('#csv').onclick=()=>{
  const hard=release==='hard';
  const header=hard?['Domain','Participant','Harness','MCQ Acc. (%)','mIoU (%)','Joint Acc. (%)','Joint passes','Questions']:columns.map((v,i)=>i?v+' (%)':v);
  const values=displayRows.map(r=>hard?[domain.selectedOptions[0].text,...r,rows[0].metrics[domain.value].n]:r);
  const csv=[header,...values].map(row=>row.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\r\n');
  const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));
  const a=document.createElement('a');a.href=url;a.download=hard?'cgbench-1.1-'+domain.value.replace(/[^a-z0-9]+/gi,'-')+'.csv':'cgbench-original-mini.csv';a.click();
  setTimeout(()=>URL.revokeObjectURL(url),2000);
};
showRank();
const bib=$('#bibtex'), disclosure=$('#toggleBib'), copyLabel=$('#copy span');
function showBib(expanded){
  bib.hidden=!expanded;
  disclosure.setAttribute('aria-expanded',String(expanded));
  disclosure.title=expanded?'Hide BibTeX':'Show BibTeX';
  disclosure.setAttribute('aria-label',disclosure.title);
}
disclosure.onclick=()=>{
  showBib(bib.hidden);
  if(!bib.hidden)bib.scrollIntoView({block:'nearest'});
};
let copyTimer;
$('#copy').onclick=async ()=>{
  let copied=false;
  try{
    await navigator.clipboard.writeText(bib.textContent);
    copied=true;
  }catch{
    // Browsers without clipboard permission can copy the visible selection.
    const wasHidden=bib.hidden;
    showBib(true);
    const range=document.createRange(), selection=window.getSelection();
    range.selectNodeContents(bib);
    selection.removeAllRanges();
    selection.addRange(range);
    try{copied=document.execCommand('copy')}catch{}
    if(copied){
      selection.removeAllRanges();
      if(wasHidden)showBib(false);
    }else bib.scrollIntoView({block:'nearest'});
  }
  copyLabel.textContent=copied?'Copied':'Select and copy';
  clearTimeout(copyTimer);
  copyTimer=setTimeout(()=>{copyLabel.textContent='Copy BibTeX'},2000);
};

const threshold=$('#threshold');
for(let i=0;i<10;i++)threshold.add(new Option((i/10).toFixed(1),i,false,i===3));
function sensitivity(){
  $('#testRows').innerHTML=rows.map(agent=>{
    const r=agent.metrics['All domains'],count=agent.passCounts[+threshold.value];
    return `<tr><th scope="row">${agent.name} <span>+ ${agent.harness}</span></th><td>${r.correct}</td><td>${count}</td><td>${fmt(percent(count,r.correct))}%</td><td class="sorted">${fmt(percent(count,r.n))}%</td></tr>`;
  }).join('');
}
threshold.onchange=sensitivity;
sensitivity();
