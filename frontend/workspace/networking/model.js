export default {
    "key": "networking",
    "fields": [
        {
            "key": "title",
            "label": "Event or conversation",
            "type": "text",
            "required": true,
            "maxLength": 150
        },
        {
            "key": "person",
            "label": "Contact name",
            "type": "text",
            "required": true,
            "maxLength": 150
        },
        {
            "key": "organization",
            "label": "Organization",
            "type": "text",
            "required": false,
            "maxLength": 150
        },
        {
            "key": "channel",
            "label": "Channel",
            "type": "text",
            "required": false,
            "options": [
                "Campus event",
                "LinkedIn",
                "Email",
                "Alumni meeting",
                "Other"
            ]
        },
        {
            "key": "date",
            "label": "Interaction date",
            "type": "date",
            "required": true
        },
        {
            "key": "followup",
            "label": "Follow-up date",
            "type": "date",
            "required": false
        },
        {
            "key": "status",
            "label": "Status",
            "type": "text",
            "required": false,
            "options": [
                "New",
                "Follow-up due",
                "Replied",
                "Closed"
            ]
        },
        {
            "key": "outcome",
            "label": "Outcome",
            "type": "textarea",
            "required": false,
            "maxLength": 1500
        },
        {
            "key": "action",
            "label": "Next action",
            "type": "textarea",
            "required": false,
            "maxLength": 1500
        }
    ]
};
