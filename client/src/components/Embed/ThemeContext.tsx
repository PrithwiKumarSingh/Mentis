
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

type Theme = "light" | "dark";

const ThemeContext = createContext({
  theme: "light" as Theme,
  toggleTheme: (_origin?: { x: number; y: number }) => {},
});

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [theme, setTheme] = useState<Theme>(
    (localStorage.getItem("theme") as Theme) || "light"
  );
  const themeAnimating = useRef(false);

 useEffect(() => {
  const html = document.documentElement;

  if (theme === "dark") {
    html.classList.add("dark");
  } else {
    html.classList.remove("dark");
  }

  localStorage.setItem("theme", theme);
}, [theme]);

  const toggleTheme = (origin?: { x: number; y: number }) => {
    if (themeAnimating.current) return;
    const nextTheme = theme === "light" ? "dark" : "light";
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const point = origin ?? { x: window.innerWidth / 2, y: window.innerHeight / 2 };

    if (reduceMotion) {
      setTheme(nextTheme);
      return;
    }

    themeAnimating.current = true;
    const width = window.innerWidth;
    const height = window.innerHeight;
    const radius = Math.hypot(Math.max(point.x, width - point.x), Math.max(point.y, height - point.y)) * 1.18;

    const documentWithTransitions = document as Document & {
      startViewTransition?: (update: () => void) => { finished: Promise<void> };
    };
    if (documentWithTransitions.startViewTransition) {
      document.documentElement.style.setProperty("--theme-reveal-x", `${point.x}px`);
      document.documentElement.style.setProperty("--theme-reveal-y", `${point.y}px`);
      document.documentElement.style.setProperty("--theme-reveal-radius", `${radius}px`);
      const transition = documentWithTransitions.startViewTransition(() => {
        flushSync(() => setTheme(nextTheme));
      });
      transition.finished.finally(() => {
        document.documentElement.style.removeProperty("--theme-reveal-x");
        document.documentElement.style.removeProperty("--theme-reveal-y");
        document.documentElement.style.removeProperty("--theme-reveal-radius");
        themeAnimating.current = false;
      });
      return;
    }

    if (typeof document.createElement("div").animate !== "function") {
      setTheme(nextTheme);
      themeAnimating.current = false;
      return;
    }

    const overlay = document.createElement("div");
    const color = nextTheme === "dark" ? "#080b1c" : "#f8fafc";
    overlay.setAttribute("aria-hidden", "true");
    Object.assign(overlay.style, {
      position: "fixed",
      inset: "0",
      zIndex: "2147483647",
      pointerEvents: "none",
      backgroundColor: color,
      clipPath: `circle(0px at ${point.x}px ${point.y}px)`,
    });
    document.body.appendChild(overlay);

    const animation = overlay.animate(
      [
        { clipPath: `circle(0px at ${point.x}px ${point.y}px)` },
        { clipPath: `circle(${radius}px at ${point.x}px ${point.y}px)` },
      ],
      { duration: 760, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
    );
    window.setTimeout(() => setTheme(nextTheme), 530);
    animation.finished.then(() => {
      overlay.remove();
      themeAnimating.current = false;
    }, () => {
      overlay.remove();
      themeAnimating.current = false;
    });
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
