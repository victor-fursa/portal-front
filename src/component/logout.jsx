import {useAuth} from "@context/auth-context.jsx";

export const LogoutButton = () => {
    const { logout } = useAuth();

    const handleLogout = () => {
        logout();
    };

    return (
        <div className="sidebar-menu-item" onClick={handleLogout}>
            <img src='/icons/menu_sign_out_icon.svg' alt="logout" />
            <span className="full-menu">
                Logout
            </span>
        </div>
    );
};
