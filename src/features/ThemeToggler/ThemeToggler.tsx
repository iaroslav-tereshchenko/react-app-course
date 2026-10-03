import type { ChangeEvent } from "react";
import { THEME_STORAGE } from "../../constants/global.constants";
import { useTheme } from "../../hooks/useTheme";
import { THEME_ENUM } from "../../types/global.enums";
import cls from "./ThemeToggler.module.css";

export const ThemeToggler = () => {
    const { theme, setTheme } = useTheme();

    const onThemeChangeHandler = (e: ChangeEvent<HTMLInputElement>): void => {
        const isChecked = e.target.checked;
        const newTheme = isChecked ? THEME_ENUM.DARK : THEME_ENUM.LIGHT;

        setTheme(newTheme);
        localStorage.setItem(THEME_STORAGE, newTheme);
    };

    return (
        <label className={cls.switch}>
            <input type="checkbox" onChange={onThemeChangeHandler} checked={theme === THEME_ENUM.DARK} />
            <span className={cls.slider}></span>
        </label>
    );
};
