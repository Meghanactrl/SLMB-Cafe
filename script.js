// SLMB CAFÉ - BASIC JAVASCRIPT INTERACTIONS

// 1. Display a welcome message using alert().
window.addEventListener("load", function () {
    alert("Welcome to SLMB Café! Coffee, Conversations, Happiness.");
});

// 2 and 3. Make a button respond and change page text using textContent.
const surpriseButton = document.getElementById("surpriseButton");
const welcomeHeading = document.getElementById("welcome-heading");
const welcomeMessage = document.getElementById("welcome-message");

surpriseButton.addEventListener("click", function () {
    welcomeHeading.textContent = "Your happy place is here!";
    welcomeMessage.textContent =
        "Take a break, sip your favourite coffee and enjoy the moment at SLMB Café.";
});

// 4. Handle enquiry form submission (demo only; no message is sent to a server).
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("form-message");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const customerName = document.getElementById("customerName").value.trim();

    formMessage.textContent =
        "Thank you, " + customerName + "! Your enquiry has been received (demo message).";

    contactForm.reset();
});

// Optional: display the current year in the footer.
document.getElementById("currentYear").textContent = new Date().getFullYear();