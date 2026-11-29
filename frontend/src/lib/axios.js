import axios from "axios";

export const api = axios.create({
    // baseURL: "https://luxerio-backend.onrender.com/api/",
    baseURL: "https://nextjs-ecommerce-app-8wbm.onrender.com/api/",
    withCredentials: true,
});