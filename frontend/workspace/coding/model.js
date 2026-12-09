const config = {
    "key": "coding",
    "fields": [
        {
            "key": "title",
            "label": "Problem name",
            "type": "text",
            "required": true,
            "maxLength": 180
        },
        {
            "key": "difficulty",
            "label": "Difficulty",
            "type": "text",
            "options": [
                "Easy",
                "Medium",
                "Hard"
            ]
        },
        {
            "key": "topic",
            "label": "Topic",
            "type": "text",
            "required": true,
            "maxLength": 180
        },
        {
            "key": "passed",
            "label": "Tests passed",
            "type": "number",
            "required": true,
            "min": 0,
            "max": 10000,
            "step": 1
        },
        {
            "key": "total",
            "label": "Total tests",
            "type": "number",
            "required": true,
            "min": 1,
            "max": 10000,
            "step": 1
        },
        {
            "key": "minutes",
            "label": "Time spent (minutes)",
            "type": "number",
            "required": true,
            "min": 1,
            "max": 1440,
            "step": 1
        },
        {
            "key": "deadline",
            "label": "Revision date",
            "type": "date",
            "required": true
        },
        {
            "key": "status",
            "label": "Status",
            "type": "text",
            "options": [
                "Attempted",
                "Needs revision",
                "Solved"
            ]
        },
        {
            "key": "lesson",
            "label": "Approach and mistakes",
            "type": "textarea",
            "maxLength": 1500
        }
    ]
};
config.validate = function(r) {
    if (+r.passed > +r.total) throw new Error("Passed tests cannot exceed total tests."); if (r.status === "Solved" && +r.passed !== +r.total) throw new Error("A solved problem must pass all tests.");
};
export default config;
