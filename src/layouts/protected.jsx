import {Navigate, useOutlet} from "react-router-dom";
import {useAuth} from "@context/auth-context.jsx";
import {RoutesEnum} from "@routes/routes.enum.js";
import {MenuComponent} from "../component/menu.jsx";
import {useDispatch, useSelector} from "react-redux";
import {useEffect, useState, useRef} from "react";
import {configAction} from "@actions/config.js";
import {ProfileComponent} from "@/*/component/profile.jsx";
import { useLocation } from 'react-router-dom';
import { toggleSidebar, closeSidebar } from "@actions/actions.js";
import {NotificationComponent} from "@/*/component/notification/notification.jsx";
import Logo from "@/*/component/logo/logo.jsx";
import SupportChat from "@/*/component/support-chat/support-chat.jsx";
import ToastNotification from "@/*/component/ui/toast-notification/toast-notification.jsx";
import bootstrapHref from "bootstrap/dist/css/bootstrap.min.css?url";

export const ProtectedLayout = () => {
    const { authenticated } = useAuth();
    const outlet = useOutlet();
    const dispatch = useDispatch();
    const location = useLocation();
    const isOpen = useSelector((state) => state.menu.toggleSidebar);
    const windowSize = useRef([window.innerWidth, window.innerHeight]);

    const componentToggleSidebar = () => {
        dispatch(toggleSidebar());
    };
    const componentCloseSidebar = () => {
        dispatch(closeSidebar());
    };
    useEffect(() => {
        if (windowSize.current[0] && windowSize.current[0] <= 576) {
            componentCloseSidebar();
        }
    }, [location]);

    useEffect(() => {
        dispatch(configAction());
    }, [dispatch]);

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

    if (!authenticated) {
        return <Navigate to={RoutesEnum.Login} />;
    }

    return (
        <>
            <div className={`d-flex ${isOpen ? 'toggled' : ''}`} id="wrapper">
                <div className="border-right" id="sidebar-wrapper">
                    <ProfileComponent />
                    <hr className="display-lg"/>
                    <MenuComponent />
                    <button className="btn-toggle display-lg" onClick={componentToggleSidebar}>
                        <img src='/icons/chevron.svg' alt='filter'/>
                    </button>
                </div>
                <div id="page-content-wrapper" className={` ${isOpen ? '' : 'not-toggled-sidebar'}`}>
                    <nav className="navbar display-sm">
                        <div className="container-fluid">
                            <img onClick={componentToggleSidebar} className="nav-burger" src='/icons/burger.svg' alt='filter'/>
                            <Logo />
                        </div>
                    </nav>
                    {/* Add your main content here */}
                    <NotificationComponent />

                    <div className="container-fluid">
                        {outlet}
                        {/* Your other content */}
                    </div>
                    {/*<SupportChat />*/}
                    <ToastNotification />
                </div>
            </div>
        </>
    )
};