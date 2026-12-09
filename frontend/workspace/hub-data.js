import learningplans from "./learningplans/model.js";
import salarygoals from "./salarygoals/model.js";
import referrals from "./referrals/model.js";
import applicationscore from "./applicationscore/model.js";
import mockexams from "./mockexams/model.js";
import followups from "./followups/model.js";
import discussions from "./discussions/model.js";
import credentials from "./credentials/model.js";
import revision from "./revision/model.js";
import relocation from "./relocation/model.js";
import coding from "./coding/model.js";
import expenses from "./expenses/model.js";
import eligibility from "./eligibility/model.js";
import documents from "./documents/model.js";
import studyhours from "./studyhours/model.js";
import planner from "./planner/model.js";
import practice from "./practice/model.js";
import offers from "./offers/model.js";
import contacts from "./contacts/model.js";
import shortlist from "./shortlist/model.js";
import skills from "./skills/model.js";
import resumes from "./resumes/model.js";
import aptitude from "./aptitude/model.js";
import networking from "./networking/model.js";
import projects from "./projects/model.js";
import { createStore } from './storage.js';
export const catalog = [
    { config: learningplans, label: "Learning milestone planner", page: "learningplans.html" },
    { config: salarygoals, label: "Compensation goals", page: "salarygoals.html" },
    { config: referrals, label: "Referral request tracker", page: "referrals.html" },
    { config: applicationscore, label: "Application fit review", page: "applicationscore.html" },
    { config: mockexams, label: "Mock assessment planner", page: "mockexams.html" },
    { config: followups, label: "Application follow-up tracker", page: "followups.html" },
    { config: discussions, label: "Group discussion practice", page: "discussions.html" },
    { config: credentials, label: "Certification progress", page: "credentials.html" },
    { config: revision, label: "Technical revision queue", page: "revision.html" },
    { config: relocation, label: "Relocation budget planner", page: "relocation.html" },

    { config: planner, label: 'Placement tasks', page: "planner.html" },
    { config: practice, label: 'Interview practice', page: "practice.html" },
    { config: offers, label: 'Offers', page: "offers.html" },
    { config: contacts, label: 'Recruiter contacts', page: "contacts.html" },
    { config: shortlist, label: 'Drive shortlist', page: "shortlist.html" },
    { config: skills, label: 'Skills', page: "skills.html" },
    { config: resumes, label: 'Resumes', page: "resumes.html" },
    { config: aptitude, label: 'Aptitude', page: "aptitude.html" },
    { config: networking, label: 'Networking', page: "networking.html" },
    { config: projects, label: 'Projects', page: "projects.html" },
    { config: coding, label: "Coding challenge review", page: "coding.html" },
    { config: expenses, label: "Interview expense planner", page: "expenses.html" },
    { config: eligibility, label: "Drive eligibility evaluator", page: "eligibility.html" },
    { config: documents, label: "Application document checklist", page: "documents.html" },
    { config: studyhours, label: "Preparation time journal", page: "studyhours.html" },
];
export function currentUser() {
    const user = session();
    if (!user || user.role !== 'student' || user.id == null) {
        location.replace('../login.html');
        throw new Error('Student session required');
    }
    return user;
}
export function readAll(user) {
    return catalog.map(module => ({ ...module, rows: createStore(user, module.config.key).read() }));
}
export function titleOf(module, row) {
    return String(row[module.config.fields[0].key] || 'Untitled');
}
export function localDay(date = new Date()) {
    return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;
}
export function node(tag, text, className) {
    const el = document.createElement(tag);
    if (text != null) el.textContent = text;
    if (className) el.className = className;
    return el;
}
export function link(module) {
    const a = node('a', module.label);
    a.href = module.page;
    return a;
}
export function showError(error) {
    document.getElementById('message').textContent = error.message || String(error);
}
export function download(text, name, type) {
    const url = URL.createObjectURL(new Blob([text], {type}));
    const a = node('a');
    a.href = url;
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}
