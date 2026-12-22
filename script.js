
// Select all dashboard sections
const sections = document.querySelectorAll("main section");

// Select all navbar links
const navLinks = document.querySelectorAll(".navbar a");

// Show selected dashboard
function showDashboard(id) {

    // Hide all sections
    sections.forEach(section => {
        section.style.display = "none";
    });

    // Remove active class from all navbar links
    navLinks.forEach(link => {
        link.classList.remove("active");
    });

    // Show selected section
    const selectedSection = document.getElementById(id);

    if (selectedSection) {
        selectedSection.style.display = "block";
    }

    // Highlight clicked navbar button
    const activeLink = document.querySelector(
        `.navbar a[href="#${id}"]`
    );

    if (activeLink) {
        activeLink.classList.add("active");
    }
}

// Navbar click events
navLinks.forEach(link => {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        const dashboardId = this.getAttribute("href").substring(1);

        showDashboard(dashboardId);
    });

});

// Show Purchase Overview by default
showDashboard("purchase");

