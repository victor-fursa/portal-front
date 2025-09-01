import {Link, Navigate, useOutlet} from "react-router-dom";
import {useAuth} from "@context/auth-context.jsx";
import {RoutesEnum} from "@routes/routes.enum.js";
import {useEffect} from "react";
import bootstrapHref from "bootstrap/dist/css/bootstrap.min.css?url";

export const Layout = () => {
    const { authenticated } = useAuth();
    const outlet = useOutlet();

    if (authenticated) {
        return <Navigate to={RoutesEnum.Home} />;
    }

    useEffect(() => {
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = bootstrapHref;
        link.dataset.source = "bootstrap-protected";
        let firstLink = document.head.querySelector('link[rel="stylesheet"]');
        if (firstLink) {
            document.head.insertBefore(link, firstLink);
        } else {
            firstLink = document.head.querySelector('style');
            if (firstLink) {
                document.head.insertBefore(link, firstLink);
            } else {
                document.head.appendChild(link);
            }
        }

        return () => {
            const el = document.head.querySelector('link[data-source="bootstrap-protected"]');
            if (el) el.remove();
        };
    }, []);

    return (
        <>
            {outlet}
        </>
    )
};