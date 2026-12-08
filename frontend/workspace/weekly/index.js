import {currentUser,readAll,node,link,showError,download} from '../hub-data.js';
import {weekOf,moveWeek} from './week.js';
import {summarize,summaryText} from './review.js';
import {noteStore} from './notes.js';
import {stat} from '../insights/render.js';
const $=id=>document.getElementById(id);
try{
 const user=currentUser(),store=noteStore(user);let week=weekOf(new Date()),summary,dirty=false;
 const form=$('review');const values=()=>Object.fromEntries(new FormData(form));
 function render(){summary=summarize(readAll(user),week);$('range').textContent=`${week.start} – ${week.end}`;$('stats').replaceChildren(stat('Dated activities',summary.activity.length),stat('Deadlines',summary.deadlines.length),stat('Interview sessions',summary.practice),stat('Aptitude sessions',summary.aptitude));$('deadlines').replaceChildren();if(!summary.deadlines.length)$('deadlines').append(node('p','No deadlines recorded.'));for(const e of summary.deadlines){const card=node('article',null,'workspace-record');card.append(node('h3',e.title),node('p',`${e.date} · ${e.field} · ${e.status}`),link(e.module));$('deadlines').append(card);}const notes=store.get(week);for(const k of ['wins','challenges','next'])form.elements.namedItem(k).value=notes[k]||'';dirty=false;}
 function navigate(date){if(dirty&&!confirm('Discard unsaved reflection?'))return;try{week=weekOf(date);render();}catch(error){showError(error);}}
 $('prev').onclick=()=>navigate(moveWeek(week.date,-1));$('next').onclick=()=>navigate(moveWeek(week.date,1));$('today').onclick=()=>navigate(new Date());
 form.oninput=()=>{dirty=true;};form.onsubmit=event=>{event.preventDefault();try{store.save(week,values());dirty=false;$('message').textContent='Reflection saved.';}catch(error){showError(error);}};
 $('export').onclick=()=>download(summaryText(week,summary,values()),`review-${week.start}.txt`,'text/plain');
 window.addEventListener('beforeunload',event=>{if(dirty){event.preventDefault();event.returnValue='';}});render();
}catch(error){showError(error);}
