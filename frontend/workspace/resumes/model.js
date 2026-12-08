export default {
    "key": "resumes",
    "fields": [
        {
            "key": "title",
            "label": "Resume version",
            "type": "text",
            "required": true,
            "maxLength": 150
        },
        {
            "key": "role",
            "label": "Target role",
            "type": "text",
            "required": true,
            "maxLength": 150
        },
        {
            "key": "format",
            "label": "Format",
            "type": "text",
            "required": false,
            "options": [
                "PDF",
                "DOCX",
                "Other"
            ]
        },
        {
            "key": "contact",
            "label": "Contact information",
            "type": "text",
            "required": false,
            "options": [
                "Needs review",
                "Checked"
            ]
        },
        {
            "key": "education",
            "label": "Education section",
            "type": "text",
            "required": false,
            "options": [
                "Needs review",
                "Checked"
            ]
        },
        {
            "key": "projects",
            "label": "Project evidence",
            "type": "text",
            "required": false,
            "options": [
                "Needs review",
                "Checked"
            ]
        },
        {
            "key": "skills",
            "label": "Relevant skills",
            "type": "text",
            "required": false,
            "options": [
                "Needs review",
                "Checked"
            ]
        },
        {
            "key": "proofread",
            "label": "Proofreading",
            "type": "text",
            "required": false,
            "options": [
                "Needs review",
                "Checked"
            ]
        },
        {
            "key": "links",
            "label": "Portfolio links",
            "type": "text",
            "required": false,
            "options": [
                "Needs review",
                "Checked"
            ]
        },
        {
            "key": "status",
            "label": "Status",
            "type": "text",
            "required": false,
            "options": [
                "Draft",
                "Reviewing",
                "Ready",
                "Submitted"
            ]
        },
        {
            "key": "notes",
            "label": "Improvements",
            "type": "textarea",
            "required": false,
            "maxLength": 1500
        }
    ]
};
