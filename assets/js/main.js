// Copyright year
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

// Show a line under the sticky header once the page has scrolled
const header = document.getElementById("top");
if (header) {
  const update = () => header.toggleAttribute("data-stuck", window.scrollY > 8);
  update();
  window.addEventListener("scroll", update, { passive: true });
}

// The phone menu opens without JavaScript. This closes it after a tap on a link,
// a tap outside, the Escape key, or a resize to the desktop menu.
const menu = document.getElementById("menu");
if (menu) {
  const close = () => { menu.open = false; };
  document.addEventListener("click", (e) => {
    if (e.target.closest("#menu a") || !menu.contains(e.target)) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.open) { close(); menu.querySelector("summary").focus(); }
  });
  window.matchMedia("(min-width: 64rem)").addEventListener("change", close);
}
