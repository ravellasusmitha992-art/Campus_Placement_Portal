const config = {
    "key": "salarygoals",
    "fields": [
        {
            "key": "role",
            "label": "Target role",
            "type": "text",
            "required": true
        },
        {
            "key": "annual",
            "label": "Annual gross salary (INR)",
            "type": "number",
            "required": true,
            "min": 0,
            "max": 100000000,
            "step": 1
        },
        {
            "key": "deductions",
            "label": "Annual deductions (INR)",
            "type": "number",
            "required": true,
            "min": 0,
            "max": 100000000,
            "step": 1
        },
        {
            "key": "monthlyCosts",
            "label": "Monthly expenses (INR)",
            "type": "number",
            "required": true,
            "min": 0,
            "max": 10000000,
            "step": 1
        },
        {
            "key": "monthlyGoal",
            "label": "Monthly savings goal (INR)",
            "type": "number",
            "required": true,
            "min": 0,
            "max": 10000000,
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
    if (+r.deductions > +r.annual) throw new Error('Deductions cannot exceed gross salary.');
};
export default config;
