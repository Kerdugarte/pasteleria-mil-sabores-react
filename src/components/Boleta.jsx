function Boleta({ boleta }) {
    const dinero = (valor) => `$${Number(valor).toLocaleString("es-CL")}`;
    return <article className="card resumen-admin p-4 p-md-5 comprobante-boleta">
        <img src="/img/logoLetra.png" alt="Pastelería Mil Sabores" className="logo-boleta-admin" />
        <h2 className="h4">Boleta {boleta.numero}</h2>
        <p><strong>Fecha de emisión:</strong> {boleta.fechaEmision.split("-").reverse().join("-")}</p>
        <p><strong>Pedido:</strong> {boleta.pedidoNumero}</p>
        <p><strong>Cliente:</strong> {boleta.cliente}</p>
        <p><strong>Pago:</strong> Pagado · {boleta.metodoPago === "tarjeta" ? "Tarjeta" : "Efectivo"}</p>
        <div className="table-responsive">
            <table className="table align-middle" aria-label="Detalle de la boleta">
                <thead><tr><th scope="col">Producto</th><th scope="col">Cantidad</th><th scope="col">Precio unitario</th><th scope="col">Subtotal</th></tr></thead>
                <tbody>{boleta.detalles.map((item) => <tr key={item.id}>
                    <td>{item.nombre}</td><td>{item.cantidad}</td><td>{dinero(item.precioUnitario)}</td><td>{dinero(item.subtotal)}</td>
                </tr>)}</tbody>
            </table>
        </div>
        <p>Productos: {dinero(boleta.subtotal)}</p>
        <p>Descuento ({boleta.porcentaje}%): {dinero(boleta.descuento)}</p>
        <p>Envío: {dinero(boleta.costoEnvio)}</p>
        <p className="fs-3 fw-bold text-end">Total: {dinero(boleta.total)}</p>
        <p className="small mb-0">Comprobante de venta del proyecto académico. Sin validez tributaria.</p>
    </article>;
}
export default Boleta;
