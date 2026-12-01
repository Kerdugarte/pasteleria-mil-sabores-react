import { useState, useEffect } from "react";
import api from "../api";
import { useNavigate, NavLink, Navigate, Outlet } from "react-router-dom";
import { obtenerSesion, cerrarSesion, guardarSesion } from "../assets/js/usuarios";
function MiCuenta() {
    const [usuario, setUsuario] = useState(obtenerSesion);
    const email = usuario?.email;
    const [error, setError] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        let activo = true;
        if (!email) return;
        api.get("/usuarios/mi-perfil").then(({ data }) => {
            if (!activo) return;
            guardarSesion(data);
            setUsuario({ ...data, rol: data.rol.toLowerCase() });
        }).catch((error) => { if (activo) setError(error.message); });
        return () => { activo = false; };
    }, [email]);
    useEffect(() => {
        function actualizar() { setUsuario(obtenerSesion()); }
        window.addEventListener("sesionActualizada", actualizar);
        return () => window.removeEventListener("sesionActualizada", actualizar);
    }, []);
    function salir() {
        cerrarSesion();
        navigate("/login", { replace: true });
    }

    if (!usuario) {
        return <Navigate to="/login" replace />;
    }

    if (usuario.rol !== "cliente") {
        return <Navigate to="/admin" replace />;
    }

    return (
        <main className="container py-5 cuenta-cliente">
            {error && <p role="alert">{error}</p>}
            <header className="encabezado-cuenta-cliente">
                <h1 className="letra-titulos">Mi cuenta</h1>
                <p>Hola, {usuario.nombre}. Bienvenido a Mil Sabores.</p>
            </header>

            <div className="row g-4 texto-general">
                <div className="col-12 col-lg-4">
                    <section className="tarjeta-cuenta-cliente text-center">
                        <div className="avatar-cuenta-cliente" aria-hidden="true">
                            {usuario.nombre.charAt(0).toUpperCase()}
                        </div>
                        <h2>{usuario.nombre}</h2>
                        <p>Cliente de Pastelería Mil Sabores</p>
                        <nav aria-label="Secciones de mi cuenta" className="secciones-cuenta-cliente">
                            <NavLink to="/mi-cuenta" end>Mis datos</NavLink>
                            <NavLink to="/mi-cuenta/direcciones">Mis direcciones</NavLink>
                            <NavLink to="/mi-cuenta/metodos-pago">Métodos de pago</NavLink>
                            <NavLink to="/mi-cuenta/pedidos">Mis pedidos</NavLink>
                        </nav>
                        <button type="button" className="boton-cliente boton-cliente-secundario" onClick={salir}>
                            Cerrar sesión
                        </button>
                    </section>
                </div>

                <div className="col-12 col-lg-8">
                    <Outlet context={usuario} />
                </div>
            </div>
        </main>
    );
}

export default MiCuenta;
