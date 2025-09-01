import {
    GET_REPORTS_SCHEDULED_PENDING, GET_REPORTS_SCHEDULED_SUCCESS, GET_REPORTS_SCHEDULED_FAILURE
} from "@actions/types.js";

const initialState = {
    data: [],
    isLoading: false,
}

export const reportsScheduledReducer = (state = initialState, action) => {
    switch (action.type) {
        case GET_REPORTS_SCHEDULED_PENDING:
            return { ...state, isLoading: true };

        case GET_REPORTS_SCHEDULED_SUCCESS:
            return { ...state, data: action.payload, isLoading: false };

        case GET_REPORTS_SCHEDULED_FAILURE:
            return { ...state, isLoading: false };

        default:
            return state;
    }
};