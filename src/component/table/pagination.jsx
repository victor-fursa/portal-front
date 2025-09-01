import { useEffect, useState } from "react";

export const Pagination = ({
                               paginator,
                               setCurrentPaginator,
                               totalCount,
                               setIsAdditional,
                               maxPagesToShowInitial,
                               nextPage,
                               prevPage,
                               goToPage,
                           }) => {
    const [visiblePageNumbers, setVisiblePageNumbers] = useState([]);
    const totalPages = totalCount && paginator.limit ? Math.ceil(totalCount / paginator.limit) : 0;

    const generatePageNumbers = () => {
        const { startPage, endPage } = calculatePagesRange(paginator.page || 1, totalPages);

        const pageNumbers = [];
        if (startPage !== 1) {
            pageNumbers.push(1);
            if (startPage !== 2) {
                pageNumbers.push('first_separator');
            }
        }
        for (let i = startPage; i <= endPage; i++) {
            pageNumbers.push(i);
        }
        if (endPage !== totalPages) {
            if (endPage !== totalPages - 1) {
                pageNumbers.push('last_separator');
            }
            pageNumbers.push(totalPages);
        }
        return pageNumbers;
    };

    const calculatePagesRange = (currentPage, totalPages) => {
        const maxPagesToShow = maxPagesToShowInitial;
        const half = Math.floor(maxPagesToShow / 2);

        let startPage = currentPage - half;
        let endPage = currentPage + half;

        if (startPage <= 0) {
            startPage = 1;
            endPage = Math.min(totalPages, maxPagesToShow);
        } else if (endPage > totalPages) {
            endPage = totalPages;
            startPage = Math.max(1, totalPages - maxPagesToShow + 1);
        }

        return { startPage, endPage };
    };


    useEffect(() => {
        setVisiblePageNumbers(generatePageNumbers());
    }, [paginator, totalCount]);

    const onNextPage = (loadMore = false) => {
        if (nextPage) nextPage();

        if(loadMore) setIsAdditional?.(true);

        setCurrentPaginator({ limit: paginator.limit, page: paginator.page + 1 });
    };

    const onPrevPage = () => {
        if (prevPage) {
            prevPage();
        }
        setCurrentPaginator({ limit: paginator.limit, page: paginator.page - 1 });
    };

    const onSelectPage = (page) => {
        if (goToPage) {
            const linkedPageNum = page - 1;
            goToPage(linkedPageNum);
        }
        setCurrentPaginator({ limit: paginator.limit, page });
    };

    return (
            <div className="pagination-card">
                {paginator.page < totalPages && (
                        <div className="show-more-section">
                    <span onClick={() => onNextPage(true)}>
                        <img src='/icons/show_more.svg' alt='show_more'/> Show more
                    </span>
                        </div>
                )}
                <div className="pagination-row">
                    <button onClick={onPrevPage} disabled={paginator.page === 1}>
                        {`<`}
                    </button>
                    <div className="numeric-buttons">
                        {visiblePageNumbers.map((page) => (
                                <button
                                        key={page}
                                        onClick={() => page !== 'first_separator' && page !== 'last_separator' && onSelectPage(page)}
                                        disabled={paginator.page === page || page === 'first_separator' || page === 'last_separator'}
                                >
                                    {page !== 'first_separator' && page !== 'last_separator' ? page : '...'}
                                </button>
                        ))}
                    </div>
                    <button onClick={onNextPage} disabled={paginator.page >= totalPages}>
                        {`>`}
                    </button>
                </div>
            </div>
    );
};
