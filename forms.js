const forms = {
    christianityExplored: {
        titleKey: "forms.christianityExplored.title",
        introKey: "forms.christianityExplored.intro",
        fields: [
            {
                labelKey: "fields.firstName",
                name: "first",
                type: "text",
                required: true,
                autocomplete: "given-name"
            },
            {
                labelKey: "fields.lastName",
                name: "last",
                type: "text",
                required: true,
                autocomplete: "family-name"
            },
            {
                labelKey: "fields.email",
                name: "email",
                type: "email",
                required: true,
                autocomplete: "email"
            },
            {
                labelKey: "fields.mobileRequired",
                name: "mobile",
                type: "tel",
                required: true,
                autocomplete: "tel",
                inputmode: "tel",
                pattern: "(?=(?:\\D*\\d){7,15}\\D*$)\\+?[0-9\\s.-]+",
                maxlength: 25,
                titleKey: "validation.mobile"
            }
        ],
        textarea: {
            labelKey: "fields.notes",
            name: "notes",
            rows: 4
        }
    },
    connect: {
        titleKey: "forms.connect.title",
        introKey: "forms.connect.intro", 
        fields: [
            {
                labelKey: "fields.firstName",
                name: "first",
                type: "text",
                required: true,
                autocomplete: "given-name"
            },
            {
                labelKey: "fields.lastName",
                name: "last",
                type: "text",
                required: true,
                autocomplete: "family-name"
            },
            {
                labelKey: "fields.email",
                name: "email",
                type: "email",
                required: true,
                autocomplete: "email"
            },
            {
                labelKey: "fields.mobileOptional",
                name: "mobile",
                type: "tel",
                required: false,
                autocomplete: "tel",
                inputmode: "tel",
                pattern: "(?=(?:\\D*\\d){7,15}\\D*$)\\+?[0-9\\s.-]+",
                maxlength: 25,
                titleKey: "validation.mobile"
            }
        ], 
        checkboxes: [
            {
                labelKey: "checkboxes.newHere",
                name: "newHere"
            },
            {
                labelKey: "checkboxes.updates",
                name: "updates"
            },
            {
                labelKey: "checkboxes.smallGroups",
                name: "smallGroups"
            }
        ]
    },

    serve: {
        titleKey: "Serve",
        introKey: "Tell us what interests you. We'll then follow up with you about it.",
        fields: [
            {
                labelKey: "fields.firstName",
                name: "first",
                type: "text",
                required: true,
                autocomplete: "given-name"
            },
            {
                labelKey: "fields.lastName",
                name: "last",
                type: "text",
                required: true,
                autocomplete: "family-name"
            },
            {
                labelKey: "fields.email",
                name: "email",
                type: "email",
                required: true,
                autocomplete: "email"
            },
            {
                labelKey: "fields.mobileOptional",
                name: "mobile",
                type: "tel",
                required: false,
                autocomplete: "tel",
                inputmode: "tel",
                pattern: "(?=(?:\\D*\\d){7,15}\\D*$)\\+?[0-9\\s.-]+",
                maxlength: 25,
                titleKey: "validation.mobile"
            }
        ],
        choices: [
            {
                value: "Kids",
                titleKey: "serve.kids.title",
                descriptionKey: "serve.kids.description"
            },
            {
                value: "Music",
                titleKey: "serve.music.title",
                descriptionKey: "serve.music.description"
            },
            {
                value: "Welcome",
                titleKey: "serve.welcome.title",
                descriptionKey: "serve.welcome.description"
            },
            {
                value: "Hospitality",
                titleKey: "serve.hospitality.title",
                descriptionKey: "serve.hospitality.description"
            },
            {
                value: "Audio",
                titleKey: "serve.audio.title",
                descriptionKey: "serve.audio.description"
            },
            {
                value: "Visual Media",
                titleKey: "serve.visualMedia.title",
                descriptionKey: "serve.visualMedia.description"
            },
            {
                value: "Cleaning",
                titleKey: "serve.cleaning.title",
                descriptionKey: "serve.cleaning.description"
            },
            {
                value: "Something Else",
                titleKey: "serve.somethingElse.title",
                descriptionKey: "serve.somethingElse.description"
            }
        ]
    },

    registration: {
        titleKey: "forms.registration.title",
        introKey: "forms.registration.intro",
        fields: [
            {
                labelKey: "fields.firstName",
                name: "first",
                type: "text",
                required: true,
                autocomplete: "given-name"
            },
            {
                labelKey: "fields.lastName",
                name: "last",
                type: "text",
                required: true,
                autocomplete: "family-name"
            },
            {
                labelKey: "fields.email",
                name: "email",
                type: "email",
                required: true,
                autocomplete: "email"
            },
            {
                labelKey: "fields.mobileRequired",
                name: "guardianMobile",
                type: "tel",
                required: true,
                autocomplete: "tel",
                inputmode: "tel",
                pattern: "(?=(?:\\D*\\d){7,15}\\D*$)\\+?[0-9\\s.-]+",
                maxlength: 25,
                titleKey: "validation.mobile"
            },
        ], 
        checkboxes: [
            {
                labelKey: "checkboxes.permAttendance",
                name: "permAttendance",
                required: true
            },
            {
                labelKey: "checkboxes.permData",
                name: "permData",
                required: true
            }
        ]
    }
};