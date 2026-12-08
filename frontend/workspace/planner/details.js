export default function decorate(card, row, el) {
    const date = new Date(row.due + 'T00:00:00');
    if (row.status !== 'Done' && date < new Date(new Date().setHours(0,0,0,0))) card.append(el('p','Deadline passed — review this task.','workspace-note'));
}
