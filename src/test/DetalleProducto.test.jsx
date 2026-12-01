import { beforeEach, test, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import DetalleProducto from "../pages/DetalleProducto";
import { obtenerProductos } from "../assets/js/Datos";

vi.mock("../assets/js/Datos", () => ({ obtenerProductos: vi.fn(), productosDelCatalogo: () => [] }));
beforeEach(() => { localStorage.clear(); vi.clearAllMocks(); });

function mostrar(ruta = "/productos/1") {
    render(<MemoryRouter initialEntries={[ruta]}><Routes>
        <Route path="/productos/:id" element={<DetalleProducto />} />
        <Route path="/admin/productos/:id" element={<DetalleProducto />} />
    </Routes></MemoryRouter>);
}

test("un catálogo vacío termina la carga e informa que el producto no existe", async () => {
    obtenerProductos.mockResolvedValue([]);
    mostrar();
    expect(await screen.findByRole("heading", { name: "Producto no encontrado" })).toBeInTheDocument();
    expect(screen.queryByText("Cargando producto...")).not.toBeInTheDocument();
});

test("un fallo de conexión muestra el error y no informa que el producto no existe", async () => {
    obtenerProductos.mockRejectedValue(new Error("No se pudo conectar con el backend."));
    mostrar();
    expect(await screen.findByRole("alert")).toHaveTextContent("No se pudo conectar con el backend.");
    expect(screen.queryByText("Producto no encontrado")).not.toBeInTheDocument();
});

test("el detalle administrativo no permite cantidades ni compra y vuelve a administración", async () => {
    obtenerProductos.mockResolvedValue([{ id: 1, nombre: "Torta", precio: 1000, stock: 3, imagen: "/img/torta.jpg" }]);
    mostrar("/admin/productos/1");
    expect(await screen.findByRole("heading", { name: "Torta" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Aumentar cantidad" })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Agregar al carrito" })).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "← Volver a productos" })).toHaveAttribute("href", "/admin/productos");
});
