export default {
    "key": "projects",
    "fields": [
        {
            "key": "title",
            "label": "Project name",
            "type": "text",
            "required": true,
            "maxLength": 150
        },
        {
            "key": "stack",
            "label": "Technology stack",
            "type": "text",
            "required": true,
            "maxLength": 150
        },
        {
            "key": "role",
            "label": "Your role",
            "type": "text",
            "required": true,
            "maxLength": 150
        },
        {
            "key": "repo",
            "label": "Repository URL",
            "type": "url",
            "required": false
        },
        {
            "key": "demo",
            "label": "Live demo URL",
            "type": "url",
            "required": false
        },
        {
            "key": "ownership",
            "label": "Contribution",
            "type": "text",
            "required": false,
            "options": [
                "Individual",
                "Team",
                "Internship"
            ]
        },
        {
            "key": "status",
            "label": "Status",
            "type": "text",
            "required": false,
            "options": [
                "Planning",
                "Building",
                "Completed",
                "Published"
            ]
        },
        {
            "key": "tests",
            "label": "Testing evidence",
            "type": "text",
            "required": false,
            "options": [
                "Not recorded",
                "Manual testing",
                "Automated testing",
                "Both"
            ]
        },
        {
            "key": "problem",
            "label": "Problem addressed",
            "type": "textarea",
            "required": false,
            "maxLength": 1500
        },
        {
            "key": "solution",
            "label": "Implementation and contributions",
            "type": "textarea",
            "required": false,
            "maxLength": 1500
        },
        {
            "key": "impact",
            "label": "Measurable outcomes",
            "type": "textarea",
            "required": false,
            "maxLength": 1500
        },
        {
            "key": "questions",
            "label": "Likely interview questions",
            "type": "textarea",
            "required": false,
            "maxLength": 1500
        }
    ]
};
