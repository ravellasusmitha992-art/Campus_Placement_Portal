import { checks } from "./metrics.js";
export default function decorate(card,row,el) {
    const results=checks(row);
    const list=el("ul",undefined,"workspace-note");
    for(const check of results) list.append(el("li",`${check.label}: ${check.pass ? "Meets requirement" : "Does not meet requirement"}`));
    card.append(list,el("p","Confirm all remaining criteria with the official drive notice."));
}
