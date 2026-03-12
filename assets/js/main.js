const storageKey = "site-theme";
const toggleButton = document.querySelector("#theme-toggle");

const applyTheme = (theme) => {
  document.body.classList.toggle("dark", theme === "dark");
};

const savedTheme = window.localStorage.getItem(storageKey);
if (savedTheme) {
  applyTheme(savedTheme);
}

if (toggleButton) {
  toggleButton.addEventListener("click", () => {
    const nextTheme = document.body.classList.contains("dark") ? "light" : "dark";
    applyTheme(nextTheme);
    window.localStorage.setItem(storageKey, nextTheme);
  });
}
