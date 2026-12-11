
document.addEventListener("DOMContentLoaded", () => {

    // HAMBURGER MENU
    const toggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".main-nav");

    if (toggle && nav) {

        toggle.addEventListener("click", () => {

            const isOpen = nav.classList.toggle("open");

            toggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            toggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation" : "Open navigation"
            );

        });


        // CLOSE MENU AFTER CLICKING A LINK
        nav.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                nav.classList.remove("open");

                toggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

                toggle.setAttribute(
                    "aria-label",
                    "Open navigation"
                );

            });

        });


        // CLOSE MENU WHEN CLICKING OUTSIDE
        document.addEventListener("click", event => {

            if (
                !nav.contains(event.target) &&
                !toggle.contains(event.target)
            ) {

                nav.classList.remove("open");

                toggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

                toggle.setAttribute(
                    "aria-label",
                    "Open navigation"
                );

            }

        });

    }


    // AUTOMATIC COPYRIGHT YEAR
    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    // CONTACT AND QUOTATION FORM
    document.querySelectorAll("[data-demo-form]").forEach(form => {

        form.addEventListener("submit", event => {

            event.preventDefault();

            const note = form.querySelector(".form-note");

            if (note) {

                note.textContent =
                    "Thank you! Your details have been entered. Connect this form to an email service or backend to receive real submissions.";

            }

            form.reset();

        });

    });

});
