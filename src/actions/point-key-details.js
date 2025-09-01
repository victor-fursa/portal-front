import {Paths, API} from "@/*/paths.config.js";
import api from "@actions/api.js";


export const pointKeyDetailsAction = (id, keyId)=> {
    return async () => {
        return await api.post(
            Paths.ViewPointKey,
            {
                "public_key_id": parseInt(keyId),
                "merchant_point_id": parseInt(id)
            },
            {redirect: 'follow'}
        );

    }
}