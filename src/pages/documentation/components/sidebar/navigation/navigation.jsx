// import {documentation} from "@pages/documentation/data/documentation";
import {motion} from "framer-motion";
import {NavigationItem} from "@pages/documentation/components/sidebar/navigation/item/item";
import {isExist} from "@pages/documentation/helpers/common";
import {Link} from "react-router-dom";
import {useDocumentation} from "@pages/documentation/helpers/use-documentation.js";
import Loader from "@/*/component/ui/loader/Loader.jsx";

export const Navigation = ({isOpen, activeOptionId, setActiveOptionId}) => {
    const { documentation, loading, error } = useDocumentation();

    return (
        <motion.div
            className="p-[0_40px_0_48px] h-full"
            initial={{opacity: isOpen ? 1 : 0}}
            animate={isOpen ? "visible" : "hidden"}
            variants={{
                visible: {
                    opacity: 1,
                    transition: {
                        delay: 0.2,
                        duration: 0.2,
                        ease: "easeIn",
                    }
                },
                hidden: {
                    opacity: 0,
                    transition: {
                        ease: "easeIn",
                        duration: 0.05,
                    }
                }
            }}
        >
            <nav className="py-6 h-full overflow-y-auto">
                <ul className='flex flex-col gap-2 p-0'>
                    <li className='flex flex-col [scroll-margin-top:24px]'>
                        <Link
                            to={'/documentation'}
                            className={`cursor-pointer transition-all rounded-[4px] p-[10px_6px] text-[14px] flex items-center gap-2 hover:bg-sidebar-child-item-bg hover:dark:bg-border-dark ${!isExist(activeOptionId) ? 'dark:!sidebar-parent-item-bg-dark !text-sidebar-active-item-text dark:!text-sidebar-active-item-text-dark !font-medium active-item' : '!text-sidebar-item-text font-normal dark:!text-sidebar-active-item-text-dark'}`}
                        >
                            Home
                        </Link>
                    </li>
                    {loading ? <Loader/> : ''}
                    {!loading && !error && documentation.map((documentationItem) => (
                        <NavigationItem
                            key={`navigation-item-${documentationItem.id}`}
                            activeOptionId={activeOptionId}
                            setActiveOptionId={setActiveOptionId}
                            {...documentationItem}
                        />
                    ))}
                </ul>
            </nav>
        </motion.div>
    )
}