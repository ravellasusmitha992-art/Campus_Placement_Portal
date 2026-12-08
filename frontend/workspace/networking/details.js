function localDate() {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
}
export default function decorate(card, row, el) {
    if (row.followup && row.status !== 'Closed') {
        const due = row.followup <= localDate();
        card.append(el('p', due ? 'Follow-up is due. Review your next action.' : `Next follow-up: ${row.followup}`, 'workspace-note'));
    }
    if (!row.action && row.status !== 'Closed') card.append(el('p', 'Consider recording a specific next action.'));
}
