import {Paths} from "@/*/paths.config.js";
import api from "@actions/api.js";


export const reportTemplateCreate = (payload)=> {
    return async () => {
        return await api.post(Paths.ReportTemplateCreate, payload, {redirect: 'follow'});
    }
}
export const reportTemplateList = ()=> {
    return async () => {
        return await api.post(Paths.ReportTemplateList, {}, {redirect: 'follow'});
    }
}
export const reportTemplateDelete = (id)=> {
    return async () => {
        return await api.post(Paths.ReportTemplateDelete, {id: id}, {redirect: 'follow'});
    }
}