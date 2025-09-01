import {
    LOGIN_USER_PENDING,
    LOGIN_USER_FAILURE,
    LOGIN_USER_SUCCESS,
    FORGOT_PASSWORD_SUCCESS,
    LOGOUT_USER_SUCCESS,
    INVALIDATE_LOGIN_USER_DATA,
    FORGOT_PASSWORD_FAILURE,
    FORGOT_PASSWORD_PENDING,
    INVALIDATE_FORGOT_PASSWORD_DATA,
    SET_NEW_PASSWORD_PENDING,
    SET_NEW_PASSWORD_SUCCESS,
    SET_NEW_PASSWORD_FAILURE,
    SET_PASSWORD_PENDING,
    SET_PASSWORD_SUCCESS,
    SET_PASSWORD_FAILURE,
    INVALIDATE_SET_NEW_PASSWORD_DATA,
    INVALIDATE_SET_PASSWORD_DATA,
    GET_QR_PENDING,
    GET_QR_SUCCESS,
    GET_QR_FAILURE,
    INVALIDATE_GET_QR_DATA,
    RECOVERY_GOOGLE_2FA_FAILURE,
    INVALIDATE_GOOGLE_2FA_DATA,
    INVALIDATE_CONFIRM_GOOGLE_2FA_DATA,
    CONFIRM_GOOGLE_2FA_FAILURE
} from "@actions/types.js";

const initialState = {
    authenticated: false,
    isLoginLoading: false,
    loginErrorMessage: '',
    isForgotPasswordLoading: false,
    forgotPasswordErrorMessage: '',
    recoveryGoogle2FAErrorMessage: '',
    confirmGoogle2FAErrorMessage: '',
    isSetNewPasswordLoading: false,
    setNewPasswordErrorMessage: '',
    isSetPasswordLoading: false,
    setPasswordErrorMessage: '',
    isGetQRLoading: false,
    getQRErrorMessage: '',
};

export const loginReducer = (state = initialState, action) => {
    switch (action.type) {
        case LOGIN_USER_PENDING:
            return {
                ...state,
                isLoginLoading: true,
                loginErrorMessage: '',
            };
        case LOGIN_USER_SUCCESS:
            return {
                ...state,
                authenticated: true,
                isLoginLoading: false,
                loginErrorMessage: '',
            };
        case LOGIN_USER_FAILURE:
            return {
                ...state,
                authenticated: false,
                isLoginLoading: false,
                loginErrorMessage: action.payload.message
            };
        case INVALIDATE_LOGIN_USER_DATA:
            return {
                ...state,
                authenticated: false,
                isLoginLoading: false,
                loginErrorMessage: '',
            };
        case LOGOUT_USER_SUCCESS:
            return {
                ...state,
                authenticated: false,
                isLoading: false,
                errorMessage: ''
            };
        case FORGOT_PASSWORD_PENDING:
            return {
                ...state,
                isForgotPasswordLoading: true,
                forgotPasswordErrorMessage: ''
            };
        case FORGOT_PASSWORD_SUCCESS:
            return {
                ...state,
                isForgotPasswordLoading: false,
                forgotPasswordErrorMessage: ''
            };
        case FORGOT_PASSWORD_FAILURE:
            return {
                ...state,
                isForgotPasswordLoading: false,
                forgotPasswordErrorMessage: action.payload.message
            };
        case INVALIDATE_FORGOT_PASSWORD_DATA:
            return {
                ...state,
                isForgotPasswordLoading: false,
                forgotPasswordErrorMessage: ''
            };
        case SET_NEW_PASSWORD_PENDING:
            return {
                ...state,
                isSetNewPasswordLoading: true,
                setNewPasswordErrorMessage: ''
            };
        case SET_NEW_PASSWORD_SUCCESS:
            return {
                ...state,
                isSetNewPasswordLoading: false,
                setNewPasswordErrorMessage: ''
            };
        case SET_NEW_PASSWORD_FAILURE:
            return {
                ...state,
                isSetNewPasswordLoading: false,
                setNewPasswordErrorMessage: action.payload.message
            };
        case INVALIDATE_SET_NEW_PASSWORD_DATA:
            return {
                ...state,
                isSetNewPasswordLoading: false,
                setNewPasswordErrorMessage: ''
            };
        case SET_PASSWORD_PENDING:
            return {
                ...state,
                isSetPasswordLoading: true,
                setPasswordErrorMessage: ''
            };
        case SET_PASSWORD_SUCCESS:
            return {
                ...state,
                isSetPasswordLoading: false,
                setPasswordErrorMessage: ''
            };
        case SET_PASSWORD_FAILURE:
            return {
                ...state,
                isSetPasswordLoading: false,
                setPasswordErrorMessage: action.payload.message
            };
        case INVALIDATE_SET_PASSWORD_DATA:
            return {
                ...state,
                isSetPasswordLoading: false,
                setPasswordErrorMessage: ''
            };
        case GET_QR_PENDING:
            return {
                ...state,
                isGetQRLoading: true,
                getQRErrorMessage: ''
            };
        case GET_QR_SUCCESS:
            return {
                ...state,
                isGetQRLoading: false,
                getQRErrorMessage: ''
            };
        case GET_QR_FAILURE:
            return {
                ...state,
                isGetQRLoading: false,
                getQRErrorMessage: action.payload.message
            };
        case INVALIDATE_GET_QR_DATA:
            return {
                ...state,
                isGetQRLoading: false,
                getQRErrorMessage: ''
            };
        case RECOVERY_GOOGLE_2FA_FAILURE:
            return {
                ...state,
                recoveryGoogle2FAErrorMessage: action.payload.message
            };
        case INVALIDATE_GOOGLE_2FA_DATA:
            return {
                ...state,
                recoveryGoogle2FAErrorMessage: ''
            };

        case INVALIDATE_CONFIRM_GOOGLE_2FA_DATA:
            return {
                ...state,
                confirmGoogle2FAErrorMessage: ''
            };
        case CONFIRM_GOOGLE_2FA_FAILURE:
            return {
                ...state,
                confirmGoogle2FAErrorMessage: action.payload.message
            };
        default:
            return state;
    }
};