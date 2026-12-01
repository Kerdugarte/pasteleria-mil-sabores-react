import { beforeEach, describe, test, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import ConfirmarAccion from "../components/ConfirmarAccion";

beforeEach(() => {
    HTMLDialogElement.prototype.showModal = vi.fn(function () { this.setAttribute("open", ""); });
    HTMLDialogElement.prototype.close = vi.fn(function () { this.removeAttribute("open"); });
});

describe("Confirmación de eliminación", () => {
    test("cancelar conserva el registro y cierra la ventana", () => {
        const eliminar = vi.fn();
        const cancelar = vi.fn();
        render(<ConfirmarAccion mensaje="¿Eliminar esta consulta?" alConfirmar={eliminar} alCancelar={cancelar} />);
        fireEvent.click(screen.getByRole("button", { name: "Cancelar" }));
        expect(cancelar).toHaveBeenCalledOnce();
        expect(eliminar).not.toHaveBeenCalled();
    });

    test("confirmar ejecuta la eliminación una sola vez y bloquea los botones mientras espera", async () => {
        let terminar;
        const eliminar = vi.fn(() => new Promise((resolve) => { terminar = resolve; }));
        const cancelar = vi.fn();
        render(<ConfirmarAccion mensaje="¿Eliminar esta consulta?" alConfirmar={eliminar} alCancelar={cancelar} />);
        fireEvent.click(screen.getByRole("button", { name: "Eliminar" }));
        expect(screen.getByRole("button", { name: "Eliminando..." })).toBeDisabled();
        expect(screen.getByRole("button", { name: "Cancelar" })).toBeDisabled();
        terminar();
        await vi.waitFor(() => expect(cancelar).toHaveBeenCalledOnce());
        expect(eliminar).toHaveBeenCalledOnce();
    });
});
