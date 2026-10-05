import { useLocation, useNavigate } from "react-router-dom";
import cls from "./ForbiddenPage.module.css";
import { useAuth } from "../../hooks/useAuth";
import { useEffect } from "react";

export const ForbiddenPage = () => {
    const navigate = useNavigate();
    const { isAuth } = useAuth();
    const location = useLocation();

    const fromPage = location.state?.from || "/";

    useEffect(() => {
        isAuth && navigate(fromPage, { replace: true });
    }, [isAuth, navigate, fromPage]);

    return <h2 className={cls.title}>Page is forbidden</h2>;
};
