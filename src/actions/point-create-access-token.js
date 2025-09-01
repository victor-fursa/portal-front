import {Paths} from "@/*/paths.config.js";
import api from "@actions/api.js";


export const pointCreateAccessTokenAction = (payload)=> {
    return async () => {
        return  await api.post(Paths.CreateAccessTokenPoint, payload, {
            redirect: 'follow',
        });
    }
}