import ConfirmarAccion from "../../components/ConfirmarAccion";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { obtenerUsuarios, eliminarUsuario as borrarUsuario, obtenerSesion } from "../../assets/js/usuarios";

function UsuariosAdmin() {
    const [pendienteEliminar, setPendienteEliminar] = useState(null);
    const [usuarios, setUsuarios] = useState([]);
    const [errorCarga, setErrorCarga] = useState("");
    useEffect(() => {
        let activo = true;
        async function cargar() {
            try {
                const datos = await obtenerUsuarios(); if (activo) setUsuarios(datos.filter((usuario) => usuario.rol !== "cliente"));
            } catch (error) { if (activo) setErrorCarga(error.message); }
        }
        cargar();
        return () => { activo = false; };
    }, []);

    const [mensaje, setMensaje] = useState("");
    const sesion = obtenerSesion();
    async function eliminarUsuario(email) {
        if (email === sesion?.email) {
            setMensaje("No puedes eliminar la cuenta con la que iniciaste sesión.");
            return;
        }
        try {
            await borrarUsuario(usuarios.find((usuario) => usuario.email === email).id);
            const actualizados = await obtenerUsuarios();
            setUsuarios(actualizados.filter((usuario) => usuario.rol !== "cliente"));
            setMensaje("Administrador eliminado.");
        } catch (error) {
            setMensaje(error.message);
        }
    }
    return (
        <>
        {pendienteEliminar !== null && <ConfirmarAccion mensaje="¿Eliminar este usuario?" alCancelar={() => setPendienteEliminar(null)} alConfirmar={() => eliminarUsuario(pendienteEliminar)} />}
        {errorCarga && <p className="alert alert-danger" role="alert">{errorCarga}</p>}
        <section>
            <header className="encabezado-admin">
                <h1 className="letra-titulos">Usuarios internos</h1>
                <p className="texto-general">Administra las cuentas de administradores y vendedores.</p>
            </header>
            <Link to="/admin/usuarios/nuevo" className="boton-admin mb-4">+ Nuevo usuario</Link>
            <p role="status">{mensaje}</p>
            <div className="table-responsive tabla-admin">
                <table className="table align-middle">
                    <thead><tr><th>Nombre</th><th>Correo electrónico</th><th>Rol</th><th>Acciones</th></tr></thead>
                    <tbody>
                        {usuarios.map((usuario) => (
                            <tr key={usuario.email}>
                                <td>{usuario.nombre}</td><td>{usuario.email}</td>
                                <td>{usuario.rol === "admin" ? "Administrador" : "Vendedor"}</td>
                                <td>
                                    <div className="d-flex flex-wrap gap-2">
                                        <Link to={usuario.email === sesion?.email ? "/admin/perfil" : `/admin/usuarios/${encodeURIComponent(usuario.email)}/editar`} className="boton-admin">Editar</Link>
                                        <button type="button" className="boton-admin" onClick={() => setPendienteEliminar(usuario.email)}>Eliminar</button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
        </>
    );
}

export default UsuariosAdmin;
