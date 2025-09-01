import {GET_POINT_KEYS_PENDING, GET_POINT_KEYS_SUCCESS, GET_POINT_KEYS_FAILURE} from "@actions/types.js";

const initialState = {
    data: [],
    isLoading: true,
}

export const pointKeysReducer = (state = initialState, action) => {
    switch (action.type) {
        case GET_POINT_KEYS_PENDING:
            return { ...state, isLoading: true };

        case GET_POINT_KEYS_SUCCESS:
            return { ...state, data: action.payload, isLoading: false };

        case GET_POINT_KEYS_FAILURE:
            return { ...state, isLoading: false };

        default:
            return state;
    }
};