import { beforeEach, test, expect } from "vitest";
import { guardarSesion, cerrarSesion } from "../assets/js/sesion";

const cliente = { id: 1, nombre: "Cliente", email: "cliente@example.com", rol: "CLIENTE" };

beforeEach(() => localStorage.clear());

test("cerrar sesión elimina el carrito para que otra persona no lo reciba", () => {
    guardarSesion(cliente, "token", 3600);
    localStorage.setItem("carrito", '[{"id":1,"cantidad":2}]');
    cerrarSesion();
    expect(localStorage.getItem("carrito")).toBeNull();
    expect(localStorage.getItem("usuarioActivo")).toBeNull();
});

test("cambiar de cuenta elimina el carrito anterior", () => {
    guardarSesion(cliente, "token", 3600);
    localStorage.setItem("carrito", "[]");
    guardarSesion({ ...cliente, id: 2, email: "otro@example.com" }, "otro-token", 3600);
    expect(localStorage.getItem("carrito")).toBeNull();
});

test("renovar la sesión del mismo cliente conserva su carrito", () => {
    guardarSesion(cliente, "token", 3600);
    localStorage.setItem("carrito", '[{"id":1,"cantidad":2}]');
    guardarSesion(cliente, "token-renovado", 3600);
    expect(JSON.parse(localStorage.getItem("carrito"))).toEqual([{ id: 1, cantidad: 2 }]);
});

test("el carrito de invitado se conserva al iniciar sesión para completar la compra", () => {
    localStorage.setItem("carrito", '[{"id":1,"cantidad":2}]');
    cerrarSesion();
    guardarSesion(cliente, "token", 3600);
    expect(JSON.parse(localStorage.getItem("carrito"))).toEqual([{ id: 1, cantidad: 2 }]);
});
