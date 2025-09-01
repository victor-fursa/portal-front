import {Paths} from "@/*/paths.config.js";
import api from "@actions/api.js";
import {pendingPayoutTransactions, successPayoutTransactions, failurePayoutTransactions} from "@actions/actions.js";

export const payoutTransactionAction = (payload, pagination, isAdditional) => (dispatch)=> {
    dispatch(pendingPayoutTransactions());
    const defaultFilters = {
        payment_status_id: null,
        transaction_id: null,
        merchant_point_id: null,
        bank_name: null,
        date_from: null,
        date_to: null,
        amount: null,
        currency: null,
        country_code: null,
    };
    const body = {
        ...defaultFilters,
        ...payload,
        pagination: pagination,
    };
    api.post(Paths.GetPayoutTransactions, body, {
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
                dispatch(successPayoutTransactions(response.data));
            } else {
                dispatch(failurePayoutTransactions(response.error));
            }
        })
        .catch((error) => dispatch(failurePayoutTransactions({body: {message: error.message}})));
}