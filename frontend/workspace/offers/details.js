export default function decorate(card, row, el) {
    const total = Number(row.fixed || 0) + Number(row.variable || 0);
    card.append(el('p',`Potential annual compensation: ₹${total.toLocaleString('en-IN')} (variable pay not guaranteed).`,'workspace-note'));
}
