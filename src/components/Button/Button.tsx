import type { FC, ReactNode, MouseEvent } from "react";
import cls from "./Button.module.css";

interface IButtonProps {
    children: ReactNode;
    isActive?: boolean;
    isDisabled?: boolean;
    onClick?: (e: MouseEvent<HTMLButtonElement>) => void;
}

export const Button: FC<IButtonProps> = ({ onClick, isActive, isDisabled, children }) => {
    return (
        <button className={`${cls.button} ${isActive ? cls.active : ""}`} onClick={onClick} disabled={isDisabled}>
            {children}
        </button>
    );
};
