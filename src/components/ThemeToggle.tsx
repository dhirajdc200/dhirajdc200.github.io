import type { MouseEvent } from "react";
import { Moon, Sun } from "lucide-react";

export const themeKey = "theme";

export function ThemeToggle() {
  const toggle = (e: MouseEvent) => {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    const apply = () => { root.dataset.theme = next; };
    // The new theme opens as a circle from the button.
    if (document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const box = e.currentTarget.getBoundingClientRect();
      root.style.setProperty("--x", `${box.left + box.width / 2}px`);
      root.style.setProperty("--y", `${box.top + box.height / 2}px`);
      root.dataset.vt = "theme";
      document.startViewTransition(apply).finished.finally(() => delete root.dataset.vt);
    } else apply();
    try {
      localStorage.setItem(themeKey, next);
    } catch {
      // Private browsing can block storage. The switch still works for this visit.
    }
  };
  return (
    <button type="button" onClick={toggle} data-needs-js aria-label="Switch between light and dark theme" className="grid size-12 place-items-center rounded-full text-muted transition-colors hover:text-text">
      <Sun size={20} className="icon-sun" aria-hidden="true" />
      <Moon size={20} className="icon-moon" aria-hidden="true" />
    </button>
  );
}
