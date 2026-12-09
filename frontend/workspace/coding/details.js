import { score } from "./metrics.js";
function progress(card, el, value, label) {
    const bar = el("progress");
    bar.max = 100;
    bar.value = value;
    bar.setAttribute("aria-label",label);
    card.append(bar);
}
export default function decorate(card,row,el) {
    const value = score(row);
    progress(card, el, value, "Test pass rate");
    card.append(el("p", value < 100 ? `${Number(row.total)-Number(row.passed)} tests still failing. Review edge cases and complexity.` : "All recorded tests passed.", "workspace-note"));
}
