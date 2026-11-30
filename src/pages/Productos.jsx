import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { obtenerProductos } from "../assets/js/Datos";
import TarjetaProducto from "../components/TarjetaProducto";
import Paginacion from "../components/Paginacion";
import FiltroProductos from "../components/FiltroProductos";
function Productos() {
    const [producto, setProductos] = useState([]);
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

    const [paginaActual, setPaginaActual] = useState(1);
    const [parametros, setParametros] = useSearchParams();
    const categoriaActual = parametros.get("categoria") || "";
    const busqueda = parametros.get("buscar") || "";

    const productosPorPagina = 8;

    function cambiarCategoria(categoria) {
        const nuevos = new URLSearchParams(parametros);
        if (categoria) nuevos.set("categoria", categoria);
        else nuevos.delete("categoria");
        setParametros(nuevos);
        setPaginaActual(1);
    }

    const productosFiltrados = producto.filter((item) => {
        return (categoriaActual === "" || item.categoria === categoriaActual) && item.nombre.toLowerCase().includes(busqueda.trim().toLowerCase());
    });

    const totalPaginas = Math.ceil(
        productosFiltrados.length / productosPorPagina
    );

    const paginaVisible = Math.min(paginaActual, Math.max(totalPaginas, 1));
    const inicio = (paginaVisible - 1) * productosPorPagina;

    const productosVisibles = productosFiltrados.slice(
        inicio,
        inicio + productosPorPagina
    );

    return (
        <>
        {errorCarga && <p className="alert alert-danger" role="alert">{errorCarga}</p>}
        <main className="container py-5">
            <header className="encabezado-productos">
                <h1 className="letra-titulos">Nuestros Productos</h1>

                <p className="texto-general">
                    Encuentra el dulce perfecto para cada ocasión
                </p>
            </header>

            <div className="barra-catalogo">
                <FiltroProductos
                    categoriaActual={categoriaActual}
                    cambiarCategoria={cambiarCategoria}
                />

                {busqueda && <p className="texto-general">Búsqueda: {busqueda} <button type="button" className="btn btn-link" onClick={() => { const nuevos = new URLSearchParams(parametros); nuevos.delete("buscar"); setParametros(nuevos); setPaginaActual(1); }}>Limpiar búsqueda</button></p>}
                <p className="contador-productos" role="status">
                    {productosFiltrados.length} productos encontrados
                </p>
            </div>

            <section
                className="tarjetas-contenedor"
                aria-label="Catálogo de productos"
            >
                {productosVisibles.length > 0 ? (
                    productosVisibles.map((item) => (
                        <TarjetaProducto
                            key={item.id}
                            producto={item}
                        />
                    ))
                ) : (
                    <p className="sin-resultados">
                        No hay productos que coincidan con la búsqueda y categoría.
                    </p>
                )}
            </section>

            {totalPaginas > 1 && (
                <Paginacion
                    paginaActual={paginaVisible}
                    totalPaginas={totalPaginas}
                    cambiarPagina={setPaginaActual}
                />
            )}
        </main>
        </>
    );
}

export default Productos;
