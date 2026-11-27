
// Create the theme toggle button
const themeButton = document.createElement("button");

themeButton.textContent = "🌙 Dark Mode";
themeButton.classList.add("theme-toggle");

// Add the button to the profile
document.querySelector(".profile-header").appendChild(themeButton);

// Toggle between light and dark themes
themeButton.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeButton.textContent = "☀️ Light Mode";
    } else {
        themeButton.textContent = "🌙 Dark Mode";
    }

});
