/*==============================================================*/
// Klev Contact Form  JS
/*==============================================================*/
(function ($) {
    "use strict"; // Start of use strict
    var RECIPIENT_EMAIL = "lokeshvanumu61@gmail.com";

    $("#contactForm").validator().on("submit", function (event) {
        if (event.isDefaultPrevented()) {
            // handle the invalid form...
            formError();
            submitMSG(false, "Did you fill in the form properly?");
        } else {
            // everything looks good! Open the user's default mail client
            event.preventDefault();
            submitForm();
        }
    });

    function submitForm() {
        var name = $.trim($("#name").val());
        var email = $.trim($("#email").val());
        var message = $.trim($("#message").val());

        if (!name || !email || !message) {
            formError();
            submitMSG(false, "Did you fill in the form properly?");
            return;
        }

        var subject = "Portfolio Contact from " + name;
        var body =
            "Hi Lokesh,\r\n\r\n" +
            message +
            "\r\n\r\n---\r\n" +
            "From: " + name + "\r\n" +
            "Email: " + email;

        var mailtoUrl =
            "mailto:" +
            RECIPIENT_EMAIL +
            "?subject=" +
            encodeURIComponent(subject) +
            "&body=" +
            encodeURIComponent(body);

        // Open the visitor's default email app with pre-filled details
        window.location.href = mailtoUrl;

        showRedirectMessage(mailtoUrl);
    }

    function showRedirectMessage(mailtoUrl) {
        var $msg = $("#msgSubmit");
        $msg.removeClass()
            .addClass("h4 text-left text-success mt-3")
            .empty();

        var el = $msg[0];
        el.appendChild(document.createTextNode("Opening your email app… If it didn't open, "));

        var link = document.createElement("a");
        link.href = mailtoUrl;
        link.textContent = "click here to email " + RECIPIENT_EMAIL;
        link.style.color = "var(--primary-color)";
        link.style.textDecoration = "underline";

        el.appendChild(link);
        el.appendChild(document.createTextNode("."));
    }

    function formError() {
        $("#contactForm")
            .removeClass("shake animated")
            .addClass("shake animated")
            .one("webkitAnimationEnd mozAnimationEnd MSAnimationEnd oanimationend animationend", function () {
                $(this).removeClass("shake animated");
            });
    }

    function submitMSG(valid, msg) {
        var msgClasses;
        if (valid) {
            msgClasses = "h4 text-left tada animated text-success mt-3";
        } else {
            msgClasses = "h4 text-left text-danger mt-3";
        }
        $("#msgSubmit").removeClass().addClass(msgClasses).text(msg);
    }
}(jQuery)); // End of use strict