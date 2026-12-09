const config = {
    "key": "mockexams",
    "fields": [
        {
            "key": "exam",
            "label": "Assessment",
            "type": "text",
            "required": true
        },
        {
            "key": "deadline",
            "label": "Assessment date",
            "type": "date",
            "required": true
        },
        {
            "key": "questions",
            "label": "Total questions",
            "type": "number",
            "required": true,
            "min": 0,
            "max": 500,
            "step": 1
        },
        {
            "key": "correct",
            "label": "Correct answers",
            "type": "number",
            "required": true,
            "min": 0,
            "max": 500,
            "step": 1
        },
        {
            "key": "wrong",
            "label": "Wrong answers",
            "type": "number",
            "required": true,
            "min": 0,
            "max": 500,
            "step": 1
        },
        {
            "key": "reward",
            "label": "Marks per correct answer",
            "type": "number",
            "required": true,
            "min": 0,
            "max": 20,
            "step": 1
        },
        {
            "key": "penalty",
            "label": "Penalty per wrong answer",
            "type": "number",
            "required": true,
            "min": 0,
            "max": 20,
            "step": 1
        },
        {
            "key": "status",
            "label": "Status",
            "type": "text",
            "required": true,
            "options": [
                "Planned",
                "In progress",
                "Completed"
            ]
        },
        {
            "key": "notes",
            "label": "Notes",
            "type": "textarea",
            "maxLength": 1500
        }
    ]
};
config.validate = function(r) {
    if (+r.questions < +r.correct + +r.wrong || +r.questions === 0 || +r.reward === 0) throw new Error('Check question totals and marks.');
};
export default config;
