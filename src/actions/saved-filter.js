import api from "@actions/api.js";
import {Paths} from "@/*/paths.config.js";

export const createFilterAction = (filters, name, type) => {
    return async () => {
        const defaultFilters = {
            payment_status_id: null,
            transaction_id: null,
            merchant_point_id: null,
            uuid: null,
            order_id: null,
            date_from: null,
            date_to: null,
            amount: null,
            currency: null,
            arn: null,
            country_code: null,
            bin: null,
            method: null,
            bank_name: null,

        };
        const body = JSON.stringify({
            ...defaultFilters, ...filters, name: name, type
        });
        return await api.post(Paths.CreatePaymentFilter, body, {redirect: 'follow'});
    }
}

export const createPayoutFilterAction = (filters, name, type) => {
    return async () => {
        const defaultFilters = {
            payment_status_id: null,
            transaction_id: null,
            merchant_point_id: null,
            date_from: null,
            date_to: null,
            amount: null,
            currency: null,
            country_code: null,
            bank_name: null,

        };
        const body = JSON.stringify({
            ...defaultFilters, ...filters, name: name, type
        });
        return await api.post(Paths.CreatePayoutFilter, body, {redirect: 'follow'});
    }
}
export const getFilters = (type) => {
    return async () => {
        return await api.post(Paths.GetPaymentFiltersList, {type: type}, {redirect: 'follow'});
    }
}
export const deleteFilter = (id) => {
    return async () => {
        return await api.post(Paths.DeletePaymentFilter, {id: id}, {redirect: 'follow'});
    }
}