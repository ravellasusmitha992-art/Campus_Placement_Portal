import { score, rate } from "./metrics.js";
export default function decorate(card, row, el) {
    card.append(el("p", `Net marks: ${score(row)}; accuracy: ${rate(row).toFixed(1)}%. Unattempted: ${+row.questions - +row.correct - +row.wrong}.`, "workspace-note"));
}
