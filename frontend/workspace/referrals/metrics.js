export function due(r, now = new Date()) { const date = new Date(r.deadline + 'T23:59:59'); return r.status === 'Waiting' && date <= now; }
export function referred(r) { return r.status === 'Referred'; }
function average(rows, fn) {
    return rows.length ? Math.round(rows.reduce((sum, row) => sum + fn(row), 0) / rows.length * 10) / 10 : 0;
}
export default function summary(rows) {
    return { Records: rows.length, 'Overdue requests': rows.filter(r => due(r)).length, 'Referrals received': rows.filter(referred).length };
}
