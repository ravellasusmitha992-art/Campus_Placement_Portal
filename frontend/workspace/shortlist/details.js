export default function decorate(card, row, el) {
    if (row.status === 'Interested') card.append(el('p','Verify eligibility and deadline in the official Drives page before applying.','workspace-note'));
}
