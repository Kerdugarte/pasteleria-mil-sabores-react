import { useState, useEffect } from "react";
import { Link, useParams, useLocation } from "react-router-dom";
import { obtenerProductos } from "../assets/js/Datos";
import TarjetaProducto from "../components/TarjetaProducto";

function DetalleProducto() {
    const esAdmin = useLocation().pathname.startsWith("/admin/");
    const volver = esAdmin ? "/admin/productos" : "/productos";
    const [cargando, setCargando] = useState(true);
    const [producto, setProductos] = useState([]);
    const [errorCarga, setErrorCarga] = useState("");
    useEffect(() => {
        let activo = true;
        async function cargar() {
            try {
                const datos = await obtenerProductos(); if (activo) setProductos(datos);
            } catch (error) { if (activo) setErrorCarga(error.message); }
            finally { if (activo) setCargando(false); }
        }
        cargar();
        return () => { activo = false; };
    }, []);

    const { id } = useParams();
    const seleccionado = producto.find((item) => item.id === Number(id));

    if (cargando) return <p role="status">Cargando producto...</p>;
    if (errorCarga) return (
        <main className="container py-5 text-center">
            <p className="alert alert-danger" role="alert">{errorCarga}</p>
            <Link to={volver}>Volver a productos</Link>
        </main>
    );
    if (!seleccionado) {
        return (
            <main className="container py-5 text-center">
                <h1 className="letra-titulos">Producto no encontrado</h1>
                <Link to={volver}>Volver a productos</Link>
            </main>
        );
    }

    return (
        <>
        {errorCarga && <p className="alert alert-danger" role="alert">{errorCarga}</p>}
        <main className="container py-5 detalle-producto">
            <header className="encabezado-productos">
                <h1 className="letra-titulos">Detalle del producto</h1>
            </header>

            <Link to={volver} className="boton-detalle mb-4">
                ← Volver a productos
            </Link>

            <div className="detalle-producto-tarjeta" key={seleccionado.id}>
                <TarjetaProducto producto={seleccionado} esDetalle esAdmin={esAdmin} soloLectura={esAdmin} />
            </div>
        </main>
        </>
    );
}

export default DetalleProducto;
