import { useCallback, useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import "@styles/notification.scss";
import Icon from "@/*/component/ui/icon/icon.jsx";
import {
    fetchNotifications,
    markAllAsReadNotifications,
    markAsReadNotifications, removeNotifications
} from "@slices/notificationsSlice.js";
import moment from "moment";
import usePagination from "@/*/hooks/pagination.js";
import Loader from "@/*/component/ui/loader/Loader.jsx";
import { useNavigate } from "react-router-dom";
import { RoutesEnum } from "@routes/routes.enum.js";

const UserNotificationTypeEnum = {
    NEW_DISPUTE: 'New dispute marked in the list',
    REPORT_ALREADY_TO_DOWNLOAD: 'Report ready to download',
    WAITING_QUESTIONNAIRE: 'Need to pass questionnaire',
    REFUND_FAIL: 'Refund not successful',
    REFUND_SUCCESS: 'Refund success',
};

export const NotificationComponent = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const notifications = useSelector(state => state.notifications.notifications);
    const unreadNotificationsCount = useSelector(state => state.notifications.unread_count);
    const lastNotificationRef = useRef(null);

    const dropdownRef = useRef(null);
    const [isOpened, setIsOpened] = useState(false);

    const pageSize = 10;

    const getNotifications = useCallback(async (offset, limit) => {
        const response = await dispatch(fetchNotifications({offset, limit}));
        return response.payload;
    }, [dispatch]);

    const {loading, hasMore, nextPage, resetPagination} = usePagination({
        fetchDataFn: getNotifications,
        pageSize,
    });

    const markAllAsRead = useCallback(() => {
        dispatch(markAllAsReadNotifications());
        setIsOpened(false);
        resetPagination();
    }, []);

    const refreshNotifications = useCallback(() => {
        resetPagination();
    }, []);

    const removeNotification = useCallback((notification) => {
        dispatch(removeNotifications({user_notification_ids: [notification.id]}));
        setIsOpened(false);
        refreshNotifications();
    }, []);


    useEffect(() => {
        refreshNotifications();
        const intervalId = setInterval(refreshNotifications, 60000);

        return () => clearInterval(intervalId);
    }, [refreshNotifications]);

    useEffect(() => {
        if (!isOpened) return;

        const observer = new IntersectionObserver(
                (entries) => {
                    if (entries[0].isIntersecting && hasMore && !loading) {
                        nextPage();
                    }
                },
                { root: document.querySelector('.notification-list-wrapper'), threshold: 1.0 }
        );

        if (lastNotificationRef.current) {
            observer.observe(lastNotificationRef.current);
        }

        return () => {
            if (lastNotificationRef.current) {
                observer.unobserve(lastNotificationRef.current);
            }
        };
    }, [notifications, isOpened, hasMore, loading]);



    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpened(false);
                refreshNotifications();
            }
        };

        if (isOpened) {
            document.addEventListener("mousedown", handleClickOutside);
        } else {
            document.removeEventListener("mousedown", handleClickOutside);
        }

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isOpened]);

    const redirectToRoute = {
        NEW_DISPUTE: RoutesEnum.Disputes,
        REPORT_ALREADY_TO_DOWNLOAD: RoutesEnum.Reports,
        WAITING_QUESTIONNAIRE: RoutesEnum.Profile
    }

    const handleRouteChange = (notification) => {
        if (!notification.read) {
            dispatch(markAsReadNotifications({user_notification_ids: [notification.id]}));
            refreshNotifications();
        }

        setIsOpened(false);
        navigate(redirectToRoute[notification.type]);
    }

    return (
            <div className="notification-container" ref={dropdownRef}>
                <button className="ui-button notification-trigger-button"
                        onClick={() => setIsOpened(prevState => !prevState)}>
                    <div className="position-relative">
                        <Icon name="notification" size={36} className="notification-icon"/>
                        {unreadNotificationsCount > 0 &&
                                <span className="notification-count">{unreadNotificationsCount > 99 ? '99+' : unreadNotificationsCount}</span>
                        }
                    </div>
                </button>
                {isOpened && (
                        <div className="notification-list-wrapper">
                            <div className="notification-list">
                                {notifications?.length ? notifications.map((notification, index) => (
                                                <div key={notification.id + index}
                                                     onClick={() => handleRouteChange(notification)}
                                                     ref={index === notifications.length - 1 ? lastNotificationRef : null}
                                                     data-id={notification.id}
                                                     data-index={index + 1}
                                                     className={`notification-item cursor-pointer ${notification.read ? 'read' : 'new'}`}>
                                                    <h4 className="title">{UserNotificationTypeEnum[notification.type]}</h4>
                                                    <p className="message">{notification.message}</p>
                                                    <span className="date">{moment.unix(notification.created_at).format('DD/MM/YYYY')}</span>
                                                    <a className="delete-notification-icon"
                                                       onClick={(e) => {
                                                           e.stopPropagation(); removeNotification(notification)}
                                                       }>
                                                        <Icon className="primary-icon-stroke" size={18} name="delete"/>
                                                    </a>
                                                </div>
                                        )) :
                                        <div className="empty-view">
                                            <div className="title">You’re all caught up!</div>
                                            <div className="message">No new notifications at the moment.</div>
                                        </div>
                                }
                                {loading && <Loader message={'Notifications loading...'}/>}
                            </div>
                            {unreadNotificationsCount > 0 &&
                                    <div className="mark-all-as-read-block">
                                        <a onClick={() => markAllAsRead()} className="link cursor-pointer">
                                            Mark all as read
                                        </a>
                                    </div>
                            }
                        </div>
                )}
            </div>
    );
};
