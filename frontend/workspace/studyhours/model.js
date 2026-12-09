const config = {
    "key": "studyhours",
    "fields": [
        {
            "key": "title",
            "label": "Study session",
            "type": "text",
            "required": true,
            "maxLength": 180
        },
        {
            "key": "sessionDate",
            "label": "Session date",
            "type": "date",
            "required": true
        },
        {
            "key": "category",
            "label": "Category",
            "type": "text",
            "options": [
                "Coding",
                "Aptitude",
                "Interview",
                "Technical subjects",
                "Communication",
                "Other"
            ]
        },
        {
            "key": "planned",
            "label": "Planned minutes",
            "type": "number",
            "required": true,
            "min": 1,
            "max": 1440,
            "step": 1
        },
        {
            "key": "actual",
            "label": "Actual minutes",
            "type": "number",
            "required": true,
            "min": 0,
            "max": 1440,
            "step": 1
        },
        {
            "key": "focus",
            "label": "Focus rating (1–5)",
            "type": "number",
            "required": true,
            "min": 1,
            "max": 5,
            "step": 1
        },
        {
            "key": "status",
            "label": "Status",
            "type": "text",
            "options": [
                "Planned",
                "Completed",
                "Skipped"
            ]
        },
        {
            "key": "notes",
            "label": "Topics covered and next steps",
            "type": "textarea",
            "maxLength": 1500
        }
    ]
};
config.validate = function(r) {
    if (r.status === "Skipped" && +r.actual !== 0) throw new Error("Skipped sessions cannot have recorded study time.");
};
export default config;
