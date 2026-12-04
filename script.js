
// Teacher Information
const teachers = {
    "Rahul Sharma": {
        subject: "Mathematics",
        fee: 300
    },

    "Amit Verma": {
        subject: "C Programming",
        fee: 400
    },

    "Priya Singh": {
        subject: "HTML",
        fee: 250
    },

    "Neha Gupta": {
        subject: "JavaScript",
        fee: 350
    },

    "Anjali Mehta": {
        subject: "English",
        fee: 300
    }
};

// Select Teacher
function selectTeacher(name) {

    document.getElementById("teacher").value = name;

    updateTeacherDetails();

    document.getElementById("booking").scrollIntoView({
        behavior: "smooth"
    });
}

// Update Subject and Fee
function updateTeacherDetails() {

    const name = document.getElementById("teacher").value;

    const details = teachers[name];

    document.getElementById("subject").value =
        details ? details.subject : "";

    document.getElementById("fee").value =
        details ? "₹" + details.fee : "";
}

document.getElementById("teacher").addEventListener(
    "change",
    updateTeacherDetails
);

// Search and Filter Teachers
function filterTeachers() {

    const search = document.getElementById("search")
        .value.toLowerCase();

    const subject = document.getElementById("subjectFilter").value;

    const cards = document.querySelectorAll(".teacher-card");

    cards.forEach(card => {

        const name = card.dataset.name.toLowerCase();

        const teacherSubject = card.dataset.subject;

        const nameMatch = name.includes(search);

        const subjectMatch =
            subject === "" || teacherSubject === subject;

        card.style.display =
            nameMatch && subjectMatch ? "block" : "none";
    });
}

document.getElementById("search").addEventListener(
    "input",
    filterTeachers
);

document.getElementById("subjectFilter").addEventListener(
    "change",
    filterTeachers
);

// Set Minimum Booking Date
const today = new Date();

const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

document.getElementById("date").min = localToday;

// Confirm Booking
document.getElementById("bookingForm").addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        const student = document.getElementById("studentName").value.trim();

        const email = document.getElementById("email").value.trim();

        const teacher = document.getElementById("teacher").value;

        const date = document.getElementById("date").value;

        const time = document.getElementById("time").value;

        const details = teachers[teacher];

        if (!details) {
            alert("Please select a teacher.");
            return;
        }

        if (date < localToday) {
            alert("Please select a future date.");
            return;
        }

        const confirmation =
            document.getElementById("confirmation");

        confirmation.style.display = "block";

        confirmation.innerHTML = `
            <h3>Booking Request Submitted!</h3>
            <p><b>Student:</b> ${student}</p>
            <p><b>Email:</b> ${email}</p>
            <p><b>Teacher:</b> ${teacher}</p>
            <p><b>Subject:</b> ${details.subject}</p>
            <p><b>Date:</b> ${date}</p>
            <p><b>Time:</b> ${time}</p>
            <p><b>Fee:</b> ₹${details.fee}</p>
            <p>Your demo booking request has been submitted!</p>
        `;

        confirmation.scrollIntoView({
            behavior: "smooth"
        });
    }
);
