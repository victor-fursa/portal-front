import {
    GET_PAYOUT_POINTS_PENDING,
    GET_PAYOUT_POINTS_SUCCESS,
    GET_PAYOUT_POINTS_FAILURE
} from "@actions/types.js";

const initialState = {
    data: [],
    isLoading: true,
}

export const payoutPointsReducer = (state = initialState, action) => {
    switch (action.type) {
        case GET_PAYOUT_POINTS_PENDING:
            return { ...state, isLoading: true };

        case GET_PAYOUT_POINTS_SUCCESS:
            return { ...state, data: action.payload, isLoading: false };

        case GET_PAYOUT_POINTS_FAILURE:
            return { ...state, isLoading: false };

        default:
            return state;
    }
};