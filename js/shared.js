// shared.js - helpers every form page uses

// Show an error message under a field and turn it red
function invalid(field, message) {
    document.getElementById(field.id + "Error").textContent = message;
    field.classList.add("invalid");
    return false;
}

// Clear the error message and remove the red
function valid(field) {
    document.getElementById(field.id + "Error").textContent = "";
    field.classList.remove("invalid");
    return true;
}

// Move the cursor to the first field with an error
function focusFirstError(form) {
    const field = form.querySelector(".invalid");
    if (field !== null) {
        field.focus();
    }
}
// Turn a slider number (0-10) into words.
// Used by attendance.js and review.js
function levelText(value) {
    if (value === 0) {
        return "Complete beginner";
    } else if (value <= 3) {
        return "Some experience";
    } else if (value <= 6) {
        return "Intermediate";
    } else if (value <= 9) {
        return "Experienced";
    } else {
        return "Advanced";
    }
}