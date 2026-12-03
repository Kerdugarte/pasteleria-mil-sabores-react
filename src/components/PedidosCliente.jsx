import { useState, useEffect } from "react";
import { obtenerPedidos } from "../assets/js/pedidos";
import { metodosPago } from "../assets/js/cuenta";
import { Link } from "react-router-dom";

function PedidosCliente({ email }) {
    const [lista, setPedidos] = useState([]);
    const pedidos = lista.filter((pedido) => pedido.email === email);
    const [errorCarga, setErrorCarga] = useState("");
    useEffect(() => {
        let activo = true;
        async function cargar() {
            try {
                const datos = await obtenerPedidos(); if (activo) setPedidos(datos);
            } catch (error) { if (activo) setErrorCarga(error.message); }
        }
        cargar();
        return () => { activo = false; };
    }, []);

    const estados = { pendiente: "Pendiente", preparacion: "En preparación", listo: "Listo", entregado: "Entregado", cancelado: "Cancelado" };

    return (
        <>
        {errorCarga && <p className="alert alert-danger" role="alert">{errorCarga}</p>}
        <section id="mis-pedidos" className="tarjeta-cuenta-cliente">
            <h2>Mis pedidos</h2>
            {pedidos.length === 0 && <p>Aún no tienes pedidos. <Link to="/productos">Explorar productos</Link></p>}
            {pedidos.map((pedido) => (
                <details className="pedido-cuenta-cliente" key={pedido.id}>
                    <summary><strong>{pedido.numero || pedido.id}</strong> · {pedido.fecha} · {estados[pedido.estado] || pedido.estado} · ${pedido.total.toLocaleString("es-CL")}</summary>
                    <ul className="detalle-pago-cliente mt-3">
                        {(pedido.productos || []).map((producto) => <li key={producto.id}><span>{producto.nombre} × {producto.cantidad}</span><strong>${(producto.precio * producto.cantidad).toLocaleString("es-CL")}</strong></li>)}
                    </ul>
                    {pedido.entrega && <>
                        <p>Entrega: {pedido.entrega.tipo === "retiro" ? "Retiro en tienda" : `${pedido.entrega.direccion}, ${pedido.entrega.comuna}`}</p>
                        <p>Recibe: {pedido.entrega.nombre}</p>
                        {pedido.entrega.metodoPago && <p>Método de pago: {metodosPago.find((metodo) => metodo.valor === pedido.entrega.metodoPago)?.nombre || pedido.entrega.metodoPago}</p>}
                    </>}
                    <p>Total: ${pedido.total.toLocaleString("es-CL")}</p>
                    <div className="acciones-cuenta-cliente"><Link to={`/pago/correcto/${pedido.id}`} className="boton-cliente boton-cliente-secundario">{pedido.estado === "entregado" && pedido.pago === "pagado" ? "Ver boleta" : "Ver confirmación"}</Link></div>
                </details>
            ))}
        </section>
        </>
    );
}
export default PedidosCliente;
