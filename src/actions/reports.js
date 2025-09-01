import {Paths} from "@/*/paths.config.js";
import {failureReports, pendingReports, successReports} from "@actions/actions.js";
import api from "@actions/api.js";


export const reportsAction = (pagination, isAdditional) => (dispatch)=> {
    dispatch(pendingReports());
    const body = {
        pagination: pagination,
    };
    api.post(Paths.GetReportsList, body, {redirect: 'follow'})
        .then(response => response.data)
        .then(response => {
            if(response.status === 2){
                if (isAdditional) {
                    response.data.list = isAdditional.concat(response.data.list);
                }
                dispatch(successReports(response.data));
            } else {
                dispatch(failureReports(response.error));
            }
        })
        .catch((error) => dispatch(failureReports({body: {message: error.message}})));
}

export const createReport = (payload)=> {
    return async () => {
        return await api.post(Paths.CreateReport, payload, {redirect: 'follow'});
    }
}