export function setTheme(theme: "light" | "dark") {
  const root = document.documentElement;
  root.setAttribute("data-theme", theme);
  root.classList.toggle("dark", theme === "dark");
  localStorage.setItem("theme", theme);
  updateThemeMeta(theme);
}

export function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme") || "light";
  setTheme(current === "dark" ? "light" : "dark");
}

export function getPreferredTheme(): "light" | "dark" {
  const stored = localStorage.getItem("theme") as "light" | "dark" | null;
  if (stored) return stored;
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function updateThemeMeta(theme: string) {
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute(
      "content",
      theme === "dark" ? "#1a1a2e" : "#ffffff"
    );
  }
}

// Init: read the value set by the inline FOUC script
document.addEventListener("astro:after-swap", () => {
  const theme =
    document.documentElement.getAttribute("data-theme") || getPreferredTheme();
  setTheme(theme as "light" | "dark");
});
