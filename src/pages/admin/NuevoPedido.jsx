import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { obtenerProductos } from "../../assets/js/Datos";
import { obtenerClientesPedido, registrarPedidoVendedor } from "../../assets/js/pedidos";

function NuevoPedido() {
    const [clientes, setClientes] = useState([]);
    const [productos, setProductos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [errorCarga, setErrorCarga] = useState("");
    const [mensaje, setMensaje] = useState("");
    const [guardando, setGuardando] = useState(false);
    const [clienteId, setClienteId] = useState("invitado");
    const [nombre, setNombre] = useState("");
    const [lineas, setLineas] = useState([{ id: "", cantidad: 1 }]);
    const [entrega, setEntrega] = useState({ telefono: "", tipo: "retiro", direccion: "", comuna: "", codigo: "", metodoPago: "efectivo" });
    const [intento] = useState(() => crypto.randomUUID());
    const navigate = useNavigate();

    useEffect(() => {
        let activo = true;
        async function cargar() {
            try {
                const [listaClientes, listaProductos] = await Promise.all([obtenerClientesPedido(), obtenerProductos()]);
                if (activo) { setClientes(listaClientes); setProductos(listaProductos); }
            } catch (error) { if (activo) setErrorCarga(error.message); }
            finally { if (activo) setCargando(false); }
        }
        cargar();
        return () => { activo = false; };
    }, []);

    function cambiarLinea(indice, campo, valor) {
        setLineas(lineas.map((linea, i) => i === indice ? { ...linea, [campo]: valor, ...(campo === "id" ? { cantidad: 1 } : {}) } : linea));
    }
    function cambiarEntrega(evento) {
        setEntrega({ ...entrega, [evento.target.name]: evento.target.value });
    }
    const subtotal = lineas.reduce((suma, linea) => suma + (productos.find((p) => p.id === Number(linea.id))?.precio || 0) * Number(linea.cantidad), 0);

    async function guardar(evento) {
        evento.preventDefault();
        if (guardando) return;
        const cliente = clientes.find((c) => c.id === Number(clienteId));
        if ((clienteId !== "invitado" && !cliente) || (clienteId === "invitado" && !nombre.trim()) || lineas.some((linea) => !linea.id || !Number.isInteger(Number(linea.cantidad)) || Number(linea.cantidad) < 1)) {
            setMensaje("Selecciona el cliente, los productos y sus cantidades."); return;
        }
        if (new Set(lineas.map((linea) => linea.id)).size !== lineas.length) {
            setMensaje("Selecciona cada producto una sola vez."); return;
        }
        setGuardando(true); setMensaje("");
        try {
            const pedido = await registrarPedidoVendedor({
                clienteId: cliente?.id ?? null,
                compra: { intento, entrega: { ...entrega, nombre: cliente?.nombre ?? nombre.trim() }, productos: lineas.map((linea) => ({ id: Number(linea.id), cantidad: Number(linea.cantidad) })) },
            });
            navigate(`/admin/pedidos/${pedido.id}/boleta`, { replace: true });
        } catch (error) { setMensaje(error.message); setGuardando(false); }
    }

    if (cargando) return <p role="status">Cargando clientes y productos...</p>;
    if (errorCarga) return <p className="alert alert-danger" role="alert">{errorCarga}</p>;
    return (
        <section className="texto-general">
            <header className="encabezado-admin"><h1 className="letra-titulos">Nuevo pedido</h1><p>Registra una compra para un cliente de la tienda. Pago al recibir o retirar.</p></header>
            <form onSubmit={guardar} className="card resumen-admin p-4">
                <fieldset disabled={guardando || productos.length === 0}>
                    <legend className="h4">Cliente y productos</legend>
                    <p>Puedes registrar el pedido sin una cuenta de cliente o seleccionar un cliente registrado.</p>
                    <label htmlFor="pedido-cliente" className="form-label">Cliente</label>
                    <select id="pedido-cliente" className="form-select mb-4" value={clienteId} onChange={(evento) => setClienteId(evento.target.value)} required>
                        <option value="invitado">Cliente sin cuenta</option>
                        {clientes.map((cliente) => <option key={cliente.id} value={cliente.id}>{cliente.nombre} · {cliente.email}</option>)}
                    </select>
                    {clienteId === "invitado" && <><label htmlFor="pedido-nombre" className="form-label">Nombre del cliente</label><input id="pedido-nombre" className="form-control mb-4" maxLength={80} value={nombre} onChange={(evento) => setNombre(evento.target.value)} required /></>}
                    {lineas.map((linea, indice) => {
                        const producto = productos.find((p) => p.id === Number(linea.id));
                        return <div className="row g-3 align-items-end mb-3" key={indice}>
                            <div className="col-12 col-md-7">
                                <label htmlFor={`pedido-producto-${indice}`} className="form-label">Producto {indice + 1}</label>
                                <select id={`pedido-producto-${indice}`} className="form-select" value={linea.id} onChange={(evento) => cambiarLinea(indice, "id", evento.target.value)} required>
                                    <option value="">Selecciona un producto</option>
                                    {productos.filter((p) => p.stock > 0).map((p) => <option key={p.id} value={p.id}>{p.nombre} · ${p.precio.toLocaleString("es-CL")} · Stock: {p.stock}</option>)}
                                </select>
                            </div>
                            <div className="col-6 col-md-3"><label htmlFor={`pedido-cantidad-${indice}`} className="form-label">Cantidad</label><input id={`pedido-cantidad-${indice}`} className="form-control" type="number" min="1" max={producto?.stock || 1} step="1" value={linea.cantidad} onChange={(evento) => cambiarLinea(indice, "cantidad", evento.target.value)} required /></div>
                            {lineas.length > 1 && <div className="col-6 col-md-2"><button type="button" className="boton-admin" aria-label={`Quitar producto ${indice + 1}`} onClick={() => setLineas(lineas.filter((_, i) => i !== indice))}>Quitar</button></div>}
                        </div>;
                    })}
                    <div className="d-flex justify-content-center my-4"><button type="button" className="boton-admin" onClick={() => setLineas([...lineas, { id: "", cantidad: 1 }])} disabled={lineas.length >= 100}>Agregar otro producto</button></div>
                    <div className="row g-3">
                        <div className="col-12 col-md-6"><label htmlFor="pedido-telefono" className="form-label">Teléfono del cliente (opcional)</label><input id="pedido-telefono" className="form-control" name="telefono" type="tel" value={entrega.telefono} onChange={cambiarEntrega} minLength={8} maxLength={20} /></div>
                        <div className="col-12 col-md-6"><label htmlFor="pedido-entrega" className="form-label">Entrega</label><select id="pedido-entrega" className="form-select" name="tipo" value={entrega.tipo} onChange={cambiarEntrega}><option value="retiro">Retiro en tienda</option><option value="envio">Envío a domicilio</option></select></div>
                        {entrega.tipo === "envio" && <>
                            <div className="col-12"><label htmlFor="pedido-direccion" className="form-label">Dirección</label><input id="pedido-direccion" className="form-control" name="direccion" maxLength={150} value={entrega.direccion} onChange={cambiarEntrega} required /></div>
                            <div className="col-12"><label htmlFor="pedido-comuna" className="form-label">Comuna</label><input id="pedido-comuna" className="form-control" name="comuna" maxLength={80} value={entrega.comuna} onChange={cambiarEntrega} required /></div>
                        </>}
                        <div className="col-12 col-md-6"><label htmlFor="pedido-metodo" className="form-label">Método de pago al recibir</label><select id="pedido-metodo" className="form-select" name="metodoPago" value={entrega.metodoPago} onChange={cambiarEntrega}><option value="efectivo">Efectivo</option><option value="tarjeta">Tarjeta al recibir</option></select></div>
                        <div className="col-12 col-md-6"><label htmlFor="pedido-codigo" className="form-label">Código promocional (opcional)</label><input id="pedido-codigo" className="form-control" name="codigo" maxLength={20} value={entrega.codigo} onChange={cambiarEntrega} /></div>
                    </div>
                    <p className="text-center mt-4"><strong>Subtotal: ${subtotal.toLocaleString("es-CL")}</strong></p>
                    <p>Los descuentos y el envío se calculan al registrar el pedido y aparecen en el comprobante. Se guardará como pendiente; el vendedor no modifica su estado.</p>
                    <div className="d-flex justify-content-center flex-wrap gap-3 mt-4"><button type="submit" className="boton-admin">{guardando ? "Registrando..." : "Registrar pedido"}</button><Link to="/admin/pedidos" className="boton-admin">Cancelar</Link></div>
                </fieldset>
                
                {productos.length === 0 && <p role="status">No hay productos disponibles.</p>}
                {mensaje && <p className="alert alert-danger mt-3" role="alert">{mensaje}</p>}
            </form>
        </section>
    );
}
export default NuevoPedido;
