
document.querySelectorAll(".toggle-password").forEach(button => {

    button.addEventListener("click", function () {

        const targetId = this.getAttribute("data-target");
        const passwordInput = document.getElementById(targetId);
        const eyeImage = this.querySelector("img");

        if (!passwordInput || !eyeImage) {
            return;
        }

        if (passwordInput.type === "password") {

            // Show password
            passwordInput.type = "text";

            // Change to closed-eye image
            eyeImage.src = "closed-eyes.png";
            eyeImage.alt = "Hide password";

            this.setAttribute("aria-label", "Hide password");

        } else {

            // Hide password
            passwordInput.type = "password";

            // Change back to open-eye image
            eyeImage.src = "eye-close-up.png";
            eyeImage.alt = "Show password";

            this.setAttribute("aria-label", "Show password");
        }

    });

});
