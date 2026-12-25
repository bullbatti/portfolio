import { useEffect, useState, type ReactNode } from "react";
import { ThemeContext, type Theme } from "./ThemeContext";

const KEY = "portfolio-theme";

export function ThemeProvider({ children }: { children: ReactNode }) {
    const [theme, setTheme] = useState<Theme>(
        () => (localStorage.getItem(KEY) as Theme) || "system",
    );

    useEffect(() => {
        localStorage.setItem(KEY, theme);
        const media = window.matchMedia("(prefers-color-scheme: dark)");
        const apply = () => {
            const dark =
                theme === "dark" || (theme === "system" && media.matches);
            document.documentElement.classList.toggle("dark", dark);
        };
        apply();
        media.addEventListener("change", apply);
        return () => media.removeEventListener("change", apply);
    }, [theme]);

    return <ThemeContext value={{ theme, setTheme }}>{children}</ThemeContext>;
}
