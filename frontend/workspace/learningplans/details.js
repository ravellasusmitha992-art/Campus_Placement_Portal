import { progress, remaining } from "./metrics.js";
export default function decorate(card, row, el) {
    card.append(el("p", `Completion: ${progress(row).toFixed(1)}%; remaining planned hours: ${remaining(row)}.`, "workspace-note"));
}
