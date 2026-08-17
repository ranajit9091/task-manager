const passwordInput = document.getElementById("password");
const lengthInput = document.getElementById("length");

const uppercaseCheckbox = document.getElementById("uppercase");
const lowercaseCheckbox = document.getElementById("lowercase");
const numbersCheckbox = document.getElementById("numbers");
const symbolsCheckbox = document.getElementById("symbols");

const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");
const message = document.getElementById("message");

const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowercase = "abcdefghijklmnopqrstuvwxyz";
const numbers = "0123456789";
const symbols = "!@#$%^&*()_+-=[]{}|;:,.<>?";

function generatePassword() {

    message.textContent = "";

    let length = parseInt(lengthInput.value);

    if (isNaN(length) || length < 4 || length > 50) {
        message.textContent = "Password length must be between 4 and 50.";
        passwordInput.value = "";
        return;
    }

    let characterSet = "";

    if (uppercaseCheckbox.checked) {
        characterSet += uppercase;
    }

    if (lowercaseCheckbox.checked) {
        characterSet += lowercase;
    }

    if (numbersCheckbox.checked) {
        characterSet += numbers;
    }

    if (symbolsCheckbox.checked) {
        characterSet += symbols;
    }

    if (characterSet.length === 0) {
        message.textContent = "Please select at least one character type.";
        passwordInput.value = "";
        return;
    }

    let password = "";

    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(
            Math.random() * characterSet.length
        );

        password += characterSet[randomIndex];
    }

    passwordInput.value = password;
}

function copyPassword() {

    if (passwordInput.value === "") {
        message.textContent = "Generate a password first.";
        return;
    }

    navigator.clipboard.writeText(passwordInput.value)
        .then(() => {
            message.style.color = "green";
            message.textContent = "Password copied successfully!";

            setTimeout(() => {
                message.textContent = "";
                message.style.color = "#d9534f";
            }, 2000);
        })
        .catch(() => {
            message.style.color = "#d9534f";
            message.textContent = "Unable to copy password.";
        });
}

generateBtn.addEventListener("click", generatePassword);
copyBtn.addEventListener("click", copyPassword);

// Generate an initial password
generatePassword();