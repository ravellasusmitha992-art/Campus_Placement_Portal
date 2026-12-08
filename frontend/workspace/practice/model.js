export default {
    "key": "practice",
    "fields": [
        {
            "key": "topic",
            "label": "Topic",
            "type": "text",
            "required": true,
            "maxLength": 120
        },
        {
            "key": "round",
            "label": "Round",
            "type": "text",
            "options": [
                "Coding",
                "Aptitude",
                "Technical",
                "HR",
                "Group discussion"
            ]
        },
        {
            "key": "date",
            "label": "Practice date",
            "type": "date",
            "required": true
        },
        {
            "key": "minutes",
            "label": "Minutes",
            "type": "number",
            "required": true,
            "min": 1,
            "max": 600
        },
        {
            "key": "score",
            "label": "Score out of 10",
            "type": "number",
            "required": true,
            "min": 0,
            "max": 10,
            "step": 0.5
        },
        {
            "key": "status",
            "label": "Status",
            "type": "text",
            "options": [
                "Planned",
                "Completed",
                "Retry"
            ]
        },
        {
            "key": "feedback",
            "label": "Feedback",
            "type": "textarea",
            "maxLength": 1500
        }
    ]
};
