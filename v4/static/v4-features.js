(()=>{
'use strict';
const KEY='bunked.v3.subjects';
const $=id=>document.getElementById(id);
const safe=fn=>{try{fn()}catch(e){console.error('BUNKED V4:',e)}};
const read=()=>{try{const x=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(x)?x:[]}catch{return[]}};
const dateKey=x=>{if(typeof x==='string' && /^\d{4}-\d{2}-\d{2}$/.test(x))return x;const d=new Date(x);return Number.isNaN(d.getTime())?'':[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
const allEntries=subjects=>subjects.flatMap(s=>(s.history||[]).map(e=>({...e,subjectId:s.id,subjectName:s.name}))).filter(e=>dateKey(e.at));
function renderHeat(){
 const subjects=read(),select=$('heatmapSubject'),old=select.value;
 select.innerHTML='<option value="all">All subjects</option>'+subjects.map(s=>'<option value="'+String(s.id).replace(/"/g,'&quot;')+'">'+String(s.name).replace(/[&<>"]/g,'')+'</option>').join('');
 if([...select.options].some(o=>o.value===old))select.value=old;
 const entries=allEntries(subjects).filter(e=>e.status!=='no_class'&&(select.value==='all'||e.subjectId===select.value)),map=new Map();
 entries.forEach(e=>{const k=e.dateKey||dateKey(e.at);if(!map.has(k))map.set(k,{p:0,a:0});e.attended?map.get(k).p++:map.get(k).a++});
 const end=new Date();end.setHours(12,0,0,0);const start=new Date(end);start.setDate(end.getDate()-181);start.setDate(start.getDate()-((start.getDay()+6)%7));
 let out='';for(let w=0;w<27;w++){out+='<div class="heat-week">';for(let d=0;d<7;d++){const x=new Date(start);x.setDate(start.getDate()+w*7+d);const k=dateKey(x),v=map.get(k),level=v?(v.p?Math.min(4,Math.max(1,v.p)):1):0,label=v?(v.p+' present, '+v.a+' absent'):'No record';out+='<span class="heat-cell h'+level+'" title="'+k+': '+label+'"></span>'}out+='</div>'} $('heatmapGrid').innerHTML=out;
}
function renderAnalytics(){
 const subjects=read(),entries=allEntries(subjects).filter(e=>e.status!=='no_class'),p=entries.filter(e=>e.attended).length,a=entries.length-p;
 const totals=subjects.reduce((o,s)=>({held:o.held+(+s.held||0),att:o.att+(+s.attended||0)}),{held:0,att:0});
 const overall=totals.held?totals.att/totals.held*100:0;
 const stats=[
  {icon:'◉',label:'OVERALL ATTENDANCE',value:totals.held?overall.toFixed(1)+'%':'—',meta:totals.held?(overall>=75?'Above 75% target':'Below 75% target'):'Add class totals to begin',tone:overall>=75?'good':'warn',width:totals.held?Math.min(100,overall):0},
  {icon:'▤',label:'CLASSES LOGGED',value:String(entries.length),meta:'Recorded sessions',tone:'blue',width:entries.length?100:0},
  {icon:'✓',label:'PRESENT LOGS',value:String(p),meta:entries.length?Math.round(p/entries.length*100)+'% of logged classes':'No records yet',tone:'good',width:entries.length?p/entries.length*100:0},
  {icon:'×',label:'ABSENT LOGS',value:String(a),meta:entries.length?Math.round(a/entries.length*100)+'% of logged classes':'No records yet',tone:'warn',width:entries.length?a/entries.length*100:0}
 ];
 $('analyticsSummary').innerHTML=stats.map(x=>'<article class="analytics-stat '+x.tone+'"><div class="analytics-stat-top"><span class="analytics-icon">'+x.icon+'</span><small>'+x.label+'</small></div><b>'+x.value+'</b><div class="analytics-stat-foot"><span>'+x.meta+'</span></div><div class="analytics-mini-track"><i style="width:'+x.width+'%"></i></div></article>').join('');
 const mode=document.querySelector('[data-range].active')?.dataset.range||'monthly',points=[];
 if(mode==='thismonth'){
  const now=new Date(),year=now.getFullYear(),month=now.getMonth(),last=new Date(year,month+1,0).getDate();
  for(let start=1,week=1;start<=last;start+=7,week++){const end=Math.min(start+6,last),arr=entries.filter(e=>{const key=e.dateKey||dateKey(e.at);return key>=dateKey(new Date(year,month,start))&&key<=dateKey(new Date(year,month,end))}),rate=arr.length?arr.filter(e=>e.attended).length/arr.length*100:0;points.push({label:'W'+week,rate,count:arr.length,active:now.getDate()>=start&&now.getDate()<=end})}
 }else if(mode==='weekly'){
  const today=new Date();today.setHours(12,0,0,0);
  for(let i=6;i>=0;i--){const d=new Date(today);d.setDate(today.getDate()-i);const key=dateKey(d),arr=entries.filter(e=>(e.dateKey||dateKey(e.at))===key),rate=arr.length?arr.filter(e=>e.attended).length/arr.length*100:0;points.push({label:d.toLocaleDateString(undefined,{weekday:'short'}),rate,count:arr.length,active:i===0})}
 }else{
  for(let i=5;i>=0;i--){const d=new Date();d.setDate(1);d.setMonth(d.getMonth()-i);const k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0'),arr=entries.filter(e=>(e.dateKey||dateKey(e.at)).startsWith(k)),rate=arr.length?arr.filter(e=>e.attended).length/arr.length*100:0;points.push({label:d.toLocaleString(undefined,{month:'short'}),rate,count:arr.length,active:i===0})}
 }
 const max=Math.max(100,...points.map(m=>m.rate));
 $('monthlyChart').innerHTML=points.map(m=>'<div class="month-bar '+(m.active?'current':'')+'"><div class="month-bar-head"><b>'+Math.round(m.rate)+'%</b><span>'+m.count+' '+(m.count===1?'class':'classes')+'</span></div><div class="bar-track"><i style="height:'+Math.max(m.count?5:2,m.rate/max*100)+'%"></i></div><small>'+m.label+'</small></div>').join('');
 const title=$('analyticsChartTitle');if(title)title.textContent=mode==='weekly'?'WEEKLY ATTENDANCE':mode==='thismonth'?'THIS MONTH · WEEK BY WEEK':'MONTHLY ATTENDANCE';
 const hint=$('analyticsChartHint');if(hint)hint.textContent=mode==='weekly'?'LAST 7 DAYS':mode==='thismonth'?'CURRENT MONTH · 7-DAY BLOCKS':'LAST 6 MONTHS';
}

function render(){renderAnalytics()}

document.addEventListener('click',e=>{if(e.target.closest('#presentBtn,#absentBtn,#createSubject,#deleteSubject,[data-calendar-status],#clearCalendarDate,#demoBtn'))setTimeout(render,80)});
document.addEventListener('click',e=>{const btn=e.target.closest('[data-range]');if(!btn)return;document.querySelectorAll('[data-range]').forEach(x=>{const active=x===btn;x.classList.toggle('active',active);x.setAttribute('aria-pressed',String(active))});renderAnalytics()});
window.addEventListener('storage',render);
const obs=new MutationObserver(()=>{if($('subjectTabs')?.children.length)render()});obs.observe($('subjectTabs'),{childList:true});
document.querySelectorAll('.mobile-dock a').forEach(a=>a.addEventListener('click',()=>{document.querySelectorAll('.mobile-dock a').forEach(x=>x.classList.toggle('active',x===a))}));
render();
})();