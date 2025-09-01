import {Paths} from "@/*/paths.config.js";
import api from "@actions/api.js";


export const pointDetailsAction = (id)=> {
    return async () => {
        return await api.post(Paths.ViewPoint, {"id": parseInt(id)}, {redirect: 'follow'});
    }
}