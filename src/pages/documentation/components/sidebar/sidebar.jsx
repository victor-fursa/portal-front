import {useCallback, useContext, useState} from "react";
import ImageWithTheme from "@pages/documentation/components/image-with-theme";
import {LocalStorageKeysEnum} from "@pages/documentation/constants/storage";
import {getLocalStorageValue, setLocalStorageValue} from "@pages/documentation/helpers/local-storage";
import {NavigationContext} from "@pages/documentation/contexts/navigation/navigation-context";
import {AnimatePresence, motion, useCycle} from "framer-motion";
import {Navigation} from "@pages/documentation/components/sidebar/navigation/navigation";

const Sidebar = () => {
    const sidebarStateFromStorage = getLocalStorageValue(LocalStorageKeysEnum.IsSidebarOpened);
    const [isOpen, setIsOpen] = useState(sidebarStateFromStorage === null ? true : sidebarStateFromStorage);
    const {activeOptionId, setActiveOptionId} = useContext(NavigationContext);

    const onSidebarToggle = useCallback(() => {
        setIsOpen(!isOpen);
        setLocalStorageValue(LocalStorageKeysEnum.IsSidebarOpened, JSON.stringify(!isOpen))
    }, [setIsOpen, isOpen]);

    return (
        <AnimatePresence>
            <motion.aside
                className={`border-r border-r-border-light dark:border-r-border-dark relative`}
                initial={{width: sidebarStateFromStorage ? 417 : 0}}
                animate={isOpen ? "open" : "closed"}
                variants={{
                    open: {
                        width: 417,
                        transition: {
                            duration: 0.2,
                            ease: "easeIn",
                        }
                    },
                    closed: {
                        width: 0,
                        transition: {
                            ease: "easeIn",
                            duration: 0.2,
                        }
                    }
                }}
                exit={{
                    width: 0,
                    transition: {delay: 0.2, duration: 0.3}
                }}
            >
                <button
                    className='z-[1] cursor-pointer p-[10px_5px] w-[25px] h-9 absolute top-1/2 right-[-25px] translate-y-[-50%] rounded-tl-none rounded-br-[4px] rounded-tr-[4px] rounded-bl-none bg-sidebar-toggler-bg dark:sidebar-toggler-bg-dark dark:border-t dark:border-b dark:border-r dark:border-t-sidebar-toggler-border-dark dark:border-b-sidebar-toggler-border-dark dark:border-r-sidebar-toggler-border-dark'
                    onClick={onSidebarToggle}
                >
                    <ImageWithTheme
                        width={15}
                        height={15}
                        lightSrc='/assets/documentation/toggle-sidebar.svg'
                        darkSrc='/assets/documentation/toggle-sidebar-dark.svg'
                        lightClass={`w-[15px] min-w-[15px] h-[15px] ${isOpen ? '' : 'rotate-180'}`}
                        darkClass={`w-[15px] min-w-[15px] h-[15px] ${isOpen ? '' : 'rotate-180'}`}
                        alt='sidebar-switcher'
                    />
                </button>
                <Navigation isOpen={isOpen} activeOptionId={activeOptionId} setActiveOptionId={setActiveOptionId}/>
            </motion.aside>
        </AnimatePresence>
    );
};

export default Sidebar;
