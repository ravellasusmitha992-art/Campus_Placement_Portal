export function progress(r) { return +r.milestones ? 100 * +r.completed / +r.milestones : 0; }
export function remaining(r) { return Math.max(0, +r.planned - +r.actual); }
function average(rows, fn) {
    return rows.length ? Math.round(rows.reduce((sum, row) => sum + fn(row), 0) / rows.length * 10) / 10 : 0;
}
export default function summary(rows) {
    return { Records: rows.length, 'Average completion (%)': average(rows, progress), 'Remaining hours': rows.reduce((sum, r) => sum + remaining(r), 0) };
}
