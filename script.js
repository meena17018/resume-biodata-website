$(document).ready(function () {

    // 1. Display current year
    $("#year").text(new Date().getFullYear());


    // 2. Mobile navigation
    $("#menuBtn").on("click", function () {
        $("#navLinks").toggleClass("open");
    });


    // 3. Automatically update current date
    const dateElement = document.getElementById("currentDate");

    if (dateElement) {
        dateElement.textContent = new Date().toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "long",
            year: "numeric"
        });
    }


    // 4. Web3Forms Contact Form Submission
    $("#contactForm").on("submit", async function (event) {

        event.preventDefault();

        const form = this;
        const sendBtn = $("#sendBtn");
        const formMessage = $("#formMessage");

        sendBtn.prop("disabled", true);
        sendBtn.text("Sending...");

        formMessage.text("");
        formMessage.css("color", "");

        try {

            const formData = new FormData(form);

            const response = await fetch(
                "https://api.web3forms.com/submit",
                {
                    method: "POST",
                    body: formData,
                    headers: {
                        "Accept": "application/json"
                    }
                }
            );

            const result = await response.json();

            if (response.ok && result.success) {

                formMessage.text(
                    "Thank you! Your message has been sent successfully."
                );

                formMessage.css("color", "green");

                form.reset();

            } else {

                throw new Error(
                    result.message || "Unable to send your message."
                );

            }

        } catch (error) {

            console.error("Contact Form Error:", error);

            formMessage.text(
                error.message || "Something went wrong. Please try again."
            );

            formMessage.css("color", "red");

        } finally {

            sendBtn.prop("disabled", false);
            sendBtn.text("Send Message");

        }

    });

});
