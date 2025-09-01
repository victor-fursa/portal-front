import {Paths} from "@/*/paths.config.js";
import api from "@actions/api.js";


export const transactionRefundAction = (id)=> {
    return async () => {
        return await api.post(Paths.RefundTransaction, {"id": parseInt(id)}, {redirect: 'follow'});
    }
}