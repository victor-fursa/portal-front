import {useOutlet} from "react-router-dom";
import {AuthProvider} from "@context/auth-context.jsx";

export const AuthLayout = () => {
    const outlet = useOutlet();

    return (
        <AuthProvider>{outlet}</AuthProvider>
    );
};