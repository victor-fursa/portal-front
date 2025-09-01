const getCountOfSubstringMatch = ({searchValue, documentationItem}) => {
    return (JSON.stringify(documentationItem).match(new RegExp(searchValue.trim(), "gi")) ?? []).length;
};

export const SearchSidebar = ({searchValue, searchResults, onSidebarItemClick}) => (
    <div className="border-r border-r-border-light dark:border-r-border-dark relative w-[417px]">
        <div className="p-[0_40px_0_48px] h-full">
            <nav className="py-6 h-full overflow-y-auto">
                <h2 className='p-[12px_6px] text-black dark:text-white text-[16px] not-italic font-medium leading-[normal]'>
                    {searchValue && searchResults?.length === 0 ? (
                        <div className='flex items-center gap-2.5 w-full justify-between'>
                            Results
                            <span
                                className='rounded-[8px] p-[2px_8px] bg-black dark:bg-white text-white dark:text-black text-[14px] not-italic font-medium leading-[normal]'
                            >
                                0
                            </span>
                        </div>
                    ) : (
                        <>Filter results</>
                    )}
                </h2>
                <ul className='flex flex-col gap-2'>
                    {searchResults?.map((documentationItem) => (
                        <li
                            key={documentationItem.id}
                            className='cursor-pointer rounded-[4px] transition-all hover:bg-sidebar-child-item-bg hover:dark:bg-border-dark p-[10px_6px] flex items-center gap-2.5 w-full justify-between'
                            onClick={() => onSidebarItemClick(documentationItem.id)}
                        >
                            <span
                                className='rounded-[8px] p-[2px_8px] text-sidebar-active-item-text dark:text-sidebar-active-item-text-dark text-[14px] not-italic font-normal leading-[normal]'>
                                {documentationItem.title}
                            </span>
                            <span
                                className='rounded-[8px] p-[2px_8px] bg-black dark:bg-white text-white dark:text-black text-[14px] not-italic font-medium leading-[normal]'
                            >
                                {getCountOfSubstringMatch({searchValue, documentationItem})}
                            </span>
                        </li>
                    ))}
                </ul>
            </nav>
        </div>
    </div>
);
