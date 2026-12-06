const themeKey = "sabr-academy-theme";
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");

// Apply the theme before the page is drawn. Storage can be unavailable.
let chosenTheme;
try {
  chosenTheme = localStorage.getItem(themeKey);
} catch {
  chosenTheme = null;
}

function applyTheme() {
  const isDark = chosenTheme === "dark" ||
    (chosenTheme !== "light" && systemTheme.matches);

  document.documentElement.dataset.theme = isDark ? "dark" : "light";
  document.querySelector(".theme-toggle")?.setAttribute("aria-pressed", String(isDark));
}

applyTheme();
systemTheme.addEventListener("change", applyTheme);

document.addEventListener("DOMContentLoaded", () => {
  const sidebar = document.querySelector(".sidebar");
  const menuButton = document.querySelector(".menu-toggle");
  const themeButton = document.querySelector(".theme-toggle");
  const mobileLayout = window.matchMedia("(max-width: 48rem)");

  function setMenu(open) {
    sidebar.dataset.menu = open ? "open" : "closed";
    menuButton.setAttribute("aria-expanded", String(open));
  }

  menuButton.hidden = false;
  themeButton.hidden = false;
  setMenu(false);
  applyTheme();

  menuButton.addEventListener("click", () => {
    setMenu(sidebar.dataset.menu !== "open");
  });

  sidebar.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mobileLayout.matches && sidebar.dataset.menu === "open") {
      setMenu(false);
      menuButton.focus();
    }
  });

  mobileLayout.addEventListener("change", () => {
    if (mobileLayout.matches && sidebar.contains(document.activeElement)) {
      menuButton.focus();
    }
    setMenu(false);
  });

  themeButton.addEventListener("click", () => {
    chosenTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem(themeKey, chosenTheme);
    } catch {
      // Keep the chosen theme for this page when storage is blocked.
    }
    applyTheme();
  });
});
