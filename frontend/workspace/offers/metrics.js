export default function metrics(rows) {
    const active = rows.filter(r => r.status === 'Considering');
    return { Offers: rows.length, Considering: active.length, Accepted: rows.filter(r => r.status === 'Accepted').length, 'Highest fixed pay': active.length ? '₹'+Math.max(...active.map(r=>Number(r.fixed))).toLocaleString('en-IN') : '—' };
}
