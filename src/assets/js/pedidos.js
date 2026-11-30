import api from "../../api";
export async function obtenerPedidos() { return (await api.get("/pedidos")).data; }
export async function obtenerPedido(id) { return (await api.get(`/pedidos/${id}`)).data; }
export async function cambiarEstadoPedido(id, estado) { return (await api.put(`/pedidos/${id}/estado`, { estado })).data; }
