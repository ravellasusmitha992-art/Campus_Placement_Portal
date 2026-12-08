export default function metrics(rows) {
    const done = rows.filter(r => r.status === 'Completed');
    const sum = (key) => done.reduce((total,r) => total + Number(r[key] || 0),0);
    return { Sessions: rows.length, Completed: done.length, 'Practice minutes': sum('minutes'), 'Average score': done.length ? (sum('score')/done.length).toFixed(1) : '—' };
}
