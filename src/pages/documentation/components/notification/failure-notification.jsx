import {useContext} from "react";
import {motion} from 'framer-motion'
import {Image} from "react-bootstrap";
import {InfoNotificationContext} from "@pages/documentation/contexts/info-notification/info-notification-context";

export const FailureNotification = () => {
    const { props } = useContext(InfoNotificationContext);

    return (
        <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            className={`fixed z-[999] top-[84px] left-1/2 -translate-x-1/2 w-max max-w-[calc(100vw_-_40px)] transition-opacity rounded-[38px] bg-pink [box-shadow:0px_4px_4px_0px_rgba(0,_0,_0,_0.03)] pl-[16px] pr-[24px] py-[12px] flex items-center gap-[13px] pointer-events-none`}>
            <Image src='/assets/documentation/triangle-exclamation.svg' alt='triangle-exclamation' width={24} height={24} className='size-6 min-w-6'/>
            <span className='text-white text-[14px] not-italic font-medium leading-[120%] tracking-[-0.14px]'>
                {props.text}
            </span>
        </motion.div>
    )
}