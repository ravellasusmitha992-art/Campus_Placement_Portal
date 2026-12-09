import { nextReview, interval, isDue } from './metrics.js';
export default function decorate(card,row,el) {
    card.append(el('p',`Next suggested review: ${nextReview(row)} (${interval(row)} day interval).`, 'workspace-note'));
    if (isDue(row)) card.append(el('p','Review this topic today using active recall.','workspace-note attention'));
}
