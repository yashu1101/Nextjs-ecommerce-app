import axios from "axios";

const isProduction = process.env.NODE_ENV === "production";

export const api = axios.create({
    baseURL: isProduction
        ? "https://nextjs-ecommerce-app-8wbm.onrender.com/api/"
        : "http://localhost:1101/api/",
    withCredentials: true,
});