import { createContext, useState } from "react";
import { LOGIN_STORAGE } from "../../constants";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const isLogin = JSON.parse(localStorage.getItem(LOGIN_STORAGE)) || false;
    const [isAuth, setIsAuth] = useState(isLogin);

    return <AuthContext.Provider value={{ isAuth, setIsAuth }}>{children}</AuthContext.Provider>;
};
