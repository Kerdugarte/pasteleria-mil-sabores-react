import { beforeEach, describe, expect, test, vi } from "vitest";
const conexion = vi.hoisted(() => ({ peticion: null, correcta: null, fallo: null, renovar: vi.fn() }));
vi.mock("axios", () => ({ default: {
    create: () => ({ interceptors: {
        request: { use: (funcion) => { conexion.peticion = funcion; } },
        response: { use: (correcta, fallo) => { conexion.correcta = correcta; conexion.fallo = fallo; } }
    } }), post: conexion.renovar
} }));
import "../api";
import { guardarSesion, cerrarSesion, obtenerSesion } from "../assets/js/sesion";
describe("Conexión autenticada", () => {
    beforeEach(() => { localStorage.clear(); vi.clearAllMocks(); });
    test("envía el token y lo renueva antes de que venza", async () => {
        guardarSesion({ nombre: "Ana", email: "ana@example.com", rol: "CLIENTE" }, "anterior", 120);
        conexion.renovar.mockResolvedValueOnce({ data: {
            token: "nuevo", expiraEn: 3600, usuario: { nombre: "Ana", email: "ana@example.com", rol: "CLIENTE" }
        } });
        const configuracion = await conexion.peticion({ url: "/pedidos", headers: {} });
        expect(configuracion.headers.Authorization).toBe("Bearer nuevo");
        expect(localStorage.getItem("token")).toBe("nuevo");
        expect(obtenerSesion().rol).toBe("cliente");
        const siguiente = await conexion.peticion({ url: "/pedidos", headers: {} });
        expect(siguiente.headers.Authorization).toBe("Bearer nuevo");
        expect(conexion.renovar).toHaveBeenCalledTimes(1);
        cerrarSesion();
        expect(obtenerSesion()).toBeNull();
    });
    test("permite login sin token y conserva los errores de validación del servidor", async () => {
        const publica = await conexion.peticion({ url: "/auth/login", headers: {} });
        expect(publica.headers.Authorization).toBeUndefined();
        expect(conexion.correcta({ data: [] })).toEqual({ data: [] });
        await expect(conexion.fallo({ response: { status: 400, data: { message: "Stock inválido" } }, config: { url: "/productos" } })).rejects.toMatchObject({ message: "Stock inválido" });
        await expect(conexion.fallo({ response: { status: 403, data: {} }, config: { url: "/usuarios" } })).rejects.toMatchObject({ message: "No tienes permiso para realizar esta acción." });
        await expect(conexion.fallo({ config: { url: "/productos" } })).rejects.toMatchObject({ message: "No se pudo conectar con el backend." });
    });
});
