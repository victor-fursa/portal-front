import {
    GET_MERCHANTS_PENDING,
    GET_MERCHANTS_SUCCESS,
    GET_MERCHANTS_FAILURE,
    LOGIN_USER_SUCCESS,
} from "@actions/types.js";

const initialState = {
    data: {},
    isLoading: false,
}

export const merchantsReducer = (state = initialState, action) => {
    switch (action.type) {
        case GET_MERCHANTS_PENDING:
            return { ...state, isLoading: true };

        case LOGIN_USER_SUCCESS:
            return { data: {}, isLoading: false };

        case GET_MERCHANTS_SUCCESS:
            return { ...state, data: action.payload, isLoading: false };

        case GET_MERCHANTS_FAILURE:
            return { ...state, isLoading: false };

        default:
            return state;
    }
};