import {Paths, API, PROJECT_HEADER} from "@/*/paths.config.js";


export const documentsDownloadAction = ()=> {
    return async () => {
        return await fetch(API + Paths.DownloadDocs + '?token=' + localStorage.getItem("jwt"), {
            method: 'GET',
            headers: {
                "Content-Type": "application/json",
                'App-Project': PROJECT_HEADER,
            },
        });
    }
}