const config = {
    "key": "followups",
    "fields": [
        {
            "key": "company",
            "label": "Company",
            "type": "text",
            "required": true,
            "maxLength": 180
        },
        {
            "key": "role",
            "label": "Role",
            "type": "text",
            "required": true,
            "maxLength": 180
        },
        {
            "key": "applied",
            "label": "Application date",
            "type": "date",
            "required": true
        },
        {
            "key": "deadline",
            "label": "Next follow-up",
            "type": "date",
            "required": true
        },
        {
            "key": "attempts",
            "label": "Follow-ups sent",
            "type": "number",
            "required": true,
            "min": 0,
            "max": 50,
            "step": 1
        },
        {
            "key": "channel",
            "label": "Contact channel",
            "type": "text",
            "options": [
                "Email",
                "Recruiter portal",
                "Phone",
                "Campus coordinator"
            ],
            "required": true
        },
        {
            "key": "status",
            "label": "Status",
            "type": "text",
            "options": [
                "Waiting",
                "Replied",
                "Interview scheduled",
                "Closed"
            ],
            "required": true
        },
        {
            "key": "notes",
            "label": "Response or next action",
            "type": "textarea",
            "maxLength": 1500
        }
    ]
};
config.validate = function(r) {
    if (r.deadline < r.applied) throw new Error('Follow-up cannot precede the application date.');
};
export default config;
