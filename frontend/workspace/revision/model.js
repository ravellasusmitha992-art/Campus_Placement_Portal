const config = {
    "key": "revision",
    "fields": [
        {
            "key": "title",
            "label": "Technical topic",
            "type": "text",
            "required": true,
            "maxLength": 180
        },
        {
            "key": "subject",
            "label": "Subject",
            "type": "text",
            "required": true,
            "maxLength": 180
        },
        {
            "key": "reviewed",
            "label": "Last review date",
            "type": "date",
            "required": true
        },
        {
            "key": "confidence",
            "label": "Recall confidence (1\u20135)",
            "type": "number",
            "required": true,
            "min": 1,
            "max": 5,
            "step": 1
        },
        {
            "key": "repetitions",
            "label": "Successful reviews",
            "type": "number",
            "required": true,
            "min": 0,
            "max": 100,
            "step": 1
        },
        {
            "key": "minutes",
            "label": "Review duration",
            "type": "number",
            "required": true,
            "min": 1,
            "max": 600,
            "step": 1
        },
        {
            "key": "status",
            "label": "Status",
            "type": "text",
            "options": [
                "Learning",
                "Reviewing",
                "Mastered"
            ],
            "required": true
        },
        {
            "key": "notes",
            "label": "Concepts and mistakes",
            "type": "textarea",
            "maxLength": 1500
        }
    ]
};
export default config;
