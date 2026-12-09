const config = {
    "key": "relocation",
    "fields": [
        {
            "key": "title",
            "label": "City or job location",
            "type": "text",
            "required": true,
            "maxLength": 180
        },
        {
            "key": "salary",
            "label": "Monthly take-home pay (INR)",
            "type": "number",
            "required": true,
            "min": 0,
            "max": 10000000,
            "step": 1
        },
        {
            "key": "rent",
            "label": "Monthly rent",
            "type": "number",
            "required": true,
            "min": 0,
            "max": 1000000,
            "step": 1
        },
        {
            "key": "food",
            "label": "Monthly food",
            "type": "number",
            "required": true,
            "min": 0,
            "max": 1000000,
            "step": 1
        },
        {
            "key": "transport",
            "label": "Monthly transport",
            "type": "number",
            "required": true,
            "min": 0,
            "max": 1000000,
            "step": 1
        },
        {
            "key": "other",
            "label": "Other monthly expenses",
            "type": "number",
            "required": true,
            "min": 0,
            "max": 1000000,
            "step": 1
        },
        {
            "key": "deposit",
            "label": "Housing deposit",
            "type": "number",
            "required": true,
            "min": 0,
            "max": 10000000,
            "step": 1
        },
        {
            "key": "moving",
            "label": "Moving and setup costs",
            "type": "number",
            "required": true,
            "min": 0,
            "max": 10000000,
            "step": 1
        },
        {
            "key": "savings",
            "label": "Available savings",
            "type": "number",
            "required": true,
            "min": 0,
            "max": 10000000,
            "step": 1
        },
        {
            "key": "status",
            "label": "Status",
            "type": "text",
            "options": [
                "Researching",
                "Shortlisted",
                "Confirmed"
            ],
            "required": true
        },
        {
            "key": "notes",
            "label": "Housing and commute notes",
            "type": "textarea",
            "maxLength": 1500
        }
    ]
};
export default config;
