
// =====================================
// 1. UNIVERSITY POLICY DATABASE
// =====================================

const policies = {

    attendance: {
        title: "Attendance Policy",
        content: "Students must follow the minimum attendance requirements prescribed by their university. Please check your official university regulations for the exact percentage."
    },

    exam: {
        title: "Examination Policy",
        content: "Students must follow examination schedules, eligibility requirements and examination rules published by their university."
    },

    fees: {
        title: "Fee Policy",
        content: "Students should pay tuition and other applicable fees within the deadlines announced by the university."
    },

    scholarship: {
        title: "Scholarship Policy",
        content: "Scholarships are subject to eligibility criteria, academic requirements and official university scholarship guidelines."
    },

    hostel: {
        title: "Hostel Policy",
        content: "Students staying in university hostels must follow accommodation rules, safety guidelines and hostel timings."
    },

    leave: {
        title: "Leave Policy",
        content: "Students should apply for leave through the prescribed process and obtain approval according to university rules."
    }

};


// =====================================
// 2. SHOW POLICY DETAILS
// =====================================

function showPolicy(type) {

    const policy = policies[type];

    if (!policy) return;

    document.getElementById("detailTitle").textContent =
        policy.title;

    document.getElementById("detailContent").textContent =
        policy.content;

    document.getElementById("details").scrollIntoView({
        behavior: "smooth"
    });

}


// =====================================
// 3. SEARCH UNIVERSITY POLICIES
// =====================================

function searchPolicies() {

    const searchText = document
        .getElementById("searchInput")
        .value.toLowerCase().trim();

    const cards = document.querySelectorAll(".policy-card");

    let found = 0;

    cards.forEach(function(card) {

        const cardText = (
            card.innerText + " " +
            card.dataset.keywords
        ).toLowerCase();

        if (
            searchText === "" ||
            cardText.includes(searchText)
        ) {

            card.style.display = "block";
            found++;

        } else {

            card.style.display = "none";

        }

    });

    document.getElementById("noResults")
        .classList.toggle("hidden", found !== 0);

}


// =====================================
// 4. QUESTION AND ANSWER SYSTEM
// =====================================

function askQuestion() {

    const question = document
        .getElementById("questionInput")
        .value.toLowerCase().trim();

    const answerBox =
        document.getElementById("answerBox");

    if (question === "") {

        answerBox.textContent =
            "Please enter your question.";

        return;
    }

    let answer = "";

    if (question.includes("attendance")) {

        answer = policies.attendance.content;

    }

    else if (
        question.includes("exam") ||
        question.includes("examination")
    ) {

        answer = policies.exam.content;

    }

    else if (
        question.includes("fee") ||
        question.includes("payment")
    ) {

        answer = policies.fees.content;

    }

    else if (question.includes("scholarship")) {

        answer = policies.scholarship.content;

    }

    else if (question.includes("hostel")) {

        answer = policies.hostel.content;

    }

    else if (question.includes("leave")) {

        answer = policies.leave.content;

    }

    else {

        answer =
            "Sorry, no matching answer found. Please check the official university policy.";

    }

    answerBox.textContent = "Answer: " + answer;

}


// =====================================
// 5. ACCESSIBILITY - FONT SIZE
// =====================================

let fontSize = 16;

function changeFont(change) {

    fontSize = fontSize + change;

    if (fontSize > 26) {
        fontSize = 26;
    }

    if (fontSize < 12) {
        fontSize = 12;
    }

    document.body.style.fontSize =
        fontSize + "px";

}


// =====================================
// 6. HIGH CONTRAST MODE
// =====================================

function toggleContrast() {

    document.body.classList.toggle(
        "high-contrast"
    );

}


// =====================================
// 7. RESET ACCESSIBILITY SETTINGS
// =====================================

function resetAccessibility() {

    fontSize = 16;

    document.body.style.fontSize = "16px";

    document.body.classList.remove(
        "high-contrast"
    );

}


// =====================================
// 8. SEARCH WITH ENTER KEY
// =====================================

document.getElementById("searchInput")
    .addEventListener("keydown", function(event) {

        if (event.key === "Enter") {

            searchPolicies();

        }

    });


// =====================================
// 9. ASK QUESTION WITH ENTER KEY
// =====================================

document.getElementById("questionInput")
    .addEventListener("keydown", function(event) {

        if (event.key === "Enter") {

            askQuestion();

        }

    });


// =====================================
// 10. WELCOME MESSAGE IN CONSOLE
// =====================================

console.log(
    "Welcome to UniPolicy - University Policy Assistant!"
);
