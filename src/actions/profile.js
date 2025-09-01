import {Paths, API} from "@/*/paths.config.js";
import {pendingProfile, successProfile, failureProfile} from "@actions/actions.js";
import api from "@actions/api.js";
import { setInitialTableConfigState } from "@slices/tablesConfigSlice.js";

export const profileAction = () => (dispatch)=> {
    dispatch(pendingProfile());
    api.post(Paths.GetProfile, {}, {
        redirect: 'follow',
    })
        .then(response => response.data)
        .then(response => {
            if(response.status === 2){
                dispatch(successProfile(response.data));
                dispatch(setInitialTableConfigState({tablesConfig: response.data.tables_config}));
            } else {
                dispatch(failureProfile(response.error));
            }
        })
        .catch((error) => dispatch(failureProfile({body: {message: error.message}})));
}