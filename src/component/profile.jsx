import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {profileAction} from "@actions/profile.js";
import {RoutesEnum} from "@routes/routes.enum.js";
import {Link} from "react-router-dom";
import Icon from "@/*/component/ui/icon/icon.jsx";

export const ProfileComponent = () => {
    const dispatch = useDispatch();
    const profileData = useSelector((state) => state.profile.profile);
    const isLoading = useSelector((state) => state.profile.isLoading);

    useEffect(() => {
        dispatch(profileAction());
    }, [dispatch]);

    if (isLoading) {
        return <div className="loader loader-main-color display-lg"></div>;
    }

    return (profileData &&
        <Link to={RoutesEnum.Profile} className="profile-link">
            <div className="display-lg  profile-container">
                <div className="userpic">
                    <Icon name="profile" size={40} className="profile-icon"/>
                </div>
                <div className="display-lg full-menu">
                    <div className='profile-email'>{ profileData.email }</div>
                    <div className='profile-name'>{ profileData.name }</div>
                </div>
            </div>
        </Link>
    );
};
