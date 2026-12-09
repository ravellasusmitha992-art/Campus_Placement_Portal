export function daysWaiting(row, today = new Date()) {
    const start = Date.parse(row.applied + 'T00:00:00Z');
    const end = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
    return Math.max(0, Math.floor((end - start) / 86400000));
}
export function due(row, today = new Date()) {
    const local = `${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,'0')}-${String(today.getDate()).padStart(2,'0')}`;
    return row.status === 'Waiting' && row.deadline <= local;
}
export default function summary(rows) {
    const waiting = rows.filter(r => r.status === 'Waiting');
    return { Applications: rows.length, Waiting: waiting.length, 'Follow-ups due': waiting.filter(r => due(r)).length, 'Average days waiting': waiting.length ? Math.round(waiting.reduce((sum,r)=>sum+daysWaiting(r),0)/waiting.length) : 0 };
}
