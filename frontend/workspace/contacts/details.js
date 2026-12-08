export default function decorate(card, row, el) {
    if (row.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(row.email)) {
        const link = el('a','Compose email');
        link.href = 'mailto:' + encodeURIComponent(row.email);
        card.append(link);
    }
}
