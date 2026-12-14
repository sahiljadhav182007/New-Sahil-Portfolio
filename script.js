
// ==================================
// SAHIL JADHAV - PORTFOLIO JAVASCRIPT
// ==================================

document.addEventListener("DOMContentLoaded", function () {

    // 1. Smooth Navigation
    const navLinks = document.querySelectorAll('nav a');

    navLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");

            if (targetId && targetId.startsWith("#")) {

                const targetSection = document.querySelector(targetId);

                if (targetSection) {
                    event.preventDefault();

                    targetSection.scrollIntoView({
                        behavior: "smooth"
                    });
                }
            }
        });
    });


    // 2. Get In Touch Button
    const contactButton = document.querySelector(".hero .btn");

    if (contactButton) {

        contactButton.addEventListener("click", function (event) {

            event.preventDefault();

            document.querySelector("#contact").scrollIntoView({
                behavior: "smooth"
            });
        });
    }


    // 3. Contact Form Validation
    const contactForm = document.querySelector(".contact-form");

    const formStatus = document.querySelector(".form-status");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = document.querySelector("#name").value.trim();

            const email = document.querySelector("#email").value.trim();

            const message = document.querySelector("#message").value.trim();


            if (name === "" || email === "" || message === "") {

                formStatus.textContent = "Please fill all the fields.";

                formStatus.style.color = "red";

                return;
            }


            // Email Validation
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {

                formStatus.textContent = "Please enter a valid email address.";

                formStatus.style.color = "red";

                return;
            }


            // Success Message
            formStatus.textContent =
                "Thank you for contacting me! Your form is validated.";

            formStatus.style.color = "green";

            contactForm.reset();

        });
    }


    // 4. Automatic Footer Year
    const footerText = document.querySelector(".footer-inner p");

    if (footerText) {

        footerText.innerHTML =
            "&copy; " +
            new Date().getFullYear() +
            " Sahil Jadhav. All rights reserved.";
    }


    // 5. Console Welcome Message
    console.log("Welcome to Sahil Jadhav's Portfolio!");

});
