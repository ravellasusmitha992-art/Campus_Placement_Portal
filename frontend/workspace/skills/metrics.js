const gap = r => Math.max(0, Number(r.target)-Number(r.current));
export default function metrics(rows) {
    const totalGap = rows.reduce((sum, row) => sum + gap(row), 0);
    return {
        Skills: rows.length,
        'Target reached': rows.filter(row => gap(row) === 0).length,
        'Average gap': rows.length ? Math.round(totalGap / rows.length) : 0,
        'In practice': rows.filter(row => row.status === 'Practicing').length
    };
}
