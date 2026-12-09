export function score(r) { return +r.correct * +r.reward - +r.wrong * +r.penalty; }
export function rate(r) { return +r.questions ? 100 * +r.correct / +r.questions : 0; }
function average(rows, fn) {
    return rows.length ? Math.round(rows.reduce((sum, row) => sum + fn(row), 0) / rows.length * 10) / 10 : 0;
}
export default function summary(rows) {
    return { Records: rows.length, 'Average score': average(rows, score), 'Average accuracy (%)': average(rows, rate) };
}
