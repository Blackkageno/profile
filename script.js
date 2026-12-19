const form = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

if (window.emailjs && form && formStatus) {
    emailjs.init({ publicKey: "16_5Ctt1n_o5w-uB3" });

    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        formStatus.textContent = "Sending...";

        try {
            await emailjs.sendForm("service_kejrrhr", "template_y8r5ehc", form);
            formStatus.textContent = "Sent! I'll reply to your Gmail thread soon.";
            form.reset();
        } catch (err) {
            console.error(err);
            formStatus.textContent = "Could not send right now. Please try again.";
        }
    });
}