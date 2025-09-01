import ImageWithTheme from "@pages/documentation/components/image-with-theme";
import {useContext, useState} from "react";
import {ModalContext} from "@pages/documentation/contexts/modal/modal-context";
import {ModalEnum} from "@pages/documentation/contexts/modal/modal-options";

export const FalseSearchInput = () => {
    const {onOpenModal} = useContext(ModalContext);

    return (
        <label onClick={() => onOpenModal(ModalEnum.Search)} className="rounded-[8px] border-[1px] border-border-light dark:border-input-border-dark bg-input-bg w-[348px] px-[13px] py-[8px] flex items-center gap-[10px]">
            <ImageWithTheme
                width={20}
                height={20}
                lightSrc='/assets/documentation/search-alt.svg'
                darkSrc='/assets/documentation/search-alt-dark.svg'
                lightClass='w-5 min-w-5 h-5'
                darkClass='w-5 min-w-5 h-5'
                alt='search-alt'
            />
            <input
                placeholder='Search'
                type="text"
                className='text-[16px] not-italic font-normal leading-[26px] tracking-[-0.16px] text-text-primary dark:text-text-primary-dark placeholder-text-text-primary dark:placeholder-text-text-primary-dark'
            />
        </label>
    )
};
