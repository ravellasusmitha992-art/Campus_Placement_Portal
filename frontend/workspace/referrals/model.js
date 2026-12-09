const config = {
    "key": "referrals",
    "fields": [
        {
            "key": "company",
            "label": "Company",
            "type": "text",
            "required": true
        },
        {
            "key": "contact",
            "label": "Contact name",
            "type": "text",
            "required": true
        },
        {
            "key": "role",
            "label": "Target role",
            "type": "text",
            "required": true
        },
        {
            "key": "requested",
            "label": "Request date",
            "type": "date",
            "required": true
        },
        {
            "key": "deadline",
            "label": "Follow-up date",
            "type": "date",
            "required": true
        },
        {
            "key": "status",
            "label": "Status",
            "type": "text",
            "required": true,
            "options": [
                "Waiting",
                "Referred",
                "Declined",
                "Closed"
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
    if (r.deadline < r.requested) throw new Error('Follow-up must be after request.');
};
export default config;
