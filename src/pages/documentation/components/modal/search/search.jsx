import {useCallback, useContext, useEffect, useState} from "react";
// import {documentation} from "@pages/documentation/data/documentation";
import {NavigationContext} from "@pages/documentation/contexts/navigation/navigation-context";
import {ModalContext} from "@pages/documentation/contexts/modal/modal-context";
import {SearchContent} from "@pages/documentation/components/modal/search/search-content/search-content";
import {SearchSidebar} from "@pages/documentation/components/modal/search/search-sidebar/search-sidebar";
import {SearchHeading} from "@pages/documentation/components/modal/search/search-heading/search-heading";
import {LocalStorageKeysEnum} from "@pages/documentation/constants/storage";
import {getLocalStorageValue} from "@pages/documentation/helpers/local-storage";
import {useDocumentation} from "@pages/documentation/helpers/use-documentation.js";

export const SearchModal = () => {
    const {setActiveOptionId} = useContext(NavigationContext);
    const {onCloseModal} = useContext(ModalContext);
    const [searchValue, setSearchValue] = useState('');
    const [searchResults, setSearchResults] = useState(null);
    const [itemIdToFocus, setItemIdToFocus] = useState(null);
    const { documentation, loading, error } = useDocumentation();

    useEffect(() => {
        const valueFromStorage = getLocalStorageValue(LocalStorageKeysEnum.SearchValue);

        if(valueFromStorage?.value){
            setSearchValue(valueFromStorage.value)
        }
    }, [])

    useEffect(() => {
        if(searchValue){
            const regexp = new RegExp(searchValue.trim(), "gi");
            const result = documentation.filter((documentationItem, index) => {
                return (JSON.stringify(documentationItem).match(regexp) ?? []).length > 0;
            });

            setSearchResults(result);
        } else {
            setSearchResults(null);
        }
    }, [searchValue, setSearchResults]);

    const onItemClick = useCallback((id) => {
        setActiveOptionId(id);
        onCloseModal();
    }, [setActiveOptionId, onCloseModal]);

    const onSidebarItemClick = useCallback((id) => {
        setItemIdToFocus(id);
    }, [setActiveOptionId]);

    const clearItemIdToFocus = useCallback(() => {
        setItemIdToFocus(null)
    }, [setItemIdToFocus]);

    return (
        <div className='size-full fixed z-[2] top-0 left-0 bg-white dark:bg-bg-dark'>
            <SearchHeading searchValue={searchValue} setSearchValue={setSearchValue}/>
            <div className="flex h-[calc(100%_-_74px)]">
                <SearchSidebar searchResults={searchResults} searchValue={searchValue} onSidebarItemClick={onSidebarItemClick}/>
                <SearchContent searchValue={searchValue} searchResults={searchResults} onItemClick={onItemClick} itemIdToFocus={itemIdToFocus} clearItemIdToFocus={clearItemIdToFocus}/>
            </div>
        </div>
    )
};
