const form = document.getElementById("signupForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const majorInput = document.getElementById("major");

const togglePassword = document.getElementById("togglePassword");
const submitButton = form.querySelector(".submit-btn");
const message = document.getElementById("message");

// Show / Hide Password
togglePassword.addEventListener("click", () => {
    const isPassword =
        passwordInput.type === "password";

    passwordInput.type = isPassword ? "text" : "password";

    togglePassword.textContent = isPassword ? "🙈" : "👁";

    togglePassword.setAttribute(
        "aria-label",
        isPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور"
    );
});

// Show Error
function showError(input, errorMessage) {
    const group = input.closest(".form-group");
    const error = group.querySelector(".error");

    error.textContent = errorMessage;
    input.classList.add("invalid");
    input.setAttribute("aria-invalid", "true");
}

// Clear Error
function clearError(input) {
    const group = input.closest(".form-group");
    const error = group.querySelector(".error");

    error.textContent = "";
    input.classList.remove("invalid");
    input.removeAttribute("aria-invalid");
}

// Validate Form
function validateForm() {

    let isValid = true;

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    const major = majorInput.value;

    // Validate Name
    if (name.length < 3) {
        showError(nameInput, "يرجى إدخال اسم صحيح (3 أحرف على الأقل).");
        isValid = false;
    } else {
        clearError(nameInput);
    }

    // Validate Email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        showError(emailInput, "البريد الإلكتروني غير صالح.");
        isValid = false;
    } else {
        clearError(emailInput);
    }

    // Validate Password
    if (password.length < 8) {
        showError(passwordInput, "كلمة المرور يجب أن تكون 8 أحرف على الأقل.");
        isValid = false;
    } else {
        clearError(passwordInput);
    }

    // Validate Major
    if (major === "") {
        showError(majorInput, "يرجى اختيار تخصصك الجامعي.");
        isValid = false;
    } else {
        clearError(majorInput);
    }

    return isValid;
}

// Submit Form
form.addEventListener("submit", (event) => {

    event.preventDefault();

    message.textContent = "";
    message.className = "";

    if (!validateForm()) {
        message.textContent = "يرجى تصحيح الأخطاء.";
        message.className = "failure";
        return;
    }

    // Loading State
    submitButton.disabled = true;
    submitButton.textContent = "جارٍ إنشاء الحساب...";

    setTimeout(() => {

        // Success State (Demo Only)
        submitButton.disabled = false;
        submitButton.textContent = "إنشاء حساب جديد";

        message.textContent =
            "تم التحقق من البيانات بنجاح! الواجهة تجريبية ولا تنشئ حساباً فعلياً.";

        message.className = "success";

        form.reset();

        document.querySelectorAll(".error").forEach(error => {
            error.textContent = "";
        });

        document.querySelectorAll(".invalid").forEach(input => {
            input.classList.remove("invalid");
            input.removeAttribute("aria-invalid");
        });

    }, 1200);

});