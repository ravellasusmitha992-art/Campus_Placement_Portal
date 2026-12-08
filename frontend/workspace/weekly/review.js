import {inWeek} from './week.js';
import {titleOf} from '../hub-data.js';
export function summarize(modules,week){
 const deadlines=[],activity=[];
 for(const module of modules){for(const row of module.rows){for(const field of module.config.fields){if(field.type!=='date'||!inWeek(row[field.key],week))continue;const event={title:titleOf(module,row),module,date:row[field.key],field:field.label,status:row.status||''};if(['due','deadline','followup'].includes(field.key))deadlines.push(event);else activity.push(event);}}}
 deadlines.sort((a,b)=>a.date.localeCompare(b.date));activity.sort((a,b)=>a.date.localeCompare(b.date));
 return {deadlines,activity,practice:activity.filter(e=>e.module.config.key==='practice').length,aptitude:activity.filter(e=>e.module.config.key==='aptitude').length};
}
export function summaryText(week,summary,notes){return [`Week ${week.start} – ${week.end}`,`Dated activities: ${summary.activity.length}`,`Interview practice: ${summary.practice}`,`Aptitude sessions: ${summary.aptitude}`,'Deadlines:',...summary.deadlines.map(e=>`${e.date} | ${e.module.label} | ${e.title} | ${e.status}`),'Wins:',notes.wins||'','Challenges:',notes.challenges||'','Next steps:',notes.next||''].join('\n');}
