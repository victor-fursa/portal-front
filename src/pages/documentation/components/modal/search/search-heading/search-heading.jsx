import {SearchInput} from "@pages/documentation/components/modal/search/search-heading/search-input";
import {CloseSearchModalBtn} from "@pages/documentation/components/modal/search/search-heading/close-btn";

export const SearchHeading = ({searchValue, setSearchValue}) => (
    <div className="h-[74px] w-full border-b border-b-border-light dark:border-b-border-dark">
        <div className="w-full max-w-[calc(100%_-_96px)] mx-auto flex items-center justify-end gap-6 py-4">
            <SearchInput searchValue={searchValue} setSearchValue={setSearchValue}/>
            <CloseSearchModalBtn/>
        </div>
    </div>
)