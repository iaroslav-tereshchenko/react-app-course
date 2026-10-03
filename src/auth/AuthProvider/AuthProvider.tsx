import { type Dispatch, type ReactNode, type SetStateAction } from "react";
import { createContext, useState } from "react";
import { LOGIN_STORAGE } from "../../constants";

export interface IAuthContext {
    isAuth: boolean;
    setIsAuth: Dispatch<SetStateAction<boolean>>;
}

export interface IAuthProviderProps {
    children: ReactNode;
}

export const AuthContext = createContext<IAuthContext>({
    isAuth: false,
    setIsAuth: () => {},
});

export const AuthProvider = ({ children }: IAuthProviderProps) => {
    const isLogin = JSON.parse(localStorage.getItem(LOGIN_STORAGE) || "false");
    const [isAuth, setIsAuth] = useState<boolean>(isLogin);

    return <AuthContext.Provider value={{ isAuth, setIsAuth }}>{children}</AuthContext.Provider>;
};
