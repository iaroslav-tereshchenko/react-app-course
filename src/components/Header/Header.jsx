import { Button } from "../Button";
import ReactLogo from "../../assets/react.svg";
import cls from "./Header.module.css";

export const Header = () => {
    return (
        <header className={cls.header}>
            <p>
                <img src={ReactLogo} alt="react logo" />
                <span>react cards</span>
            </p>

            <div className={cls.headerButtons}>
                <Button>add</Button>
                <Button>login</Button>
            </div>
        </header>
    );
};
