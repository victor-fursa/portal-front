import {
    CLOSE_SIDEBAR,
    CONFIG_FAILURE,
    CONFIG_PENDING,
    CONFIG_SUCCESS,
    FORGOT_PASSWORD_FAILURE,
    FORGOT_PASSWORD_PENDING,
    FORGOT_PASSWORD_SUCCESS,
    GET_DASHBOARD_FAILURE,
    GET_DASHBOARD_PENDING,
    GET_DASHBOARD_SUCCESS,
    GET_POINT_KEYS_FAILURE,
    GET_POINT_KEYS_PENDING,
    GET_POINT_KEYS_SUCCESS,
    GET_REPORTS_PENDING,
    GET_REPORTS_SUCCESS,
    GET_REPORTS_FAILURE,
    GET_POINTS_FAILURE,
    GET_POINTS_PENDING,
    GET_POINTS_SUCCESS,
    GET_QR_FAILURE,
    GET_QR_PENDING,
    GET_QR_SUCCESS,
    GET_TRANSACTIONS_FAILURE,
    GET_TRANSACTIONS_PENDING,
    GET_TRANSACTIONS_SUCCESS,
    INVALIDATE_FORGOT_PASSWORD_DATA,
    INVALIDATE_GET_QR_DATA,
    INVALIDATE_LOGIN_USER_DATA,
    INVALIDATE_SET_NEW_PASSWORD_DATA,
    INVALIDATE_SET_PASSWORD_DATA,
    LOGIN_USER_FAILURE,
    LOGIN_USER_PENDING,
    LOGIN_USER_SUCCESS,
    LOGOUT_USER_SUCCESS,
    MENU_FAILURE,
    MENU_PENDING,
    MENU_SUCCESS,
    PROFILE_FAILURE,
    PROFILE_PENDING,
    PROFILE_SUCCESS,
    SET_NEW_PASSWORD_FAILURE,
    SET_NEW_PASSWORD_PENDING,
    SET_NEW_PASSWORD_SUCCESS,
    SET_PASSWORD_FAILURE,
    SET_PASSWORD_PENDING,
    SET_PASSWORD_SUCCESS,
    TOGGLE_SIDEBAR,
    GET_MERCHANTS_PENDING,
    GET_MERCHANTS_FAILURE,
    GET_MERCHANTS_SUCCESS,
    REGISTRATION_PENDING,
    REGISTRATION_FAILED,
    REGISTRATION_FIRST_STEP_SUCCESS,
    REGISTRATION_SECOND_STEP_SUCCESS,
    REGISTRATION_THIRD_STEP_SUCCESS,
    REGISTRATION_EXPIRED,
    GET_DISPUTES_SUCCESS,
    GET_DISPUTES_FAILURE,
    GET_DISPUTES_PENDING,
    GET_DISPUTES_DICT_SUCCESS,
    RECOVERY_GOOGLE_2FA_FAILURE,
    INVALIDATE_GOOGLE_2FA_DATA,
    CONFIRM_GOOGLE_2FA_FAILURE,
    CONFIRM_GOOGLE_2FA_SUCCESS,
    INVALIDATE_CONFIRM_GOOGLE_2FA_DATA,
    GET_REPORTS_SCHEDULED_PENDING,
    GET_REPORTS_SCHEDULED_FAILURE,
    GET_REPORTS_SCHEDULED_SUCCESS,
    GET_PAYOUT_DASHBOARD_FAILURE,
    GET_PAYOUT_DASHBOARD_PENDING,
    GET_PAYOUT_DASHBOARD_SUCCESS,
    GET_PAYOUT_TRANSACTIONS_FAILURE,
    GET_PAYOUT_TRANSACTIONS_SUCCESS,
    GET_PAYOUT_TRANSACTIONS_PENDING, GET_PAYOUT_POINTS_PENDING, GET_PAYOUT_POINTS_SUCCESS, GET_PAYOUT_POINTS_FAILURE
} from "@actions/types.js";

export const pendingLogin = () => ({
    type: LOGIN_USER_PENDING
})

export const successLogin = (payload) => ({
    type: LOGIN_USER_SUCCESS,
    payload
})

export const failureLogin = (payload) => ({
    type: LOGIN_USER_FAILURE,
    payload
})
export const invalidateLoginUserData = () => ({
    type: INVALIDATE_LOGIN_USER_DATA
})

export const forgotPasswordPending = () => ({
    type: FORGOT_PASSWORD_PENDING
})

export const forgotPasswordSuccess = () => ({
    type: FORGOT_PASSWORD_SUCCESS
})

export const forgotPasswordFailure = (payload) => ({
    type: FORGOT_PASSWORD_FAILURE,
    payload
})

export const invalidateForgotData = () => ({
    type: INVALIDATE_FORGOT_PASSWORD_DATA
})

export const setNewPasswordPending = () => ({
    type: SET_NEW_PASSWORD_PENDING
})

export const setNewPasswordSuccess = () => ({
    type: SET_NEW_PASSWORD_SUCCESS
})

export const setNewPasswordFailure = (payload) => ({
    type: SET_NEW_PASSWORD_FAILURE,
    payload
})

export const invalidateSetNewPasswordData = () => ({
    type: INVALIDATE_SET_NEW_PASSWORD_DATA
})

export const setPasswordPending = () => ({
    type: SET_PASSWORD_PENDING
})

export const setPasswordSuccess = () => ({
    type: SET_PASSWORD_SUCCESS
})

export const setPasswordFailure = (payload) => ({
    type: SET_PASSWORD_FAILURE,
    payload
})

export const invalidateSetPasswordData = () => ({
    type: INVALIDATE_SET_PASSWORD_DATA
})

export const getQRPending = () => ({
    type: GET_QR_PENDING
})

export const getQRSuccess = () => ({
    type: GET_QR_SUCCESS
})

export const getQRFailure = (payload) => ({
    type: GET_QR_FAILURE,
    payload
})

export const invalidateGetQRData = () => ({
    type: INVALIDATE_GET_QR_DATA
})

export const successLogout = () => ({
    type: LOGOUT_USER_SUCCESS
})

export const pendingConfig = () => ({
    type: CONFIG_PENDING
})

export const successConfig = (payload) => ({
    type: CONFIG_SUCCESS,
    payload
})

export const failureConfig = (payload) => ({
    type: CONFIG_FAILURE,
    payload
})

export const pendingDashboard = () => ({
    type: GET_DASHBOARD_PENDING
})

export const successDashboard = (payload) => ({
    type: GET_DASHBOARD_SUCCESS,
    payload
})

export const failureDashboard = (payload) => ({
    type: GET_DASHBOARD_FAILURE,
    payload
})


export const pendingPayoutDashboard = () => ({
    type: GET_PAYOUT_DASHBOARD_PENDING
})

export const successPayoutDashboard = (payload) => ({
    type: GET_PAYOUT_DASHBOARD_SUCCESS,
    payload
})

export const failurePayoutDashboard = (payload) => ({
    type: GET_PAYOUT_DASHBOARD_FAILURE,
    payload
})


export const pendingMenu = () => ({
    type: MENU_PENDING
})

export const successMenu = (payload) => ({
    type: MENU_SUCCESS,
    payload
})

export const failureMenu = (payload) => ({
    type: MENU_FAILURE,
    payload
})


export const pendingPoints = () => ({
    type: GET_POINTS_PENDING
})

export const successPoints = (payload) => ({
    type: GET_POINTS_SUCCESS,
    payload
})

export const failurePoints = (payload) => ({
    type: GET_POINTS_FAILURE,
    payload
})

export const pendingPayoutPoints = () => ({
    type: GET_PAYOUT_POINTS_PENDING
})

export const successPayoutPoints = (payload) => ({
    type: GET_PAYOUT_POINTS_SUCCESS,
    payload
})

export const failurePayoutPoints = (payload) => ({
    type: GET_PAYOUT_POINTS_FAILURE,
    payload
})

export const pendingPointKeys = () => ({
    type: GET_POINT_KEYS_PENDING
})

export const successPointKeys = (payload) => ({
    type: GET_POINT_KEYS_SUCCESS,
    payload
})

export const failurePointKeys = (payload) => ({
    type: GET_POINT_KEYS_FAILURE,
    payload
})

export const pendingReports = () => ({
    type: GET_REPORTS_PENDING
})

export const successReports = (payload) => ({
    type: GET_REPORTS_SUCCESS,
    payload
})

export const failureReports = (payload) => ({
    type: GET_REPORTS_FAILURE,
    payload
})
export const pendingScheduledReports = () => ({
    type: GET_REPORTS_SCHEDULED_PENDING
})

export const successScheduledReports = (payload) => ({
    type: GET_REPORTS_SCHEDULED_SUCCESS,
    payload
})

export const failureScheduledReports = (payload) => ({
    type: GET_REPORTS_SCHEDULED_FAILURE,
    payload
})

export const pendingProfile = () => ({
    type: PROFILE_PENDING
})

export const successProfile = (payload) => ({
    type: PROFILE_SUCCESS,
    payload
})

export const failureProfile = (payload) => ({
    type: PROFILE_FAILURE,
    payload
})


export const pendingTransactions = () => ({
    type: GET_TRANSACTIONS_PENDING
})

export const successTransactions = (payload) => ({
    type: GET_TRANSACTIONS_SUCCESS,
    payload
})

export const failureTransactions = (payload) => ({
    type: GET_TRANSACTIONS_FAILURE,
    payload
})
export const pendingPayoutTransactions = () => ({
    type: GET_PAYOUT_TRANSACTIONS_PENDING
})

export const successPayoutTransactions = (payload) => ({
    type: GET_PAYOUT_TRANSACTIONS_SUCCESS,
    payload
})

export const failurePayoutTransactions = (payload) => ({
    type: GET_PAYOUT_TRANSACTIONS_FAILURE,
    payload
})
export const pendingDisputes = () => ({
    type: GET_DISPUTES_PENDING
})

export const successDisputes = (payload) => ({
    type: GET_DISPUTES_SUCCESS,
    payload
})

export const successDisputesDict = (payload) => ({
    type: GET_DISPUTES_DICT_SUCCESS,
    payload
})

export const failureDisputes = (payload) => ({
    type: GET_DISPUTES_FAILURE,
    payload
})


export const pendingMerchants = () => ({
    type: GET_MERCHANTS_PENDING
})

export const successMerchants = (payload) => ({
    type: GET_MERCHANTS_SUCCESS,
    payload
})

export const failureMerchants = (payload) => ({
    type: GET_MERCHANTS_FAILURE,
    payload
})

export const toggleSidebar = () => ({
    type: TOGGLE_SIDEBAR
})
export const closeSidebar = () => ({
    type: CLOSE_SIDEBAR
})

export const registrationPending = () => ({
    type: REGISTRATION_PENDING
})
export const registrationFailed = (payload) => ({
    type: REGISTRATION_FAILED,
    payload
})
export const registrationFirstStepSuccess = (payload) => ({
    type: REGISTRATION_FIRST_STEP_SUCCESS,
    payload
})
export const registrationSecondStepSuccess = () => ({
    type: REGISTRATION_SECOND_STEP_SUCCESS
})
export const registrationThirdStepSuccess = () => ({
    type: REGISTRATION_THIRD_STEP_SUCCESS
})

export const registrationExpired = () => ({
    type: REGISTRATION_EXPIRED
})

export const invalidateGoogle2faData = () => ({
    type: INVALIDATE_GOOGLE_2FA_DATA
})
export const failureRecoveryGoogle2FA = (payload) => ({
    type: RECOVERY_GOOGLE_2FA_FAILURE,
    payload
})

export const failureConfirmGoogle2FA = (payload) => ({
    type: CONFIRM_GOOGLE_2FA_FAILURE,
    payload
})
export const successConfirmGoogle2FA = (payload) => ({
    type: CONFIRM_GOOGLE_2FA_SUCCESS,
    payload
})
export const invalidateConfirmGoogle2faData = () => ({
    type: INVALIDATE_CONFIRM_GOOGLE_2FA_DATA
})