// Get the theme toggle button
const themeToggle = document.getElementById("theme-toggle");

// Get the current theme from localStorage
let currentTheme = localStorage.getItem("theme") || "light";

// Apply the saved theme
document.documentElement.setAttribute("data-theme", currentTheme);

// Update button text
function updateButton() {
    if (currentTheme === "dark") {
        themeToggle.textContent = "☀️ Light Mode";
    } else {
        themeToggle.textContent = "🌙 Dark Mode";
    }
}

// Display the correct button initially
updateButton();

// Add click event to toggle theme
themeToggle.addEventListener("click", function () {

    if (currentTheme === "light") {
        currentTheme = "dark";
    } else {
        currentTheme = "light";
    }

    // Apply selected theme
    document.documentElement.setAttribute("data-theme", currentTheme);

    // Save theme preference
    localStorage.setItem("theme", currentTheme);

    // Update button text
    updateButton();

});