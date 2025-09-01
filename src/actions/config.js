import {Paths, API} from "@/*/paths.config.js";
import {pendingConfig, successConfig, failureConfig} from "@actions/actions.js";
import api from "@actions/api.js";

export const configAction = () => (dispatch)=> {
    dispatch(pendingConfig());
    api.post(Paths.GetConfig, {}, {redirect: 'follow'})
        .then(response => response.data)
        .then(response => {
            if(response.status === 2){
                dispatch(successConfig(response.data));
            } else {
                dispatch(failureConfig(response.error));
            }
        })
        .catch((error) => dispatch(failureConfig({body: {message: error}})));
}