import { takehome, savings } from "./metrics.js";
export default function decorate(card, row, el) {
    card.append(el("p", `Estimated monthly savings: ₹${savings(row).toFixed(0)}; goal gap: ₹${Math.max(0, +row.monthlyGoal - savings(row)).toFixed(0)}.`, "workspace-note"));
}
