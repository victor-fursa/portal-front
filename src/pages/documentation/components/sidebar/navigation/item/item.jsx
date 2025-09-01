import ImageWithTheme from "@pages/documentation/components/image-with-theme";
import {useEffect, useRef} from "react";

export const NavigationItem = ({activeOptionId, id, title, options, setActiveOptionId}) => {
    const navItemRef = useRef(null);

    useEffect(() => {
        if(activeOptionId === id){
            navItemRef.current.scrollIntoView({behavior: "smooth"});
        }
    }, [activeOptionId, id, navItemRef]);

    return (
        <li key={id} className='flex flex-col [scroll-margin-top:24px]' id={`nav-item-${id}`} ref={navItemRef}>
            <div
                onClick={() => setActiveOptionId(id)}
                className={`cursor-pointer transition-all rounded-[4px] p-[10px_6px] text-[14px] flex items-center gap-2 hover:bg-sidebar-child-item-bg hover:dark:bg-border-dark ${activeOptionId === id || options?.some(({id: optionId}) => optionId === activeOptionId) ? 'bg-sidebar-parent-item-bg dark:sidebar-parent-item-bg-dark text-sidebar-active-item-text dark:text-sidebar-active-item-text-dark font-medium active-item ' : 'text-sidebar-item-text font-normal dark:text-sidebar-active-item-text-dark'}`}
            >
                <ImageWithTheme
                    width={10}
                    height={10}
                    lightSrc='/assets/documentation/arrow-right-black.svg'
                    darkSrc='/assets/documentation/arrow-right-white.svg'
                    lightClass={`w-[10px] min-w-[10px] h-[10px] ${activeOptionId === id || options?.some(({id: optionId}) => optionId === activeOptionId) ? 'rotate-90' : ''}`}
                    darkClass={`w-[10px] min-w-[10px] h-[10px] ${activeOptionId === id || options?.some(({id: optionId}) => optionId === activeOptionId) ? 'rotate-90' : ''}`}
                    alt='arrow'
                />
                {title}
            </div>
            {options && (
                <ul className={`flex flex-col gap-2 pl-4 pt-2 overflow-hidden transition-all duration-300 ease-in-out ${activeOptionId === id || options?.some(({id: optionId}) => optionId === activeOptionId) ? ' max-h-max' : ' max-h-0'}`}>
                    {options.map(({id: optionId, subTitle: optionTitle}) => (
                        <li key={optionId} className='flex flex-col gap-2 '>
                            <div
                                onClick={() => setActiveOptionId(optionId)}
                                className={`cursor-pointer transition-all text-sidebar-item-text text-[14px] rounded-[4px] p-[10px_6px] flex items-center gap-2 dark:text-sidebar-active-item-text-dark hover:bg-sidebar-child-item-bg hover:dark:bg-border-dark ${activeOptionId === optionId ? 'bg-sidebar-parent-item-bg dark:sidebar-parent-item-bg-dark text-sidebar-active-item-text dark:text-sidebar-active-item-text-dark font-medium active-item ' : ''}`}
                            >
                                <ImageWithTheme
                                    width={10}
                                    height={10}
                                    lightSrc='/assets/documentation/arrow-right-black.svg'
                                    darkSrc='/assets/documentation/arrow-right-white.svg'
                                    lightClass={`transition-all w-[10px] min-w-[10px] h-[10px] ${activeOptionId === optionId ? 'invisible' : ''}`}
                                    darkClass={`transition-all w-[10px] min-w-[10px] h-[10px] ${activeOptionId === optionId ? 'invisible' : ''}`}
                                    alt='arrow'
                                />
                                {optionTitle}
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </li>
    )
};
