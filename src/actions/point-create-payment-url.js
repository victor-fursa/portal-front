import {Paths} from "@/*/paths.config.js";
import api from "@actions/api.js";


export const pointCreatePaymentUrlAction = (payload)=> {
    return async () => {
        return await api.post(Paths.PaymentUrlCreate, payload, {redirect: 'follow'});
    }
}