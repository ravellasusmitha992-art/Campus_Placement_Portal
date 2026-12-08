import {number,mean,group} from './numbers.js';
export function aptitude(rows){
    let total=0,correct=0,minutes=0;
    for(const r of rows){const t=number(r.total),c=number(r.correct),m=number(r.minutes);if(t!==null&&c!==null&&t>0&&c>=0&&c<=t){total+=t;correct+=c;}if(m!==null&&m>=0)minutes+=m;}
    return {sessions:rows.length,total,correct,minutes,accuracy:total?100*correct/total:null};
}
export function interviews(rows){return {sessions:rows.length,score:mean(rows.map(r=>number(r.score)).filter(n=>n===null||n>=0&&n<=100)),minutes:rows.reduce((sum,r)=>sum+Math.max(0,number(r.minutes)||0),0)};}
export function topicStats(rows){return [...group(rows,'topic')].map(([label,items])=>({label,...aptitude(items)})).sort((a,b)=>b.total-a.total);}
export function roundStats(rows){return [...group(rows,'round')].map(([label,items])=>({label,...interviews(items)})).sort((a,b)=>b.sessions-a.sessions);}
export function skillGaps(rows){return rows.map(r=>({title:r.title,current:number(r.current),target:number(r.target)})).filter(r=>r.current!==null&&r.target!==null&&r.current>=0&&r.target<=100&&r.target>r.current).map(r=>({...r,gap:r.target-r.current})).sort((a,b)=>b.gap-a.gap);}
