import { createContext, useEffect, useLayoutEffect, useState } from "react";
import { THEME_STORAGE } from "../constants";

export const ThemeContext = createContext(null);

const DARK_QUERY = "(prefers-color-scheme: dark)";

const getInitialTheme = () => {
    const savedTheme = localStorage.getItem(THEME_STORAGE);
    if (savedTheme) return savedTheme;

    return window.matchMedia(DARK_QUERY).matches ? "dark" : "light";
};

export const ThemeProvider = ({ children }) => {
    const [theme, setTheme] = useState(getInitialTheme);

    useLayoutEffect(() => {
        document.body.classList.toggle("darkLayout", theme === "dark");
    }, [theme]);

    useEffect(() => {
        const mediaQuery = window.matchMedia(DARK_QUERY);

        const onSystemThemeChange = (e) => {
            if (!localStorage.getItem(THEME_STORAGE)) {
                setTheme(e.matches ? "dark" : "light");
            }
        };

        mediaQuery.addEventListener("change", onSystemThemeChange);
        return () => mediaQuery.removeEventListener("change", onSystemThemeChange);
    }, []);

    return <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>;
};
