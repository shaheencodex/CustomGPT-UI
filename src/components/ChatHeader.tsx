import { Moon, Sun, Settings } from "lucide-react";
import { useState, useEffect } from "react";

const ChatHeader = () => {
  const [isDark, setIsDark] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;
    const shouldBeDark = savedTheme === "dark" || (!savedTheme && prefersDark);

    setIsDark(shouldBeDark);
    document.documentElement.classList.toggle("dark", shouldBeDark);
  }, []);

  const toggleTheme = () => {
    setIsTransitioning(true);
    const newTheme = !isDark;

    setTimeout(() => {
      setIsDark(newTheme);
      document.documentElement.classList.toggle("dark", newTheme);
      localStorage.setItem("theme", newTheme ? "dark" : "light");

      setTimeout(() => setIsTransitioning(false), 300);
    }, 100);
  };

  return (
    <header className="flex items-center justify-between px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 transition-colors duration-300">
      <div className="flex items-center gap-3">
        <h1 className="text-2xl font-semibold  dark:text-blue-500 mb-2">
          AI Assistant
        </h1>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={toggleTheme}
          disabled={isTransitioning}
          className="p-2.5 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all duration-200 hover:scale-105 active:scale-95"
          aria-label="Toggle theme"
        >
          {isDark ? (
            <Sun className="w-5 h-5 text-amber-500" />
          ) : (
            <Moon className="w-5 h-5 text-indigo-600" />
          )}
        </button>

        <button
          className="p-2.5 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all duration-200 hover:scale-105 active:scale-95"
          aria-label="Settings"
        >
          <Settings className="w-5 h-5 text-zinc-600 dark:text-zinc-400 hover:rotate-90 transition-transform duration-300" />
        </button>
      </div>
    </header>
  );
};

export default ChatHeader;
