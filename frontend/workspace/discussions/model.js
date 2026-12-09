const config = {
    "key": "discussions",
    "fields": [
        {
            "key": "title",
            "label": "Discussion topic",
            "type": "text",
            "required": true,
            "maxLength": 180
        },
        {
            "key": "held",
            "label": "Practice date",
            "type": "date",
            "required": true
        },
        {
            "key": "speaking",
            "label": "Speaking score (1\u201310)",
            "type": "number",
            "required": true,
            "min": 1,
            "max": 10,
            "step": 1
        },
        {
            "key": "listening",
            "label": "Listening score (1\u201310)",
            "type": "number",
            "required": true,
            "min": 1,
            "max": 10,
            "step": 1
        },
        {
            "key": "reasoning",
            "label": "Reasoning score (1\u201310)",
            "type": "number",
            "required": true,
            "min": 1,
            "max": 10,
            "step": 1
        },
        {
            "key": "teamwork",
            "label": "Teamwork score (1\u201310)",
            "type": "number",
            "required": true,
            "min": 1,
            "max": 10,
            "step": 1
        },
        {
            "key": "minutes",
            "label": "Session duration",
            "type": "number",
            "required": true,
            "min": 1,
            "max": 180,
            "step": 1
        },
        {
            "key": "status",
            "label": "Status",
            "type": "text",
            "options": [
                "Needs practice",
                "Improving",
                "Confident"
            ],
            "required": true
        },
        {
            "key": "feedback",
            "label": "Feedback and improvement plan",
            "type": "textarea",
            "maxLength": 1500
        }
    ]
};
export default config;
