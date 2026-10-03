import { useContext } from "react";
import { AuthContext, type IAuthContext } from "../auth/AuthProvider";

export const useAuth = (): IAuthContext => {
    return useContext(AuthContext);
};
