
// 1. Read the answers saved by pages 1-3 ({} if a page was skipped)
const personal = JSON.parse(sessionStorage.getItem("personal")) || {};
const attendance = JSON.parse(sessionStorage.getItem("attendance")) || {};
const physical = JSON.parse(sessionStorage.getItem("physical")) || {};
const photoData = sessionStorage.getItem("photo") || "";
const isPhysical = attendance.attendance === "Physical";

// 2. Get the form and its fields
const form = document.getElementById("reviewForm");
const accurate = document.getElementById("accurate");
const terms = document.getElementById("terms");
const confirmBox = document.getElementById("confirmBox");
const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");

// 3. Put a value on the page, or "Not Selected" if it is empty
function show(id, value) {
    if (value === undefined || value === "") {
        value = "Not Selected";
    }
    document.getElementById(id).textContent = value;
}

// 4. Fill in the summary
function showDetails() {
    // Personal Information
    show("showFirstName", personal.firstName);
    show("showSurname", personal.surname);
    show("showEmail", personal.email);
    show("showPhone", personal.phone);
    show("showDob", personal.dob);
    show("showWebsite", personal.website);
    show("showNationality", personal.nationality);

    // Attendance
    show("showAttendance", attendance.attendance);
    show("showArrivalDate", attendance.arrivalDate);
    show("showArrivalTime", attendance.arrivalTime);

    // Talks: one list item each, e.g. "Data Science: Intermediate (5/10)"
    const talkList = document.getElementById("showTalks");
    const talks = attendance.talks || {};
    for (const name in talks) {
        const item = document.createElement("li");
        item.textContent = name + ": " + levelText(talks[name]) + " (" + talks[name] + "/10)";
        talkList.appendChild(item);
    }

    // Additional Requirements
    show("showPassport", physical.passport);
    if (physical.diet === "Other") {
        show("showDiet", "Other: " + physical.dietOther);
    } else {
        show("showDiet", physical.diet);
    }
    show("showAccessibility", physical.accessibility);
    show("showComments", physical.comments);
    show("showBadgeColour", physical.badgeColour);

    // Photo: show the picture, or "Not Selected"
    if (photoData !== "") {
        const img = document.getElementById("showPhoto");
        img.src = photoData;
        img.hidden = false;
    } else {
        show("showPhotoText", "");
    }

    // Virtual attendees: hide everything from page 3,
    // and Back goes to the Attendance page instead
    if (!isPhysical) {
        for (const part of document.querySelectorAll(".physicalOnly")) {
            part.hidden = true;
        }
        document.getElementById("backLink").href = "attendance.html";
    }
}

// 5. Validate the two mandatory checkboxes
function validateAccurate() {
    if (!accurate.checked) {
        return invalid(accurate, "Tick this box to confirm your details are accurate.");
    }
    return valid(accurate);
}

function validateTerms() {
    if (!terms.checked) {
        return invalid(terms, "Tick this box to accept the terms and conditions.");
    }
    return valid(terms);
}

function validateForm() {
    const ok1 = validateAccurate();
    const ok2 = validateTerms();
    return ok1 && ok2;
}

// 6. Submit: always stop the send. A valid form opens the dialog instead.
let submitted = false;

function handleSubmit(event) {
    event.preventDefault();
    submitted = true;
    if (!validateForm()) {
        focusFirstError(form);
        return;
    }
    confirmBox.showModal();
}

// Yes: clear the saved answers and send the form.
// form.submit() skips the submit event, so the dialog won't open again.
function confirmYes() {
    sessionStorage.clear();
    form.submit();
}

// No: close the dialog and stay on this page
function confirmNo() {
    confirmBox.close();
}

// After the first Submit, re-check every time something changes
function reValidateForm() {
    if (submitted) {
        validateForm();
    }
}

// 7. Listeners and start-up
form.addEventListener("submit", handleSubmit);
form.addEventListener("input", reValidateForm);
yesButton.addEventListener("click", confirmYes);
noButton.addEventListener("click", confirmNo);

showDetails();