import {Paths} from "@/*/paths.config.js";
import api from "@actions/api.js";
import {
    failureScheduledReports,
    pendingScheduledReports,
    successScheduledReports
} from "@actions/actions.js";


export const reportScheduledCreate = (payload)=> {
    return async () => {
        return await api.post(Paths.ReportScheduledCreate, payload, {redirect: 'follow'});
    }
}

export const reportScheduledUpdate = (payload)=> {
    return async () => {
        return await api.post(Paths.ReportScheduledUpdate, payload, {redirect: 'follow'});
    }
}

export const reportsScheduledAction = (pagination, isAdditional) => (dispatch)=> {
    dispatch(pendingScheduledReports());
    const body = {
        pagination: pagination,
    };
    api.post(Paths.GetScheduledReportsList, body, {redirect: 'follow'})
        .then(response => response.data)
        .then(response => {
            if(response.status === 2){
                if (isAdditional) {
                    response.data.list = isAdditional.concat(response.data.list);
                }
                dispatch(successScheduledReports(response.data));
            } else {
                dispatch(failureScheduledReports(response.error));
            }
        })
        .catch((error) => dispatch(failureScheduledReports({body: {message: error.message}})));
}

export const reportScheduledDelete = (id)=> {
    return async () => {
        return await api.post(Paths.ReportScheduledDelete, {id: id}, {redirect: 'follow'});
    }
}