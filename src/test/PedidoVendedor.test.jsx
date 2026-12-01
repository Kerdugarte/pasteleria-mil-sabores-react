import { beforeEach, test, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import NuevoPedido from "../pages/admin/NuevoPedido";
import PedidosAdmin from "../pages/admin/PedidosAdmin";
import { obtenerProductos } from "../assets/js/Datos";
import { obtenerClientesPedido, registrarPedidoVendedor, obtenerPedidos } from "../assets/js/pedidos";
vi.mock("../assets/js/Datos", () => ({ obtenerProductos: vi.fn() }));
vi.mock("../assets/js/pedidos", () => ({ obtenerClientesPedido: vi.fn(), registrarPedidoVendedor: vi.fn(), obtenerPedidos: vi.fn(), cambiarEstadoPedido: vi.fn() }));
vi.mock("../assets/js/usuarios", () => ({ obtenerSesion: () => ({ rol: "vendedor" }) }));

beforeEach(() => {
    vi.clearAllMocks();
    obtenerClientesPedido.mockResolvedValue([{ id: 7, nombre: "Ana", email: "ana@example.com" }]);
    obtenerProductos.mockResolvedValue([{ id: 1, nombre: "Torta", precio: 10000, stock: 5 }]);
});

test("el vendedor registra productos para el cliente y abre el comprobante", async () => {
    registrarPedidoVendedor.mockResolvedValue({ id: 10 });
    render(<MemoryRouter initialEntries={["/admin/pedidos/nuevo"]}><Routes>
        <Route path="/admin/pedidos/nuevo" element={<NuevoPedido />} />
        <Route path="/admin/pedidos/:id/boleta" element={<p>Comprobante del pedido</p>} />
    </Routes></MemoryRouter>);
    fireEvent.change(await screen.findByLabelText("Cliente"), { target: { value: "7" } });
    fireEvent.change(screen.getByLabelText("Producto 1"), { target: { value: "1" } });
    fireEvent.change(screen.getByLabelText("Cantidad"), { target: { value: "2" } });
    fireEvent.change(screen.getByLabelText("Teléfono del cliente (opcional)"), { target: { value: "912345678" } });
    fireEvent.click(screen.getByRole("button", { name: "Registrar pedido" }));
    expect(await screen.findByText("Comprobante del pedido")).toBeInTheDocument();
    expect(registrarPedidoVendedor).toHaveBeenCalledWith({ clienteId: 7, compra: { intento: expect.any(String), productos: [{ id: 1, cantidad: 2 }], entrega: expect.objectContaining({ nombre: "Ana", telefono: "912345678", tipo: "retiro" }) } });
});

test("el vendedor filtra por estado sin tener controles para modificarlo", async () => {
    obtenerPedidos.mockResolvedValue([
        { id: 1, numero: "PED-1", cliente: "Ana", total: 1000, estado: "pendiente" },
        { id: 2, numero: "PED-2", cliente: "Luis", total: 2000, estado: "entregado" },
    ]);
    render(<MemoryRouter><PedidosAdmin /></MemoryRouter>);
    expect(await screen.findByText("PED-1")).toBeInTheDocument();
    expect(screen.getAllByRole("combobox")).toHaveLength(1);
    fireEvent.change(screen.getByLabelText("Mostrar pedidos"), { target: { value: "entregado" } });
    expect(screen.getByText("PED-2")).toBeInTheDocument();
    expect(screen.queryByText("PED-1")).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "+ Nuevo pedido" })).toHaveAttribute("href", "/admin/pedidos/nuevo");
});

test("el vendedor registra sin cuentas de clientes disponibles", async () => {
    obtenerClientesPedido.mockResolvedValue([]);
    obtenerProductos.mockResolvedValue([{ id: 1, nombre: "Torta", precio: 10000, stock: 5 }, { id: 2, nombre: "Galletas", precio: 2000, stock: 10 }]);
    registrarPedidoVendedor.mockResolvedValue({ id: 10 });
    render(<MemoryRouter initialEntries={["/admin/pedidos/nuevo"]}><Routes>
        <Route path="/admin/pedidos/nuevo" element={<NuevoPedido />} />
        <Route path="/admin/pedidos/:id/boleta" element={<p>Comprobante del pedido</p>} />
    </Routes></MemoryRouter>);
    fireEvent.change(await screen.findByLabelText("Nombre del cliente"), { target: { value: "Ana" } });
    fireEvent.change(screen.getByLabelText("Producto 1"), { target: { value: "1" } });
    fireEvent.change(screen.getByLabelText("Cantidad"), { target: { value: "2" } });
    fireEvent.click(screen.getByRole("button", { name: "Agregar otro producto" }));
    fireEvent.change(screen.getByLabelText("Producto 2"), { target: { value: "2" } });
    fireEvent.click(screen.getByRole("button", { name: "Registrar pedido" }));
    expect(await screen.findByText("Comprobante del pedido")).toBeInTheDocument();
    expect(registrarPedidoVendedor).toHaveBeenCalledWith({ clienteId: null, compra: { intento: expect.any(String), productos: [{ id: 1, cantidad: 2 }, { id: 2, cantidad: 1 }], entrega: expect.objectContaining({ nombre: "Ana", telefono: "", tipo: "retiro" }) } });
});
