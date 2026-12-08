export default function decorate(card, row, el) {
    if (row.status === 'Completed' && Number(row.score) < 6) card.append(el('p','Schedule another practice session for this topic.','workspace-note'));
}
