import {PROFILE_PENDING, PROFILE_SUCCESS, PROFILE_FAILURE} from "@actions/types.js";

const initialState = {
    profile: [],
    isLoading: false,
}

export const profileReducer = (state = initialState, action) => {
    switch (action.type) {
        case PROFILE_PENDING:
            return { ...state, isLoading: true };

        case PROFILE_SUCCESS:
            return { ...state, profile: action.payload, isLoading: false };

        case PROFILE_FAILURE:
            return { ...state, isLoading: false };

        default:
            return state;
    }
};