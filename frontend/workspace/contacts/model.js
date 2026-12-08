export default {
    "key": "contacts",
    "fields": [
        {
            "key": "name",
            "label": "Contact name",
            "type": "text",
            "required": true,
            "maxLength": 120
        },
        {
            "key": "company",
            "label": "Company",
            "type": "text",
            "required": true,
            "maxLength": 120
        },
        {
            "key": "email",
            "label": "Email",
            "type": "email",
            "maxLength": 150
        },
        {
            "key": "followup",
            "label": "Follow-up date",
            "type": "date"
        },
        {
            "key": "status",
            "label": "Status",
            "type": "text",
            "options": [
                "Not contacted",
                "Contacted",
                "Replied",
                "Closed"
            ]
        },
        {
            "key": "notes",
            "label": "Conversation notes",
            "type": "textarea",
            "maxLength": 1500
        }
    ]
};
