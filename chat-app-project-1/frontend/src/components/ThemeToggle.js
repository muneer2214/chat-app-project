import React from "react";

export default function ThemeToggle() {
  const [theme, setTheme] = React.useState(() =>
    localStorage.getItem("theme") || "light"
  );
  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);
  return (
    <button
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      className="bg-gray-300 dark:bg-gray-700 px-3 py-1 rounded"
    >
      {theme === "light" ? "🌙 Dark" : "🌞 Light"}
    </button>
  );
}