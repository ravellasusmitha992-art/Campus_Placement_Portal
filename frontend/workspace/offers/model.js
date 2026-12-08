export default {
    "key": "offers",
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
            "label": "Role",
            "type": "text",
            "required": true,
            "maxLength": 120
        },
        {
            "key": "fixed",
            "label": "Annual fixed pay (\u20b9)",
            "type": "number",
            "required": true,
            "min": 0,
            "max": 100000000
        },
        {
            "key": "variable",
            "label": "Annual variable pay (\u20b9)",
            "type": "number",
            "min": 0,
            "max": 100000000
        },
        {
            "key": "deadline",
            "label": "Decision deadline",
            "type": "date"
        },
        {
            "key": "status",
            "label": "Status",
            "type": "text",
            "options": [
                "Considering",
                "Accepted",
                "Declined"
            ]
        },
        {
            "key": "notes",
            "label": "Benefits and conditions",
            "type": "textarea",
            "maxLength": 1500
        }
    ]
};
