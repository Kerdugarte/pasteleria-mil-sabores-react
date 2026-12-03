import { obtenerSesion } from "../../assets/js/usuarios";
import { useState, useEffect } from "react";
import { obtenerPedidos, cambiarEstadoPedido } from "../../assets/js/pedidos";
import { Link } from "react-router-dom";
function PedidosAdmin() {
    const soloLectura = obtenerSesion()?.rol === "vendedor";
    const [filtro, setFiltro] = useState("todos");
    const estados = { pendiente: "Pendiente", preparacion: "En preparación", listo: "Listo", entregado: "Entregado", cancelado: "Cancelado" };
    const [pedidos, setPedidos] = useState([]);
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

    const [error, setError] = useState("");

    async function cambiarEstado(id, nuevoEstado) {
        try {
            await cambiarEstadoPedido(id, nuevoEstado);
            setPedidos(await obtenerPedidos());
            setError("");
        } catch (error) { setError(error.message); }
    }

    const visibles = pedidos.filter((pedido) => filtro === "todos"
        || (filtro === "proceso" ? ["pendiente", "preparacion", "listo"].includes(pedido.estado) : pedido.estado === filtro));

    return (
        <>
        {errorCarga && <p className="alert alert-danger" role="alert">{errorCarga}</p>}
        <section>
            <header className="encabezado-admin">
                <h1 className="letra-titulos">
                    Pedidos
                </h1>

                <p className="texto-general">
                    {soloLectura ? "Registra pedidos y consulta sus estados y detalles." : "Consulta los pedidos y actualiza su estado."}
                </p>
            </header>

            {error && (
                <p className="alert alert-danger" role="alert">{error}</p>
            )}

            <div className="d-flex justify-content-center flex-wrap gap-3 mb-4">
                <Link to="/admin/pedidos/nuevo" className="boton-admin">+ Nuevo pedido</Link>
            </div>
            <div className="mb-4 texto-general">
                <label htmlFor="filtro-pedidos" className="form-label">Mostrar pedidos</label>
                <select id="filtro-pedidos" className="form-select" value={filtro} onChange={(evento) => setFiltro(evento.target.value)}>
                    <option value="todos">Todos</option>
                    <option value="proceso">En proceso</option>
                    <option value="pendiente">Pendientes</option>
                    <option value="preparacion">En preparación</option>
                    <option value="listo">Listos</option>
                    <option value="entregado">Entregados</option>
                    <option value="cancelado">Cancelados</option>
                </select>
            </div>
            <div className="table-responsive tabla-admin">
                <table className="table align-middle">
                    <thead>
                        <tr>
                            <th scope="col">Número</th>
                            <th scope="col">Cliente</th>
                            <th scope="col">Fecha</th>
                            <th scope="col">Total</th>
                            <th scope="col">Estado</th>
                            <th scope="col">Comprobante</th>
                        </tr>
                    </thead>

                    <tbody>
                        {visibles.map((pedido) => (
                            <tr key={pedido.id}>
                                <td>{pedido.numero || pedido.id}</td>
                                <td>{pedido.cliente}</td>
                                <td>{pedido.fecha}</td>
                                <td>
                                    ${pedido.total.toLocaleString("es-CL")}
                                </td>
                                <td>
                                    {soloLectura ? <span>{estados[pedido.estado] || pedido.estado}</span> : <>
                                    <label
                                        htmlFor={`estado-${pedido.id}`}
                                        className="visually-hidden"
                                    >
                                        Estado del pedido {pedido.id}
                                    </label>

                                    <select
                                        id={`estado-${pedido.id}`}
                                        className="form-select"
                                        disabled={soloLectura || ["cancelado", "entregado"].includes(pedido.estado)}
                                        value={pedido.estado}
                                        onChange={(event) =>
                                            cambiarEstado(
                                                pedido.id,
                                                event.target.value
                                            )
                                        }
                                    >
                                        <option value="pendiente">Pendiente</option>
                                        <option value="preparacion">En preparación</option>
                                        <option value="listo">Listo</option>
                                        <option value="entregado">Entregado</option>
                                        <option value="cancelado">Cancelado</option>
                                    </select>
                                    </>}
                                </td>
                                <td>
                                    <Link to={`/admin/pedidos/${pedido.id}/boleta`} className="boton-admin">
                                        {pedido.estado === "entregado" && pedido.pago === "pagado" ? "Ver boleta" : "Ver detalle"}
                                    </Link>
                                </td>
                            </tr>
                        ))}

                        {visibles.length === 0 && (
                            <tr>
                                <td colSpan={6} className="text-center py-5">
                                    No hay pedidos para este filtro.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </section>
        </>
    );
}

export default PedidosAdmin;
