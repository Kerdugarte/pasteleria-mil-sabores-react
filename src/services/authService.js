import api from "../api";

export async function iniciarSesion(email, password) {
    const respuesta = await api.post("/auth/login", { email, password });
    return respuesta.data;
}

export async function registrarUsuario(datos) {
    const respuesta = await api.post("/auth/registro", datos);
    return respuesta.data;
}
