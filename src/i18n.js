import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import HttpApi from 'i18next-http-backend';
import {Paths, API, PROJECT_HEADER} from "@/*/paths.config.js";


const options = {
    loadPath: API + Paths.GetTranslation,
    customHeaders: {
        'App-Project': PROJECT_HEADER,
    },
    parse: function(response) {
        return JSON.parse(response).data.reduce((result, item) => {
            result[item.key] = item.value;
            return result;
        }, {});
    },

    parseLoadPayload: function(language, namespaces) {
        let lang = "en_US";
        if (language === 'ua') {
            lang = "uk_UA";
        }
        return { "language": lang }
    },
}

i18n
    .use(HttpApi) // passes i18n down to react-i18next
    .use(initReactI18next) // passes i18n down to react-i18next
    .init({
        backend: options,
        lng: "en",

        interpolation: {
            escapeValue: false // react already safes from xss
        }
    });

export default i18n;