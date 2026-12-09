import { progress, renewalDue } from './metrics.js';
export default function decorate(card,row,el) {
    const meter = el('progress');
    meter.max = 100;
    meter.value = progress(row);
    meter.setAttribute('aria-label','Learning progress');
    card.append(meter,el('p',`${progress(row)}% of planned learning hours completed.`, 'workspace-note'));
    if (renewalDue(row)) card.append(el('p','Credential expires within 30 days or has already expired. Check renewal requirements.','workspace-note attention'));
}
