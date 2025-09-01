import {CONFIG_PENDING, CONFIG_SUCCESS, CONFIG_FAILURE} from "@actions/types.js";
import {config} from "@/*/config/site-config-default.js";


const initialState = {
    config: config,
    isLoading: false,
}

export const configReducer = (state = initialState, action) => {
    switch (action.type) {
        case CONFIG_PENDING:
            return { ...state, isLoading: true };

        case CONFIG_SUCCESS:
            return { ...state, config: action.payload, isLoading: false };

        case CONFIG_FAILURE:
            return { ...state, isLoading: false };

        default:
            return state;
    }
};