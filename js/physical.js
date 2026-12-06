
// 1. Get the form and its fields
const form = document.getElementById("physicalForm");
const passport = document.getElementById("passport");
const photo = document.getElementById("photo");
const preview = document.getElementById("preview");
const dietGroup = document.getElementById("diet");
const dietOtherField = document.getElementById("dietOtherField");
const dietOther = document.getElementById("dietOther");
const accessibility = document.getElementById("accessibility");
const comments = document.getElementById("comments");
const badgeColour = document.getElementById("badgeColour");
const dietRadios = document.querySelectorAll('input[name="diet"]');

// 2. Rules
const passportPattern = /^[A-Za-z0-9]{6,9}$/;   // 6 to 9 letters or numbers
const imagePattern = /^image\//;                 // every image type starts with image/
const maxPhotoSize = 5 * 1024 * 1024;            // 5 MB in bytes

// The photo as text (a data URL), so it can be shown on the review page
let photoData = "";

// 3. Which diet option is picked? ("" if none yet)
function getDiet() {
    const chosen = document.querySelector('input[name="diet"]:checked');
    if (chosen === null) {
        return "";
    }
    return chosen.value;
}

// Show the "Other" text box only when Other is picked
function showDietOther() {
    const other = getDiet() === "Other";
    dietOtherField.hidden = !other;
    dietOther.disabled = !other;
}

// 4. One validate function per field
function validatePassport() {
    if (passport.value.trim() === "") {
        return invalid(passport, "Enter your passport number.");
    }
    if (!passportPattern.test(passport.value)) {
        return invalid(passport, "Use 6 to 9 letters and numbers only, with no spaces.");
    }
    return valid(passport);
}

function validatePhoto() {
    // Optional, so no file is fine
    if (photo.files.length === 0) {
        return valid(photo);
    }
    const file = photo.files[0];
    if (!imagePattern.test(file.type)) {
        return invalid(photo, "Choose an image file, such as a JPG or PNG.");
    }
    if (file.size > maxPhotoSize) {
        return invalid(photo, "That photo is too big. Choose one under 5 MB.");
    }
    return valid(photo);
}

function validateDiet() {
    if (getDiet() === "") {
        return invalid(dietGroup, "Choose a dietary option, or None.");
    }
    return valid(dietGroup);
}

function validateDietOther() {
    if (getDiet() !== "Other") {
        return valid(dietOther);   // only needed for Other
    }
    if (dietOther.value.trim() === "") {
        return invalid(dietOther, "Tell us what your dietary requirements are.");
    }
    return valid(dietOther);
}

// 5. When a photo is chosen: check it, preview it, and read it as text
function handlePhoto() {
    photoData = "";
    preview.hidden = true;

    if (photo.files.length === 0 || !validatePhoto()) {
        return;
    }

    // Preview straight away
    preview.src = URL.createObjectURL(photo.files[0]);
    preview.hidden = false;

    // FileReader finishes later, so save the result inside the load listener
    const reader = new FileReader();
    reader.addEventListener("load", function () {
        photoData = reader.result;
    });
    reader.readAsDataURL(photo.files[0]);
}

// 6. Check every field
function validateForm() {
    const ok1 = validatePassport();
    const ok2 = validatePhoto();
    const ok3 = validateDiet();
    const ok4 = validateDietOther();
    return ok1 && ok2 && ok3 && ok4;
}

// 7. When Continue is pressed
let submitted = false;

function handleSubmit(event) {
    submitted = true;
    if (!validateForm()) {
        event.preventDefault();
        focusFirstError(form);
        return;
    }

    const answers = {
        passport: passport.value,
        diet: getDiet(),
        dietOther: dietOther.value,
        accessibility: accessibility.value,
        comments: comments.value,
        badgeColour: badgeColour.value
    };
    sessionStorage.setItem("physical", JSON.stringify(answers));

    // The photo is saved on its own. sessionStorage has a size limit,
    // so a very large photo might not fit.
    try {
        sessionStorage.setItem("photo", photoData);
    } catch (error) {
        event.preventDefault();
        invalid(photo, "That photo is too large to save. Try a smaller one.");
        focusFirstError(form);
    }
}

// After the first Continue, re-check every time something changes
function reValidateForm() {
    if (submitted) {
        validateForm();
    }
}

// 8. Listeners
for (const radio of dietRadios) {
    radio.addEventListener("change", showDietOther);
}
photo.addEventListener("change", handlePhoto);
form.addEventListener("submit", handleSubmit);
form.addEventListener("input", reValidateForm);