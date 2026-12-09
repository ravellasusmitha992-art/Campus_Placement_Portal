export function coverage(r) { return +r.requiredSkills ? 100 * +r.matchedSkills / +r.requiredSkills : 0; }
export function score(r) { return .6 * coverage(r) + 2 * +r.interest + 2 * +r.locationFit; }
function average(rows, fn) {
    return rows.length ? Math.round(rows.reduce((sum, row) => sum + fn(row), 0) / rows.length * 10) / 10 : 0;
}
export default function summary(rows) {
    return { Records: rows.length, 'Average fit (%)': average(rows, score), 'Strong matches': rows.filter(r => score(r) >= 75).length };
}
