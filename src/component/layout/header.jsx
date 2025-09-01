import {Link} from "react-router-dom";
import {RoutesEnum} from "@routes/routes.enum.js";
import {IS_REGISTRATION_ENABLED} from "@/*/paths.config.js";
import Logo from "@/*/component/logo/logo.jsx";

export const Header = () => {

    return (
        <nav className="navbar">
            <div className="container-fluid">
                <Logo />

                {IS_REGISTRATION_ENABLED == 1 ? <span className="nav-register">If you do not have an account - go through the <Link to={RoutesEnum.StartRegistration} className='navbar-link'>Registration</Link></span> : ''}
            </div>
        </nav>
    );
};
