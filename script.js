let currentLanguage = "en";

function setLanguageDirection(language) {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "fa" ? "rtl" : "ltr";
}

async function initializeI18n() {
    const languages = ["en", "zh-HK", "fa"];
    const resources = {};

    for (const language of languages) {
        const response = await fetch(`./locales/${language}/translation.json`);

        if (!response.ok) {
            throw new Error(`Could not load ${language} translations`);
        }

        resources[language] = {
            translation: await response.json()
        };
    }

    await i18next.init({
        lng: currentLanguage,
        fallbackLng: "en",
        resources
    });

    setLanguageDirection(currentLanguage);

    updatePageTranslations();
    console.log("i18next initialised:", currentLanguage);
 }

 function updatePageTranslations() {
    document.querySelectorAll("[data-i18n]").forEach(element => {
        element.textContent = i18next.t(element.dataset.i18n);
    });
 }

 initializeI18n().catch(console.error);

const overlay = document.getElementById("overlay");
const modal = document.getElementById("modal");
const attractScreen = document.getElementById("attract-screen");
const attractLogo = document.getElementById("attract-logo");
const headerLogo = document.querySelector(".brand-logo");
const STEWARDSHIP_URL = "https://account.stewardship.org.uk/gift/start/20424526";

//ATTRACT SCREEN
function showAttractScreen() {
    if (!attractScreen) return;

    attractScreen.hidden = false;
    attractScreen.classList.remove("is-leaving");
    if (attractLogo) {
        attractLogo.style.animation = "";
    }
}

function dismissAttractScreen() {
    if (!attractScreen || attractScreen.hidden) return;

    if (attractLogo && headerLogo) {
        attractLogo.style.animation = "none";
        void attractLogo.offsetWidth;

        const start = attractLogo.getBoundingClientRect();
        const end = headerLogo.getBoundingClientRect();
        const dx = end.left + end.width / 2 - (start.left + start.width / 2);
        const dy = end.top + end.height / 2 - (start.top + start.height / 2);
        const scale = end.width / start.width;

        attractLogo.animate([
            { transform: `translate(0px, 0px) scale(1)` },
            { transform: `translate(${dx}px, ${dy}px) scale(${scale})` }],
            { 
              duration: 1200,
              easing: "cubic-bezier(.2,.8,.2,1)",
              fill: "forwards"
            }
        );
    }

    attractScreen.classList.add("is-leaving");

    window.setTimeout(() => {
        attractScreen.hidden = true;
    }, 1200);
}

attractScreen?.addEventListener("pointerdown", event => {
    event.preventDefault();
    event.stopPropagation();
    dismissAttractScreen()
});

attractScreen?.addEventListener('keydown', event => {
    if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        dismissAttractScreen();
    }
});

document.addEventListener("click", event => {
    if (attractScreen && !attractScreen.hidden) {
        event.preventDefault();
        event.stopImmediatePropagation();
    }
}, true);


//LANGUAGE SELECTOR
const languageButtons = document.querySelectorAll(".language-selector button");

languageButtons.forEach(button => {
    button.addEventListener("click", async () => {
        currentLanguage = button.dataset.language;

        await i18next.changeLanguage(currentLanguage);

        setLanguageDirection(currentLanguage);

        languageButtons.forEach(button => {
            button.classList.remove("active");
        });

        button.classList.add("active");

        updatePageTranslations();
    });
});

function createChildSection(index) {
    const section = document.createElement("fieldset");

    section.className = "child-section";
    section.dataset.childIndex = index;

    section.innerHTML = `
        <legend>${i18next.t("childForm.child", { number: index + 1})}</legend>

        <label>
            ${i18next.t("fields.firstName")}
            <input type="text" name="children[${index}][firstName]" autocomplete="off" required>
        </label>

        <label>
            ${i18next.t("fields.lastName")}
            <input type="text" name="children[${index}][lastName]" autocomplete="off" required>
        </label>

        <label>
            ${i18next.t("childForm.dateOfBirth")}
            <input type="date" name="children[${index}][dateOfBirth]" autocomplete="off" required>
        </label>

        <label>
            ${i18next.t("childForm.schoolYear")}
            <select name="children[${index}][schoolYear]" required>
                <option value="">${i18next.t("childForm.selectSchoolYear")}</option>
                <option value="Not yet in school">${i18next.t("childForm.schoolYears.notInSchool")}</option>
                <option value="Reception">${i18next.t("childForm.schoolYears.reception")}</option>
                <option value="Year 1">${i18next.t("childForm.schoolYears.year1")}</option>
                <option value="Year 2">${i18next.t("childForm.schoolYears.year2")}</option>
                <option value="Year 3">${i18next.t("childForm.schoolYears.year3")}</option>
                <option value="Year 4">${i18next.t("childForm.schoolYears.year4")}</option>
                <option value="Year 5">${i18next.t("childForm.schoolYears.year5")}</option>
                <option value="Year 6 or above">${i18next.t("childForm.schoolYears.year6Plus")}</option>
            </select>
        </label>

        <label>
            ${i18next.t("childForm.additionalInfo")}
            <textarea name="children[${index}][additionalInfo]" rows="3"></textarea>
        </label>

        <fieldset class="child-consent">
            <legend>${i18next.t("childForm.permPhoto")}</legend>
            <p class="description">${i18next.t("childForm.photoDescription")}</p>
            <label>
                <input type="radio" name="children[${index}][photoConsent]" value="yes" required>
                ${i18next.t("childForm.photoYes")}
            </label>

            <label>
                <input type="radio" name="children[${index}][photoConsent]" value="no" required>
                ${i18next.t("childForm.photoNo")}
            </label>
        </fieldset>

        <button type="button" class="btn secondary remove-child" style="margin: 10px 0px 10px 0px;"${index === 0 ? "hidden" : ""}>${i18next.t("childForm.removeChild")}</button>
    `;
    return section;
}

function initialiseChildrenForm() {
    const container = modal.querySelector(".children-container");

    if (!container) return;

    const list = container.querySelector(".children-list");
    const addButton = container.querySelector(".add-child");

    let childCount = 0;

    function addChild() {
        const section = createChildSection(childCount);

        list.appendChild(section);
        childCount++;

        updateChildSections();
    }

    function updateChildSections() {
        const sections = [...list.querySelectorAll(".child-section")];

        sections.forEach((section, index) => {
            section.querySelector("legend").textContent = i18next.t("childForm.child", {number: index + 1});
            section.querySelector(".remove-child").hidden = index === 0;
            section.dataset.childIndex = index;
            section.querySelectorAll("[name]").forEach(field => {
                const key = field.name.match(/\]\[(.+)\]$/)?.[1];

                if (key) {
                    field.name = `children[${index}][${key}]`;
                }
            });
        });

        addButton.disabled = sections.length >= 10;
        addButton.textContent = addButton.disabled ? i18next.t("childForm.maxChildren") : i18next.t("registration.addChild");
    }

    addButton.addEventListener("click", () => {
        addChild();

        const sections = list.querySelectorAll(".child-section");
        const lastSection = sections[sections.length - 1];

        lastSection.querySelector("input")?.focus();
    });

    list.addEventListener("click", event => {
        const removeButton = event.target.closest(".remove-child");

        if (!removeButton) return;

        removeButton.closest(".child-section").remove();
        updateChildSections();
    });
    addChild();
}

//RENDER FORMS
function renderFormFields(form) {
    let html = "";

    for (const field of form.fields) {
        const label = i18next.t(field.labelKey);

        html += `
            <label>
                ${label}
                <input 
                    name="${field.name}"
                    type="${field.type}" 
                    ${field.required ? "required" : ""}
                    ${field.autocomplete ? `autocomplete="${field.autocomplete}"`:""}
                    ${field.pattern ? `pattern="${field.pattern}"` : ""}
                    ${field.maxlength ? `maxlength="${field.maxlength}"` : ""}
                    ${field.inputmode ? `inputmode="${field.inputmode}"` : ""}
                    ${field.titleKey ? `title="${field.titleKey}"` : ""}
                >
            </label>
        `;
    }

    if (form.textarea) {
        html += `
            <label>
                ${i18next.t(form.textarea.labelKey)}
                <textarea name="${form.textarea.name}" rows="${form.textarea.rows || 3}"></textarea>
            </label>
        `;
    }
    return html;
}

//FILTER MOBILE INPUTS
function setupMobileInputFiltering(formElement) {
    const mobileInputs = formElement.querySelectorAll('input[type="tel"]');

    mobileInputs.forEach(input => {
        input.addEventListener("input", () => {
            let cleaned = input.value.replace(/[^\d+ .-]/g, "");
            cleaned = cleaned.replace(/(?!^)\+/g, "");

            input.value = cleaned;
        });
    });
}

//WHATSAPP QR CODE
function showWhatsAppQR() {
    modal.innerHTML = `
        <div class="modal-head">
            <div>
                <h2>Join Our WhatsApp Community</h2>
                <p class="intro">Scan the QR code with your phone's camera to join our community.</p>
            </div>

            <button type="button" class="close" aria-label="Close">X</button>
        </div>

        <div class="whatsapp-qr">
            <img src="images/whatsapp-QR.png" alt="Scannable QR code to join CCW's WhatsApp Community">
        </div>

        <div class="actions">
            <button type="button" class="btn secondary" onclick="openForm('events')">Back to Get Involved</button>
        </div>
    `;
}

//OPEN FORMS
function openForm(type) {
    if(type === "give") {
        modal.innerHTML = `
            <div class="modal-head">
                <div>
                    <h2>Give</h2>
                    <p class="intro">Your gift helps support the work and ministry of Central Church Warrington.</p>
                </div>

                <button type="button" class="close" aria-label="Close">x</button>
            </div>

            <div class="success">
                <div class="big"><img src="images/give.svg" alt=""></div>
                <h2>Secure Giving</h2>
                <p>This button will take you to our secure giving provider rather than collecting your bank details here.</p>
                <div class="actions">
                    <button class="btn primary" onclick="fakeSuccess('Giving')">Continue to Give</button>
                </div>
            </div>  
        `;
        overlay.classList.add("open");
        return;
    } 
    
    if (type === "events") {
        modal.innerHTML = `
            <div class="modal-head">
                <div>
                    <h2>Get Involved</h2>
                    <p class="intro">An updateable list of events and Teams</p>
                </div>

                <button type="button" class="close" aria-label="Close">x</button>
            </div>

            <div class="choices">
                <div class="choice">
                    <b>Sunday Service</b><br>
                    <small>Every Sunday at 10.45 | 10.15 Refreshments</small>
                </div>
                <button type="button" class="whatsapp-choice" id="whatsapp-qr-button">
                    <b>Join Our WhatsApp Community</b><br>
                    <small>Scan the QR code to join our community.</small>
                </button>
                <div class="choice">
                    <b>Small Groups</b><br>
                    <small>Various options listed</small>
                </div>
                <div class="choice">
                    <b>Prayer Meeting</b><br>
                    <small>First Wednesday of every month</small>
                </div>
                <div class="choice">
                    <b>Other Events</b><br>
                    <small>See full calendar</small>
                </div>
            </div>

            <div class="actions">
                <button class="btn primary" onclick="closeModal()">Back to Welcome</button>
            </div>
        `;
        modal.querySelector('#whatsapp-qr-button').addEventListener("click", showWhatsAppQR)

        overlay.classList.add("open");
        return;
    }
    const form = forms[type];

    if (!form) {
        console.error("Unknown form type:", type);
        return;
    }
        let html = `
            <div class="modal-head">
                <div>
                    <h2>${i18next.t(form.titleKey)}</h2>
                    <p class="intro">${i18next.t(form.introKey)}</p>
                </div>

                <button type="button" class="close" aria-label="Close">x</button>
            </div>

            <form id="activeForm">
        `;

        if (type === "registration") {
            html += `
                <h3>${i18next.t("registration.parentGuardian")}</h3>
                    <fieldset class="parent-fieldset">
            `;
        }

        html += renderFormFields(form);

        if (type === "registration") {
            html += `
                </fieldset>
                <h3>${i18next.t("registration.children")}</h3>
                    <div class="children-container">
                    <div class="children-list"></div>

                    <button type="button" class="btn secondary add-child">${i18next.t("registration.addChild")}</button>
                </div>
            `;
        }

        if (form.checkboxes) {
            html += `
                <div class="form-checkboxes">
                    ${form.checkboxes.map(item => `
                        <label class="checkbox-label">
                            <input type="checkbox" name="${item.name}" value="yes" ${item.required ? "required" : ""}>
                            <span>${i18next.t(item.labelKey)}</span>
                        </label>
                    `).join("")}
                </div>
            `;
        }

        if (form.choices) {
            html += `
                <fieldset class="serve-fieldset">
                    <legend>What interests you?</legend>

                    <div class="serve-choices">
                        ${form.choices.map(choice => `
                            <button type="button" class="choice" aria-pressed="false" data-interest="${choice.value}">
                                <b>${i18next.t(choice.titleKey)}</b>
                                <span class="choice-description">${i18next.t(choice.descriptionKey)}</span>
                            </button>`).join("")}
                    </div>
                </fieldset>
            `;
        }

        html += `
            <div class="actions">
                <button type="button" class="btn secondary" onclick="closeModal()">${i18next.t("buttons.cancel")}</button>
                <button type="submit" class="btn primary">${i18next.t("buttons.submit")}</button>
            </div>
        </form>
        `;

        modal.innerHTML = html;
        modal.dataset.formType = type;

        setupMobileInputFiltering(modal);

        if (type === "registration") {
            initialiseChildrenForm();
        }

        //Serve Choices
        document.querySelectorAll("[data-interest]").forEach(button => {
            button.addEventListener("click", () => {
                const selected = button.classList.toggle("selected");
                
                button.setAttribute("aria-pressed", String(selected));

                const error = modal.querySelector(".choice-error");

                if (error) {
                    error.remove()
                }
            });
        });

        //Submission
        const activeForm = document.getElementById("activeForm");

        activeForm.addEventListener("submit", handleFormSubmit);
        overlay.classList.add("open");
    }

function fakeSuccess(label) {
    const messages = {
        "Christianity Explored": "Thanks for your interest! We'll be in touch soon.",
        "Connect With Us": "Thanks for connecting with us! We'll be in touch soon.",
        "Serve": "Thanks for your interest in serving! This prototype didn't send your details anywhere.",
        "Sunday Club Registration": "Thank you! This registration is still under development and details have not been sent anywhere.",
        "Giving": "Thank you for your generosity! Secure giving hasn't been set up yet."
    };

    modal.innerHTML = `
        <div class="success">
            <div class="big">✔️</div>
            <h2>Thank you!</h2>
            <p>${messages[label] || "Thanks for your interest! This is a prototype, so nothing happened."}</p>
            <div class="actions">
                <button class="btn primary" onclick="closeModal()">Back to Welcome</button>
            </div>
        </div>
    `;
}

function closeModal() {
    clearTimeout(idleTimer);
    removeIdlePrompt();
    overlay.classList.remove("open");
}

document.querySelectorAll("[data-form]").forEach(button => {
    button.onclick = () => {openForm(button.dataset.form);};
});

overlay.addEventListener("click", event => {
    if (event.target === overlay) {
        closeModal();
    }
});

document.addEventListener("click", event => {
    if (event.target.closest(".close")) {
        closeModal();
    }
});

const IDLE_TIMEOUT_MS = 60 * 1000;
const PROMPT_TIMEOUT_MS = 30 * 1000;

let idleTimer;
let promptTimer;


function clearUnfinishedForm() {
    const modal = document.getElementById("modal");

    if (!modal) return;

    modal.querySelectorAll("input, textarea, select").forEach(field => {
        if (field.type === "checkbox" || field.type === "radio") {
            field.checked = false;
        } else {
            field.value = "";
        }
    });
}

function removeIdlePrompt() {
    const prompt = document.getElementById("idle-presence-prompt");

    if(prompt) prompt.remove();

    clearTimeout(promptTimer);
}

function returnToWelcome(){
    removeIdlePrompt();
    clearUnfinishedForm();

    const overlay = document.getElementById("overlay");
    if (overlay) overlay.classList.remove("open");

    showAttractScreen();
}

function showIdlePrompt() {
    const overlay = document.getElementById("overlay");

    if (!overlay || !overlay.classList.contains("open")) {
        return;
    }

    removeIdlePrompt();

    const prompt = document.createElement("div");
    prompt.id = "idle-presence-prompt";
    prompt.setAttribute("role", "alertdialog");
    prompt.setAttribute("aria-modal", "true");
    prompt.setAttribute("aria-labelledby", "idle-prompt-title");
    prompt.style.cssText = `
        position: fixed;
        inset: 0;
        z-index: 9999;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 24px;
        background: rgba(20, 20, 20, 0.72);
    `;

    prompt.innerHTML = `
        <div style="
            width: min(100%, 420px);
            padding: 28px;
            border-radius: 18px;
            background: #fff;
            color: var(--ink);
            text-align: center;
            box-shadow: 0 12px 40px rgba(0,0,0,0.25);
        ">
            <h2 id="idle-prompt-title">${i18next.t("idlePrompt.question")}</h2>
            <div style="
                display: flex;
                gap: 12px;
                justify-content: center;
                align-items: center;
                flex-wrap: wrap;
                margin-top: 22px;
            ">
                <button type="button" id="idle-stay" style="
                    padding: 14px 20px;
                    border: 0;
                    border-radius: 10px;
                    background: var(--accent);
                    color: #fff;
                    font-weight: 700
                ">
                    ${i18next.t("idlePrompt.stay")}
                </button>
                
                <button type="button" id="idle-exit" style="
                    padding: 14px 20px;
                    border: 1px solid #1b1b1b;
                    border-radius: 10px;
                    background: #fff;
                    color: var(--ink);
                ">
                    ${i18next.t("idlePrompt.exit")}
                </button>
            </div>
        </div>
    `;

    document.body.appendChild(prompt);

    document.getElementById("idle-stay").onclick = () => {
        removeIdlePrompt();
        resetIdleTimer();
    };

    document.getElementById("idle-exit").onclick = () => {
        returnToWelcome();
    };

    promptTimer = setTimeout(returnToWelcome, PROMPT_TIMEOUT_MS);
}

function resetIdleTimer() {
    window.clearTimeout(idleTimer);

    if (document.getElementById("idle-presence-prompt")) return;

    idleTimer = window.setTimeout(() => {
        const overlay = document.getElementById("overlay");

        if (overlay && overlay.classList.contains("open")) {
            showIdlePrompt();
        } else {
            showAttractScreen()
        }
    }, IDLE_TIMEOUT_MS);
}

["pointerdown", "keydown", "input", "change"].forEach(eventName => {
    document.addEventListener(eventName, resetIdleTimer, { passive: true });
});

resetIdleTimer();