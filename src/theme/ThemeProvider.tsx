import { createContext, useEffect, useLayoutEffect, useState } from "react";
import type { FC, ReactNode } from "react";
import { THEME_STORAGE } from "../constants/global.constants";
import { type IThemeContext } from "../types/global.types";
import { THEME_ENUM } from "../types/global.enums";

interface IThemeProviderProps {
    children: ReactNode;
}

export const ThemeContext = createContext<IThemeContext>({
    theme: THEME_ENUM.LIGHT,
    setTheme: () => {},
});

const DARK_QUERY = "(prefers-color-scheme: dark)";

const getInitialTheme = (): THEME_ENUM => {
    const savedTheme = localStorage.getItem(THEME_STORAGE);
    if (savedTheme === THEME_ENUM.DARK || savedTheme === THEME_ENUM.LIGHT) return savedTheme;

    return window.matchMedia(DARK_QUERY).matches ? THEME_ENUM.DARK : THEME_ENUM.LIGHT;
};

export const ThemeProvider: FC<IThemeProviderProps> = ({ children }) => {
    const [theme, setTheme] = useState<THEME_ENUM>(getInitialTheme);

    useLayoutEffect(() => {
        document.body.classList.toggle("darkLayout", theme === THEME_ENUM.DARK);
    }, [theme]);

    useEffect(() => {
        const mediaQuery = window.matchMedia(DARK_QUERY);

        const onSystemThemeChange = (e: MediaQueryListEvent) => {
            if (!localStorage.getItem(THEME_STORAGE)) {
                setTheme(e.matches ? THEME_ENUM.DARK : THEME_ENUM.LIGHT);
            }
        };

        mediaQuery.addEventListener("change", onSystemThemeChange);
        return () => mediaQuery.removeEventListener("change", onSystemThemeChange);
    }, []);

    return <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>;
};
