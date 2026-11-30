import { useState, useEffect } from "react";
import { obtenerMensajes, cambiarLectura as guardarLectura, eliminarMensaje as borrarMensaje } from "../../assets/js/contacto";

function MensajesAdmin() {
    const [mensajes, setMensajes] = useState([]);
    const [errorCarga, setErrorCarga] = useState("");
    useEffect(() => {
        let activo = true;
        async function cargar() {
            try {
                const datos = await obtenerMensajes(); if (activo) setMensajes(datos);
            } catch (error) { if (activo) setErrorCarga(error.message); }
        }
        cargar();
        return () => { activo = false; };
    }, []);

    const [resultado, setResultado] = useState("");

    async function cambiarLectura(id) {
        try {
            await guardarLectura(id, !mensajes.find((mensaje) => mensaje.id === id).leido);
            const actualizados = await obtenerMensajes();
            setMensajes(actualizados);
            setResultado("Estado de la consulta actualizado.");
        } catch {
            setResultado("No se pudo guardar el cambio.");
        }
    }

    async function eliminarMensaje(id) {
        if (!window.confirm("¿Eliminar esta consulta?")) return;
        try {
            await borrarMensaje(id);
            const actualizados = await obtenerMensajes();
            setMensajes(actualizados);
            setResultado("Consulta eliminada.");
        } catch {
            setResultado("No se pudo eliminar la consulta.");
        }
    }

    return (
        <>
        {errorCarga && <p className="alert alert-danger" role="alert">{errorCarga}</p>}
        <section>
            <header className="encabezado-admin">
                <h1 className="letra-titulos">Consultas de contacto</h1>
                <p className="texto-general">Revisa los mensajes registrados desde el formulario de contacto.</p>
            </header>
            <p role="status">{resultado}</p>
            {mensajes.length === 0 && <p className="texto-general">No hay consultas registradas.</p>}
            <div className="row g-4 texto-general">
                {mensajes.map((mensaje) => (
                    <div className="col-12" key={mensaje.id}>
                        <article className="card resumen-admin p-4">
                            <h2 className="h4">{mensaje.nombre} · {mensaje.asunto}</h2>
                            <p>{mensaje.fecha} · {mensaje.leido ? "Leído" : "Pendiente"}</p>
                            <p className="text-break">{mensaje.correo}{mensaje.telefono && ` · ${mensaje.telefono}`}</p>
                            <p className="blog-preparacion text-break">{mensaje.mensaje}</p>
                            <div className="d-flex flex-wrap gap-2">
                                <button type="button" className="boton-admin" onClick={() => cambiarLectura(mensaje.id)}>{mensaje.leido ? "Marcar pendiente" : "Marcar leído"}</button>
                                <button type="button" className="boton-admin" onClick={() => eliminarMensaje(mensaje.id)}>Eliminar</button>
                            </div>
                        </article>
                    </div>
                ))}
            </div>
        </section>
        </>
    );
}

export default MensajesAdmin;
