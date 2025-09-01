import {motion} from "framer-motion";
import {useCallback, useEffect, useRef} from "react";
import {useTheme} from "@pages/documentation/contexts/theme-provider.jsx";
import {ThemeEnum} from "@pages/documentation/constants/common";

const stripTagsButKeepText = (htmlString) => {
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = htmlString;

    return tempDiv.textContent || tempDiv.innerText || '';
}

const highlightDescription = ({searchValue, description}) => {
    const replacement = `<mark class="bg-text-search-highlight rounded-[2px] inline-block">${searchValue}</mark>`;
    return stripTagsButKeepText(description).replaceAll(new RegExp(searchValue.trim(), "gi"), replacement)
};

export const SearchContentItem = ({id, title, description, searchValue, onItemClick, itemIdToFocus, clearItemIdToFocus}) => {
    const navItemRef = useRef(null);
    const { theme } = useTheme();

    useEffect(() => {
        if(itemIdToFocus === id){
            navItemRef.current.scrollIntoView({behavior: "smooth"});
        }
    }, [itemIdToFocus, id, navItemRef]);

    return (
        <li ref={navItemRef} className='py-3 border-b border-b-border-light dark:border-b-border-dark'>
            <motion.div
                onAnimationComplete={clearItemIdToFocus}
                key={id}
                animate={itemIdToFocus === id ? {
                    background: theme === ThemeEnum.Dark ? ['rgba(96, 95, 255, 0.23)', '#071529'] : ['rgba(96, 95, 255, 0.23)', '#ffffff'],
                    transition: {
                        ease: "easeOut",
                        duration: 1,
                        repeatType: "reverse",
                    },
                } : null}
                className={`flex flex-col gap-2 p-2 rounded-[4px]`}
            >
                <h2
                    className='cursor-pointer text-text-search-result-title text-[14px] not-italic font-medium leading-[140%]'
                    onClick={() => onItemClick(id)}
                >
                    {title}
                </h2>
                {description && <p
                    className='text-text-primary text-text-primary-dark text-[14px] not-italic font-light leading-[140%]'
                    dangerouslySetInnerHTML={{
                        __html: highlightDescription({
                            searchValue,
                            description: description
                        })
                    }}
                />}
            </motion.div>
        </li>
    );
}