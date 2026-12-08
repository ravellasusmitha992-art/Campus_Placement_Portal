export default {
    "key": "planner",
    "fields": [
        {
            "key": "title",
            "label": "Task",
            "type": "text",
            "required": true,
            "maxLength": 120
        },
        {
            "key": "company",
            "label": "Company",
            "type": "text",
            "maxLength": 100
        },
        {
            "key": "due",
            "label": "Due date",
            "type": "date",
            "required": true
        },
        {
            "key": "priority",
            "label": "Priority",
            "type": "text",
            "options": [
                "Normal",
                "High",
                "Low"
            ]
        },
        {
            "key": "status",
            "label": "Status",
            "type": "text",
            "options": [
                "Open",
                "In progress",
                "Done"
            ]
        },
        {
            "key": "notes",
            "label": "Next action",
            "type": "textarea",
            "maxLength": 1000
        }
    ]
};
