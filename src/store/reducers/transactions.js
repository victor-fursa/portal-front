import {GET_TRANSACTIONS_PENDING, GET_TRANSACTIONS_SUCCESS, GET_TRANSACTIONS_FAILURE} from "@actions/types.js";

const initialState = {
    data: {},
    isLoading: true,
}

export const transactionsReducer = (state = initialState, action) => {
    switch (action.type) {
        case GET_TRANSACTIONS_PENDING:
            return { ...state, isLoading: true };

        case GET_TRANSACTIONS_SUCCESS:
            return { ...state, data: action.payload, isLoading: false };

        case GET_TRANSACTIONS_FAILURE:
            return { ...state, isLoading: false };

        default:
            return state;
    }
};