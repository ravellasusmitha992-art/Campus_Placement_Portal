export default function metrics(rows) {
    const interested = rows.filter(r=>r.status==='Interested');
    return { Drives: rows.length, Interested: interested.length, Applied: rows.filter(r=>r.status==='Applied').length, 'Top listed package': interested.length ? Math.max(...interested.map(r=>Number(r.package || 0))).toFixed(2)+' LPA' : '—' };
}
