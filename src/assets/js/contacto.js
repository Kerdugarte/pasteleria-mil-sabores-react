import api from "../../api";
export async function obtenerMensajes() { return (await api.get("/mensajes")).data; }
export async function enviarMensaje(datos) { return (await api.post("/mensajes", datos)).data; }
export async function cambiarLectura(id, leido) { await api.put(`/mensajes/${id}`, { leido }); }
export async function eliminarMensaje(id) { await api.delete(`/mensajes/${id}`); }
