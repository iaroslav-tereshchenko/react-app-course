import { THEME_STORAGE } from "../../constants";
import { useTheme } from "../../hooks/useTheme";
import cls from "./ThemeToggler.module.css";

export const ThemeToggler = () => {
    const { theme, setTheme } = useTheme();

    const onThemeChangeHandler = (e) => {
        const isChecked = e.target.checked;
        const newTheme = isChecked ? "dark" : "light";

        setTheme(newTheme);
        localStorage.setItem(THEME_STORAGE, newTheme);
    };

    return (
        <label className={cls.switch}>
            <input type="checkbox" onChange={onThemeChangeHandler} checked={theme === "dark"} />
            <span className={cls.slider}></span>
        </label>
    );
};
