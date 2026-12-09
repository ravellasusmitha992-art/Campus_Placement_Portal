export function takehome(r) { return (+r.annual - +r.deductions) / 12; }
export function savings(r) { return takehome(r) - +r.monthlyCosts; }
function average(rows, fn) {
    return rows.length ? Math.round(rows.reduce((sum, row) => sum + fn(row), 0) / rows.length * 10) / 10 : 0;
}
export default function summary(rows) {
    return { Records: rows.length, 'Average monthly take-home': average(rows, takehome), 'Savings goals met': rows.filter(r => savings(r) >= +r.monthlyGoal).length };
}
