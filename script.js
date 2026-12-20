$(document).ready(function () {
  // Display the current year in the footer.
  $("#year").text(new Date().getFullYear());

  // jQuery mobile navigation menu.
  $("#menuBtn").on("click", function () {
    $("#navLinks").toggleClass("open");
  });

  // Front-end contact form validation and confirmation.
// Contact form submission using FormSubmit
// Contact form submission using FormSubmit
$("#contactForm").on("submit", function (event) {

    event.preventDefault();

    const form = this;

    const sendBtn = $("#sendBtn");
    const message = $("#formMessage");

    sendBtn.prop("disabled", true);
    sendBtn.text("Sending...");

    message.text("");

    fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: {
            "Accept": "application/json"
        }
    })

    .then(response => {
        if (!response.ok) {
            throw new Error("Unable to send message");
        }
        return response.json();
    })

    .then(data => {

        if (data.success) {

            message.text(
                "Thank you! Your message has been sent successfully."
            );

            message.css("color", "green");

            form.reset();

        } else {

            throw new Error("Message could not be sent");

        }

    })

    .catch(error => {

        message.text(
            "Unable to send your message. Please try again."
        );

        message.css("color", "red");

        console.error(error);

    })

    .finally(() => {

        sendBtn.prop("disabled", false);
        sendBtn.text("Send Message");

    });

  });
  // Automatically update the current date
const today = new Date();

const formattedDate = today.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric"
});

document.getElementById("currentDate").textContent = formattedDate;

// Automatically display the current date
const dateElement = document.getElementById("currentDate");

if (dateElement) {
    dateElement.textContent = new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "long",
        year: "numeric"
    });
}
});