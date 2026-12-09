export function progress(row) {
    return Math.round(100*Number(row.completed)/Number(row.planned));
}
export function renewalDue(row, today = new Date()) {
    if (!row.expiry || row.status !== 'Earned') return false;
    const limit = Date.UTC(today.getFullYear(),today.getMonth(),today.getDate()+30);
    return Date.parse(row.expiry+'T00:00:00Z') <= limit;
}
export default function summary(rows) {
    return { Credentials:rows.length, Earned:rows.filter(r=>r.status==='Earned').length, 'Hours remaining':rows.reduce((sum,r)=>sum+Math.max(0,Number(r.planned)-Number(r.completed)),0), 'Renewal due':rows.filter(r=>renewalDue(r)).length };
}
