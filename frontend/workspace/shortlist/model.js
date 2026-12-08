export default {
    "key": "shortlist",
    "fields": [
        {
            "key": "company",
            "label": "Company",
            "type": "text",
            "required": true,
            "maxLength": 120
        },
        {
            "key": "role",
            "label": "Job role",
            "type": "text",
            "required": true,
            "maxLength": 120
        },
        {
            "key": "deadline",
            "label": "Application deadline",
            "type": "date",
            "required": true
        },
        {
            "key": "cgpa",
            "label": "Minimum CGPA",
            "type": "number",
            "min": 0,
            "max": 10,
            "step": 0.01
        },
        {
            "key": "package",
            "label": "Expected package (LPA)",
            "type": "number",
            "min": 0,
            "max": 1000,
            "step": 0.01
        },
        {
            "key": "status",
            "label": "Status",
            "type": "text",
            "options": [
                "Researching",
                "Interested",
                "Applied",
                "Skipped"
            ]
        },
        {
            "key": "notes",
            "label": "Requirements and preparation",
            "type": "textarea",
            "maxLength": 1500
        }
    ]
};
