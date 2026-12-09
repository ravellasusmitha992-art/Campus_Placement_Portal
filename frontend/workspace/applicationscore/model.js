const config = {
    "key": "applicationscore",
    "fields": [
        {
            "key": "role",
            "label": "Role",
            "type": "text",
            "required": true
        },
        {
            "key": "company",
            "label": "Company",
            "type": "text",
            "required": true
        },
        {
            "key": "requiredSkills",
            "label": "Required skills",
            "type": "number",
            "required": true,
            "min": 0,
            "max": 100,
            "step": 1
        },
        {
            "key": "matchedSkills",
            "label": "Matched skills",
            "type": "number",
            "required": true,
            "min": 0,
            "max": 100,
            "step": 1
        },
        {
            "key": "interest",
            "label": "Interest rating",
            "type": "number",
            "required": true,
            "min": 0,
            "max": 10,
            "step": 1
        },
        {
            "key": "locationFit",
            "label": "Location fit rating",
            "type": "number",
            "required": true,
            "min": 0,
            "max": 10,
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
    if (+r.requiredSkills === 0 || +r.matchedSkills > +r.requiredSkills) throw new Error('Check required and matched skill counts.');
};
export default config;
