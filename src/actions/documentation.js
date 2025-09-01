import {Paths} from "@/*/paths.config.js";
import api from "@actions/api.js";

export const fetchDocumentation = async () => {
    const res = await api.post(Paths.GetDocumentation, {}, { redirect: "follow" });
    return JSON.parse(res.data.data.data);
};