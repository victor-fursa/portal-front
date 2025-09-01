import {
    REGISTRATION_PENDING,
    REGISTRATION_FAILED,
    REGISTRATION_FIRST_STEP_SUCCESS,
    REGISTRATION_SECOND_STEP_SUCCESS,
    REGISTRATION_THIRD_STEP_SUCCESS, REGISTRATION_EXPIRED
} from "@actions/types.js";
import moment from "moment";


const initialState = {
    sessionId: '',
    email: '',
    otpConfirmed: false,
    isFinished: false,
    isLoading: false,
    loginErrorMessage: '',
    otpSendAt: 0
}

export const registrationReducer = (state = initialState, action) => {
    switch (action.type) {
        case REGISTRATION_PENDING:
            return { ...state, isLoading: true, loginErrorMessage: '' };
        case REGISTRATION_FIRST_STEP_SUCCESS:
            return { ...state, isLoading: false, sessionId: action.payload.sessionId, email: action.payload.email, otpSendAt: moment().unix() };
        case REGISTRATION_SECOND_STEP_SUCCESS:
            return { ...state, isLoading: false, otpConfirmed: true};
        case REGISTRATION_THIRD_STEP_SUCCESS:
            return { ...state, isLoading: false, isFinished: true };
        case REGISTRATION_FAILED:
            return { ...state, isLoading: false, loginErrorMessage: action.payload.message };
        case REGISTRATION_EXPIRED:
            return {
                sessionId: '',
                email: '',
                otpConfirmed: false,
                isFinished: false,
                isLoading: false,
                loginErrorMessage: '',
                otpSendAt: 0
            };

        default:
            return state;
    }
};