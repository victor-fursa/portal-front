import {useCallback, useMemo} from "react";
import {useLocation, useNavigate, useParams, useSearchParams} from "react-router-dom";

/**
 * Returns route params and a plain object of current search params.
 */
export const useCurrentNavigation = () => {
    const params = useParams();
    const [searchParams] = useSearchParams();

    const searchParamsObj = useMemo(() => {
        return Object.fromEntries(searchParams.entries());
    }, [searchParams]);

    return { params, searchParams: searchParamsObj };
};

/**
 * Returns a function (key, value) => navigate(newUrl) that
 * merges the given key/value into the current query string.
 */
export const useRouterNavigate = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [searchParams] = useSearchParams();

    const createQueryString = useCallback(
        (name, value) => {
            const params = new URLSearchParams(searchParams);
            if (value === undefined || value === null || value === "") {
                params.delete(name);
            } else {
                params.set(name, String(value));
            }
            return params.toString();
        },
        [searchParams]
    );

    return (key, value, opts = {}) => {
        const qs = createQueryString(key, value);
        const url = qs ? `${location.pathname}?${qs}` : location.pathname;
        navigate(url, { replace: false, ...opts });
    };
};
