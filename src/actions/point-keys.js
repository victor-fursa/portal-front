import {Paths} from "@/*/paths.config.js";
import {pendingPointKeys, successPointKeys, failurePointKeys} from "@actions/actions.js";
import api from "@actions/api.js";


export const pointKeysAction = (id, pagination, isAdditional) => (dispatch)=> {
    dispatch(pendingPointKeys());
    const body = {
        merchant_point_id: parseInt(id),
        pagination: pagination,
    };
    api.post(Paths.GetPointKeys, body, {redirect: 'follow'})
        .then(response => response.data)
        .then(response => {
            if(response.status === 2){
                if (isAdditional) {
                    response.data.list = isAdditional.concat(response.data.list);
                }
                dispatch(successPointKeys(response.data));
            } else {
                dispatch(failurePointKeys(response.error));
            }
        })
        .catch((error) => dispatch(failurePointKeys({body: {message: error.message}})));
}