export const cost = r => ["travel","stay","food","other"].reduce((s,k)=>s+Number(r[k]),0);
export const money = n => new Intl.NumberFormat("en-IN", {style:"currency",currency:"INR"}).format(n);
export const summary = rows => { const active=rows.filter(r=>r.status!=="Cancelled"); const spent=active.reduce((s,r)=>s+cost(r),0); return { Events:active.length,"Estimated total":money(spent),"Total budget":money(active.reduce((s,r)=>s+Number(r.budget),0)),"Paid total":money(active.filter(r=>r.status==="Paid").reduce((s,r)=>s+cost(r),0)) }; };
export default summary;
