import {
    GET_REPORTS_PENDING, GET_REPORTS_SUCCESS, GET_REPORTS_FAILURE
} from "@actions/types.js";

const initialState = {
    data: [],
    isLoading: true,
}

export const reportsReducer = (state = initialState, action) => {
    switch (action.type) {
        case GET_REPORTS_PENDING:
            return { ...state, isLoading: true };

        case GET_REPORTS_SUCCESS:
            return { ...state, data: action.payload, isLoading: false };

        case GET_REPORTS_FAILURE:
            return { ...state, isLoading: false };

        default:
            return state;
    }
};