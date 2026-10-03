import { Button } from "../Button";
import ReactLogo from "../../assets/react.svg";
import cls from "./Header.module.css";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { LOGIN_STORAGE } from "../../constants/global.constants";
import { ThemeToggler } from "../../features/ThemeToggler";

export const Header = () => {
    const navigate = useNavigate();
    const { isAuth, setIsAuth } = useAuth();

    const authHandler = (): void => {
        localStorage.setItem(LOGIN_STORAGE, `${!isAuth}`);
        setIsAuth(!isAuth);
    };

    return (
        <header className={cls.header}>
            <p onClick={() => navigate("/")}>
                <img src={ReactLogo} alt="react logo" />
                <span>react cards</span>
            </p>

            <div className={cls.headerButtons}>
                <ThemeToggler />

                {isAuth && <Button onClick={() => navigate("/addquestion")}>add</Button>}
                <Button onClick={authHandler} isActive={!isAuth}>
                    {isAuth ? "Logout" : "Login"}
                </Button>
            </div>
        </header>
    );
};
