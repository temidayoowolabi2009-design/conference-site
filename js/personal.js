// personal.js - Personal Information form (page 1)

// 1. Get the form and its fields
const form = document.getElementById("personalForm");
const firstName = document.getElementById("firstName");
const surname = document.getElementById("surname");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const dob = document.getElementById("dob");
const website = document.getElementById("website");
const nationality = document.getElementById("nationality");

// 2. Regular expressions
const emailPattern = /^\S+@\S+\.\S+$/;     // text@text.text
const phonePattern = /^\+[0-9 ]{8,17}$/;   // starts with +, then digits and spaces
const dobPattern = /^\d{2}\/\d{2}\/\d{4}$/;  // DD/MM/YYYY

// 3. One function per field
function validateFirstName() {
    if (firstName.value.trim() === "") {
        return invalid(firstName, "Enter your first name.");
    }
    return valid(firstName);
}

function validateSurname() {
    if (surname.value.trim() === "") {
        return invalid(surname, "Enter your surname.");
    }
    return valid(surname);
}

function validateEmail() {
    if (email.value.trim() === "") {
        return invalid(email, "Enter your email address.");
    }
    if (!emailPattern.test(email.value)) {
        return invalid(email, "Enter an email like name@example.com.");
    }
    return valid(email);
}

function validatePhone() {
    if (phone.value.trim() === "") {
        return invalid(phone, "Enter your telephone number.");
    }
    if (!phonePattern.test(phone.value)) {
        return invalid(phone, "Start with + and your country code, e.g. +353 87 123 4567.");
    }
    return valid(phone);
}

function validateDob() {
    if (dob.value.trim() === "") {
        return invalid(dob, "Enter your date of birth.");
    }
    if (!dobPattern.test(dob.value)) {
        return invalid(dob, "Type your date of birth as DD/MM/YYYY, e.g. 25/03/2004.");
    }

    // Split "25/03/2004" into day, month and year
    const parts = dob.value.split("/");
    const day = Number(parts[0]);
    const month = Number(parts[1]);
    const year = Number(parts[2]);

    // Months in JavaScript start at 0, so take 1 away.
    // If the date doesn't exist (like 31/02), JavaScript rolls it over,
    // so the day or month won't match what was typed.
    const birth = new Date(year, month - 1, day);
    if (birth.getDate() !== day || birth.getMonth() !== month - 1) {
        return invalid(dob, "That date doesn't exist. Check the day and month.");
    }

    // Work out the date of their 18th birthday and compare it with today
    const eighteenth = new Date(year + 18, month - 1, day);
    if (eighteenth > new Date()) {
        return invalid(dob, "You must be at least 18 years old to register.");
    }
    return valid(dob);
}

function validateWebsite() {
    // Optional, so empty is fine
    if (website.value !== "" && website.validity.typeMismatch) {
        return invalid(website, "Enter a full web address starting with https://, or leave it blank.");
    }
    return valid(website);
}

function validateNationality() {
    if (nationality.value === "") {
        return invalid(nationality, "Choose your country of nationality.");
    }
    return valid(nationality);
}

// 4. Check every field (each one runs so every message shows)
function validateForm() {
    const ok1 = validateFirstName();
    const ok2 = validateSurname();
    const ok3 = validateEmail();
    const ok4 = validatePhone();
    const ok5 = validateDob();
    const ok6 = validateWebsite();
    const ok7 = validateNationality();
    return ok1 && ok2 && ok3 && ok4 && ok5 && ok6 && ok7;
}

// 5. When Continue is pressed
let submitted = false;

function handleSubmit(event) {
    submitted = true;
    if (!validateForm()) {
        event.preventDefault();   // stop the form going to the next page
        focusFirstError(form);
        return;
    }
    // Everything is valid: save the answers for the review page
    const answers = {
        firstName: firstName.value,
        surname: surname.value,
        email: email.value,
        phone: phone.value,
        dob: dob.value,
        website: website.value,
        nationality: nationality.value
    };
    sessionStorage.setItem("personal", JSON.stringify(answers));
}

// 6. After the first Continue, re-check every time something changes
function reValidateForm() {
    if (submitted) {
        validateForm();
    }
}

form.addEventListener("submit", handleSubmit);
form.addEventListener("input", reValidateForm);