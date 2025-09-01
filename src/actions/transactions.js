import {Paths} from "@/*/paths.config.js";
import api from "@actions/api.js";
import {pendingTransactions, successTransactions, failureTransactions} from "@actions/actions.js";

export const transactionAction = (payload, pagination, isAdditional) => (dispatch)=> {
    dispatch(pendingTransactions());
    const defaultFilters = {
        payment_status_id: null,
        transaction_id: null,
        merchant_point_id: null,
        uuid: null,
        bank_name: null,
        order_id: null,
        date_from: null,
        date_to: null,
        arn: null,
        amount: null,
        currency: null,
        country_code: null,
        bin: null,
        method: null,
    };
    const body = {
        ...defaultFilters,
        ...payload,
        pagination: pagination,
    };
    api.post(Paths.GetTransactionsV2, body, {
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
                dispatch(successTransactions(response.data));
            } else {
                dispatch(failureTransactions(response.error));
            }
        })
        .catch((error) => dispatch(failureTransactions({body: {message: error.message}})));
}