const menuButton = document.getElementById("menu-button");
const primaryNav = document.getElementById("primary-nav");

if (menuButton && primaryNav) {
    menuButton.addEventListener("click", () => {
        const isOpen = primaryNav.classList.toggle("open");
        menuButton.setAttribute("aria-expanded", String(isOpen));
        menuButton.innerHTML = isOpen ? "&times;" : "&#9776;";
    });
}