import {Paths} from "@/*/paths.config.js";
import api from "@actions/api.js";

export const transactionCreateListReportAction = (filters, fields, type) => {
    return async () => {
        const defaultFilters = {
            payment_status_id: null,
            transaction_id: null,
            merchant_point_id: null,
            uuid: null,
            order_id: null,
            date_from: null,
            date_to: null,
        };
        const body = JSON.stringify({
            ...defaultFilters, ...filters, transaction_fields: fields, file_type: type
        });
        return await api.post(Paths.CreateTransactionListReport, body, {redirect: 'follow'});
    }
}