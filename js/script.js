// dark mode settings
const darkModeToggle = document.getElementById("dark-mode-toggle");
const themeStatus = document.getElementById("theme-status");
function applyTheme(isDark) {
    if (isDark) {
        document.body.classList.add("dark-mode");
    } else {
        document.body.classList.remove("dark-mode");
    }
    if (darkModeToggle) {
        darkModeToggle.checked = isDark;
    }
    if (themeStatus) {
        if (isDark) {
            themeStatus.textContent = "Dark mode is enabled.";
        } else {
            themeStatus.textContent = "Light mode is enabled.";
        }
    }
}
const savedTheme = localStorage.getItem("gym-theme");
applyTheme(savedTheme === "dark");
if (darkModeToggle) {
    darkModeToggle.addEventListener("change", function () {
        applyTheme(darkModeToggle.checked);
        if (darkModeToggle.checked) {
            localStorage.setItem("gym-theme", "dark");
        } else {
            localStorage.setItem("gym-theme", "light");
        }
    });
}

//slideshow functionality

const slideshows = document.querySelectorAll(".slideshow");
slideshows.forEach(function (slideshow) {

    const slides = slideshow.querySelectorAll(".slide");
    const previousButton = slideshow.querySelector(".previous");
    const nextButton = slideshow.querySelector(".next");
    let currentSlide = 0;

    function showSlide(index) {
        if (index >= slides.length) {
            currentSlide = 0;
        } else if (index < 0) {
            currentSlide = slides.length - 1;
        } else {
            currentSlide = index;
        }

        for (let i = 0; i < slides.length; i++) {
            slides[i].style.display = "none";
        }
        slides[currentSlide].style.display = "block";
    }
    previousButton.addEventListener("click", function () {
        showSlide(currentSlide - 1);
    });
    nextButton.addEventListener("click", function () {
        showSlide(currentSlide + 1);
    });
    showSlide(currentSlide);
});

//form validation

const registrationForm = document.getElementById("registration-form");
if (registrationForm) {
    const formMessage = document.getElementById("form-message");
    const startDate = document.getElementById("start-date");

    // seting the earliest available start date to today
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");
    const todayDate = year + "-" + month + "-" + day;

    startDate.min = todayDate;
    registrationForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const fullName = document.getElementById("full-name");
        const email = document.getElementById("email");
        const phone = document.getElementById("phone");
        const age = document.getElementById("age");
        const membership = document.getElementById("membership");
        const fitnessGoals = document.getElementById("fitness-goals");
        const emergencyContact = document.getElementById("emergency-contact");
        const terms = document.getElementById("terms");
        const errors = [];
        const fields = registrationForm.querySelectorAll(
            "input, select, textarea"
        );
        fields.forEach(function (field) {
            field.classList.remove("invalid");
        });
        function addError(field, message) {
            errors.push(message);
            field.classList.add("invalid");
        }
        //expressions for email and phone numbers and other info
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phonePattern = /^(?:\+1[\s.-]?)?(?:\(\d{3}\)|\d{3})[\s.-]?\d{3}[\s.-]?\d{4}$/;
        if (fullName.value.trim().split(/\s+/).length < 2) {
            addError(fullName, "Please enter your full name.");
        }

        if (!emailPattern.test(email.value.trim())) {
            addError(email, "Please enter a valid email address.");
        }
        if (!phonePattern.test(phone.value.trim())) {
            addError(phone, "Please enter a valid US phone number.");
        }
        const ageValue = Number(age.value);

        if (
            age.value === "" ||
            !Number.isInteger(ageValue) ||
            ageValue < 16 ||
            ageValue > 100
        ) {
            addError(age, "Age must be a whole number between 16 and 100.");
        }
        // Validate membership type

        if (membership.value === "") {
            addError(membership, "Please select a membership type.");
        }

        if (fitnessGoals.value.trim() === "") {
            addError(fitnessGoals, "Please describe your fitness goals.");
        }
        if (
            emergencyContact.value.trim() !== "" &&
            !phonePattern.test(emergencyContact.value.trim())
        ) {
            addError(
                emergencyContact,
                "Please enter a valid emergency contact number."
            );
        }
        if (startDate.value !== "" && startDate.value < todayDate) {
            addError(startDate, "Your start date cannot be in the past.");
        }
        //conditional checks

        if (!terms.checked) {
            addError(terms, "You must agree to the terms and conditions.");
        }
        formMessage.textContent = "";
        if (errors.length > 0) {
            formMessage.className = "error";
            const errorList = document.createElement("ul");
            errors.forEach(function (error) {
                const item = document.createElement("li");
                item.textContent = error;
                errorList.appendChild(item);
            });
            formMessage.appendChild(errorList);
            registrationForm.querySelector(".invalid").focus();
        } else {
            formMessage.className = "success";
            formMessage.textContent =
                "Thank you, " + fullName.value.trim() +
                "! Your registration form has been completed successfully.";
        }
    });

    registrationForm.addEventListener("reset", function () {
        formMessage.textContent = "";
        formMessage.className = "";
        const fields = registrationForm.querySelectorAll(
            "input, select, textarea"
        );
        fields.forEach(function (field) {
            field.classList.remove("invalid");
        });
    });
}

const feedbackForm = document.getElementById("feedback-form");

if (feedbackForm) {
    const feedbackMessage = document.getElementById("feedback-message");
    feedbackForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const categories = feedbackForm.querySelectorAll(
            'input[name="category"]:checked'
        );
        const feedback = document.getElementById("feedback");
        if (categories.length === 0) {
            feedbackMessage.className = "error";
            feedbackMessage.textContent =
                "Please select at least one feedback category.";
        } else if (feedback.value.trim() === "") {
            feedbackMessage.className = "error";
            feedbackMessage.textContent =
                "Please enter your feedback before submitting.";
        } else {
            feedbackForm.reset();
            feedbackMessage.className = "success";
            feedbackMessage.textContent =
                "Thank you! Your feedback form has been completed.";
        }
    });

    feedbackForm.addEventListener("reset", function () {
        feedbackMessage.textContent = "";
        feedbackMessage.className = "";
    });
}