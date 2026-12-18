/* NAVIGATION MENU */
function toggleMenu() {

    const navLinks = document.getElementById("navLinks");

    navLinks.classList.toggle("active");
}

/* MENU FILTER */

function filterMenu(category) {

    const menuItems = document.querySelectorAll(".menu-item");

    menuItems.forEach(function(item) {

        if (category === "all") {

            item.style.display = "block";

        } 
        else if (item.classList.contains(category)) {

            item.style.display = "block";

        } 
        else {

            item.style.display = "none";

        }

    });
}

/* WHY CHOOSE US BUTTON */

function showMessage() {

    alert(
        "We use fresh ingredients, quality coffee beans, " +
        "friendly service and a cozy atmosphere to give " +
        "you the best café experience! ☕"
    );
}


/* CONTACT FORM VALIDATION */

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();


    /* Check if fields are empty */

    if (name === "" || email === "" || message === "") {

        alert("Please fill in all the fields.");

        return;
    }
/* Check email format */

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        alert("Please enter a valid email address.");

        return;
    }
/* Success message */

    alert(
        "Thank you, " + name +
        "! Your message has been sent successfully. ☕"
    );


    /* Clear form */

    contactForm.reset();

});