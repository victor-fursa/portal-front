import {Paths} from "@/*/paths.config.js";
import {
    successPayoutPoints,
    pendingPayoutPoints,
    failurePayoutPoints
} from "@actions/actions.js";
import api from "@actions/api.js";


export const payoutPointsAction = (pagination, isAdditional) => (dispatch)=> {
    dispatch(pendingPayoutPoints());

    api.post(Paths.GetPayoutPoints, {pagination: pagination}, {redirect: 'follow'})
        .then(response => response.data)
        .then(response => {

            if(response.status === 2){
                if (isAdditional) {
                    response.data.list = isAdditional.concat(response.data.list);
                }
                dispatch(successPayoutPoints(response.data));
            } else {
                dispatch(failurePayoutPoints(response.error));
            }
        })
        .catch((error) => dispatch(failurePayoutPoints({body: {message: error.message}})));
}