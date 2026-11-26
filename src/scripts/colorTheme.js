const themeToggler = document.getElementById("theme-toggler");
const rootCSS = document.documentElement;

const sunIcon =
  "M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm8,24a64,64,0,1,0,64,64A64.07,64.07,0,0,0,128,64ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32l-16,16A8,8,0,0,0,192,72Zm5.66,114.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32-11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z";

const moonIcon =
  "M235.54,150.21a104.84,104.84,0,0,1-37,52.91A104,104,0,0,1,32,120,103.09,103.09,0,0,1,52.88,57.48a104.84,104.84,0,0,1,52.91-37,8,8,0,0,1,10,10,88.08,88.08,0,0,0,109.8,109.8,8,8,0,0,1,10,10Z";

const getActiveScheme = () => {
  // When color-scheme is "light dark", getComputedStyle returns the resolved ("light" or "dark") value
  const resolved = getComputedStyle(rootCSS).colorScheme;
  return resolved.includes("dark") ? "dark" : "light";
};

const applyTheme = (theme) => {
  rootCSS.style.colorScheme = theme;

  const icon = themeToggler?.firstElementChild?.firstElementChild;
  if (icon) {
    icon.setAttribute("d", theme === "light" ? moonIcon : sunIcon);
  }

  localStorage.setItem("theme", theme);
};

// Apply saved override if one exists; otherwise leave style.colorScheme unset so OS preference applies
const saved = localStorage.getItem("theme");
if (saved === "light" || saved === "dark") {
  applyTheme(saved);
} else {
  const icon = themeToggler?.firstElementChild?.firstElementChild;
  if (icon) {
    icon.setAttribute("d", getActiveScheme() === "light" ? moonIcon : sunIcon);
  }
}

themeToggler?.addEventListener("click", () => {
  const next = getActiveScheme() === "dark" ? "light" : "dark";
  applyTheme(next);
});