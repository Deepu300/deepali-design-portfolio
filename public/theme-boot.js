// The v18 design is light-only: clear any saved dark preference from the old site.
(() => {
  try {
    document.documentElement.classList.remove("dark");
    if (localStorage.getItem("portfolio-theme") === "dark") localStorage.setItem("portfolio-theme", "light");
  } catch (e) {
    /* ignore */
  }
})();
