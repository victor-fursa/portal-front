import ImageWithTheme from "@pages/documentation/components/image-with-theme";
import {useContext, useRef} from "react";
import {ModalContext} from "@pages/documentation/contexts/modal/modal-context";
import {ModalEnum} from "@pages/documentation/contexts/modal/modal-options";
import {removeLocalStorageValue, setLocalStorageValue} from "@pages/documentation/helpers/local-storage";
import {LocalStorageKeysEnum} from "@pages/documentation/constants/storage";

export const SearchInput = ({searchValue, setSearchValue}) => {
    const {onOpenModal} = useContext(ModalContext);
    const inputRef = useRef(null);

    const onInputChange = (e) => {
        setSearchValue(e.target.value);
        setLocalStorageValue(LocalStorageKeysEnum.SearchValue, {value: e.target.value})
    };

    const onResetSearchInput = () => {
        setSearchValue('');
        inputRef.current.value = "";
        removeLocalStorageValue(LocalStorageKeysEnum.SearchValue)
    }

    return (
        <label onClick={() => onOpenModal(ModalEnum.Search)}
               className=" w-[70%] max-w-w-[754px] rounded-[8px] border-[1px] border-border-light dark:border-input-border-dark bg-input-bg px-[13px] py-[8px] flex items-center gap-[10px]">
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
                ref={inputRef}
                autoFocus
                placeholder='Search'
                defaultValue={searchValue}
                type="text"
                className='w-full text-[16px] not-italic font-normal leading-[26px] tracking-[-0.16px] text-text-primary dark:text-text-primary-dark placeholder-text-text-primary dark:placeholder-text-text-primary-dark'
                onChange={onInputChange}
            />
            <button className='outline-none border-none cursor-pointer' onClick={onResetSearchInput}>
                <ImageWithTheme
                    width={24}
                    height={24}
                    lightSrc='/assets/documentation/xmark.svg'
                    darkSrc='/assets/documentation/xmark-dark.svg'
                    lightClass='size-6 min-w-5'
                    darkClass='size-6 min-w-5'
                    alt='close-btn'
                />
            </button>
        </label>
    )
};
