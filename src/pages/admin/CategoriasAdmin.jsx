import ConfirmarAccion from "../../components/ConfirmarAccion";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { obtenerCategorias, eliminarCategoria as borrarCategoria } from "../../assets/js/categorias";

function CategoriasAdmin() {
    const [pendienteEliminar, setPendienteEliminar] = useState(null);
    const [categorias, setCategorias] = useState([]);
    const [errorCarga, setErrorCarga] = useState("");
    useEffect(() => {
        let activo = true;
        async function cargar() {
            try {
                const datos = await obtenerCategorias(); if (activo) setCategorias(datos);
            } catch (error) { if (activo) setErrorCarga(error.message); }
        }
        cargar();
        return () => { activo = false; };
    }, []);

    const [mensaje, setMensaje] = useState("");
    async function eliminarCategoria(id) {
        try {
            await borrarCategoria(id);
            const actualizadas = await obtenerCategorias();
            setCategorias(actualizadas);
            setMensaje("Categoría eliminada.");
        } catch (error) {
            setMensaje(error.message);
        }
    }
    return (
        <>
        {pendienteEliminar !== null && <ConfirmarAccion mensaje="¿Eliminar esta categoría?" alCancelar={() => setPendienteEliminar(null)} alConfirmar={() => eliminarCategoria(pendienteEliminar)} />}
        {errorCarga && <p className="alert alert-danger" role="alert">{errorCarga}</p>}
        <section>
            <header className="encabezado-admin">
                <h1 className="letra-titulos">Categorías</h1>
                <p className="texto-general">Consulta las categorías del catálogo.</p>
            </header>
            <div className="d-flex justify-content-center mb-4"><Link to="/admin/categorias/nueva" className="boton-admin">+ Nueva categoría</Link></div>
            <p role="status">{mensaje}</p>
            {categorias.length === 0 && <p>No hay categorías registradas.</p>}
            <div className="row g-4">
                {categorias.map((categoria) => (
                    <div key={categoria.id} className="col-12 col-md-6 col-xl-4">
                        <article className="card resumen-admin texto-general h-100 p-4">
                            <h2 className="h4">{categoria.nombre}</h2>
                            <p>{categoria.valor}</p>
                            <div className="d-flex justify-content-center flex-wrap gap-2 mt-auto">
                                <Link to={`/admin/categorias/${categoria.id}/editar`} className="boton-admin">Editar</Link>
                                <button type="button" className="boton-admin" onClick={() => setPendienteEliminar(categoria.id)}>Eliminar</button>
                            </div>
                        </article>
                    </div>
                ))}
            </div>
        </section>
        </>
    );
}

export default CategoriasAdmin;
