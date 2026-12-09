const dimensions = ['speaking','listening','reasoning','teamwork'];
export function score(row) {
    return dimensions.reduce((sum,key)=>sum+Number(row[key]),0)/dimensions.length;
}
export function weakest(row) {
    const minimum = Math.min(...dimensions.map(key=>Number(row[key])));
    return dimensions.filter(key=>Number(row[key])===minimum);
}
export default function summary(rows) {
    return { Sessions:rows.length, 'Average score / 10':rows.length?(rows.reduce((sum,r)=>sum+score(r),0)/rows.length).toFixed(1):'—', 'Practice minutes':rows.reduce((sum,r)=>sum+Number(r.minutes),0), Confident:rows.filter(r=>r.status==='Confident').length };
}
