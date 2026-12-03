import { beforeEach, describe, test, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Login from "../pages/Login";


import { registrarUsuario } from "../services/authService";
vi.mock("../services/authService", () => ({ iniciarSesion: vi.fn(), registrarUsuario: vi.fn() }));



describe("Registro de clientes", () => {
    beforeEach(() => {
        localStorage.clear();
        vi.clearAllMocks();
    });

    test("muestra un error si hay campos vacíos", () => {
        render(
            <MemoryRouter>
                <Login />
            </MemoryRouter>
        );

        fireEvent.click(
            screen.getByRole("button", { name: "Registrarme" })
        );

        expect(
            screen.getByText("Debes completar todos los campos.")
        ).toBeInTheDocument();

        expect(localStorage.getItem("usuarios")).toBeNull();
    });

    test("crea una cuenta con datos válidos", async () => {
        registrarUsuario.mockResolvedValueOnce({ id: 2 });
        render(
            <MemoryRouter>
                <Login />
            </MemoryRouter>
        );

        fireEvent.change(screen.getByLabelText("Nombre completo"), {
            target: { value: "Ana Pérez" },
        });

        fireEvent.change(
            screen.getByLabelText("Email", { selector: "#emailRegistro" }),
            { target: { value: "ana@gmail.com" } }
        );

        fireEvent.change(screen.getByLabelText("Fecha de nacimiento"), {
            target: { value: "2000-05-15" },
        });

        fireEvent.change(
            screen.getByLabelText("Contraseña", {
                selector: "#passwordRegistro",
            }),
            { target: { value: "1234" } }
        );

        fireEvent.change(screen.getByLabelText("Repetir contraseña"), { target: { value: "diferente" } });
        fireEvent.click(screen.getByRole("button", { name: "Registrarme" }));
        expect(screen.getByRole("alert")).toHaveTextContent("Las contraseñas no coinciden.");
        expect(registrarUsuario).not.toHaveBeenCalled();
        fireEvent.change(screen.getByLabelText("Repetir contraseña"), { target: { value: "1234" } });
        fireEvent.click(screen.getByRole("button", { name: "Registrarme" }));

        expect(
            await screen.findByText("Cuenta creada correctamente. Ya puedes ingresar.")
        ).toBeInTheDocument();

        expect(screen.getByLabelText("Repetir contraseña")).toHaveValue("");
        expect(registrarUsuario).toHaveBeenCalledWith({
            nombre: "Ana Pérez", email: "ana@gmail.com", password: "1234", fechaNacimiento: "2000-05-15"
        });
        expect(localStorage.getItem("usuarios")).toBeNull();
    });
});
