import {Paths, API} from "@/*/paths.config.js";
import api from "@actions/api.js";


export const pointKeyCreateAction = (payload)=> {
    return async () => {
        return await api.post(Paths.CreatePointKey, payload, {redirect: 'follow'});
    }
}