import { score, weakest } from './metrics.js';
export default function decorate(card,row,el) {
    const meter = el('progress');
    meter.max = 10;
    meter.value = score(row);
    meter.setAttribute('aria-label','Overall discussion score');
    card.append(meter, el('p',`Priority for next session: ${weakest(row).join(', ')}.`, 'workspace-note'));
}
