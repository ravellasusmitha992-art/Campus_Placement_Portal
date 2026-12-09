export function interval(row) {
    if (+row.confidence <= 2) return 1;
    const base = +row.confidence === 3 ? 2 : +row.confidence === 4 ? 3 : 5;
    return Math.min(60, base * Math.pow(2,Math.min(5,Number(row.repetitions))));
}
export function nextReview(row) {
    const date = new Date(row.reviewed+'T00:00:00Z');
    date.setUTCDate(date.getUTCDate()+interval(row));
    return date.toISOString().slice(0,10);
}
export function isDue(row,today=new Date()) {
    const key = `${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,'0')}-${String(today.getDate()).padStart(2,'0')}`;
    return nextReview(row) <= key;
}
export default function summary(rows) {
    return { Topics:rows.length, 'Reviews due':rows.filter(r=>isDue(r)).length, Mastered:rows.filter(r=>r.status==='Mastered').length, 'Review minutes':rows.reduce((sum,r)=>sum+Number(r.minutes),0) };
}
