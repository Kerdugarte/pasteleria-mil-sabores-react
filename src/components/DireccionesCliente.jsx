import ConfirmarAccion from "./ConfirmarAccion";
import { useState, useEffect } from "react";
import { obtenerCuenta, guardarDireccion as enviarDireccion, eliminarDireccion as borrarDireccion } from "../assets/js/cuenta";

function DireccionesCliente() {
    const [pendienteEliminar, setPendienteEliminar] = useState(null);
    const [direcciones, setDirecciones] = useState([]);
    const [formulario, setFormulario] = useState({ id: "", nombre: "", direccion: "", comuna: "", telefono: "" });
    const [mensaje, setMensaje] = useState("");
    const [mostrarFormulario, setMostrarFormulario] = useState(false);

    useEffect(() => {
        let activo = true;
        obtenerCuenta().then((cuenta) => { if (activo) setDirecciones(cuenta.direcciones); })
            .catch((error) => { if (activo) setMensaje(error.message); });
        return () => { activo = false; };
    }, []);
    function abrirFormulario(direccion) {
        setFormulario(direccion || { id: "", nombre: "", direccion: "", comuna: "", telefono: "" });
        setMensaje("");
        setMostrarFormulario(true);
    }

    function cambiarCampo(evento) {
        setFormulario({ ...formulario, [evento.target.name]: evento.target.value });
    }

    async function guardarDireccion(evento) {
        evento.preventDefault();
        const direccion = { ...formulario, nombre: formulario.nombre.trim(), direccion: formulario.direccion.trim(), comuna: formulario.comuna.trim(), telefono: formulario.telefono.trim() };
        if (!direccion.nombre || !direccion.direccion || !direccion.comuna || !/^\+?[\d\s()-]{8,20}$/.test(direccion.telefono)) {
            setMensaje("Completa el nombre, dirección, comuna y un teléfono válido.");
            return;
        }
        try {
            await enviarDireccion(direccion);
            setDirecciones((await obtenerCuenta()).direcciones);
            setFormulario({ id: "", nombre: "", direccion: "", comuna: "", telefono: "" });
            setMostrarFormulario(false);
            setMensaje("Dirección guardada.");
        } catch (error) {
            setMensaje(error.message);
        }
    }

    async function eliminarDireccion(id) {
        try {
            await borrarDireccion(id);
            setDirecciones((await obtenerCuenta()).direcciones);
            if (formulario.id === id) setFormulario({ id: "", nombre: "", direccion: "", comuna: "", telefono: "" });
            setMensaje("Dirección eliminada.");
        } catch (error) {
            setMensaje(error.message);
        }
    }

    return (
        <>
        {pendienteEliminar !== null && <ConfirmarAccion mensaje="¿Eliminar esta dirección?" alCancelar={() => setPendienteEliminar(null)} alConfirmar={() => eliminarDireccion(pendienteEliminar)} />}
        <section id="mis-direcciones" className="tarjeta-cuenta-cliente">
            <h2>Mis direcciones</h2>
            <p role="status">{mensaje}</p>
            {!mostrarFormulario && <>
            {direcciones.length === 0 && <p>Aún no tienes direcciones guardadas.</p>}
            <div className="lista-direcciones-cliente">
            {direcciones.map((direccion) => (
                <article className="direccion-cuenta-cliente" key={direccion.id}>
                    <h3 className="h5">{direccion.nombre}</h3>
                    <p>{direccion.direccion}, {direccion.comuna}</p>
                    <p>{direccion.telefono}</p>
                    <div className="acciones-cuenta-cliente">
                        <button type="button" className="boton-cliente boton-cliente-secundario" onClick={() => abrirFormulario(direccion)}>Editar</button>
                        <button type="button" className="boton-cliente boton-cliente-secundario" onClick={() => setPendienteEliminar(direccion.id)}>Eliminar</button>
                    </div>
                </article>
            ))}
            </div>
            <div className="acciones-cuenta-cliente">
                <button type="button" className="boton-cliente" onClick={() => abrirFormulario()}>Agregar dirección</button>
            </div>
            </>}
            {mostrarFormulario && <form onSubmit={guardarDireccion} className="row g-3 formulario-cuenta-cliente">
                <h3 className="h5">{formulario.id ? "Editar dirección" : "Agregar dirección"}</h3>
                <div className="col-12 col-md-6">
                    <label htmlFor="direccionNombre" className="form-label">Nombre de la dirección</label>
                    <input id="direccionNombre" name="nombre" className="form-control" placeholder="Casa, trabajo..." value={formulario.nombre} onChange={cambiarCampo} required />
                </div>
                <div className="col-12 col-md-6">
                    <label htmlFor="direccionTelefono" className="form-label">Teléfono de la dirección</label>
                    <input id="direccionTelefono" name="telefono" type="tel" className="form-control" value={formulario.telefono} onChange={cambiarCampo} required />
                </div>
                <div className="col-12">
                    <label htmlFor="direccionCalle" className="form-label">Dirección</label>
                    <input id="direccionCalle" name="direccion" className="form-control" autoComplete="street-address" value={formulario.direccion} onChange={cambiarCampo} required />
                </div>
                <div className="col-12">
                    <label htmlFor="direccionComuna" className="form-label">Comuna</label>
                    <input id="direccionComuna" name="comuna" className="form-control" value={formulario.comuna} onChange={cambiarCampo} required />
                </div>
                <div className="acciones-cuenta-cliente">
                    <button type="submit" className="boton-cliente">Guardar dirección</button>
                    <button type="button" className="boton-cliente boton-cliente-secundario" onClick={() => { setMostrarFormulario(false); setMensaje(""); }}>Cancelar</button>
                </div>
            </form>}
        </section>
        </>
    );
}
export default DireccionesCliente;
