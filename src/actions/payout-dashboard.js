import {Paths} from "@/*/paths.config.js";
import {
    pendingPayoutDashboard,
    pendingMerchants,
    successMerchants,
    successPayoutDashboard,
    failureMerchants,
    failurePayoutDashboard
} from "@actions/actions.js";
import api from "@actions/api.js";


export const dashboardPayoutAction = (startDate, endDate, merchantId, merchantsPointId) => (dispatch)=> {
    dispatch(pendingPayoutDashboard());
    if (!merchantId) {
        dispatch(pendingMerchants());
        api.post(Paths.GetMerchants, {}, {
            redirect: 'follow',
        })
            .then(response => response.data)
            .then(response => {
                if(response.status === 2){
                    dispatch(successMerchants(response.data));
                    fetchPayoutData(dispatch, startDate, endDate, response.data.merchants?.length ? response.data.merchants[0].id : null, merchantsPointId)
                } else {
                    dispatch(failureMerchants(response.error));
                }
            })
            .catch((error) => dispatch(failureMerchants({body: {message: error.message}})));
    } else  {
        fetchPayoutData(dispatch, startDate, endDate, merchantId, merchantsPointId)
    }
}

const fetchPayoutData = (dispatch, startDate, endDate, merchantId, merchantsPointId)=> {
    const body = {
        "date_from": startDate,
        "date_to": endDate,
        "merchant_id": merchantId ? merchantId : null,
        "merchants_point_id": merchantsPointId ? merchantsPointId : null
    };
    api.post(Paths.GetPayoutDashboard, body, {
        redirect: 'follow',
    })
        .then(response => response.data)
        .then(response => {
            if(response.status === 2){
                dispatch(successPayoutDashboard(response.data));
            } else {
                dispatch(failurePayoutDashboard(response.error));
            }
        })
        .catch((error) => dispatch(failurePayoutDashboard({body: {message: error.message}})));
}