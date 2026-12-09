import { daysWaiting, due } from './metrics.js';
export default function decorate(card,row,el) {
    card.append(el('p', `${daysWaiting(row)} days since application.`, 'workspace-note'));
    if (due(row)) card.append(el('p','Follow-up is due. Review your last message before contacting the employer.','workspace-note attention'));
    if (row.status === 'Closed') card.append(el('p','No additional follow-up is scheduled.','workspace-note'));
}
