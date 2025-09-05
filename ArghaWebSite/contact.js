// Your Firebase configuration (paste from Firebase console)
const firebaseConfig = {
    apiKey: "AIzaSyDUJYX_ujehVnDftYE5Xsm73CakhjWyfTs",
    authDomain: "website-kodeandrise.firebaseapp.com",
    databaseURL: "https://website-kodeandrise-default-rtdb.firebaseio.com",
    projectId: "website-kodeandrise",
    storageBucket: "website-kodeandrise.firebasestorage.app",
    messagingSenderId: "232221888243",
    appId: "1:232221888243:web:79a968bb7237ec130db186",
    measurementId: "G-JP61KZZ9KV"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.database();

const form = document.getElementById("contactForm");
const statusEl = document.getElementById("formStatus");

form.addEventListener("submit", function(e) {
    e.preventDefault();
    statusEl.style.color = "#FFF";
    statusEl.textContent = "Sending...";

    // Gather form data
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const contactnumber = form.contactnumber.value.trim(); // Added this line
    const message = form.message.value.trim();

    // Save contact info in DB (now includes contactnumber)
    db.ref('contacts').push({
        name: name,
        email: email,
        contactnumber: contactnumber,
        message: message,
        timestamp: new Date().toISOString()
    }, function(error) {
        if (error) {
            statusEl.style.color = "red";
            statusEl.textContent = "❌ There was an error saving your message.";
        } else {
            statusEl.style.color = "lightgreen";
            statusEl.textContent = "✅ Message sent and stored successfully!";
            form.reset();
        }
    });
});