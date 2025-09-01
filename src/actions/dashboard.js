import {Paths} from "@/*/paths.config.js";
import {
    pendingDashboard,
    pendingMerchants,
    successMerchants,
    successDashboard,
    failureMerchants,
    failureDashboard
} from "@actions/actions.js";
import api from "@actions/api.js";



export const dashboardAction = (startDate, endDate, merchantId, merchantsPointId) => (dispatch)=> {
    dispatch(pendingDashboard());
    if (!merchantId) {
        dispatch(pendingMerchants());
        api.post(Paths.GetMerchants, {}, {
            redirect: 'follow',
        })
            .then(response => response.data)
            .then(response => {
                if(response.status === 2){
                    dispatch(successMerchants(response.data));
                    fetchData(dispatch, startDate, endDate, response.data.merchants?.length ? response.data.merchants[0].id : null, merchantsPointId)
                } else {
                    dispatch(failureMerchants(response.error));
                }
            })
            .catch((error) => dispatch(failureMerchants({body: {message: error.message}})));
    } else  {
        fetchData(dispatch, startDate, endDate, merchantId, merchantsPointId)
    }
}

export const merChantsAction = () => (dispatch)=> {
    dispatch(pendingMerchants());
    api.post(Paths.GetMerchants, {}, {
        redirect: 'follow',
    })
        .then(response => response.data)
        .then(response => {
            if(response.status === 2){
                dispatch(successMerchants(response.data));
            } else {
                dispatch(failureMerchants(response.error));
            }
        })
        .catch((error) => dispatch(failureMerchants({body: {message: error.message}})));
}

const fetchData = (dispatch, startDate, endDate, merchantId, merchantsPointId)=> {
    const body = {
        "date_from": startDate,
        "date_to": endDate,
        "merchant_id": merchantId ? merchantId : null,
        "merchants_point_id": merchantsPointId ? merchantsPointId : null
    };
    api.post(Paths.GetDashboard, body, {
        redirect: 'follow',
    })
        .then(response => response.data)
        .then(response => {
            if(response.status === 2){
                dispatch(successDashboard(response.data));
            } else {
                dispatch(failureDashboard(response.error));
            }
        })
        .catch((error) => dispatch(failureDashboard({body: {message: error.message}})));
}