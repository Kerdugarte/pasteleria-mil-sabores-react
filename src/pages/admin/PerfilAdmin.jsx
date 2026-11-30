import { useState } from "react";
import { obtenerSesion, guardarPerfil as actualizarPerfil } from "../../assets/js/usuarios";

function PerfilAdmin() {
    const [usuario, setUsuario] = useState(obtenerSesion);
    const [nombre, setNombre] = useState(usuario.nombre);
    const [mensaje, setMensaje] = useState("");

    async function guardarPerfil(evento) {
        evento.preventDefault();
        if (!nombre.trim()) {
            setMensaje("Ingresa un nombre sin dejar solo espacios.");
            return;
        }
        try {
            const actualizado = await actualizarPerfil(nombre.trim());
            setUsuario(actualizado);
            setMensaje("Perfil actualizado correctamente.");
        } catch {
            setMensaje("No se pudieron guardar los cambios.");
        }
    }

    return (
        <section className="formulario-producto-admin">
            <header className="encabezado-admin">
                <h1 className="letra-titulos">Mi perfil</h1>
                <p className="texto-general">Actualiza tus datos personales.</p>
            </header>
            <div className="row g-4 align-items-start texto-general">
                <div className="col-12 col-lg-4">
                    <article className="card resumen-admin p-4 text-center">
                        <div className="avatar-perfil-admin" aria-hidden="true">{usuario.nombre.charAt(0).toUpperCase()}</div>
                        <h2 className="h4">{usuario.nombre}</h2>
                        <p className="text-break">{usuario.email}</p>
                        <p><strong>Rol:</strong> Administrador</p>
                    </article>
                </div>
                <div className="col-12 col-lg-8">
                    <article className="card resumen-admin p-4">
                        <h2 className="h4 mb-4">Información personal</h2>
                        <form onSubmit={guardarPerfil}>
                            <div className="mb-3">
                                <label htmlFor="perfilNombre" className="form-label">Nombre completo</label>
                                <input id="perfilNombre" className="form-control" value={nombre} onChange={(evento) => setNombre(evento.target.value)} required />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="perfilEmail" className="form-label">Correo electrónico</label>
                                <input id="perfilEmail" type="email" className="form-control" value={usuario.email} readOnly />
                            </div>
                            <p role="status">{mensaje}</p>
                            <div className="d-flex justify-content-center"><button type="submit" className="boton-admin">Guardar cambios</button></div>
                        </form>
                    </article>
                </div>
            </div>
        </section>
    );
}

export default PerfilAdmin;
