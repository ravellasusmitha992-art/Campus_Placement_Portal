function localDate() {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
}
export default function decorate(card, row, el) {
    const current = Number(row.current);
    const target = Number(row.target);
    const gap = Math.max(0, target-current);
    const progress = el('progress');
    progress.max = 100;
    progress.value = current;
    progress.setAttribute('aria-label', 'Current skill proficiency');
    card.append(progress, el('p', gap ? `Improve by ${gap} percentage points to reach your target.` : 'Target proficiency reached.', 'workspace-note'));
    if (gap && row.deadline < localDate()) card.append(el('p', 'Target date has passed. Adjust your learning plan.'));
}
