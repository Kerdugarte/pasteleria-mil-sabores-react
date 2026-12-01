import { beforeEach, test, expect, vi } from "vitest";
import { obtenerCarrito, guardarCarrito } from "../assets/js/carrito";
vi.mock("../assets/js/Datos", () => ({ productosDelCatalogo: () => [] }));
beforeEach(() => localStorage.clear());

test("retira productos eliminados y ajusta el stock con el catálogo actual, incluso si está vacío", () => {
    guardarCarrito([{ id: 1, stock: 8, precio: 1000, cantidad: 5 }, { id: 2, stock: 8, precio: 1000, cantidad: 1 }]);
    const actualizado = obtenerCarrito([{ id: 1, nombre: "Torta", stock: 2, precio: 2000 }]);
    expect(actualizado).toEqual([{ id: 1, nombre: "Torta", stock: 2, precio: 2000, cantidad: 2 }]);
    expect(obtenerCarrito([])).toEqual([]);
});
