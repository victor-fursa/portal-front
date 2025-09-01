import {Paths} from "@/*/paths.config.js";
import api from "@actions/api.js";


export const pointKeyGenerateAction = ()=> {
    return async () => {
        return await api.post(Paths.GeneratePointKey, {}, {redirect: 'follow'});
    }
}