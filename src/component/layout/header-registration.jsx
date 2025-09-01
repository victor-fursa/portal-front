import {Link} from "react-router-dom";
import {RoutesEnum} from "@routes/routes.enum.js";
import Logo from "@/*/component/logo/logo.jsx";

export const HeaderRegistration = () => {
    return (
        <nav className="navbar">
            <div className="container-fluid">
                <Logo />
                <span className="nav-register">Already have an account? <Link to={RoutesEnum.Login} className='navbar-link'>Sign in</Link></span>
            </div>
        </nav>
    );
};
