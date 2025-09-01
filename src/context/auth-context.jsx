import {createContext, useContext, useMemo} from "react";
import {createSearchParams, useNavigate} from "react-router-dom";
import {useDispatch, useSelector} from "react-redux";
import {RoutesEnum} from "@routes/routes.enum.js";
import {loginAction, logoutAction} from "@actions/login.js";
import * as tablesConfig from "@slices/tablesConfigSlice.js";
import * as members from "@slices/membersSlice.js";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const navigate = useNavigate();
    const authenticated = useSelector((store) => store.login.authenticated);
    const dispatch = useDispatch()

    const login = async (data) => {
        dispatch(loginAction(data))
            .then((promise) => {
                if (typeof promise === 'object' && promise.secret) {
                    navigate({
                        pathname: RoutesEnum.SetPassword,
                        search: createSearchParams(promise).toString()
                    })
                }
                if (promise === 'success') {
                    navigate(RoutesEnum.Home);
                }
            })
    };

    const logout = () => {
        dispatch(logoutAction());
        //TODO remove it after success flow of tables
        dispatch(tablesConfig.resetState());
        dispatch(members.resetState());
        navigate(RoutesEnum.Login, { replace: true });
    };

    const value = useMemo(() => ({
        authenticated,
        login,
        logout
    }),[authenticated]);
    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
    return useContext(AuthContext);
};