import {Paths} from "@/*/paths.config.js";
import {pendingPoints, successPoints, failurePoints} from "@actions/actions.js";
import api from "@actions/api.js";


export const pointsAction = (pagination, isAdditional) => (dispatch)=> {
    dispatch(pendingPoints());

    api.post(Paths.GetPoints, {pagination: pagination}, {redirect: 'follow'})
        .then(response => response.data)
        .then(response => {

            if(response.status === 2){
                if (isAdditional) {
                    response.data.list = isAdditional.concat(response.data.list);
                }
                dispatch(successPoints(response.data));
            } else {
                dispatch(failurePoints(response.error));
            }
        })
        .catch((error) => dispatch(failurePoints({body: {message: error.message}})));
}