import {Paths} from "@/*/paths.config.js";
import api from "@actions/api.js";
import {
    pendingDisputes,
    successDisputes,
    failureDisputes, successDisputesDict
} from "@actions/actions.js";

export const disputesAction = (payload, pagination, isAdditional) => (dispatch)=> {
    dispatch(pendingDisputes());
    const defaultFilters = {
        transaction_id: null,
        order_id: null,
        date_create_from: null,
        date_create_to: null,
        date_deadline_from: null,
        date_deadline_to: null,
        date_complete_from: null,
        date_complete_to: null,
        date_close_from: null,
        date_close_to: null,
        pretentious_payment_status: null,
        pretentious_payment_request_type: null,
    };
    const body = {
        ...defaultFilters,
        ...payload,
        pagination: pagination,
    };
    api.post(Paths.GetDisputes, body, {
        headers: {
            "Content-Type": "application/json",
        },
        redirect: 'follow',
    })
        .then(response => response.data)
        .then(response => {
            if(response.status === 2){
                if (isAdditional) {
                    response.data.list = isAdditional.concat(response.data.list);
                }
                dispatch(successDisputes(response.data));
            } else {
                dispatch(failureDisputes(response.error));
            }
        })
        .catch((error) => dispatch(failureDisputes({body: {message: error.message}})));
}

export const disputesDictAction = () => (dispatch)=> {
    dispatch(pendingDisputes());
    api.post(Paths.GetDisputesDict, {}, {
        headers: {
            "Content-Type": "application/json",
        },
        redirect: 'follow',
    })
        .then(response => response.data)
        .then(response => {
            if(response.status === 2){
                dispatch(successDisputesDict(response.data));
            } else {
                dispatch(failureDisputes(response.error));
            }
        })
        .catch((error) => dispatch(failureDisputes({body: {message: error.message}})));
}

export const disputHistoryAction = (id)=> {
    return async () => {
        return await api.post(Paths.GetDisputesHistory, {"id": parseInt(id)}, {redirect: 'follow'});
    }
}

export const updateDisputAction = (id, status)=> {
    return async () => {
        return await api.post(Paths.UpdateDispute, {"id": parseInt(id), "status": parseInt(status)}, {redirect: 'follow'});
    }
}
