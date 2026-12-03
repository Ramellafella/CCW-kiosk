//CONFIG
const KIOSK_ENDPOINT = "https://script.google.com/macros/s/AKfycbxca_U4yinqK3vXUpA7WOEJhDSKaWmS9MdJt4VcvrX0vhB0-rlOuYo1KRk0dKozk-NXbA/exec";

//SUBMISSION HANDLER
async function handleFormSubmit(event) {
        event.preventDefault();

        const activeForm = event.currentTarget;

        if (!activeForm.reportValidity()) {
            return;
        }

        const type = modal.dataset.formType;

        if (!type) {
            return;
        }

        const form = forms[type];
        const values = new FormData(activeForm);
        const interests = [...activeForm.querySelectorAll("[data-interest].selected")].map(button => button.dataset.interest);

        //Serve Form Validation -- For Later?
        if (type === "serve" && interests.length === 0) {
            let notice = activeForm.querySelector(".choice-error");

            if(!notice) {
                notice = document.createElement("p");
                    notice.className = "choice-error";
                    notice.setAttribute("role", "alert");
                    notice.style.color = "#b42318";
                    notice.style.fontWeight = "600";

                    activeForm.querySelector(".serve-fieldset").appendChild(notice);
            }

            notice.textContent = "Please select at least one area you'd like to serve in."

            return;
        }

        if (type === "christianityExplored") {
            await submitChristianityExplored(activeForm, values);
            return;
        }

        if (type === "connect") {
            await submitConnectEnquiry(activeForm, values);
            return;
        }

        if (type === "registration") {
            await submitRegistration(activeForm, values);
            return;
        }

        //Serve Form Submission -- For Later?
        if (type !== "serve") {
            return;
        }
        
        const submitButton = activeForm.querySelector('button[type="submit"]');
        const payload = {
                type,
                firstName: values.get("first") || "",
                lastName: values.get("last") || "",
                name: `${values.get("first") || ""} ${values.get("last") || ""}`.trim(),
                email: values.get("email") || "",
                mobile: values.get("mobile") || "",
                interests,
                website: ""
            };

        submitButton.disabled = true;
        submitButton.textContent = "Sending...";       
        
        try {
                await fetch(KIOSK_ENDPOINT, { method: "POST", mode: "no-cors", headers: {"Content-Type":"text/plain;charset=UTF-8"}, body: JSON.stringify(payload)});

                modal.innerHTML = `
                    <div class="success">
                        <div class="big">✔️</div>
                        <h2>Thank you!</h2>
                        <p>Sent! We'll be in touch.</p>
                        <div class="actions">
                            <button class="btn primary" onclick="closeModal()">Back to Welcome</button>
                        </div>
                    </div>
                `;
            } catch (error) {
                console.error("Kiosk submission failed:", error);
                submitButton.disabled = false;
                submitButton.textContent = "Try again";

                let notice = activeForm.querySelector(".submit-error");
                if (!notice) {
                    notice = document.createElement("p");
                    notice.className = "submit-error";
                    notice.setAttribute("role", "alert");
                    activeForm.appendChild(notice);
                }
                notice.textContent = "Unable to send. Please try again or speak to a member of staff."
            }
}

//CONNECT FORM
async function submitConnectEnquiry(activeForm, values) {
    const payload = {
        type: "connect",
        firstName: values.get("first"),
        lastName: values.get("last"),
        email: values.get("email"),
        mobile: values.get("mobile") || "",
        newHere: values.has("newHere"),
        updates: values.has("updates"),
        smallGroups: values.has("smallGroups"),
        website: ""
    };

    await sendForm(payload, "Connect With Us");
}

//CHRISTIANITY EXPLORED FORM
async function submitChristianityExplored(activeForm, values) {
    const payload = {
        type: "christianityExplored",
        firstName: values.get("first"),
        lastName: values.get("last"),
        email: values.get("email"),
        mobile: values.get("mobile"),
        notes: values.get("notes") || "",
        website: ""
    };

    await sendForm(payload, "Christianity Explored");
}

//SUNDAY CLUB REGISTRATION
async function submitRegistration(activeForm, values) {
    try {
        const childSections = [...activeForm.querySelectorAll(".child-section")];
        const children = childSections.map((section, index) => {

            function getFieldValue(fieldName) {
                const field = section.querySelector(`[name$="[${fieldName}]"]`);

                if (!field) {
                    throw new Error(`Child ${index + 1} is missing the "${fieldName}" field.`);
                }
                return field.value.trim();
            }
            const photoConsent = section.querySelector('[name$="[photoConsent]"]:checked');

            return {
                firstName: getFieldValue("firstName"),
                lastName: getFieldValue("lastName"),
                dateOfBirth: getFieldValue("dateOfBirth"),
                schoolYear: getFieldValue("schoolYear"),
                additionalInfo: getFieldValue("additionalInfo"),
                photoConsent: photoConsent?.value || "",
            };
        });

        const payload = {
            type: "registration",
            guardian: {
                firstName: values.get("guardianFirst"),
                lastName: values.get("guardianLast"),
                email: values.get("guardianEmail"),
                mobile: values.get("guardianMobile"),
            },
            permissions: {
                attendance: values.get("permAttendance") === "yes",
                dataProtection: values.get("permData") === "yes"
            },
            children,
            website: ""
        };

        await fetch(KIOSK_ENDPOINT, { method: "POST", mode: "no-cors", headers: { "Content-Type":"text/plain;charset=UTF-8" }, body: JSON.stringify(payload) });

        modal.innerHTML = `
            <div class="success">
                <div class="big">✔️</div>
                <h2>Registration submitted</h2>
                <p>Your registration form has been sent.</p>
                <div class="actions">
                    <button type="button" class="btn primary" onclick="closeModal()">Back to Welcome</button>
                </div>
            </div>
        `;
    } catch (error) {
        console.error("Registration request failed: ", error);
        alert("We couldn't send the registration. Please try again or speak to a member of staff.");
    }
}

//SEND FORMS
async function sendForm(payload, formTitle) {
    try {
        await fetch(KIOSK_ENDPOINT, {
            method: "POST",
            mode: "no-cors",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify(payload)
        });

        fakeSuccess(formTitle);
    } catch (error) {
        console.error("Form submission failed: ", error);
        alert("Sorry, something went wrong. Please try again.");
    }
}