import axios from "axios";
import { cerrarSesion, guardarSesion } from "./assets/js/sesion";
const baseURL = import.meta.env.VITE_API_URL || "http://localhost:8089/api/v1";
const api = axios.create({ baseURL, timeout: 15000 });
let renovacion;
api.interceptors.request.use(async (config) => {
    let token = localStorage.getItem("token");
    const expira = Number(localStorage.getItem("sesionExpira"));
    if (token && !config.url.startsWith("/auth/")) {
        if (Date.now() >= expira) {
            cerrarSesion();
            window.location.assign("/login");
            throw new Error("Tu sesión terminó. Vuelve a ingresar.");
        }
        if (expira - Date.now() < 300000) {
            if (!renovacion) {
                renovacion = axios.post(`${baseURL}/auth/renovar`, null, {
                    headers: { Authorization: `Bearer ${token}` }, timeout: 15000
                }).then(({ data }) => {
                    guardarSesion(data.usuario, data.token, data.expiraEn);
                    return data.token;
                }).catch((error) => { cerrarSesion(); window.location.assign("/login"); throw error; })
                  .finally(() => { renovacion = null; });
            }
            token = await renovacion;
        }
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});
api.interceptors.response.use((respuesta) => respuesta, (error) => {
    if (error.response?.status === 401 && !error.config?.url.startsWith("/auth/")) {
        cerrarSesion();
        window.location.assign("/login");
    }
    error.message = error.response?.data?.message || (error.response?.status === 403
        ? "No tienes permiso para realizar esta acción." : error.response ? "No se pudo realizar la operación." : "No se pudo conectar con el backend.");
    return Promise.reject(error);
});
export default api;
