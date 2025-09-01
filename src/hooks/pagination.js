import { useState, useCallback } from 'react';

const usePagination = ({ fetchDataFn, pageSize = 10 }) => {
    const [currentPage, setCurrentPage] = useState(0);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [hasMore, setHasMore] = useState(true);
    const [totalCount, setTotalCount] = useState(null);

    const loadPage = useCallback(async (page) => {
        if (loading || !hasMore) return;

        setLoading(true);
        setError(null);

        try {
            const offset = page * pageSize;
            const result = await fetchDataFn(offset, pageSize);

            if (result?.total_count) {
                setTotalCount(result.total_count);
                const isLastPage =
                        result.list?.length < pageSize ||
                        (offset + result.list?.length) >= result.total_count;

                setHasMore(!isLastPage);
            }

            return result;
        } catch (err) {
            setError(err.message || 'An error occurred while loading data.');
            setHasMore(false);
        } finally {
            setLoading(false);
        }
    }, [fetchDataFn, pageSize, loading, hasMore]);

    const fetchData = useCallback(async () => {
        await loadPage(currentPage);
    }, [currentPage, loadPage]);

    const nextPage = async () => {
        if (!hasMore || loading) return;
        const next = currentPage + 1;
        const result = await loadPage(next);
        if (result) setCurrentPage(next);
    };

    const prevPage = async () => {
        if (currentPage === 0 || loading) return;
        const prev = currentPage - 1;
        const result = await loadPage(prev);
        if (result) setCurrentPage(prev);
    };

    const goToPage = async (page) => {
        if (page < 0 || loading) return;
        const result = await loadPage(page);
        if (result) setCurrentPage(page);
    };

    const resetPagination = async () => {
        setCurrentPage(0);
        setHasMore(true);
        setError(null);
        setTotalCount(null);
        await loadPage(0);
    };

    return {
        currentPage,
        loading,
        error,
        hasMore,
        totalCount,
        fetchData,
        nextPage,
        prevPage,
        goToPage,
        resetPagination,
    };
};

export default usePagination;
