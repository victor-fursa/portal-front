import {Paths, API} from "@/*/paths.config.js";
import api from "@actions/api.js";


export const transactionDetailsAction = (id)=> {
    return async () => {
        return await api.post(Paths.ViewTransaction, {"id": parseInt(id)}, {redirect: 'follow'});
    }
}