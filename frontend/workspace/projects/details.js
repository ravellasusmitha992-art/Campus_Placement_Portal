export default function decorate(card, row, el) {
    for (const [key, label] of [['repo','Open repository'], ['demo','Open demo']]) {
        if (!row[key]) continue;
        try {
            const url = new URL(row[key]);
            if (!['http:', 'https:'].includes(url.protocol)) continue;
            const link = el('a', label);
            link.href = url.href;
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            card.append(link);
        } catch { /* Invalid legacy link is not rendered. */ }
    }
    const missing = ['problem','solution','impact'].filter(key => !row[key].trim());
    if (missing.length) card.append(el('p', `Add evidence for: ${missing.join(', ')}.`, 'workspace-note'));
}
