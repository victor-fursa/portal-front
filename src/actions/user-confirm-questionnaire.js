import {Paths} from "@/*/paths.config.js";
import api from "@actions/api.js";


export const userConfirmQuestionnaire = ()=> {
    return async () => {
        return await api.post(
            Paths.ConfirmQuestionnaire, {}, {redirect: 'follow'}
        );

    }
}