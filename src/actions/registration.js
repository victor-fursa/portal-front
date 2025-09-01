import {
    registrationPending,
    registrationFailed,
    registrationFirstStepSuccess,
    registrationSecondStepSuccess,
    registrationThirdStepSuccess,
} from "@actions/actions.js";
import {Paths} from "@/*/paths.config.js";
import api from "@actions/api.js";


export const startRegistration = (payload) => (dispatch)=> {
    dispatch(registrationPending());

    return api.post(Paths.RegistrationStart, payload, {redirect: 'follow'})
        .then(response => response.data)
        .then(response => {
            if(response.status === 2){
                dispatch(registrationFirstStepSuccess(response.data));
                return Promise.resolve('success')
            } else {
                dispatch(registrationFailed({message: response?.error?.message ? response.error.message : 'Something went wrong'}));
                return Promise.resolve('failure')
            }
        })
        .catch((error) => dispatch(registrationFailed({message: error.message})));
}

export const resendOtp = (payload) => (dispatch) => {
    dispatch(registrationPending());

    return api.post(Paths.RegistrationResendOtp, payload, {redirect: 'follow'})
        .then(response => response.data)
        .then(response => {
            if(response.status === 2){
                dispatch(registrationFirstStepSuccess(response.data));
                return Promise.resolve('success')
            } else {
                dispatch(registrationFailed({message: response?.error?.message ? response.error.message : 'Something went wrong'}));
                return Promise.resolve(response?.error?.errorCode ? response.error.errorCode : 'fail')
            }
        })
        .catch((error) => dispatch(registrationFailed({message: error.message})));
}

export const checkOtp = (payload) => (dispatch) => {
    dispatch(registrationPending());

    return api.post(Paths.RegistrationCheckOtp, payload, {redirect: 'follow'})
        .then(response => response.data)
        .then(response => {
            if(response.status === 2){
                dispatch(registrationSecondStepSuccess());
                return Promise.resolve('success')
            } else {
                dispatch(registrationFailed({message: response?.error?.message ? response.error.message : 'Something went wrong'}));
                return Promise.resolve(response?.error?.errorCode ? response.error.errorCode : 'fail')
            }
        })
        .catch((error) => dispatch(registrationFailed({message: error.message})));
}

export const finish = (payload) => (dispatch) => {
    dispatch(registrationPending());

    return api.post(Paths.RegistrationFinish, payload, {redirect: 'follow'})
        .then(response => response.data)
        .then(response => {
            if(response.status === 2){
                dispatch(registrationThirdStepSuccess());
                return Promise.resolve('success')
            } else {
                dispatch(registrationFailed({message: response?.error?.message ? response.error.message : 'Something went wrong'}));
                return Promise.resolve(response?.error?.errorCode ? response.error.errorCode : 'fail')
            }
        })
        .catch((error) => dispatch(registrationFailed({message: error.message})));
}