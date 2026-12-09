const config = {
    "key": "documents",
    "fields": [
        {
            "key": "title",
            "label": "Document label",
            "type": "text",
            "required": true,
            "maxLength": 180
        },
        {
            "key": "category",
            "label": "Category",
            "type": "text",
            "options": [
                "Resume",
                "Academic record",
                "Certificate",
                "Identity proof",
                "Other"
            ]
        },
        {
            "key": "availability",
            "label": "Availability",
            "type": "text",
            "options": [
                "Missing",
                "Digital copy",
                "Physical copy",
                "Both"
            ]
        },
        {
            "key": "verification",
            "label": "Verification",
            "type": "text",
            "options": [
                "Pending",
                "Verified",
                "Correction needed"
            ]
        },
        {
            "key": "deadline",
            "label": "Review date",
            "type": "date",
            "required": true
        },
        {
            "key": "status",
            "label": "Status",
            "type": "text",
            "options": [
                "Pending",
                "Ready",
                "Expired"
            ]
        },
        {
            "key": "notes",
            "label": "Non-sensitive reminder (do not enter ID numbers)",
            "type": "textarea",
            "maxLength": 1500
        }
    ]
};
config.validate = function(r) {
    if (r.status === "Ready" && (r.availability === "Missing" || r.verification !== "Verified")) throw new Error("Ready documents must be available and verified.");
};
export default config;
