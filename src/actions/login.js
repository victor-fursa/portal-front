import {
    pendingLogin,
    successLogin,
    failureLogin,
    successLogout,
    forgotPasswordSuccess,
    forgotPasswordPending,
    forgotPasswordFailure,
    getQRSuccess,
    getQRFailure,
    getQRPending,
    setPasswordPending,
    setPasswordFailure,
    setPasswordSuccess,
    setNewPasswordSuccess,
    setNewPasswordPending,
    setNewPasswordFailure,
    failureRecoveryGoogle2FA,
    failureConfirmGoogle2FA,
    successConfirmGoogle2FA,
} from "@actions/actions.js";
import {Paths, API} from "@/*/paths.config.js";
import api from "@actions/api.js";


export const loginAction = (payload) => (dispatch)=> {
    dispatch(pendingLogin());

    return api.post(Paths.SecurityLogin, payload, {redirect: 'follow'})
        .then(response => response.data)
        .then(response => {
            if(response.status === 2){
                if (response.data.is_password_expired && response.data.secret) {
                    return Promise.resolve({'secret': response.data.secret, 'email': payload.email})
                }
                dispatch(successLogin(response));
                localStorage.setItem('jwt', response.data.jwt);
                localStorage.setItem('refresh', response.data.refresh_token);
                return Promise.resolve('success')
            } else {
                dispatch(failureLogin({message: response?.error?.message ? response.error.message : 'Something went wrong'}));
                return Promise.resolve('failure')
            }
        })
        .catch((error) => dispatch(failureLogin({message: error.message})));
}

export const logoutAction = () => (dispatch)=> {
    const refresh = localStorage.getItem('refresh');
    dispatch(successLogout());

    return api.post(Paths.SecurityLogout, {"refresh_token": refresh}, {redirect: 'follow'})
        .then(response => response.data)
        .then(response => {
            if(response.status === 2){
                localStorage.removeItem('jwt');
                localStorage.removeItem('refresh');
                dispatch(successLogout());
            } else {
                dispatch(successLogout());
                localStorage.removeItem('jwt');
                localStorage.removeItem('refresh');
            }
        })
        .catch(() => dispatch(successLogout()));
}

export const refreshAction = () => (dispatch)=> {
    const refresh = localStorage.getItem('refresh');
    const body = JSON.stringify({"refresh_token": refresh});

    api.post(Paths.SecurityRefresh, body, {redirect: 'follow'})
        .then(response => response.data)
        .then(response => {
            if(response.status === 2){
                localStorage.setItem('jwt', response.data.jwt);
                return Promise.resolve(response.data.jwt)
            } else {
                dispatch(successLogout());
            }
        })
        .catch(() => {
            dispatch(successLogout())
        });
}


export const forgotAction = (payload) => (dispatch)=> {
    dispatch(forgotPasswordPending());

    return api.post(Paths.SecurityForgotPassword, payload, {redirect: 'follow'})
        .then(response => response.data)
        .then(response => {
            if(response.status === 2){
                dispatch(forgotPasswordSuccess());
                return Promise.resolve('success')
            } else {
                dispatch(forgotPasswordFailure({message: response?.error?.message ? response.error.message : 'Something went wrong'}));
                return Promise.resolve('failure')
            }
        })
        .catch((error) => dispatch(forgotPasswordFailure({message: error.message})));
}


export const getQrAction = (payload) => (dispatch)=> {
    dispatch(getQRPending());
    return api.post(Paths.SecurityGet2faQr, payload, {redirect: 'follow'})
        .then(response => response.data)
        .then(response => {
            if(response.status === 2){
                dispatch(getQRSuccess());
                return Promise.resolve(response)
            } else {
                dispatch(getQRFailure({message: response?.error?.message ? response.error.message : 'Something went wrong'}));
                return Promise.resolve('failure')
            }
        })
        .catch((error) => dispatch(getQRFailure({message: error.message})));
}

export const setPasswordAction = (payload) => (dispatch)=> {
    dispatch(setPasswordPending());

    return api.post(Paths.SecuritySetNewPassword, payload, {redirect: 'follow'})
        .then(response => response.data)
        .then(response => {
            if(response.status === 2){
                dispatch(setPasswordSuccess());
                return Promise.resolve('success')
            } else {
                dispatch(setPasswordFailure({message: response?.error?.message ? response.error.message : 'Something went wrong'}));
                return Promise.resolve('failure')
            }
        })
        .catch((error) => dispatch(setPasswordFailure({message: error.message})));
}

export const setNewPasswordAction = (payload) => (dispatch)=> {
    dispatch(setNewPasswordPending());

    return api.post(Paths.SecuritySetPassword, payload, {redirect: 'follow'})
        .then(response => response.data)
        .then(response => {
            if(response.status === 2){
                dispatch(setNewPasswordSuccess());
                return Promise.resolve('success')
            } else {
                dispatch(setNewPasswordFailure({message: response?.error?.message ? response.error.message : 'Something went wrong'}));
                return Promise.resolve('failure')
            }
        })
        .catch((error) => dispatch(setNewPasswordFailure({message: error.message})));
}

export const recoveryGoogle2FAAction = (payload) => (dispatch)=> {
    return api.post(Paths.SecurityRecoveryGoogle2fa, payload, {redirect: 'follow'})
        .then(response => response.data)
        .then(response => {
            if (response.status === 2 && response.data.message) {
                    return Promise.resolve({'message': response.data.message,})
            }

            dispatch(failureRecoveryGoogle2FA({message: response?.error?.message ? response.error.message : 'Something went wrong'}));
            return Promise.resolve('failure')
        })
        .catch((error) => dispatch(failureRecoveryGoogle2FA({message: error.message})));
}

export const confirmGoogle2faAction = (payload) => (dispatch)=> {
    return api.post(Paths.SecurityConfirmGoogle2fa, payload, {redirect: 'follow'})
        .then(response => response.data)
        .then(response => {
            if(response.status === 2){
                dispatch(successConfirmGoogle2FA());
                return Promise.resolve('success')
            }
            dispatch(failureConfirmGoogle2FA({message: response?.error?.message ? response.error.message : 'Something went wrong'}));
            return Promise.resolve('failure')
        })
        .catch((error) => dispatch(failureConfirmGoogle2FA({message: error.message})));
}