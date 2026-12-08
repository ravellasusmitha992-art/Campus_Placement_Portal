import {currentUser,readAll,showError} from '../hub-data.js';
import {periodRows,format} from './numbers.js';
import {aptitude,interviews,topicStats,roundStats,skillGaps} from './performance.js';
import {stat,bars} from './render.js';
const $=id=>document.getElementById(id);
try{
 const user=currentUser();
 function render(){
 const data=Object.fromEntries(readAll(user).map(m=>[m.config.key,m.rows]));
 const days=Number($('period').value),a=periodRows(data.aptitude,days),i=periodRows(data.practice,days);
 const ap=aptitude(a),iv=interviews(i);
 $('stats').replaceChildren(stat('Questions',ap.total),stat('Weighted accuracy',format(ap.accuracy,'%')),stat('Interview sessions',iv.sessions),stat('Practice score',format(iv.score,'/100')),stat('Practice minutes',ap.minutes+iv.minutes));
 bars($('gaps'),skillGaps(data.skills),r=>`${r.current}% → ${r.target}% · gap ${r.gap} points`,r=>r.current);
 bars($('topics'),topicStats(a),r=>`${r.correct} / ${r.total} correct · ${format(r.accuracy,'%')}`,r=>r.accuracy);
 bars($('rounds'),roundStats(i),r=>`${r.sessions} sessions · ${format(r.score,'/100')}`,r=>r.score);
 }
 $('period').onchange=()=>{try{render();}catch(error){showError(error);}};render();
}catch(error){showError(error);}
