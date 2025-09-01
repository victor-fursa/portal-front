import {Paths} from "@/*/paths.config.js";
import api from "@actions/api.js";


export const verificationGetLink = ()=> {
    return async () => {
        return await api.post(
            Paths.VerificationGetLink, {}, {redirect: 'follow'}
        );

    }
}