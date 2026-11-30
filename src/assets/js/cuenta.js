import api from "../../api";
export async function obtenerCuenta() { return (await api.get("/cuenta")).data; }
export async function guardarDireccion(datos) {
    return (datos.id ? await api.put(`/cuenta/direcciones/${datos.id}`, datos) : await api.post("/cuenta/direcciones", { ...datos, id: null })).data;
}
export async function eliminarDireccion(id) { await api.delete(`/cuenta/direcciones/${id}`); }
export async function guardarMetodoPago(metodoPago) { await api.put("/cuenta/metodo-pago", { metodoPago }); }
export const metodosPago = [
    { valor: "efectivo", nombre: "Efectivo al recibir o retirar" },
    { valor: "tarjeta", nombre: "Tarjeta al recibir o retirar" }
];
