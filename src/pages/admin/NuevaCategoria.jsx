import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { obtenerCategorias, guardarCategoria as enviarCategoria } from "../../assets/js/categorias";
function NuevaCategoria() {
    const { id } = useParams();
    const [actual, setActual] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [mensaje, setMensaje] = useState("");
    const [formulario, setFormulario] = useState({
        nombre: actual?.nombre || "",
        valor: actual?.valor || ""
    });

    useEffect(() => {
        let activo = true;
        obtenerCategorias().then((lista) => {
            if (!activo) return;
            const categoria = lista.find((item) => item.id === Number(id));
            setActual(categoria || null); setFormulario(categoria || { nombre: "", valor: "" });
        }).catch((error) => { if (activo) setMensaje(error.message); })
          .finally(() => { if (activo) setCargando(false); });
        return () => { activo = false; };
    }, [id]);
    function cambiarCampo(evento) {
        const { name, value } = evento.target;
        setFormulario({ ...formulario, [name]: value });
    }

    async function guardarCategoria(evento) {
        evento.preventDefault();
        const nombre = formulario.nombre.trim();
        const valor = formulario.valor.trim().toLowerCase();
        if (!nombre || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(valor)) {
            setMensaje("Completa el nombre y un código sin espacios, por ejemplo: tortas-frutales.");
            return;
        }
        try {
            await enviarCategoria({ nombre, valor }, id);
            setMensaje(actual ? "Categoría actualizada." : "Categoría creada.");
            if (!actual) setFormulario({ nombre: "", valor: "" });
        } catch (error) {
            setMensaje(error.message);
        }
    }

    if (cargando) return <p role="status">Cargando categoría...</p>;
    if (id && !actual) return <p>Categoría no encontrada. <Link to="/admin/categorias">Volver</Link></p>;

    return (
        <section className="formulario-producto-admin">
            <header className="encabezado-admin">
                <h1 className="letra-titulos">{actual ? "Editar categoría" : "Nueva categoría"}</h1>
                <p className="texto-general">Administra las categorías del catálogo. El código identifica la categoría y se conserva al editar.</p>
            </header>
            <form className="texto-general" onSubmit={guardarCategoria}>
                <div className="row g-4">
                    <div className="col-12 col-md-6">
                        <label htmlFor="nombre" className="form-label">Nombre</label>
                        <input id="nombre" name="nombre" type="text" className="form-control" value={formulario.nombre} onChange={cambiarCampo} />
                    </div>
                    <div className="col-12 col-md-6">
                        <label htmlFor="valor" className="form-label">Código de categoría</label>
                        <input id="valor" name="valor" disabled={Boolean(actual)} type="text" className="form-control" value={formulario.valor} onChange={cambiarCampo} />
                    </div>
                </div>
                <p role="status">{mensaje}</p>
                <div className="acciones-formulario-admin mt-4">
                    <Link to="/admin/categorias" className="boton-admin">Volver</Link>
                    <button type="submit" className="boton-admin">Guardar</button>
                </div>
            </form>
        </section>
    );
}

export default NuevaCategoria;
