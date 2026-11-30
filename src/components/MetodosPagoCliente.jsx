import { useState, useEffect } from "react";
import { obtenerCuenta, guardarMetodoPago, metodosPago } from "../assets/js/cuenta";

function MetodosPagoCliente() {
    const [metodo, setMetodo] = useState("efectivo");
    const [mensaje, setMensaje] = useState("");

    useEffect(() => {
        let activo = true;
        obtenerCuenta().then((cuenta) => { if (activo) setMetodo(cuenta.metodoPago); })
            .catch((error) => { if (activo) setMensaje(error.message); });
        return () => { activo = false; };
    }, []);
    async function guardarMetodo(evento) {
        evento.preventDefault();
        try {
            await guardarMetodoPago(metodo);
            setMensaje("Método de pago preferido guardado.");
        } catch {
            setMensaje("No se pudo guardar tu preferencia.");
        }
    }

    return (
        <section id="metodos-pago" className="tarjeta-cuenta-cliente">
            <h2>Métodos de pago</h2>
            <form onSubmit={guardarMetodo} className="formulario-cuenta-cliente">
                <label htmlFor="metodoPreferido" className="form-label">Método de pago preferido</label>
                <select id="metodoPreferido" className="form-select mb-3" value={metodo} onChange={(evento) => setMetodo(evento.target.value)}>
                    {metodosPago.map((opcion) => <option key={opcion.valor} value={opcion.valor}>{opcion.nombre}</option>)}
                </select>
                <p>Selecciona cómo prefieres pagar al recibir o retirar tu pedido.</p>
                <p role="status">{mensaje}</p>
                <div className="acciones-cuenta-cliente"><button type="submit" className="boton-cliente">Guardar preferencia</button></div>
            </form>
        </section>
    );
}
export default MetodosPagoCliente;
