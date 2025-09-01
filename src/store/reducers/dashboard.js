import {
    GET_DASHBOARD_PENDING,
    GET_DASHBOARD_SUCCESS,
    GET_DASHBOARD_FAILURE,
    GET_MERCHANTS_FAILURE,
    LOGIN_USER_SUCCESS
} from "@actions/types.js";

const initialState = {
    data: {
        statistic: [],
        byBank: [],
        byCountry: [],
        graph: [],
        previousPeriod: []
    },
    isLoading: false,
}

export const dashboardReducer = (state = initialState, action) => {
    switch (action.type) {
        case GET_DASHBOARD_PENDING:
            return { ...state, isLoading: true };

        case LOGIN_USER_SUCCESS:
            return { data: {
                    statistic: [],
                    byBank: [],
                    byCountry: [],
                    graph: [],
                    previousPeriod: []
                }, isLoading: true };

        case GET_DASHBOARD_SUCCESS:
            return { ...state, data: action.payload, isLoading: false };

        case GET_DASHBOARD_FAILURE:
            return { ...state, isLoading: false };

        case GET_MERCHANTS_FAILURE:
            return { ...state, isLoading: false };

        default:
            return state;
    }
};