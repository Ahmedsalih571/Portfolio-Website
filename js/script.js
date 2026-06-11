const navLinks = document.querySelector(".links-container");
const menuIcon = document.querySelector(".open-sidebar-button");
const crossIcon = document.querySelector(".close-sidebar-button");
const overlay = document.querySelector("#overlay");

menuIcon.addEventListener("click", () => {
    navLinks.classList.add("active");
    menuIcon.classList.add("hide");
    crossIcon.classList.add("active");
    overlay.classList.add("active");
});

crossIcon.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuIcon.classList.remove("hide");
    crossIcon.classList.remove("active");
    overlay.classList.remove("active");
});

overlay.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuIcon.classList.remove("hide");
    crossIcon.classList.remove("active");
    overlay.classList.remove("active");
})