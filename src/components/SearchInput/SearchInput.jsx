import { useId } from "react";
import cls from "./SearchInput.module.css";
import { SearchIcon } from "../icons";

export const SearchInput = ({ value, onChange }) => {
    const inputId = useId();

    return (
        <div className={cls.inputContainer}>
            <label htmlFor={inputId}>
                <SearchIcon className={cls.searchIcon} />
            </label>
            <input
                className={cls.input}
                id={inputId}
                type="text"
                value={value}
                placeholder="search.."
                onChange={onChange}
            ></input>
        </div>
    );
};
