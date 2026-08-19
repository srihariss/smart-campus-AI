// ===============================
// SPLASH SCREEN
// ===============================

window.addEventListener("load", () => {

    setTimeout(() => {

        document.getElementById("splash").classList.add("hidden");
        document.getElementById("loginPage").classList.remove("hidden");

    }, 1800);

});


// ===============================
// LOGIN
// ===============================

document.getElementById("loginForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const registerNumber =
        document.getElementById("registerNumber").value.trim();

    const password =
        document.getElementById("password").value.trim();

    if (registerNumber === "" || password === "") {
        alert("Please enter Register Number and Password.");
        return;
    }

    document.getElementById("loginPage").classList.add("hidden");
    document.getElementById("app").classList.remove("hidden");

    updateDate();

});


// ===============================
// PAGE NAVIGATION
// ===============================

function showPage(pageId, clickedButton = null) {

    const pages = document.querySelectorAll(".page");

    pages.forEach(page => {
        page.classList.remove("active-page");
    });

    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {
        selectedPage.classList.add("active-page");
    }

    const titles = {
        home: "Dashboard",
        academic: "Academic",
        notifications: "Notifications",
        services: "Campus Services",
        profile: "My Profile",
        help: "Help & Emergency"
    };

    document.getElementById("pageTitle").textContent =
        titles[pageId] || "CampusOne";

    document.querySelectorAll(".nav-item").forEach(item => {
        item.classList.remove("active");
    });

    if (clickedButton) {
        clickedButton.classList.add("active");
    } else {

        document.querySelectorAll(".nav-item").forEach(item => {

            if (item.textContent.toLowerCase().includes(pageId)) {
                item.classList.add("active");
            }

        });

    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// ===============================
// DATE
// ===============================

function updateDate() {

    const now = new Date();

    const options = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    };

    document.getElementById("dateText").textContent =
        now.toLocaleDateString("en-IN", options);

}


// ===============================
// LOGOUT
// ===============================

function logout() {

    const confirmLogout =
        confirm("Are you sure you want to logout?");

    if (confirmLogout) {

        document.getElementById("app").classList.add("hidden");
        document.getElementById("loginPage").classList.remove("hidden");

        document.getElementById("password").value = "";

    }

}


// ===============================
// FORGOT PASSWORD
// ===============================

function forgotPassword() {

    showModal(`
        <h2>🔐 Reset Password</h2>
        <p>
            Please contact the college administration or technical
            support team to reset your student account password.
        </p>
    `);

}


// ===============================
// SERVICE ALERT
// ===============================

function serviceAlert(serviceName) {

    showModal(`
        <h2>🏫 ${serviceName}</h2>
        <p>
            ${serviceName} service is available through CampusOne.
            This prototype demonstrates the user interface and
            navigation for this campus service.
        </p>
    `);

}


// ===============================
// BUS TRACKING
// ===============================

function trackBus() {

    showModal(`
        <h2>🚌 Smart Bus Tracking</h2>

        <p>
            <strong>Route:</strong> Nagapattinam → College
        </p>

        <p>
            <strong>Status:</strong> On Route
        </p>

        <p>
            <strong>Estimated Arrival:</strong> 12 minutes
        </p>

        <p>
            📍 Current Location: Near Main Road
        </p>
    `);

}


// ===============================
// CAMPUS MAP
// ===============================

function openMap() {

    showModal(`
        <h2>🗺️ Smart Campus Navigation</h2>

        <p>
            📍 Main Gate
        </p>

        <p>
            🏢 Administration Block
        </p>

        <p>
            📚 Library
        </p>

        <p>
            💻 Computer Science Block
        </p>

        <p>
            🍴 Canteen
        </p>

        <p>
            🏟️ Sports Ground
        </p>

        <br>

        <p>
            Smart navigation helps students quickly locate
            classrooms, laboratories and campus facilities.
        </p>
    `);

}


// ===============================
// FEEDBACK
// ===============================

function openFeedback() {

    showModal(`
        <h2>💬 Complaint / Feedback</h2>

        <p style="margin-bottom:15px;">
            Submit your feedback to the college administration.
        </p>

        <textarea
            id="feedbackText"
            placeholder="Write your feedback..."
            style="
                width:100%;
                height:100px;
                border:1px solid #e7eaf1;
                border-radius:10px;
                padding:12px;
                resize:none;
                font-family:inherit;
            "
        ></textarea>

        <button
            onclick="submitFeedback()"
            style="
                margin-top:12px;
                padding:11px 16px;
                border:0;
                border-radius:8px;
                background:#4f46e5;
                color:white;
                font-weight:700;
            "
        >
            Submit Feedback
        </button>
    `);

}


function submitFeedback() {

    const text =
        document.getElementById("feedbackText").value.trim();

    if (text === "") {

        alert("Please enter your feedback.");

        return;
    }

    closeModal();

    setTimeout(() => {

        alert("✅ Feedback submitted successfully!");

    }, 200);

}


// ===============================
// EMERGENCY
// ===============================

function emergencyAlert() {

    showModal(`
        <h2>🚨 Emergency Assistance</h2>

        <p>
            Please contact the appropriate campus authority
            immediately in case of an emergency.
        </p>

        <br>

        <p>
            🛡️ Campus Security
        </p>

        <p>
            🏢 College Office
        </p>

        <p>
            📞 Emergency Support
        </p>
    `);

}


function callSupport(type) {

    showModal(`
        <h2>📞 ${type}</h2>

        <p>
            ${type} contact information would be displayed here
            in the production version of CampusOne.
        </p>
    `);

}


// ===============================
// MODAL
// ===============================

function showModal(content) {

    document.getElementById("modalContent").innerHTML = content;

    document.getElementById("modal").classList.remove("hidden");

}


function closeModal() {

    document.getElementById("modal").classList.add("hidden");

}


// Close modal when clicking outside

document.getElementById("modal").addEventListener("click", function(event) {

    if (event.target === this) {
        closeModal();
    }

});


// ===============================
// AI CAMPUS ASSISTANT
// ===============================

function openChat() {

    document.getElementById("chatbot").classList.remove("hidden");

}


function closeChat() {

    document.getElementById("chatbot").classList.add("hidden");

}


function sendMessage() {

    const input =
        document.getElementById("chatInput");

    const message =
        input.value.trim();

    if (message === "") {
        return;
    }

    addChatMessage(message, "user");

    input.value = "";

    setTimeout(() => {

        const response = getAIResponse(message);

        addChatMessage(response, "bot");

    }, 600);

}


function addChatMessage(message, type) {

    const messages =
        document.getElementById("chatMessages");

    const div =
        document.createElement("div");

    div.className =
        type === "user"
            ? "user-message"
            : "bot-message";

    div.textContent = message;

    messages.appendChild(div);

    messages.scrollTop =
        messages.scrollHeight;

}


// Simple prototype AI response system

function getAIResponse(message) {

    const text =
        message.toLowerCase();

    if (
        text.includes("attendance") ||
        text.includes("present")
    ) {

        return "Your current attendance is 86%. You can view detailed attendance in the Academic section.";

    }

    if (
        text.includes("bus") ||
        text.includes("transport")
    ) {

        return "The Smart Bus Tracking feature can show the route and estimated arrival time.";

    }

    if (
        text.includes("library") ||
        text.includes("book")
    ) {

        return "You can use Campus Services → Library to search books and check availability.";

    }

    if (
        text.includes("exam") ||
        text.includes("test")
    ) {

        return "Your next examination is scheduled for 25 August 2026.";

    }

    if (
        text.includes("placement") ||
        text.includes("job")
    ) {

        return "You can check the Notifications section for the latest placement opportunities.";

    }

    if (
        text.includes("map") ||
        text.includes("location") ||
        text.includes("classroom")
    ) {

        return "Use Smart Campus Navigation to find classrooms, labs, library and other facilities.";

    }

    if (
        text.includes("hello") ||
        text.includes("hi")
    ) {

        return "Hello! 👋 Welcome to CampusOne. Ask me about attendance, exams, library, bus tracking or campus services.";

    }

    return "I can help you with attendance, timetable, exams, library, bus tracking, campus navigation and placement updates.";

}


// Press Enter to send chat message

document.getElementById("chatInput").addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        sendMessage();
    }

});