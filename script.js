const form = document.getElementById("form");
const toggle = document.getElementById("modeToggle");
const loader = document.getElementById("loader");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const messageError = document.getElementById("messageError");
const successMsg = document.getElementById("successMsg");

/* 🌙 Dark Mode */
toggle.onclick = () => {
    document.body.classList.toggle("dark");
};

/* 💾 Load saved data */
window.onload = () => {
    nameInput.value = localStorage.getItem("name") || "";
    emailInput.value = localStorage.getItem("email") || "";
    messageInput.value = localStorage.getItem("message") || "";
};

/* 💾 Save data */
[nameInput, emailInput, messageInput].forEach(el => {
    el.addEventListener("input", () => {
        localStorage.setItem(el.id, el.value);
    });
});

/* ✅ Form Submit */
const errorBox = document.getElementById("errorBox");
const successBox = document.getElementById("successBox");

form.addEventListener("submit", function(e){
    e.preventDefault();

    let name = nameInput.value.trim();
    let email = emailInput.value.trim();
    let message = messageInput.value.trim();

    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";
    errorBox.style.display = "none";
    successBox.style.display = "none";

    let valid = true;
    let pattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if(name === ""){
        nameError.textContent = "Enter your name";
        valid = false;
    }

    if(email === ""){
        emailError.textContent = "Enter email";
        valid = false;
    } else if(!pattern.test(email)){
        emailError.textContent = "Invalid email";
        valid = false;
    }

    if(message === ""){
        messageError.textContent = "Enter message";
        valid = false;
    }

    if(!valid){
        errorBox.textContent = "⚠️ Please fix the errors above!";
        errorBox.style.display = "block";
        return;
    }

    loader.style.display = "block";

    setTimeout(() => {
        loader.style.display = "none";
        successBox.textContent = "✅ Message Sent Successfully!";
        successBox.style.display = "block";
        form.reset();
        localStorage.clear();
    }, 1500);
});