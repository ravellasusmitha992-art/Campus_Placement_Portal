function localDate() {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
}
export default function metrics(rows) {
    const today = localDate();
    return {
        Conversations: rows.length,
        'Organizations': new Set(rows.map(row => row.organization.trim().toLowerCase()).filter(Boolean)).size,
        'Follow-ups due': rows.filter(row => row.followup && row.followup <= today && row.status !== 'Closed').length,
        Replies: rows.filter(row => row.status === 'Replied').length
    };
}
