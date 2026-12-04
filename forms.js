const forms = {
    christianityExplored: {
        title: "Christianity Explored",
        intro: "There are different options for days and times. To express interest, please give us your details, and we'll be in touch.",
        fields: [
            {
                label: "First name*",
                name: "first",
                type: "text",
                required: true,
                autocomplete: "given-name"
            },
            {
                label: "Last name*",
                name: "last",
                type: "text",
                required: true,
                autocomplete: "family-name"
            },
            {
                label: "Email*",
                name: "email",
                type: "email",
                required: true,
                autocomplete: "email"
            },
            {
                label: "Mobile*",
                name: "mobile",
                type: "tel",
                required: true,
                autocomplete: "tel",
                inputmode: "tel",
                pattern: "(?=(?:\\D*\\d){7,15}\\D*$)\\+?[0-9\\s.-]+",
                maxlength: 25,
                title: "Please enter a valid phone number"
            }
        ],
        textarea: {
            label: "Is there anything you'd like us to know? (Optional)",
            name: "notes",
            rows: 4
        }
    },
    connect: {
        title: "Connect With Us",
        intro: "Whether you're new to CCW or want to keep up with church news, we'd love to hear from you.", 
        fields: [
            ["First name*", "first", "text", true],
            ["Last name*", "last", "text", true],
            ["Email*", "email", "email", true],
            {
                label: "Mobile",
                name: "mobile",
                type: "tel",
                required: false,
                autocomplete: "tel",
                inputmode: "tel",
                pattern: "(?=(?:\\D*\\d){7,15}\\D*$)\\+?[0-9\\s.-]+",
                maxlength: 25,
                title: "Please enter a valid phone number"
            }
        ], 
        checkboxes: [
            {
                label: "I'm new to CCW",
                name: "newHere"
            },
            {
                label: "I'd like to receive church news and updates",
                name: "updates"
            },
            {
                label: "I'd like to join a small group",
                name: "smallGroups"
            }
        ]
    },

    serve: {
        title: "Serve",
        intro: "Tell us what interests you. We'll then follow up with you about it.",
        fields: [
            ["First name*", "first", "text", true],
            ["Last name*", "last", "text", true],
            ["Email*", "email", "email", true],
            {
                label: "Mobile",
                name: "mobile",
                type: "tel",
                required: false,
                autocomplete: "tel",
                inputmode: "tel",
                pattern: "(?=(?:\\D*\\d){7,15}\\D*$)\\+?[0-9\\s.-]+",
                maxlength: 25,
                title: "Please enter a valid phone number"
            }
        ],
        choices: [
            {
                title: "Kids",
                description: 'Help our children explore faith in a safe and fun environment.'
            },
            {
                title: "Music",
                description: 'Sing or play an instrument as part of our music team.'
            },
            {
                title: "Welcome",
                description: 'Greet people and help visitors feel welcome.'
            },
            {
                title: "Hospitality",
                description: 'Help prepare refreshments and create a warm space to connect with one another.'
            },
            {
                title: "Audio",
                description: 'Help manage sound, microphones, and instruments during a service.'
            },
            {
                title: "Visual Media",
                description: 'Help manage screens and slides during a service.'
            },
            {
                title: "Cleaning",
                description: 'Help clean the building during the week to help keep our building useable.'
            },
            {
                title: "Something Else",
                description: 'Have another idea? Tell us how you would love to help.'
            }
        ]
    },

    registration: {
        title: "Sunday Club Registration",
        intro: "If your child is new, please complete this form so our Sunday Club teams can prepare to welcome your child.",
        fields: [
            ["First name*", "guardianFirst", "text", true],
            ["Last name*", "guardianLast", "text", true],
            ["Email*", "guardianEmail", "email", true],
            {
                label: "Mobile*",
                name: "guardianMobile",
                type: "tel",
                required: true,
                autocomplete: "tel",
                inputmode: "tel",
                pattern: "(?=(?:\\D*\\d){7,15}\\D*$)\\+?[0-9\\s.-]+",
                maxlength: 25,
                title: "Please enter a valid phone number"
            },
        ], 
        checkboxes: [
            {
                label: "I give my permission for my child(ren) to attend Sunday Club",
                name: "permAttendance",
                required: true
            },
            {
                label: "I give my permission for data about me and my child to be handled as outlined in CCW's Data Protection Notice.",
                name: "permData",
                required: true
            }
        ]
    }
};