const header = document.querySelector(".header");

function updateHeaderBorder() {
  header.classList.toggle("scrolled", window.scrollY > 16);
}

window.addEventListener("scroll", updateHeaderBorder, { passive: true });
window.addEventListener("pageshow", updateHeaderBorder);
updateHeaderBorder();
