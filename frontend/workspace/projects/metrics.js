export default function metrics(rows) {
    return {
        Projects: rows.length,
        Published: rows.filter(row => row.status === 'Published').length,
        'Testing recorded': rows.filter(row => row.tests !== 'Not recorded').length,
        'With impact evidence': rows.filter(row => row.impact.trim()).length
    };
}
