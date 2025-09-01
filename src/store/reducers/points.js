import {GET_POINTS_PENDING, GET_POINTS_SUCCESS, GET_POINTS_FAILURE} from "@actions/types.js";

const initialState = {
    data: [],
    isLoading: true,
}

export const pointsReducer = (state = initialState, action) => {
    switch (action.type) {
        case GET_POINTS_PENDING:
            return { ...state, isLoading: true };

        case GET_POINTS_SUCCESS:
            return { ...state, data: action.payload, isLoading: false };

        case GET_POINTS_FAILURE:
            return { ...state, isLoading: false };

        default:
            return state;
    }
};