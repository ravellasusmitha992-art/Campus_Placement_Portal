const config = {
    "key": "credentials",
    "fields": [
        {
            "key": "title",
            "label": "Certification",
            "type": "text",
            "required": true,
            "maxLength": 180
        },
        {
            "key": "issuer",
            "label": "Issuing organization",
            "type": "text",
            "required": true,
            "maxLength": 180
        },
        {
            "key": "completed",
            "label": "Completed learning hours",
            "type": "number",
            "required": true,
            "min": 0,
            "max": 10000,
            "step": 0.5
        },
        {
            "key": "planned",
            "label": "Planned learning hours",
            "type": "number",
            "required": true,
            "min": 0.5,
            "max": 10000,
            "step": 0.5
        },
        {
            "key": "deadline",
            "label": "Target exam date",
            "type": "date",
            "required": true
        },
        {
            "key": "expiry",
            "label": "Credential expiry",
            "type": "date",
            "required": false
        },
        {
            "key": "status",
            "label": "Status",
            "type": "text",
            "options": [
                "Studying",
                "Exam booked",
                "Earned",
                "Expired"
            ],
            "required": true
        },
        {
            "key": "reference",
            "label": "Credential reference or study plan",
            "type": "textarea",
            "maxLength": 1500
        }
    ]
};
config.validate = function(r) {
    if (+r.completed > +r.planned) throw new Error('Completed hours cannot exceed planned hours.');
    if (r.expiry && r.expiry < r.deadline) throw new Error('Expiry cannot precede the target exam date.');
};
export default config;
