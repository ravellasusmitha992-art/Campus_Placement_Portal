const checks = ['contact','education','projects','skills','proofread','links'];
export default function metrics(rows) {
    const complete = row => checks.every(key => row[key] === 'Checked');
    return {
        Versions: rows.length,
        'All checks passed': rows.filter(complete).length,
        Drafts: rows.filter(row => row.status === 'Draft').length,
        Submitted: rows.filter(row => row.status === 'Submitted').length
    };
}
