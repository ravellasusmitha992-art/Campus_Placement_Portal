export default function metrics(rows) {
    const today = new Date();
    const date = `${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,'0')}-${String(today.getDate()).padStart(2,'0')}`;
    return { Total: rows.length, Open: rows.filter(r => r.status !== 'Done').length, Overdue: rows.filter(r => r.status !== 'Done' && r.due < date).length, Completed: rows.filter(r => r.status === 'Done').length };
}
