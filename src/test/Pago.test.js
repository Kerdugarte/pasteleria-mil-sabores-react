import { beforeEach, describe, test, expect, vi } from "vitest";
import api from "../api";
import { confirmarCompra } from "../assets/js/pago";
vi.mock("../api", () => ({ default: { post: vi.fn() } }));
vi.mock("../assets/js/Datos", () => ({ productosDelCatalogo: () => [] }));
describe("Confirmación de compra", () => {
    const entrega = { nombre: "Ana", telefono: "912345678", tipo: "retiro", direccion: "", comuna: "", codigo: "", metodoPago: "efectivo" };
    beforeEach(() => {
        vi.clearAllMocks(); localStorage.clear();
        localStorage.setItem("carrito", JSON.stringify([{ id: 1, nombre: "Torta", precio: 10000, stock: 5, cantidad: 1 }]));
    });
    test("envía solo productos y cantidades y vacía el carrito al confirmar", async () => {
        api.post.mockResolvedValueOnce({ data: { id: 8, total: 9000 } });
        const pedido = await confirmarCompra("intento-1", entrega);
        expect(api.post).toHaveBeenCalledWith("/pedidos", { intento: "intento-1", productos: [{ id: 1, cantidad: 1 }], entrega });
        expect(pedido.total).toBe(9000);
        expect(localStorage.getItem("carrito")).toBeNull();
    });
    test("conserva el carrito cuando el servidor rechaza la compra", async () => {
        const anterior = localStorage.getItem("carrito");
        api.post.mockRejectedValueOnce(new Error("Stock insuficiente"));
        await expect(confirmarCompra("intento-2", entrega)).rejects.toThrow("Stock insuficiente");
        expect(localStorage.getItem("carrito")).toBe(anterior);
    });
});
