// === Toggle password visibility ===
function togglePassword(id) {
  let field = document.getElementById(id);
  field.type = field.type === "password" ? "text" : "password";
}

// === Validate single field on change ===
function validateField(input) {
  // Run full form validation but only highlight the single field
  validateForm(null, input);
}

// === Main form validation ===
function validateForm(event, singleField = null) {
  if (event) event.preventDefault(); // Stop default submit refresh

  let fullname = document.getElementById("fullname");
  let email = document.getElementById("email");
  let phone = document.getElementById("phone");
  let password = document.getElementById("password");
  let confirmPassword = document.getElementById("confirmPassword");
  let popup = document.getElementById("successPopup");

  // List of inputs
  let fields = [fullname, email, phone, password, confirmPassword];

  // Clear old states (only for single field if onchange)
  (singleField ? [singleField] : fields).forEach(input => {
    input.classList.remove("error", "success");
    let msg = input.closest("div")?.nextElementSibling || input.nextElementSibling;
    if (msg && msg.classList.contains("error-message")) {
      msg.textContent = "";
    }
  });

  // Helper: show error
  function showError(input, msg) {
    input.classList.add("error");
    let errorEl = input.closest("div")?.nextElementSibling || input.nextElementSibling;
    if (errorEl && errorEl.classList.contains("error-message")) {
      errorEl.textContent = msg;
    }
    return false;
  }

  // === Validation rules ===
  if (!singleField || singleField === fullname) {
    if (fullname.value.trim().length < 5) return showError(fullname, "Name must be at least 5 characters long");
  }

  if (!singleField || singleField === email) {
    if (!email.value.includes("@")) return showError(email, "Enter a valid email address");
  }

  if (!singleField || singleField === phone) {
    if (!/^\d{10}$/.test(phone.value) || phone.value === "1234567890") {
      return showError(phone, "Enter a valid 10-digit phone number (not 1234567890)");
    }
  }

  if (!singleField || singleField === password) {
    if (password.value.length < 8) return showError(password, "Password must be at least 8 characters long");
    if (password.value.toLowerCase() === "password") return showError(password, "Password cannot be 'password'");
    if (password.value.toLowerCase() === fullname.value.toLowerCase()) {
      return showError(password, "Password cannot be the same as your name");
    }
  }

  if (!singleField || singleField === confirmPassword) {
    if (password.value !== confirmPassword.value) {
      return showError(confirmPassword, "Passwords do not match");
    }
  }

  // === If full form submit ===
  if (!singleField) {
    fields.forEach(input => input.classList.add("success"));

    popup.classList.add("show");
    setTimeout(() => popup.classList.remove("show"), 2000);
    setTimeout(() => fields.forEach(input => input.classList.remove("success")), 1000);
  }

  return true;
}
