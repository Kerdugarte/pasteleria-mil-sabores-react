import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { obtenerUsuarios, guardarUsuario as enviarUsuario } from "../../assets/js/usuarios";
function NuevoUsuario() {
    const { email } = useParams();
    const [actual, setActual] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [mensaje, setMensaje] = useState("");
    const [formulario, setFormulario] = useState({
        nombre: actual?.nombre || "",
        email: actual?.email || "",
        password: "",
        rol: "admin"
    });

    useEffect(() => {
        let activo = true;
        obtenerUsuarios().then((usuarios) => {
            if (!activo) return;
            const usuario = usuarios.find((item) => item.email === email && item.rol !== "cliente");
            setActual(usuario || null); setFormulario(usuario ? { ...usuario, password: "" } : { nombre: "", email: "", password: "", rol: "admin" });
        }).catch((error) => { if (activo) setMensaje(error.message); })
          .finally(() => { if (activo) setCargando(false); });
        return () => { activo = false; };
    }, [email]);
    function cambiarCampo(evento) {
        const { name, value } = evento.target;
        setFormulario({ ...formulario, [name]: value });
    }

    async function guardarUsuario(evento) {
        evento.preventDefault();
        const nombre = formulario.nombre.trim();
        const correo = formulario.email.trim().toLowerCase();
        if (!nombre || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo) || (!actual && !formulario.password.trim()) || (formulario.password && !formulario.password.trim())) {
            setMensaje("Completa el nombre, un correo válido y la contraseña.");
            return;
        }
        try {
            await enviarUsuario({ nombre, email: correo, rol: formulario.rol, password: formulario.password }, actual?.id);
            setMensaje(actual ? "Usuario actualizado." : "Usuario creado.");
            if (!actual) setFormulario({ nombre: "", email: "", password: "", rol: "admin" });
        } catch (error) {
            setMensaje(error.message);
        }
    }

    if (cargando) return <p role="status">Cargando usuario...</p>;
    if (email && !actual) return <p>Usuario no encontrado. <Link to="/admin/usuarios">Volver</Link></p>;

    return (
        <section className="formulario-producto-admin">
            <header className="encabezado-admin">
                <h1 className="letra-titulos">{actual ? "Editar usuario" : "Nuevo usuario"}</h1>
                <p className="texto-general">Completa los datos del usuario interno. La contraseña se define únicamente al crear la cuenta.</p>
            </header>
            <form className="texto-general" onSubmit={guardarUsuario}>
                <div className="row g-4">
                    <div className="col-12 col-md-6">
                        <label htmlFor="nombre" className="form-label">Nombre completo</label>
                        <input id="nombre" name="nombre" type="text" className="form-control" value={formulario.nombre} onChange={cambiarCampo} />
                    </div>
                    <div className="col-12 col-md-6">
                        <label htmlFor="email" className="form-label">Correo electrónico</label>
                        <input id="email" name="email" disabled={Boolean(actual)} type="email" className="form-control" value={formulario.email} onChange={cambiarCampo} />
                    </div>
                    {!actual && <div className="col-12 col-md-6">
                        <label htmlFor="password" className="form-label">Contraseña</label>
                        <input id="password" name="password" type="password" className="form-control" value={formulario.password} onChange={cambiarCampo} />
                    </div>}
                    <div className="col-12 col-md-6">
                        <label htmlFor="rol" className="form-label">Rol</label>
                        <select id="rol" name="rol" className="form-select" value={formulario.rol} onChange={cambiarCampo}>
                                <option value="admin">Administrador</option>
                                <option value="vendedor">Vendedor</option>
                            </select>
                    </div>
                </div>
                <p role="status">{mensaje}</p>
                <div className="acciones-formulario-admin mt-4">
                    <Link to="/admin/usuarios" className="boton-admin">Volver</Link>
                    <button type="submit" className="boton-admin">Guardar</button>
                </div>
            </form>
        </section>
    );
}

export default NuevoUsuario;
