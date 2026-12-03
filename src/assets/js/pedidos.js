import api from "../../api";
export async function obtenerPedidos() { return (await api.get("/pedidos")).data; }
export async function obtenerPedido(id) { return (await api.get(`/pedidos/${id}`)).data; }
export async function cambiarEstadoPedido(id, estado) { return (await api.put(`/pedidos/${id}/estado`, { estado })).data; }

export async function obtenerClientesPedido() { return (await api.get("/pedidos/clientes")).data; }
export async function registrarPedidoVendedor(datos) { return (await api.post("/pedidos/mostrador", datos)).data; }

export async function obtenerBoletas() { return (await api.get("/boletas")).data; }
export async function obtenerBoletaPedido(id) {
    try { return (await api.get(`/pedidos/${id}/boleta`)).data; }
    catch (error) { if (error.response?.status === 404) return null; throw error; }
}
