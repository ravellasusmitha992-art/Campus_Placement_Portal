import { ready } from "./metrics.js";
import { localDay } from "../hub-data.js";
export default function decorate(card,row,el) {
    card.append(el("p",ready(row)?"Document is marked ready for use.":"Check availability and verification before submission.","workspace-note"));
    if(row.deadline < localDay()) card.append(el("p","Review date has passed."));
}
