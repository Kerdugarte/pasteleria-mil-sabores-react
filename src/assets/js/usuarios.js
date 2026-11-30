import api from "../../api";
import { guardarSesion } from "./sesion";
export { guardarSesion, obtenerSesion, cerrarSesion } from "./sesion";

export async function obtenerUsuarios() {
    return (await api.get("/usuarios")).data.map((usuario) => ({ ...usuario, rol: usuario.rol.toLowerCase() }));
}
export async function guardarUsuario(datos, id) {
    const usuario = id
        ? { nombre: datos.nombre, rol: datos.rol.toUpperCase() }
        : { nombre: datos.nombre, email: datos.email, password: datos.password, rol: datos.rol.toUpperCase() };
    return (id ? await api.put(`/usuarios/${id}`, usuario) : await api.post("/usuarios", usuario)).data;
}
export async function eliminarUsuario(id) {
    await api.delete(`/usuarios/${id}`);
}
export async function guardarPerfil(nombre) {
    const usuario = (await api.put("/usuarios/mi-perfil", { nombre })).data;
    guardarSesion(usuario);
    return { ...usuario, rol: usuario.rol.toLowerCase() };
}
