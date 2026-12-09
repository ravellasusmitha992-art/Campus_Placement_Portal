export const adherence = r => Math.round(100*Number(r.actual)/Math.max(1,Number(r.planned)));
export const summary = rows => {const completed=rows.filter(r=>r.status==="Completed");return {Sessions:rows.length,"Study hours":(rows.reduce((s,r)=>s+Number(r.actual),0)/60).toFixed(1),"Average focus":completed.length?(completed.reduce((s,r)=>s+Number(r.focus),0)/completed.length).toFixed(1):"—",Completed:completed.length};};
export default summary;
