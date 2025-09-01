"use client"

import {useEffect, useState} from "react";
import {SuccessNotification} from "@pages/documentation/components/notification/success-notification";
import {FailureNotification} from "@pages/documentation/components/notification/failure-notification";
import {NotificationType} from "@pages/documentation/components/notification/notification-options";
import {InfoNotificationContext} from "@pages/documentation/contexts/info-notification/info-notification-context";

export default function InfoNotificationProvider({children}){
    const [notificationType, setNotificationType] = useState(null);
    const [isNotificationVisible, setNotificationVisible] = useState(false);
    const [props, setProps] = useState({});

    useEffect(() => {
        let timeoutId;

        if (isNotificationVisible) {
            timeoutId = setTimeout(() => {
                setNotificationType(null);
                setNotificationVisible(false);
                setProps({});
            }, 3000);
        }
        return () => void clearTimeout(timeoutId);
    }, [isNotificationVisible]);

    const onShowNotification = (newNotificationType, newProps) => {
        setNotificationType(newNotificationType);
        setProps({...props, ...newProps})
        setNotificationVisible(true);
    }

    return (
        <InfoNotificationContext.Provider value={{onShowNotification, props}}>
            {children}
            {notificationType === NotificationType.Success && (
                <SuccessNotification />
            )}
            {notificationType === NotificationType.SuccessBlue && (
                <SuccessNotification containerClass='bg-blue' textClass='text-white'/>
            )}
            {notificationType === NotificationType.Error && (
                <FailureNotification />
            )}
        </InfoNotificationContext.Provider>
    )
}