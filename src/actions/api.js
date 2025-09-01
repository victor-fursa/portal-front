import axios from 'axios';
import {API, Paths, PROJECT_HEADER} from "@/*/paths.config.js";
import {Errors} from "@/*/errors.config.js";
import {successLogout} from "@actions/actions.js";

let store

export const injectStore = _store => {
    store = _store
}

const api = axios.create({
    baseURL: API,
    headers: {
        common: {
            'App-Project': PROJECT_HEADER,
            'Content-Type': 'application/json',
        }
    }
});

api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('jwt');
        if (token) {
            config.headers.Authorization = token;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

api.interceptors.response.use(
    async (response) => {
        if (response.data.status === 4 && response.data.error.errorCode === 403) {
            store.dispatch(successLogout());
        }
        if (response.data.status === 4 && response.data.error.errorCode === 1415) { //blocked user
            store.dispatch(successLogout());
        }
        const originalRequest = response.config;
        if (response.data.status === 4 && response.data.error.errorCode === Errors.USER_SESSION_NOT_FOUND) {
            if (originalRequest.url === Paths.GetNotifications) {
                return Promise.resolve({});
            }
            originalRequest._retry = true;
            const refreshToken = localStorage.getItem('refresh');
            const response = await axios.post(
                API + Paths.SecurityRefresh,
                {"refresh_token": refreshToken},
                {
                    headers: {
                        'App-Project': PROJECT_HEADER,
                        'Content-Type': 'application/json',
                    },
                    redirect: 'follow',
                }
            );
            if (response.data.status === 4) {
                store.dispatch(successLogout());
            }
            const token = response.data.data.jwt;

            localStorage.setItem('jwt', token);

            originalRequest.headers.Authorization = token;
            return axios(originalRequest);
        }

        return Promise.resolve(response);
    },
    async (error) => error
);

export default api