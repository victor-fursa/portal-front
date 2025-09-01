import {MENU_PENDING, MENU_SUCCESS, MENU_FAILURE, TOGGLE_SIDEBAR, CLOSE_SIDEBAR} from "@actions/types.js";

const initialState = {
    menu: [],
    isLoading: false,
    toggleSidebar: false,
}

export const menuReducer = (state = initialState, action) => {
    switch (action.type) {
        case MENU_PENDING:
            return { ...state, isLoading: true };

        case MENU_SUCCESS:
            return { ...state, menu: action.payload, isLoading: false };

        case MENU_FAILURE:
            return { ...state, isLoading: false };

        case TOGGLE_SIDEBAR:
            return { ...state, toggleSidebar: !state.toggleSidebar };

        case CLOSE_SIDEBAR:
            return { ...state, toggleSidebar: true };

        default:
            return state;
    }
};