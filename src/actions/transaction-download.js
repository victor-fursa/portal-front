import {Paths, API, PROJECT_HEADER} from "@/*/paths.config.js";


export const transactionDownloadAction = (id)=> {
    return async () => {
        return  await fetch(API + Paths.DownloadTransaction + '?token=' + localStorage.getItem("jwt") + '&id=' + id, {
            method: 'GET',
            headers: {
                "Content-Type": "application/json",
                'App-Project': PROJECT_HEADER,
            },
            redirect: 'follow',
        });
    }
}