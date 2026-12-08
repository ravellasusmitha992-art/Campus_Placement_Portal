export default function decorate(card, row, el) {
    const checks = { contact:'Contact information', education:'Education', projects:'Project evidence', skills:'Relevant skills', proofread:'Proofreading', links:'Portfolio links' };
    const missing = Object.keys(checks).filter(key => row[key] !== 'Checked');
    const progress = el('progress');
    progress.max = Object.keys(checks).length;
    progress.value = progress.max - missing.length;
    progress.setAttribute('aria-label', 'Completed resume checks');
    card.append(progress, el('p', missing.length ? `Review: ${missing.map(key => checks[key]).join(', ')}` : 'All six content checks are complete.', 'workspace-note'));
    if (row.format !== 'PDF') card.append(el('p', 'Confirm the employer accepts this format.'));
}
