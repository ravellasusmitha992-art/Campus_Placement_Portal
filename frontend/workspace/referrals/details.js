import { due, referred } from "./metrics.js";
export default function decorate(card, row, el) {
    card.append(el("p", due(row) ? 'Follow-up is overdue.' : referred(row) ? 'Referral received; verify application requirements.' : `Current status: ${row.status}.`, "workspace-note"));
}
