// Mobile menu toggle
var menuBtn = document.getElementById("menuBtn");
var navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
  navLinks.classList.toggle("open");
});

var links = navLinks.querySelectorAll("a");
for (var i = 0; i < links.length; i++) {
  links[i].addEventListener("click", function () {
    navLinks.classList.remove("open");
  });
}

// Form elements
var form = document.getElementById("registerForm");
var fullName = document.getElementById("fullName");
var email = document.getElementById("email");
var phone = document.getElementById("phone");
var company = document.getElementById("company");
var consent = document.getElementById("consent");
var successMsg = document.getElementById("successMsg");

var fullNameError = document.getElementById("fullNameError");
var emailError = document.getElementById("emailError");
var phoneError = document.getElementById("phoneError");
var companyError = document.getElementById("companyError");
var consentError = document.getElementById("consentError");

// Clear errors when typing
fullName.addEventListener("input", function () {
  fullNameError.textContent = "";
  fullName.classList.remove("input-error");
});

email.addEventListener("input", function () {
  emailError.textContent = "";
  email.classList.remove("input-error");
});

phone.addEventListener("input", function () {
  phone.value = phone.value.replace(/\D/g, "");
  phoneError.textContent = "";
  phone.classList.remove("input-error");
});

company.addEventListener("input", function () {
  companyError.textContent = "";
  company.classList.remove("input-error");
});

consent.addEventListener("change", function () {
  consentError.textContent = "";
});

// Form submit validation
form.addEventListener("submit", function (e) {
  e.preventDefault();
  successMsg.classList.remove("show");

  var isValid = true;
  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  if (fullName.value.trim().length < 2) {
    fullNameError.textContent = "Please enter your full name.";
    fullName.classList.add("input-error");
    isValid = false;
  }

  if (!emailPattern.test(email.value.trim())) {
    emailError.textContent = "Please enter a valid email address.";
    email.classList.add("input-error");
    isValid = false;
  }

  if (!/^\d{10}$/.test(phone.value.trim())) {
    phoneError.textContent = "Phone number must be exactly 10 digits.";
    phone.classList.add("input-error");
    isValid = false;
  }

  if (company.value.trim() === "") {
    companyError.textContent = "Please enter your company name.";
    company.classList.add("input-error");
    isValid = false;
  }

  if (!consent.checked) {
    consentError.textContent = "You must tick the consent box to register.";
    isValid = false;
  }

  if (isValid) {
    successMsg.classList.add("show");
    form.reset();
  }
});
