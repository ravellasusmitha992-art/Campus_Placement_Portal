import { coverage, score } from "./metrics.js";
export default function decorate(card, row, el) {
    card.append(el("p", `Fit score: ${score(row).toFixed(1)}%; missing skills: ${+row.requiredSkills - +row.matchedSkills}.`, "workspace-note"));
}
