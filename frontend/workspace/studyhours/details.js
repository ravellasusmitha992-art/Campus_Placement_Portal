import { adherence } from "./metrics.js";
function progress(card, el, value, label) {
    const bar = el("progress");
    bar.max = 100;
    bar.value = value;
    bar.setAttribute("aria-label",label);
    card.append(bar);
}
export default function decorate(card,row,el) {
    const ratio=adherence(row);
    progress(card,el,Math.min(100,ratio),"Planned time completed");
    card.append(el("p",`${ratio}% of planned time · ${Number(row.actual)-Number(row.planned)} minute difference`,"workspace-note"));
}
