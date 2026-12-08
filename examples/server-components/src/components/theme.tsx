"use client";
import { createContext, useContext, useState, type ReactNode } from "react";

const ThemeContext = createContext<{ theme: string; toggle: () => void }>({
  theme: "none",
  toggle: () => {},
});

// @uxid examples/server-components/src/components/theme::ThemeProvider
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState("light");
  return (
    <ThemeContext.Provider value={{ theme, toggle: () => setTheme(theme === "light" ? "dark" : "light") }}>
      {children}
    </ThemeContext.Provider>
  );
}

// @uxid examples/server-components/src/components/theme::ThemeLabel
export function ThemeLabel() {
  return <p data-testid="theme-label">{`Theme: ${useTheme()}`}</p>;
}

export function useTheme(): string {
  return useContext(ThemeContext).theme;
}

// @uxid examples/server-components/src/components/theme::ThemeToggle
export function ThemeToggle() {
  const { toggle } = useContext(ThemeContext);
  return (
    <button /* @uxid examples/server-components/src/components/theme::ThemeToggle-2.button */ type="button" onClick={toggle}>
      Toggle theme
    </button>
  );
}
