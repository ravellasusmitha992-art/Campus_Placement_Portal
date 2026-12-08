export default {
    "key": "skills",
    "fields": [
        {
            "key": "title",
            "label": "Skill",
            "type": "text",
            "required": true,
            "maxLength": 150
        },
        {
            "key": "category",
            "label": "Category",
            "type": "text",
            "required": false,
            "options": [
                "Programming",
                "Data structures",
                "Database",
                "Web development",
                "Communication",
                "Aptitude",
                "Other"
            ]
        },
        {
            "key": "current",
            "label": "Current proficiency (0\u2013100)",
            "type": "number",
            "required": true,
            "min": 0,
            "max": 100,
            "step": 1
        },
        {
            "key": "target",
            "label": "Target proficiency (0\u2013100)",
            "type": "number",
            "required": true,
            "min": 0,
            "max": 100,
            "step": 1
        },
        {
            "key": "deadline",
            "label": "Target date",
            "type": "date",
            "required": true
        },
        {
            "key": "status",
            "label": "Status",
            "type": "text",
            "required": false,
            "options": [
                "Not started",
                "Learning",
                "Practicing",
                "Ready"
            ]
        },
        {
            "key": "resource",
            "label": "Learning resource",
            "type": "text",
            "required": false,
            "maxLength": 150
        },
        {
            "key": "evidence",
            "label": "Evidence and next steps",
            "type": "textarea",
            "required": false,
            "maxLength": 1500
        }
    ]
};
