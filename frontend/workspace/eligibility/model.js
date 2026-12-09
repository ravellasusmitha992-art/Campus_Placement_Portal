const config = {
    "key": "eligibility",
    "fields": [
        {
            "key": "title",
            "label": "Company or drive",
            "type": "text",
            "required": true,
            "maxLength": 180
        },
        {
            "key": "cgpa",
            "label": "Your CGPA",
            "type": "number",
            "required": true,
            "min": 0,
            "max": 10,
            "step": 0.01
        },
        {
            "key": "minimum",
            "label": "Required CGPA",
            "type": "number",
            "required": true,
            "min": 0,
            "max": 10,
            "step": 0.01
        },
        {
            "key": "backlogs",
            "label": "Your active backlogs",
            "type": "number",
            "required": true,
            "min": 0,
            "max": 100,
            "step": 1
        },
        {
            "key": "allowed",
            "label": "Allowed backlogs",
            "type": "number",
            "required": true,
            "min": 0,
            "max": 100,
            "step": 1
        },
        {
            "key": "percentage",
            "label": "Your percentage",
            "type": "number",
            "required": true,
            "min": 0,
            "max": 100,
            "step": 0.01
        },
        {
            "key": "minimumPercent",
            "label": "Required percentage",
            "type": "number",
            "required": true,
            "min": 0,
            "max": 100,
            "step": 0.01
        },
        {
            "key": "status",
            "label": "Status",
            "type": "text",
            "options": [
                "Reviewing",
                "Confirmed",
                "Applied",
                "Closed"
            ]
        },
        {
            "key": "notes",
            "label": "Branch, graduation year and other requirements",
            "type": "textarea",
            "maxLength": 1500
        }
    ]
};
export default config;
