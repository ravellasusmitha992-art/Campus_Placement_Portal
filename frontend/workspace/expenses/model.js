const config = {
    "key": "expenses",
    "fields": [
        {
            "key": "title",
            "label": "Interview or event",
            "type": "text",
            "required": true,
            "maxLength": 180
        },
        {
            "key": "deadline",
            "label": "Travel date",
            "type": "date",
            "required": true
        },
        {
            "key": "budget",
            "label": "Budget (INR)",
            "type": "number",
            "required": true,
            "min": 0,
            "max": 1000000,
            "step": 0.01
        },
        {
            "key": "travel",
            "label": "Travel cost (INR)",
            "type": "number",
            "required": true,
            "min": 0,
            "max": 1000000,
            "step": 0.01
        },
        {
            "key": "stay",
            "label": "Accommodation (INR)",
            "type": "number",
            "required": true,
            "min": 0,
            "max": 1000000,
            "step": 0.01
        },
        {
            "key": "food",
            "label": "Food (INR)",
            "type": "number",
            "required": true,
            "min": 0,
            "max": 1000000,
            "step": 0.01
        },
        {
            "key": "other",
            "label": "Other expenses (INR)",
            "type": "number",
            "required": true,
            "min": 0,
            "max": 1000000,
            "step": 0.01
        },
        {
            "key": "status",
            "label": "Status",
            "type": "text",
            "options": [
                "Estimated",
                "Booked",
                "Paid",
                "Cancelled"
            ]
        },
        {
            "key": "notes",
            "label": "Expense details",
            "type": "textarea",
            "maxLength": 1500
        }
    ]
};
export default config;
