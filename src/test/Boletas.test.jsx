import { test, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import BoletaAdmin from "../pages/admin/BoletaAdmin";
import { obtenerPedido, obtenerBoletaPedido } from "../assets/js/pedidos";
vi.mock("../assets/js/pedidos", () => ({ obtenerPedido: vi.fn(), obtenerBoletaPedido: vi.fn() }));
const pedido = { id: 1, numero: "PED-000001", fecha: "03-12-2026", cliente: "Ana", email: "", estado: "pendiente", productos: [], subtotal: 10000, descuento: 0, costoEnvio: 0, total: 10000 };
function abrir() { render(<MemoryRouter initialEntries={["/admin/pedidos/1/boleta"]}><Routes><Route path="/admin/pedidos/:id/boleta" element={<BoletaAdmin />} /></Routes></MemoryRouter>); }
beforeEach(() => { vi.clearAllMocks(); obtenerPedido.mockResolvedValue(pedido); obtenerBoletaPedido.mockResolvedValue(null); });
test("un pedido pendiente muestra comprobante y no inventa una boleta", async () => {
    abrir(); expect(await screen.findByRole("heading", { name: "Detalle del pedido" })).toBeInTheDocument();
    expect(screen.getByText(/La boleta se emite al entregar/)).toBeInTheDocument();
    expect(screen.queryByRole("table", { name: "Detalle de la boleta" })).not.toBeInTheDocument();
});
test("muestra el folio y los importes persistidos de la boleta", async () => {
    obtenerBoletaPedido.mockResolvedValue({ id: 10, numero: "BOL-000010", pedidoNumero: "PED-000001", fechaEmision: "2026-12-03", cliente: "Ana", metodoPago: "efectivo", porcentaje: 10, subtotal: 10000, descuento: 1000, costoEnvio: 0, total: 9000, detalles: [{ id: 3, nombre: "Torta original", cantidad: 2, precioUnitario: 5000, subtotal: 10000 }] });
    abrir(); expect(await screen.findByText("Boleta BOL-000010")).toBeInTheDocument();
    expect(screen.getByRole("table", { name: "Detalle de la boleta" })).toHaveTextContent("Torta original");
    expect(screen.getByText("Total: $9.000")).toBeInTheDocument();
    expect(screen.queryByText(/La boleta se emite al entregar/)).not.toBeInTheDocument();
});
test("un pedido cancelado no se presenta como venta", async () => {
    obtenerPedido.mockResolvedValue({ ...pedido, estado: "cancelado" }); abrir();
    expect(await screen.findByText("Pedido cancelado. No se emitió boleta.")).toBeInTheDocument();
});
