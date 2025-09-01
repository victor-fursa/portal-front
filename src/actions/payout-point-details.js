import {Paths} from "@/*/paths.config.js";
import api from "@actions/api.js";


export const payoutPointDetailsAction = (id)=> {
    return async () => {
        return await api.post(Paths.ViewPayoutPoint, {"merchant_point_id": parseInt(id)}, {redirect: 'follow'});
    }
}