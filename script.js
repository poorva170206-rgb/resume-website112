$(document).ready(function () {

    // Fade in the page
    $(".page").hide().fadeIn(1200);

    // Animate skill bars if present
    $(".fill").each(function () {
        var level = $(this).attr("data-level");

        $(this).animate({
            width: level + "%"
        }, 1500);
    });

    // Print / Save as PDF
    $("#printBtn").click(function () {
        window.print();
    });

    // Calculate age automatically
    var dob = new Date("2006-12-06");
    var today = new Date();

    var age = today.getFullYear() - dob.getFullYear();

    var month = today.getMonth() - dob.getMonth();

    if (month < 0 || (month === 0 &&
        today.getDate() < dob.getDate())) {
        age--;
    }

    $("#age").text(age);

});
