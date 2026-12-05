(()=>{
'use strict';
const KEY='bunked.v3.subjects';
const $=id=>document.getElementById(id);
const safe=fn=>{try{fn()}catch(e){console.error('BUNKED V4:',e)}};
const read=()=>{try{const x=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(x)?x:[]}catch{return[]}};
const dateKey=x=>{const d=new Date(x);return Number.isNaN(d.getTime())?'':d.toISOString().slice(0,10)};
const allEntries=subjects=>subjects.flatMap(s=>(s.history||[]).map(e=>({...e,subjectId:s.id,subjectName:s.name}))).filter(e=>dateKey(e.at));
function renderHeat(){
 const subjects=read(),select=$('heatmapSubject'),old=select.value;
 select.innerHTML='<option value="all">All subjects</option>'+subjects.map(s=>'<option value="'+String(s.id).replace(/"/g,'&quot;')+'">'+String(s.name).replace(/[&<>"]/g,'')+'</option>').join('');
 if([...select.options].some(o=>o.value===old))select.value=old;
 const entries=allEntries(subjects).filter(e=>select.value==='all'||e.subjectId===select.value),map=new Map();
 entries.forEach(e=>{const k=e.dateKey||dateKey(e.at);if(!map.has(k))map.set(k,{p:0,a:0});e.attended?map.get(k).p++:map.get(k).a++});
 const end=new Date();end.setHours(12,0,0,0);const start=new Date(end);start.setDate(end.getDate()-181);start.setDate(start.getDate()-((start.getDay()+6)%7));
 let out='';for(let w=0;w<27;w++){out+='<div class="heat-week">';for(let d=0;d<7;d++){const x=new Date(start);x.setDate(start.getDate()+w*7+d);const k=dateKey(x),v=map.get(k),level=v?(v.p?Math.min(4,Math.max(1,v.p)):1):0,label=v?(v.p+' present, '+v.a+' absent'):'No record';out+='<span class="heat-cell h'+level+'" title="'+k+': '+label+'"></span>'}out+='</div>'} $('heatmapGrid').innerHTML=out;
}
function renderAnalytics(){
 const subjects=read(),entries=allEntries(subjects),p=entries.filter(e=>e.attended).length,a=entries.length-p,pct=entries.length?p/entries.length*100:0;
 const totals=subjects.reduce((o,s)=>({held:o.held+(+s.held||0),att:o.att+(+s.attended||0)}),{held:0,att:0});
 $('analyticsSummary').innerHTML=[['OVERALL ATTENDANCE',totals.held?(totals.att/totals.held*100).toFixed(1)+'%':'—'],['CLASSES LOGGED',entries.length],['PRESENT LOGS',p],['ABSENT LOGS',a]].map(x=>'<div class="analytics-stat"><small>'+x[0]+'</small><b>'+x[1]+'</b></div>').join('');
 const months=[];for(let i=5;i>=0;i--){const d=new Date();d.setDate(1);d.setMonth(d.getMonth()-i);const k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0'),arr=entries.filter(e=>dateKey(e.at).startsWith(k)),rate=arr.length?arr.filter(e=>e.attended).length/arr.length*100:0;months.push({label:d.toLocaleString(undefined,{month:'short'}),rate,count:arr.length})}
 $('monthlyChart').innerHTML=months.map(m=>'<div class="month-bar"><div class="bar-track"><i style="height:'+m.rate+'%"></i></div><b>'+Math.round(m.rate)+'%</b><small>'+m.label+'</small></div>').join('');
}
function renderAwards(){
 const entries=allEntries(read()),present=entries.filter(e=>e.attended).length,days=[...new Set(entries.filter(e=>e.attended).map(e=>dateKey(e.at)))].sort(),xp=present*10+days.length*5+Math.max(0,entries.length-1)*2,level=Math.floor(xp/100)+1,within=xp%100;
 let streak=0,run=0,prev=null;days.forEach(k=>{const d=new Date(k+'T12:00:00');if(prev){const gap=(d-prev)/86400000;if(gap===1)run++;else run=1}else run=1;streak=Math.max(streak,run);prev=d});
 $('xpTotal').textContent=xp+' XP';$('levelName').textContent='LEVEL '+level+' · '+(level>=5?'LEGEND':level>=3?'REGULAR':'STARTER');$('xpNext').textContent=within+' / 100 XP';$('levelFill').style.width=within+'%';
 const awards=[['First step','Log your first attended class',present>=1,'✦'],['Five strong','Attend 5 classes',present>=5,'05'],['Ten in','Attend 10 classes',present>=10,'10'],['Consistency','Build a 3-day attendance streak',streak>=3,'↗'],['On a roll','Build a 7-day attendance streak',streak>=7,'⚡'],['Century club','Earn 100 XP',xp>=100,'★']];
 $('achievementGrid').innerHTML=awards.map(a=>'<article class="award '+(a[2]?'unlocked':'')+'"><span>'+a[3]+'</span><b>'+a[0]+'</b><small>'+a[1]+'</small><em>'+(a[2]?'UNLOCKED':'LOCKED')+'</em></article>').join('');
}
function render(){renderHeat();renderAnalytics();renderAwards()}
document.addEventListener('change',e=>{if(e.target.id==='heatmapSubject')renderHeat()});
document.addEventListener('click',e=>{if(e.target.closest('#presentBtn,#absentBtn,#createSubject,#deleteSubject,[data-calendar-status],#clearCalendarDate,#demoBtn'))setTimeout(render,80)});
window.addEventListener('storage',render);
const obs=new MutationObserver(()=>{if($('subjectTabs')?.children.length)render()});obs.observe($('subjectTabs'),{childList:true});
document.querySelectorAll('.mobile-dock a').forEach(a=>a.addEventListener('click',()=>{document.querySelectorAll('.mobile-dock a').forEach(x=>x.classList.toggle('active',x===a))}));
render();
})();