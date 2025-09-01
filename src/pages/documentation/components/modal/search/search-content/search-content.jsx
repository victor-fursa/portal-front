import {EmptySearchResult} from "@pages/documentation/components/modal/search/search-content/empty-search-result";
import {SearchContentItem} from "@pages/documentation/components/modal/search/search-content/search-content-item";

export const SearchContent = ({searchValue, searchResults, onItemClick, itemIdToFocus, clearItemIdToFocus}) =>  (
    <div className="flex flex-[1] w-full px-12">
        {searchResults?.length > 0 ? (
            <ul className='flex flex-col w-full py-9 overflow-y-scroll'>
                {searchResults.map((item) => (
                    <SearchContentItem key={item.id} onItemClick={onItemClick} searchValue={searchValue} itemIdToFocus={itemIdToFocus} clearItemIdToFocus={clearItemIdToFocus} {...item} />
                ))}
            </ul>
        ) : searchResults?.length === 0 ? (
            <EmptySearchResult/>
        ) : null}
    </div>
);