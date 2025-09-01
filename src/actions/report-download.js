import {Paths} from "@/*/paths.config.js";
import api from "@actions/api.js";


export const reportDownloadAction = (id)=> {
    return async () => {
        return await api.post(Paths.ReportDownload, {"id": parseInt(id)}, {redirect: 'follow'});
    }
}

export const reportRefreshAction = (id)=> {
    return async () => {
        return await api.post(Paths.ReportRefresh, {"id": parseInt(id)}, {redirect: 'follow'});
    }
}