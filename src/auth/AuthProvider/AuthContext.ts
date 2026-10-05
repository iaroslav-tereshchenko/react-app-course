import { createContext } from "react";
import type { IAuthContext } from "../../types/global.types";

export const AuthContext = createContext<IAuthContext>({
    isAuth: false,
    setIsAuth: () => {},
});
