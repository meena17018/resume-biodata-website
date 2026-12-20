$(document).ready(function () {

    // 1. Display current year in footer
    $("#year").text(new Date().getFullYear());


    // 2. Mobile navigation menu
    $("#menuBtn").on("click", function () {
        $("#navLinks").toggleClass("open");
    });


    // 3. Automatically update current date
    const dateElement = document.getElementById("currentDate");

    if (dateElement) {

        const today = new Date();

        const formattedDate = today.toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "long",
            year: "numeric"
        });

        dateElement.textContent = formattedDate;
    }

});
