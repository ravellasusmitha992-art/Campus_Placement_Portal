const config = {
    "key": "learningplans",
    "fields": [
        {
            "key": "topic",
            "label": "Learning topic",
            "type": "text",
            "required": true
        },
        {
            "key": "deadline",
            "label": "Target date",
            "type": "date",
            "required": true
        },
        {
            "key": "planned",
            "label": "Planned hours",
            "type": "number",
            "required": true,
            "min": 0,
            "max": 1000,
            "step": 1
        },
        {
            "key": "actual",
            "label": "Hours completed",
            "type": "number",
            "required": true,
            "min": 0,
            "max": 1000,
            "step": 1
        },
        {
            "key": "milestones",
            "label": "Total milestones",
            "type": "number",
            "required": true,
            "min": 0,
            "max": 100,
            "step": 1
        },
        {
            "key": "completed",
            "label": "Completed milestones",
            "type": "number",
            "required": true,
            "min": 0,
            "max": 100,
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
    if (+r.milestones === 0 || +r.completed > +r.milestones || +r.planned === 0) throw new Error('Check milestone totals and planned hours.');
};
export default config;
