import {
    GET_DISPUTES_SUCCESS, GET_DISPUTES_PENDING, GET_DISPUTES_FAILURE, GET_DISPUTES_DICT_SUCCESS
} from "@actions/types.js";

const initialState = {
    data: {},
    dict: {},
    isLoading: true,
}

export const disputesReducer = (state = initialState, action) => {
    switch (action.type) {
        case GET_DISPUTES_PENDING:
            return { ...state, isLoading: true };

        case GET_DISPUTES_SUCCESS:
            return { ...state, data: action.payload, isLoading: false };

        case GET_DISPUTES_DICT_SUCCESS:
            return { ...state, dict: action.payload, isLoading: false };

        case GET_DISPUTES_FAILURE:
            return { ...state, isLoading: false };

        default:
            return state;
    }
};