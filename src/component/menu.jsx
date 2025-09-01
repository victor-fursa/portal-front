import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { menuAction } from "@actions/menu.js";
import { useTranslation } from "react-i18next";
import { LogoutButton } from "@/*/component/logout.jsx";
import { Link, useLocation } from "react-router-dom";
import useProjectChecker from "@helper/useProjectChecker.js";

export const MenuComponent = () => {
    const {t, i18n} = useTranslation();
    const dispatch = useDispatch();
    const isNovatumProject = useProjectChecker('novatum');
    const isPaioProject = useProjectChecker('paio');
    const isMyaupayProject = useProjectChecker('myaupay');

    const menuData = useSelector((state) => state.menu.menu)
            .filter(menu =>  !(false && menu.type === 'team'))
            .map((section) => {
                return {
                    ...section,
                    items: section.items.sort((a, b) => a.sort - b.sort),
                }
            });
    const isLoading = useSelector((state) => state.menu.isLoading);
    const location = useLocation();

    useEffect(() => {
        dispatch(menuAction());
    }, [dispatch]);

    if (isLoading) {
        return <div className="loader loader-main-color"></div>;
    }

    return (
            <div className="sidebar-menu-content scroll-container">
                {menuData.map((section, index) => (
                        <div key={index}>
                            {(section.type !== 'other' && section.items.length) ? (
                                    <div className="sidebar-menu-heading">{t(section.name_key)}</div>
                            ) : ''}
                            {section.items.map((item, itemIndex) => (
                                    <div key={itemIndex}>
                                        {item.type === 'signout' && (
                                                <LogoutButton/>
                                        )}
                                        {item.type !== 'signout' && (
                                                <Link to={item.href}
                                                      className={'sidebar-menu-item' + (location.pathname === item.href ? ' active' : '')}>
                                                    {item.icon && <img src={'/icons/' + item.icon + '.svg?1'}
                                                                       alt={item.name_key}/>}
                                                    <span className="full-menu">{t(item.name_key)}</span>
                                                </Link>
                                        )}
                                    </div>
                            ))}
                            {section.items.length ? <hr/> : ''}
                        </div>
                ))}
            </div>
    );

};
