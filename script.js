// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Light / dark theme button (remembers your choice)
const root = document.documentElement;
const btn = document.getElementById("themeBtn");
try {
  const saved = localStorage.getItem("theme");
  if (saved) root.setAttribute("data-theme", saved);
} catch (e) {}

btn.addEventListener("click", () => {
  const isDark = root.getAttribute("data-theme")
    ? root.getAttribute("data-theme") === "dark"
    : window.matchMedia("(prefers-color-scheme: dark)").matches;
  const next = isDark ? "light" : "dark";
  root.setAttribute("data-theme", next);
  try { localStorage.setItem("theme", next); } catch (e) {}
});
