
// Get menu elements
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// Open and close mobile navigation
menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");

    const isExpanded =
        menuToggle.getAttribute("aria-expanded") === "true";

    menuToggle.setAttribute(
        "aria-expanded",
        String(!isExpanded)
    );
});

// Close menu after clicking a navigation link
document.querySelectorAll("#navLinks a").forEach(link => {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// Automatically display current year
document.getElementById("year").textContent =
    new Date().getFullYear();

// Welcome message in browser console
console.log("Welcome to My Linux and Python Portfolio!");

