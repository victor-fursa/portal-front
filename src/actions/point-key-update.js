import {Paths, API} from "@/*/paths.config.js";
import api from "@actions/api.js";


export const pointKeyUpdateAction = (payload)=> {
    return async () => {
        return await api.post(Paths.UpdatePointKey, payload, {redirect: 'follow'})
    }
}