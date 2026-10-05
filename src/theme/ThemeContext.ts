import { createContext } from "react";
import { THEME_ENUM } from "../types/global.enums";
import type { IThemeContext } from "../types/global.types";

export const ThemeContext = createContext<IThemeContext>({
    theme: THEME_ENUM.LIGHT,
    setTheme: () => {},
});
