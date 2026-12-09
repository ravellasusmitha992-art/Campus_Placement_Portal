export function estimate(row) {
    const monthly = ['rent','food','transport','other'].reduce((sum,key)=>sum+Number(row[key]),0);
    const startup = Number(row.deposit)+Number(row.moving)+monthly;
    const balance = Number(row.salary)-monthly;
    const gap = Math.max(0,startup-Number(row.savings));
    return { monthly,startup,balance,gap, monthsToCover: gap===0?0:balance>0?Math.ceil(gap/balance):null };
}
export default function summary(rows) {
    const estimates = rows.map(estimate);
    return { Locations:rows.length, 'Within monthly income':estimates.filter(r=>r.balance>=0).length, 'Ready to move':estimates.filter(r=>r.gap===0 && r.balance>=0).length, Confirmed:rows.filter(r=>r.status==='Confirmed').length };
}
