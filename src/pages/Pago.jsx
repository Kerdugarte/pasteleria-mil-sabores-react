import { obtenerProductos } from "../assets/js/Datos";
import { obtenerPedidos } from "../assets/js/pedidos";
import { obtenerCuenta, metodosPago } from "../assets/js/cuenta";
import { useState, useEffect } from "react";
import { useNavigate, Link, Navigate } from "react-router-dom";
import { obtenerSesion } from "../assets/js/usuarios";
import { obtenerCarrito, guardarCarrito } from "../assets/js/carrito";
import { calcularCompra, confirmarCompra } from "../assets/js/pago";
function Pago() {
    const usuario = obtenerSesion();
    const email = usuario?.email;
    const rol = usuario?.rol;
    const [carrito, setCarrito] = useState(obtenerCarrito);
    const [cuenta, setCuenta] = useState({ direcciones: [], metodoPago: "efectivo" });
    const [primeraCompra, setPrimeraCompra] = useState(false);
    const [cargando, setCargando] = useState(true);
    const [idIntento] = useState(() => crypto.randomUUID());
    const [formulario, setFormulario] = useState({ nombre: usuario?.nombre || "", telefono: "", tipo: "retiro", direccion: "", comuna: "", codigo: "", metodoPago: cuenta.metodoPago });
    const [error, setError] = useState("");
    const [procesando, setProcesando] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        let activo = true;
        if (!email || rol !== "cliente") return;
        async function cargar() {
            try {
                const [datos, pedidos, productos] = await Promise.all([obtenerCuenta(), obtenerPedidos(), obtenerProductos()]);
                if (!activo) return;
                const actualizado = obtenerCarrito(productos);
                guardarCarrito(actualizado);
                setCuenta(datos);
                setCarrito(actualizado);
                setPrimeraCompra(!pedidos.some((pedido) => pedido.estado !== "cancelado"));
                setFormulario((anterior) => ({ ...anterior, metodoPago: datos.metodoPago }));
            } catch (error) { if (activo) setError(error.message); }
            finally { if (activo) setCargando(false); }
        }
        cargar();
        return () => { activo = false; };
    }, [email, rol]);

    function cambiarCampo(evento) {
        setFormulario({ ...formulario, [evento.target.name]: evento.target.value });
    }

    function elegirDireccion(evento) {
        const direccion = cuenta.direcciones.find((item) => String(item.id) === evento.target.value);
        if (direccion) setFormulario({ ...formulario, direccion: direccion.direccion, comuna: direccion.comuna, telefono: direccion.telefono, tipo: "envio" });
    }

    async function pagar(evento) {
        evento.preventDefault();
        if (procesando) return;
        setProcesando(true);
        setError("");
        try {
            const pedido = await confirmarCompra(idIntento, formulario);
            navigate(`/pago/correcto/${pedido.id}`, { replace: true });
        } catch (errorPago) {
            setProcesando(false);
            if ([400, 409].includes(errorPago.response?.status)) {
                navigate("/pago/error", { state: { mensaje: errorPago.message } });
            } else {
                setError(errorPago.message);
            }
        }
    }

    const resumen = calcularCompra(carrito, primeraCompra, formulario.tipo, formulario.codigo);

    if (!usuario) return <Navigate to="/login" state={{ volver: "/pago" }} replace />;

    if (usuario.rol !== "cliente") return <Navigate to="/admin" replace />;

    if (cargando) return <p role="status">Cargando datos de la compra...</p>;
    if (error && !carrito.length) return <p role="alert">{error}</p>;
    if (carrito.length === 0 && !procesando) return <Navigate to="/carrito" replace />;

    return (
        <main className="container py-5 pagina-pago">
            <header className="encabezado-carrito-cliente">
                <h1 className="letra-titulos" >Confirmar compra</h1>
            </header>
            <form className="row g-4 texto-general" onSubmit={pagar}>
                <div className="col-12 col-lg-6">
                    <section className="panel-pago-cliente h-100">
                        <h2 className="h4">Datos de entrega</h2>
                        <label htmlFor="compraNombre" className="form-label">Nombre de quien recibe</label>
                        <input id="compraNombre" name="nombre" className="form-control mb-3" value={formulario.nombre} onChange={cambiarCampo} autoComplete="name" required maxLength={80} />
                        <p className="text-break">Correo: {usuario.email}</p>
                        <label htmlFor="compraTelefono" className="form-label">Teléfono de contacto</label>
                        <input id="compraTelefono" name="telefono" type="tel" className="form-control mb-3" value={formulario.telefono} onChange={cambiarCampo} autoComplete="tel" required maxLength={20} />
                        <label htmlFor="compraEntrega" className="form-label">Forma de entrega</label>
                        <select id="compraEntrega" name="tipo" className="form-select mb-3" value={formulario.tipo} onChange={cambiarCampo}>
                            <option value="retiro">Retiro en tienda — gratis</option>
                            <option value="envio">Envío a domicilio</option>
                        </select>
                        {formulario.tipo === "envio" && <>
                            {cuenta.direcciones.length > 0 && <>
                                <label htmlFor="direccionGuardada" className="form-label">Mis direcciones guardadas</label>
                                <select id="direccionGuardada" className="form-select mb-3" defaultValue="" onChange={elegirDireccion}>
                                    <option value="">Escribir una dirección o elegir una guardada</option>
                                    {cuenta.direcciones.map((direccion) => <option key={direccion.id} value={direccion.id}>{direccion.nombre} — {direccion.direccion}, {direccion.comuna}</option>)}
                                </select>
                            </>}
                            <label htmlFor="compraDireccion" className="form-label">Dirección</label>
                            <input id="compraDireccion" name="direccion" className="form-control mb-3" value={formulario.direccion} onChange={cambiarCampo} autoComplete="street-address" required maxLength={150} />
                            <label htmlFor="compraComuna" className="form-label">Comuna</label>
                            <input id="compraComuna" name="comuna" className="form-control mb-3" value={formulario.comuna} onChange={cambiarCampo} required maxLength={80} />
                            <p>Envío: $3.000. Gratis sobre $60.000 en productos, antes de descuentos.</p>
                        </>}
                        <label htmlFor="compraMetodo" className="form-label">Método de pago</label>
                        <select id="compraMetodo" name="metodoPago" className="form-select mb-3" value={formulario.metodoPago} onChange={cambiarCampo}>
                            {metodosPago.map((metodo) => <option key={metodo.valor} value={metodo.valor}>{metodo.nombre}</option>)}
                        </select>
                        <label htmlFor="compraCodigo" className="form-label">Código promocional (opcional)</label>
                        <input id="compraCodigo" name="codigo" className="form-control" value={formulario.codigo} onChange={cambiarCampo} maxLength={20} />
                        <p className="mt-3">Primera compra: 10% automático. DUOC40: 40%. Se aplica un solo descuento.</p>
                    </section>
                </div>
                <div className="col-12 col-lg-6">
                    <section className="panel-pago-cliente h-100">
                        <h2 className="h4">Resumen del pedido</h2>
                        <ul className="detalle-pago-cliente">
                            {carrito.map((item) => <li key={item.id}><span>{item.nombre} × {item.cantidad}</span><strong>${(item.precio * item.cantidad).toLocaleString("es-CL")}</strong></li>)}
                        </ul>
                        <p>Productos: ${resumen.subtotal.toLocaleString("es-CL")}</p>
                        <p>Descuento ({resumen.porcentaje}%): −${resumen.descuento.toLocaleString("es-CL")}</p>
                        <p>Entrega: ${resumen.costoEnvio.toLocaleString("es-CL")}</p>
                        <p className="total-pago-cliente">Total: ${resumen.total.toLocaleString("es-CL")}</p>
                        <p>Al confirmar se registrará tu pedido. No se realizan cobros en línea.</p>
                        {error && <p className="alert alert-danger" role="alert">{error}</p>}
                        <div className="d-flex justify-content-center flex-wrap gap-3 mt-4">
                            <button type="submit" className="boton-cliente" disabled={procesando || cargando}>{procesando ? "Confirmando..." : "Confirmar compra"}</button>
                        </div>
                        <Link to="/carrito" className="volver-pago-cliente">← Volver al carrito</Link>
                    </section>
                </div>
            </form>
        </main>
    );
}

export default Pago;
