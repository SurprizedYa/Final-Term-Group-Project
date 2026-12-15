// Form aur uske elements ko HTML se pakadte hain
const form = document.getElementById("inquiryForm");
const successMessage = document.getElementById("successMessage");

// Ek chhota helper: error dikhao ya hatao
function setError(inputId, errorId, message) {
  const input = document.getElementById(inputId);
  const errorBox = document.getElementById(errorId);
  errorBox.textContent = message;
  // .field wrapper par "invalid" class lagao/hatao (red border ke liye)
  input.parentElement.classList.toggle("invalid", message !== "");
  return message === ""; // true = sahi, false = galat
}

// Har field ki validation alag function mein
function validateName() {
  const value = document.getElementById("fullName").value.trim();
  if (value === "") return setError("fullName", "nameError", "Full name is required.");
  if (!/^[A-Za-z ]{3,}$/.test(value))
    return setError("fullName", "nameError", "Use letters only (at least 3 characters).");
  return setError("fullName", "nameError", "");
}

function validateEmail() {
  const value = document.getElementById("email").value.trim();
  if (value === "") return setError("email", "emailError", "Email address is required.");
  // Simple email pattern: text@text.text
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
    return setError("email", "emailError", "Enter a valid email, e.g. ali@gmail.com.");
  return setError("email", "emailError", "");
}

function validateMobile() {
  const value = document.getElementById("mobile").value.trim();
  if (value === "") return setError("mobile", "mobileError", "Mobile number is required.");
  // Pakistani number: 03 se shuru, total 11 digits
  if (!/^03\d{9}$/.test(value))
    return setError("mobile", "mobileError", "Enter 11 digits starting with 03, e.g. 03001234567.");
  return setError("mobile", "mobileError", "");
}

function validateProgram() {
  const value = document.getElementById("program").value;
  if (value === "") return setError("program", "programError", "Please select a program.");
  return setError("program", "programError", "");
}

function validateDescription() {
  const value = document.getElementById("description").value.trim();
  if (value === "") return setError("description", "descriptionError", "Inquiry description is required.");
  if (value.length < 10)
    return setError("description", "descriptionError", "Write at least 10 characters.");
  return setError("description", "descriptionError", "");
}

// Submit par sab fields check karo
form.addEventListener("submit", function (event) {
  event.preventDefault(); // page reload hone se roko
  successMessage.textContent = "";

  // Sab ko chalao (alag variables taake sab ke errors ek saath dikhein)
  const nameOk = validateName();
  const emailOk = validateEmail();
  const mobileOk = validateMobile();
  const programOk = validateProgram();
  const descOk = validateDescription();

  if (nameOk && emailOk && mobileOk && programOk && descOk) {
    const name = document.getElementById("fullName").value.trim();
    successMessage.textContent =
      "Thank you, " + name + "! Your inquiry has been submitted successfully.";
    form.reset();
  }
});

// Mobile field mein sirf digits likhne do
document.getElementById("mobile").addEventListener("input", function () {
  this.value = this.value.replace(/\D/g, "");
});
