import { cost, money } from "./metrics.js";
function progress(card, el, value, label) {
    const bar = el("progress");
    bar.max = 100;
    bar.value = value;
    bar.setAttribute("aria-label",label);
    card.append(bar);
}
export default function decorate(card,row,el) {
    const total = cost(row);
    const balance = Number(row.budget)-total;
    card.append(el("p", `Total ${money(total)} · ${balance>=0 ? "Remaining" : "Over budget"}: ${money(Math.abs(balance))}`, "workspace-note"));
    if (+row.budget > 0) progress(card,el,Math.min(100,Math.round(total/+row.budget*100)),"Budget used");
}
