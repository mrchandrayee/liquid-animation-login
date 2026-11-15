const card = document.getElementById("card");
const form = document.getElementById("loginForm");
const email = document.getElementById("email");
const password = document.getElementById("password");
const message = document.getElementById("formMessage");
const loginButton = document.getElementById("loginButton");
const againButton = document.getElementById("againButton");

let loginTimer = null;

function showLogin() {
  if (loginTimer) window.clearTimeout(loginTimer);
  card.classList.remove("is-loading", "is-success");
  loginButton.disabled = false;
  loginButton.querySelector("span").textContent = "LOGIN";
  message.textContent = "";
}

form.addEventListener("submit", event => {
  event.preventDefault();
  message.textContent = "";

  if (!email.value.trim() || !email.checkValidity()) {
    message.textContent = "Please enter a valid email address.";
    email.focus();
    return;
  }
  if (!password.value || password.value.length < 4) {
    message.textContent = "Please enter your password (at least 4 characters).";
    password.focus();
    return;
  }

  loginButton.disabled = true;
  card.classList.add("is-loading");
  loginTimer = window.setTimeout(() => {
    card.classList.remove("is-loading");
    card.classList.add("is-success");
  }, 1150);
});

againButton.addEventListener("click", () => {
  form.reset();
  showLogin();
});

document.getElementById("forgotLink").addEventListener("click", event => {
  event.preventDefault();
  message.textContent = "Password reset is not connected in this demo.";
});

document.getElementById("createLink").addEventListener("click", event => {
  event.preventDefault();
  message.textContent = "Account creation is not connected in this demo.";
});
