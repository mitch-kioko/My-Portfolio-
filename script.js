// =========================================================
// 1. SELECT HTML ELEMENTS
// =========================================================

const menuToggle = document.getElementById("menu-toggle");
const navLinks   = document.getElementById("nav-links");

const moreAboutButton = document.getElementById("more-about-btn");
const moreAboutText   = document.getElementById("more-about-text");

const contactForm   = document.getElementById("contact-form");
const nameInput     = document.getElementById("contact-name");
const emailInput    = document.getElementById("contact-email");
const messageInput  = document.getElementById("contact-message");
const charCount     = document.getElementById("char-count");
const formFeedback  = document.getElementById("form-feedback");

const yearSpan = document.getElementById("year");


// =========================================================
// 2. MOBILE NAVIGATION MENU
// =========================================================

function setMenu(open) {
    if (!navLinks || !menuToggle) return;

    navLinks.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
    menuToggle.setAttribute(
        "aria-label",
        open ? "Close navigation menu" : "Open navigation menu"
    );

    const icon = menuToggle.querySelector("span[aria-hidden]");
    if (icon) icon.textContent = open ? "✕" : "☰";
}

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
        setMenu(!navLinks.classList.contains("open"));
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () { setMenu(false); });
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") setMenu(false);
    });

    let resizeTimer;
    window.addEventListener("resize", function () {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function () {
            if (window.innerWidth > 600) setMenu(false);
        }, 150);
    });
}


// =========================================================
// 3. ABOUT ME TOGGLE
// =========================================================

function toggleAbout() {
    if (moreAboutText.hidden) {
        moreAboutText.hidden = false;
        moreAboutButton.textContent = "Show Less";
        moreAboutButton.setAttribute("aria-expanded", "true");
    } else {
        moreAboutText.hidden = true;
        moreAboutButton.textContent = "Learn More About Me";
        moreAboutButton.setAttribute("aria-expanded", "false");
    }
}

if (moreAboutButton && moreAboutText) {
    moreAboutButton.addEventListener("click", toggleAbout);
}


// =========================================================
// 4. CONTACT FORM VALIDATION
// =========================================================

function setFieldError(input, message) {
    if (!input) return;
    const ids = (input.getAttribute("aria-describedby") || "").split(/\s+/);
    const errorId = ids.find(id => id.endsWith("-error"));
    const errorElement = errorId ? document.getElementById(errorId) : null;
    if (errorElement) errorElement.textContent = message;

    input.classList.toggle("invalid", message !== "");
    input.classList.toggle("valid", message === "");
}

function validateName() {
    const value = nameInput.value.trim();
    if (value === "") {
        setFieldError(nameInput, "Please enter your name.");
        return false;
    }
    if (value.length < 2) {
        setFieldError(nameInput, "Name must be at least 2 characters.");
        return false;
    }
    setFieldError(nameInput, "");
    return true;
}

function validateEmail() {
    const value = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (value === "") {
        setFieldError(emailInput, "Please enter your email address.");
        return false;
    }
    if (!emailPattern.test(value)) {
        setFieldError(emailInput, "Please enter a valid email address.");
        return false;
    }
    setFieldError(emailInput, "");
    return true;
}

function validateMessage() {
    const value = messageInput.value.trim();
    if (value === "") {
        setFieldError(messageInput, "Please enter a message.");
        return false;
    }
    if (value.length < 10) {
        setFieldError(messageInput, "Message must be at least 10 characters.");
        return false;
    }
    setFieldError(messageInput, "");
    return true;
}

if (contactForm && nameInput && emailInput && messageInput) {

    function bindDirtyBlur(input, validator) {
        input.addEventListener("input", function () {
            input.dataset.dirty = "true";
        });
        input.addEventListener("blur", function () {
            if (input.dataset.dirty === "true") validator();
        });
    }
    bindDirtyBlur(nameInput, validateName);
    bindDirtyBlur(emailInput, validateEmail);
    bindDirtyBlur(messageInput, validateMessage);

    function updateCharCount() {
        if (charCount) charCount.textContent = messageInput.value.length + "/300";
    }
    messageInput.addEventListener("input", updateCharCount);
    updateCharCount();

    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const nameOk    = validateName();
        const emailOk   = validateEmail();
        const messageOk = validateMessage();

        if (!nameOk || !emailOk || !messageOk) {
            formFeedback.textContent = "Please fix the errors above and try again.";
            formFeedback.classList.remove("success-message");
            formFeedback.classList.add("error-message");
            return;
        }

        formFeedback.textContent =
            "Thank you, " + nameInput.value.trim() +
            "! (Demo only — no message was actually sent.)";
        formFeedback.classList.remove("error-message");
        formFeedback.classList.add("success-message");

        contactForm.reset();
        updateCharCount();
        contactForm.querySelectorAll(".error-text").forEach(function (el) {
            el.textContent = "";
        });
        nameInput.classList.remove("valid", "invalid");
        emailInput.classList.remove("valid", "invalid");
        messageInput.classList.remove("valid", "invalid");
        nameInput.dataset.dirty = "";
        emailInput.dataset.dirty = "";
        messageInput.dataset.dirty = "";
    });
}

// =========================================================
// 5. FOOTER YEAR
// =========================================================

if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}
