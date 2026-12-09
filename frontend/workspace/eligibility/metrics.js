export function checks(r) { return [{label:"CGPA",pass:+r.cgpa>=+r.minimum},{label:"Backlogs",pass:+r.backlogs<=+r.allowed},{label:"Percentage",pass:+r.percentage>=+r.minimumPercent}]; }
export const summary = rows => ({ Drives:rows.length,"Meet entered criteria":rows.filter(r=>checks(r).every(c=>c.pass)).length,"Need review":rows.filter(r=>checks(r).some(c=>!c.pass)).length,Applied:rows.filter(r=>r.status==="Applied").length });
export default summary;
