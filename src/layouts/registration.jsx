import {Navigate, useOutlet} from "react-router-dom";
import {RoutesEnum} from "@routes/routes.enum.js";
import {IS_REGISTRATION_ENABLED} from "@/*/paths.config.js";

export const RegistrationLayout = () => {
    const isRegistrationAllowed = IS_REGISTRATION_ENABLED;
    const outlet = useOutlet();

    if (!parseInt(isRegistrationAllowed)) {
        return <Navigate to={RoutesEnum.Login} />;
    }

    return (
        <>
            {outlet}
        </>
    )
};