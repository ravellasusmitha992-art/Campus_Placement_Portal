export default function metrics(rows) {
    const now = new Date();
    now.setHours(0,0,0,0);
    return { Contacts: rows.length, Replied: rows.filter(r=>r.status==='Replied').length, Closed: rows.filter(r=>r.status==='Closed').length, 'Follow-ups due': rows.filter(r=>r.status!=='Closed' && r.followup && new Date(r.followup+'T00:00:00')<=now).length };
}
