import ConfirmarAccion from "../../components/ConfirmarAccion";
import { obtenerSesion } from "../../assets/js/usuarios";
import { useState, useEffect } from "react";
import { obtenerProductos, eliminarProducto as borrarProducto } from "../../assets/js/Datos";
import { Link } from "react-router-dom";
import StockCritico from "../../components/StockCritico";
import TarjetaProducto from "../../components/TarjetaProducto";
import FiltroProductos from "../../components/FiltroProductos";
import Paginacion from "../../components/Paginacion";
function ProductosAdmin() {
    const [pendienteEliminar, setPendienteEliminar] = useState(null);
    const soloLectura = obtenerSesion()?.rol === "vendedor";
    const [productos, setProductos] = useState([]);
    const [errorCarga, setErrorCarga] = useState("");
    useEffect(() => {
        let activo = true;
        async function cargar() {
            try {
                const datos = await obtenerProductos(); if (activo) setProductos(datos);
            } catch (error) { if (activo) setErrorCarga(error.message); }
        }
        cargar();
        return () => { activo = false; };
    }, []);

    const [mensaje, setMensaje] = useState("");
    const [busqueda, setBusqueda] = useState("");
    const [categoriaActual, setCategoriaActual] = useState("");
    const [paginaActual, setPaginaActual] = useState(1);

    async function eliminarProducto(id) {
        try {
            await borrarProducto(id);
            const actualizados = await obtenerProductos();
            setProductos(actualizados);
            setPaginaActual(1);
            setMensaje("Producto eliminado.");
        } catch (error) {
            setMensaje(error.message);
        }
    }

    const productosPorPagina = 6;

    function cambiarBusqueda(event) {
        setBusqueda(event.target.value);
        setPaginaActual(1);
    }

    function cambiarCategoria(categoria) {
        setCategoriaActual(categoria);
        setPaginaActual(1);
    }

    const productosFiltrados = productos.filter((item) => {
        const coincideNombre = item.nombre
            .toLowerCase()
            .includes(busqueda.trim().toLowerCase());

        const coincideCategoria =
            categoriaActual === "" ||
            item.categoria === categoriaActual;

        return coincideNombre && coincideCategoria;
    });

    const totalPaginas = Math.ceil(
        productosFiltrados.length / productosPorPagina
    );

    const inicio = (paginaActual - 1) * productosPorPagina;

    const productosVisibles = productosFiltrados.slice(
        inicio,
        inicio + productosPorPagina
    );

    return (
        <>
        {pendienteEliminar !== null && <ConfirmarAccion mensaje="¿Eliminar este producto del catálogo? Las compras anteriores conservarán su detalle." alCancelar={() => setPendienteEliminar(null)} alConfirmar={() => eliminarProducto(pendienteEliminar)} />}
        {errorCarga && <p className="alert alert-danger" role="alert">{errorCarga}</p>}
        <section className="catalogo-admin">
            <header className="encabezado-admin">
                <h1 className="letra-titulos">
                    {soloLectura ? "Productos" : "Administrar productos"}
                </h1>

                <p className="texto-general">
                    {soloLectura ? "Consulta los productos y sus detalles." : "Crea, edita y elimina productos del catálogo."}
                </p>
            </header>

            <p role="status">{mensaje}</p>
            {!soloLectura && <StockCritico key={JSON.stringify(productos)} />}

            <div className="row g-3 align-items-center mb-4">
                <div className="col-12 col-lg-5">
                    <label
                        htmlFor="buscarProductoAdmin"
                        className="visually-hidden"
                    >
                        Buscar producto por nombre
                    </label>

                    <input
                        type="search"
                        id="buscarProductoAdmin"
                        className="form-control buscador-admin"
                        placeholder="Buscar un producto..."
                        value={busqueda}
                        onChange={cambiarBusqueda}
                    />
                </div>

                <div className="col-12 col-lg-4">
                    <FiltroProductos
                        categoriaActual={categoriaActual}
                        cambiarCategoria={cambiarCategoria}
                    />
                </div>

                <div className="col-12 col-lg-3">
                    {!soloLectura && <Link
                        to="/admin/productos/nuevo"
                        className="boton-admin w-100"
                    >
                        + Nuevo producto
                    </Link>}
                </div>
            </div>

            <p className="contador-admin" role="status">
                {productosFiltrados.length} productos encontrados
            </p>

            <div className="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-4">
                {productosVisibles.map((item) => (
                    <div className="col" key={item.id}>
                        <TarjetaProducto
                            producto={item}
                            esAdmin={true}
                            soloLectura={soloLectura}
                            alEliminar={setPendienteEliminar}
                        />
                    </div>
                ))}
            </div>

            {productosFiltrados.length === 0 && (
                <p className="sin-resultados-admin">
                    No hay productos que coincidan con tu búsqueda.
                </p>
            )}

            {totalPaginas > 1 && (
                <Paginacion
                    paginaActual={paginaActual}
                    totalPaginas={totalPaginas}
                    cambiarPagina={setPaginaActual}
                />
            )}
        </section>
        </>
    );
}

export default ProductosAdmin;
