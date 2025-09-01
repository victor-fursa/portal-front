import {Paths, API, Language} from "@/*/paths.config.js";
import {failureMenu, pendingMenu, successMenu} from "@actions/actions.js";
import api from "@actions/api.js";

export const menuAction = () => (dispatch)=> {
    dispatch(pendingMenu());
    api.post(Paths.GetMenu, {"language": Language}, {
        redirect: 'follow',
    })
        .then(response => response.data)
        .then(response => {
            if(response.status === 2){
                dispatch(successMenu(response.data));
            } else {
                dispatch(failureMenu(response.error));
            }
        })
        .catch((error) => dispatch(failureMenu({body: {message: error.message}})));
}