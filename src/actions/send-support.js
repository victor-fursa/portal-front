import {Paths} from "@/*/paths.config.js";
import api from "@actions/api.js";


export const supportSendAction = (payload)=> {
    return async () => {
        return await api.post(Paths.SupportSend, payload, {redirect: 'follow'});
    }
}