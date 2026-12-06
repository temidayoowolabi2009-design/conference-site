
const form = document.getElementById("attendanceForm");
const attendanceGroup = document.getElementById("attendance");
const arrivalFields = document.getElementById("arrivalFields");
const arrivalDate = document.getElementById("arrivalDate");
const arrivalTime = document.getElementById("arrivalTime");
const talksGroup = document.getElementById("talks");
const attendanceRadios = document.querySelectorAll('input[name="attendance"]');
const talkBoxes = document.querySelectorAll('input[name="talks"]');
const sliders = document.querySelectorAll('input[type="range"]');


function getAttendance() {
    const chosen = document.querySelector('input[name="attendance"]:checked');
    if (chosen === null) {
        return "";
    }
    return chosen.value;
}

function showArrivalFields() {
    const physical = getAttendance() === "Physical";
    arrivalFields.hidden = !physical;
    arrivalDate.disabled = !physical;
    arrivalTime.disabled = !physical;
}

function showSlider(event) {
    const box = event.target;
    document.getElementById(box.id + "Box").hidden = !box.checked;
}

function updateLevel(event) {
    const slider = event.target;
    document.getElementById(slider.id + "Text").textContent = levelText(Number(slider.value));
}

function validateAttendance() {
    if (getAttendance() === "") {
        return invalid(attendanceGroup, "Choose Physical or Virtual.");
    }
    return valid(attendanceGroup);
}

function validateArrivalDate() {
    if (getAttendance() !== "Physical") {
        return valid(arrivalDate);   // not needed for Virtual
    }
    if (arrivalDate.value === "") {
        return invalid(arrivalDate, "Choose the day you will arrive.");
    }
    return valid(arrivalDate);
}

function validateArrivalTime() {
    if (getAttendance() !== "Physical") {
        return valid(arrivalTime);   
    }
    if (arrivalTime.value === "") {
        return invalid(arrivalTime, "Enter the time you expect to arrive, e.g. 09:30.");
    }
    return valid(arrivalTime);
}

function validateTalks() {
    // Count the ticked boxes
    const ticked = document.querySelectorAll('input[name="talks"]:checked').length;
    if (ticked === 0) {
        return invalid(talksGroup, "Tick at least one talk you would like to attend.");
    }
    return valid(talksGroup);
}

function validateForm() {
    const ok1 = validateAttendance();
    const ok2 = validateArrivalDate();
    const ok3 = validateArrivalTime();
    const ok4 = validateTalks();
    return ok1 && ok2 && ok3 && ok4;
}

let submitted = false;

function handleSubmit(event) {
    submitted = true;
    if (!validateForm()) {
        event.preventDefault();
        focusFirstError(form);
        return;
    }

    const talks = {};
    for (const box of talkBoxes) {
        if (box.checked) {
            talks[box.value] = Number(document.getElementById(box.id + "Level").value);
        }
    }

    const answers = {
        attendance: getAttendance(),
        arrivalDate: arrivalDate.value,
        arrivalTime: arrivalTime.value,
        talks: talks
    };
    sessionStorage.setItem("attendance", JSON.stringify(answers));

    if (getAttendance() === "Virtual") {
        form.action = "review.html";
    }
}

function reValidateForm() {
    if (submitted) {
        validateForm();
    }
}

for (const radio of attendanceRadios) {
    radio.addEventListener("change", showArrivalFields);
}
for (const box of talkBoxes) {
    box.addEventListener("change", showSlider);
}
for (const slider of sliders) {
    slider.addEventListener("input", updateLevel);
}
form.addEventListener("submit", handleSubmit);
form.addEventListener("input", reValidateForm);