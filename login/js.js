const form = document.getElementById('contact-form');

const nameInput = document.getElementById('contact-name');
const phoneInput = document.getElementById('contact-phone');
const emailInput = document.getElementById('contact-email');

const nameError = document.getElementById('name-error');
const phoneError = document.getElementById('phone-error');
const emailError = document.getElementById('email-error');

function validateName() {
    const name = nameInput.value.trim();
    if(name.length === 0){
        nameError.textContent = "Name is required";
        nameError.className = "error visible";
        return false;
    }
    if(!/^[A-Za-z]+\s[A-Za-z]+$/.test(name)){
        nameError.textContent = "Enter full name (first + last)";
        nameError.className = "error visible";
        return false;
    }
    nameError.textContent = "Valid";
    nameError.className = "valid";
    return true;
}

function validatePhone() {
    const phone = phoneInput.value.trim();
    if(phone.length === 0){
        phoneError.textContent = "Phone is required";
        phoneError.className = "error visible";
        return false;
    }
    if(!/^\d{3}-\d{3}-\d{4}$/.test(phone)){
        phoneError.textContent = "Use format: 123-456-7890";
        phoneError.className = "error visible";
        return false;
    }
    phoneError.textContent = "Valid";
    phoneError.className = "valid";
    return true;
}

function validateEmail() {
    const email = emailInput.value.trim();
    if(email.length === 0){
        emailError.textContent = "Email is required";
        emailError.className = "error visible";
        return false;
    }
    if(!/^\S+@\S+\.\S+$/.test(email)){
        emailError.textContent = "Invalid email";
        emailError.className = "error visible";
        return false;
    }
    emailError.textContent = "Valid";
    emailError.className = "valid";
    return true;
}

form.addEventListener('submit', (e) => {
    if(!validateName() || !validatePhone() || !validateEmail()){
        e.preventDefault();
    }
});

// live validation
nameInput.addEventListener('input', validateName);
phoneInput.addEventListener('input', validatePhone);
emailInput.addEventListener('input', validateEmail);
