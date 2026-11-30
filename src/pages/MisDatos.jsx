import { useState } from "react";
import { obtenerSesion, guardarPerfil } from "../assets/js/usuarios";
function MisDatos() {
    const usuario = obtenerSesion();
    const [nombre, setNombre] = useState(usuario.nombre);
    const [mensaje, setMensaje] = useState("");
    async function guardar(evento) {
        evento.preventDefault();
        if (!nombre.trim()) { setMensaje("Ingresa tu nombre."); return; }
        try { await guardarPerfil(nombre.trim()); setMensaje("Datos actualizados."); }
        catch (error) { setMensaje(error.message); }
    }
    return <section className="tarjeta-cuenta-cliente">
        <h2>Mis datos</h2>
        <form onSubmit={guardar} className="formulario-cuenta-cliente">
            <label htmlFor="miNombre" className="form-label">Nombre completo</label>
            <input id="miNombre" className="form-control mb-3" value={nombre} onChange={(evento) => setNombre(evento.target.value)} required />
            <label htmlFor="miCorreo" className="form-label">Correo electrónico</label>
            <input id="miCorreo" className="form-control mb-3" value={usuario.email} readOnly />
            <p role="status">{mensaje}</p>
            <div className="acciones-cuenta-cliente"><button className="boton-cliente">Guardar cambios</button></div>
        </form>
    </section>;
}
export default MisDatos;
