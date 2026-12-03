import { useState, useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { obtenerSesion } from "../assets/js/usuarios";
import Boleta from "../components/Boleta";
import { obtenerPedido, obtenerBoletaPedido } from "../assets/js/pedidos";

function PagoCorrecto() {
    const { id } = useParams();
    const usuario = obtenerSesion();
    useEffect(() => {
        document.body.classList.add("imprimir-comprobante");
        return () => document.body.classList.remove("imprimir-comprobante");
    }, []);

    const [pedido, setPedido] = useState(null);
    const [boleta, setBoleta] = useState(null);
    const [mensaje, setMensaje] = useState("Cargando pedido...");
    useEffect(() => {
        let activo = true;
        Promise.all([obtenerPedido(id), obtenerBoletaPedido(id)]).then(([datos, venta]) => { if (activo) { setPedido(datos); setBoleta(venta); } })
            .catch((error) => { if (activo) setMensaje(error.message); });
        return () => { activo = false; };
    }, [id]);
    if (!usuario) return <Navigate to="/login" replace />;
    if (!pedido) return <p role="status">{mensaje}</p>;

    const estados = {
        pendiente: "Pendiente de preparación",
        preparacion: "En preparación",
        listo: "Listo",
        entregado: "Entregado",
        cancelado: "Cancelado",
    };

    return (
        <main className="container py-5 pagina-pago">
            <section className="panel-pago-cliente resultado-pago-cliente">
                <button type="button" className="boton-cliente no-imprimir mb-4" onClick={() => window.print()}>{boleta ? "Imprimir boleta" : "Imprimir comprobante"}</button>
                {boleta ? <Boleta boleta={boleta} /> : <>
                <h2 className="titulo-comprobante-impreso">Pastelería Mil Sabores · Comprobante de pedido</h2>
                <div className="icono-resultado-pago" aria-hidden="true">✓</div>
                <h1 className="letra-titulos">{pedido.estado === "cancelado" ? "Pedido cancelado" : "Compra confirmada"}</h1>
                <p>{pedido.estado === "cancelado" ? "Este pedido fue cancelado. No tiene boleta de venta." : "Tu pedido fue registrado correctamente. Pago al recibir o retirar."}</p>
                <ul className="detalle-pago-cliente">{pedido.productos.map((item) => <li key={item.id}><span>{item.nombre} × {item.cantidad}</span><strong>${(item.precio * item.cantidad).toLocaleString("es-CL")}</strong></li>)}</ul>
                <div className="datos-resultado-pago">
                    <p><strong>Pedido:</strong> {pedido.numero}</p>
                    <p><strong>Fecha:</strong> {pedido.fecha}</p>
                    <p><strong>Total:</strong> ${pedido.total.toLocaleString("es-CL")}</p>
                    <p><strong>Estado:</strong> {estados[pedido.estado] || pedido.estado}</p>
                </div>
                {pedido.entrega && <div className="mb-3">
                    <p><strong>Entrega:</strong> {pedido.entrega.tipo === "retiro" ? "Retiro en tienda" : `${pedido.entrega.direccion}, ${pedido.entrega.comuna}`}</p>
                    <p><strong>Recibe:</strong> {pedido.entrega.nombre} — {pedido.entrega.telefono}</p>
                    <p>Productos: ${pedido.subtotal.toLocaleString("es-CL")} · Descuento: ${pedido.descuento.toLocaleString("es-CL")} · Envío: ${pedido.costoEnvio.toLocaleString("es-CL")}</p>
                </div>}

                </>}
                <div className="d-flex justify-content-center flex-wrap gap-3 mt-4 no-imprimir">
                    <Link to="/mi-cuenta" className="boton-cliente">Ir a mi cuenta</Link>
                    <Link to="/productos" className="boton-cliente boton-cliente-secundario">Seguir comprando</Link>
                </div>
            </section>
        </main>
    );
}

export default PagoCorrecto;
