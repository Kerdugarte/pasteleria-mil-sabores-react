import { describe, test, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Login from "../pages/Login";


import { iniciarSesion } from "../services/authService";
vi.mock("../services/authService", () => ({ iniciarSesion: vi.fn(), registrarUsuario: vi.fn() }));
beforeEach(() => { localStorage.clear(); vi.clearAllMocks(); });



describe('Inicio de sesion', () => {

    test('muestra u error con credenciales incorretas', async () => {
        localStorage.clear(); // limpiar 

        iniciarSesion.mockRejectedValueOnce({ response: { status: 401 } });
        render(
            <MemoryRouter>
                <Login /> //renderiso
            </MemoryRouter>
        );


        fireEvent.change(screen.getByLabelText("Email", { selector: "#emailLogin" }), {
            target: { value: "incorrecto@gmail.com" },
        });

        fireEvent.change(screen.getByLabelText("Contraseña", { selector: "#passwordLogin" }), {
            target: { value: "incorrecta" },
        });


        const botonEnPantalla = screen.getByRole('button', {
            name: "Ingresar"
        })


        fireEvent.click(botonEnPantalla);

        expect(await screen.findByText("Correo o contraseña incorrectos.")
        ).toBeInTheDocument();


    })


    test('guarda la sesión con credenciales correctas"', async () => {
        localStorage.clear(); // limpiar 

        iniciarSesion.mockResolvedValueOnce({
            token: "token-de-prueba", expiraEn: 3600,
            usuario: { id: 1, nombre: "Kerly", email: "kerly@gmail.com", rol: "CLIENTE" }
        });
        render(
            <MemoryRouter>
                <Login /> //renderiso
            </MemoryRouter>
        );


        fireEvent.change(screen.getByLabelText("Email", { selector: "#emailLogin" }), {
            target: { value: "kerly@gmail.com" },
        });

        fireEvent.change(screen.getByLabelText("Contraseña", { selector: "#passwordLogin" }), {
            target: { value: "1234" },
        });


        const botonEnPantalla = screen.getByRole('button', {
            name: "Ingresar"
        })


        fireEvent.click(botonEnPantalla);



        await waitFor(() => expect(localStorage.getItem("token")).toBe("token-de-prueba"));
        expect(iniciarSesion).toHaveBeenCalledWith("kerly@gmail.com", "1234");
        const usuario = JSON.parse(localStorage.getItem("usuarioActivo"));

        expect(usuario.email).toBe("kerly@gmail.com");
    })


})
