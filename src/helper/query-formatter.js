import { isArray } from "chart.js/helpers";

export const createQueryString = (params) => {
    Object.keys(params).forEach(key => {
        if (
                params[key] === null
                || params[key] === ''
                || (isArray(params[key]) && params[key].length === 0)
        ) {
            delete params[key];
        }
    });
    return new URLSearchParams(params).toString();
};
