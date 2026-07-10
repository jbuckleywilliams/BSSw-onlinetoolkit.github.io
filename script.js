document.addEventListener("DOMContentLoaded", () => {

    /* Mobile Menu Button */

    const menuToggle =
        document.querySelector(".menu-toggle");

    const navbar =
        document.querySelector("#navbar");

    menuToggle.addEventListener("click", () => {

        navbar.classList.toggle("active");

    });

    /* Dropdown Menus */

    const dropdowns =
        document.querySelectorAll(".has-dropdown > a");

    dropdowns.forEach(dropdown => {

        dropdown.addEventListener("click", function(event) {

            if (window.innerWidth <= 768) {

                event.preventDefault();

                this.parentElement.classList.toggle("open");

            }

        });

    });

});