document.getElementById("contact").onsubmit = function(e) {
    e.preventDefault();
    alert("Thank You for your Interest.We will get back to You soon")
}
const menuBtn = document.querySelector(".menu-btn");
const sidebar = document.querySelector(".sidebar");
const closeBtn = document.querySelector(".close-btn");
const sidebarLinks = document.querySelectorAll(".sidebar a");

menuBtn.addEventListener("click", () => {
    sidebar.classList.add("active");
});

closeBtn.addEventListener("click", () => {
    sidebar.classList.remove("active");
});

sidebarLinks.forEach(link => {
    link.addEventListener("click", () => {
        sidebar.classList.remove("active");
    });
});