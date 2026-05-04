const form = document.getElementById("loginForm");
const email = document.getElementById("email");
const password = document.getElementById("password");
const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  let valid = true;

  // Reset messages
  document.querySelectorAll(".error").forEach(el => el.textContent = "");
  successMessage.textContent = "";

  // Email validation
  if (email.value.trim() === "") {
    showError(email, "Email is required");
    valid = false;
  } else if (!validateEmail(email.value)) {
    showError(email, "Invalid email format");
    valid = false;
  }

  // Password validation
  if (password.value.trim() === "") {
    showError(password, "Password is required");
    valid = false;
  } else if (password.value.length < 6) {
    showError(password, "Password must be at least 6 characters");
    valid = false;
  }

  // Success
  if (valid) {
    successMessage.textContent = "Login successful!";
    form.reset();
  }
});

function showError(input, message) {
  const error = input.nextElementSibling;
  error.textContent = message;
}

function validateEmail(email) {
  return /^[^ ]+@[^ ]+\.[a-z]{2,3}$/.test(email);
}

