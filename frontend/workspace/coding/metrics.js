export const score = r => Math.round(100 * Number(r.passed) / Math.max(1, Number(r.total)));
export const summary = rows => ({ Problems: rows.length, Solved: rows.filter(r => r.status === "Solved").length, "Minutes practiced": rows.reduce((s,r)=>s+Number(r.minutes),0), "Average pass rate": rows.length ? `${Math.round(rows.reduce((s,r)=>s+score(r),0)/rows.length)}%` : "—" });
export default summary;
