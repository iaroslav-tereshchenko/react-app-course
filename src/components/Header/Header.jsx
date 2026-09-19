import { Button } from "../Button";
import ReactLogo from "../../assets/react.svg";
import cls from "./Header.module.css";
import { useNavigate } from "react-router-dom";

export const Header = () => {
    const navigate = useNavigate();
    return (
        <header className={cls.header}>
            <p onClick={() => navigate("/")}>
                <img src={ReactLogo} alt="react logo" />
                <span>react cards</span>
            </p>

            <div className={cls.headerButtons}>
                <Button onClick={() => navigate("/addquestion")}>add</Button>
                <Button>login</Button>
            </div>
        </header>
    );
};
