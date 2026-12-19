// Drill 3: check an email address with a regular expression while the user types.

const emailInput = document.getElementById("email");
const message = document.getElementById("email-message");

// name  @  domain  .  ending of 2+ letters
const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}$/;

emailInput.addEventListener("input", () => {
  const value = emailInput.value.trim();

  // Nothing typed: no feedback
  if (value === "") {
    emailInput.className = "";
    message.className = "";
    message.textContent = "";
    return;
  }

  if (EMAIL_REGEX.test(value)) {
    emailInput.className = "valid";
    message.className = "valid";
    message.textContent = "\u2713 Valid email address";
  } else {
    emailInput.className = "invalid";
    message.className = "invalid";
    message.textContent = "\u2717 Invalid email. Use the format name@example.com";
  }
});
