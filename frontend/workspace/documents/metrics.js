export const ready = r => r.status === "Ready" && r.availability !== "Missing" && r.verification === "Verified";
export const summary = rows => ({ Documents:rows.length,Ready:rows.filter(ready).length,Missing:rows.filter(r=>r.availability==="Missing").length,"Corrections needed":rows.filter(r=>r.verification==="Correction needed").length });
export default summary;
