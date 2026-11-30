import api from "../../api";
import { obtenerCarrito } from "./carrito";
export function calcularCompra(carrito, primeraCompra, entrega = "retiro", codigo = "") {
    const subtotal = carrito.reduce((suma, item) => suma + item.precio * item.cantidad, 0);
    const porcentaje = codigo.trim().toUpperCase() === "DUOC40" ? 40 : primeraCompra ? 10 : 0;
    const descuento = Math.round(subtotal * porcentaje / 100);
    const costoEnvio = entrega === "envio" && subtotal <= 60000 ? 3000 : 0;
    return { subtotal, porcentaje, descuento, costoEnvio, total: subtotal - descuento + costoEnvio };
}
export async function confirmarCompra(intento, entrega) {
    const productos = obtenerCarrito().map(({ id, cantidad }) => ({ id, cantidad }));
    if (!productos.length) throw new Error("Agrega productos al carrito antes de continuar.");
    const respuesta = await api.post("/pedidos", { intento, entrega, productos });
    localStorage.removeItem("carrito");
    return respuesta.data;
}
