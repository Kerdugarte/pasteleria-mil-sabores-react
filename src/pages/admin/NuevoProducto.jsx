import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { obtenerProductos, guardarProducto as enviarProducto } from "../../assets/js/Datos";
import { obtenerCategorias } from "../../assets/js/categorias";
function NuevoProducto() {
    const { id } = useParams();
    const [actual, setActual] = useState(null);
    const [categorias, setCategorias] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [formulario, setFormulario] = useState({
        nombre: actual?.nombre || "",
        precio: actual?.precio || "",
        stock: actual?.stock ?? "",
        categoria: actual?.categoria || "",
        tamano: actual?.tamano || "",
        descripcion: actual?.descripcion || "",
        imagen: actual?.imagen || ""
    });

    const [mensaje, setMensaje] = useState("");

    useEffect(() => {
        let activo = true;
        async function cargar() {
            try {
                const [productos, lista] = await Promise.all([obtenerProductos(), obtenerCategorias()]);
                if (!activo) return;
                setCategorias(lista);
                const producto = productos.find((item) => item.id === Number(id));
                setActual(producto || null);
                setFormulario(producto || { nombre: "", precio: "", stock: "", categoria: "", tamano: "", descripcion: "", imagen: "" });
            } catch (error) { if (activo) setMensaje(error.message); }
            finally { if (activo) setCargando(false); }
        }
        cargar();
        return () => { activo = false; };
    }, [id]);

    function cambiarCampo(evento) {
        const { name, value } = evento.target;
        setFormulario({ ...formulario, [name]: value });
    }

    async function guardarProducto(evento) {
        evento.preventDefault();
        const precio = Number(formulario.precio);
        const stock = Number(formulario.stock);
        if (!formulario.nombre.trim() || !formulario.descripcion.trim() || !formulario.tamano.trim() || !formulario.imagen.trim() || !categorias.some((categoria) => categoria.valor === formulario.categoria)) {
            setMensaje("Completa todos los campos y selecciona una categoría.");
            return;
        }
        if (!Number.isFinite(precio) || precio <= 0 || !formulario.precio.toString().trim()) {
            setMensaje("Ingresa un precio mayor a cero.");
            return;
        }
        if (!String(formulario.stock).trim() || !Number.isInteger(stock) || stock < 0) {
            setMensaje("Ingresa un stock entero igual o mayor a cero.");
            return;
        }
        if (!formulario.imagen.trim().startsWith("/img/") && !/^https?:\/\//i.test(formulario.imagen.trim())) {
            setMensaje("Usa una ruta /img/ o un enlace http o https para la imagen.");
            return;
        }

        const producto = {
            ...formulario,
            categoriaId: categorias.find((item) => item.valor === formulario.categoria).id,
            nombre: formulario.nombre.trim(),
            descripcion: formulario.descripcion.trim(),
            tamano: formulario.tamano.trim(),
            imagen: formulario.imagen.trim(),
            precio,
            stock
        };
        try {
            await enviarProducto(producto, id);
            setMensaje(actual ? "Producto actualizado correctamente." : "Producto creado correctamente.");
            if (!actual) setFormulario({ nombre: "", precio: "", stock: "", categoria: "", tamano: "", descripcion: "", imagen: "" });
        } catch (error) {
            setMensaje(error.message);
        }
    }

    if (cargando) return <p role="status">Cargando producto...</p>;
    if (id && !actual) {
        return <p>Registro no encontrado. <Link to="/admin/productos">Volver</Link></p>;
    }

    return (
        <section className="formulario-producto-admin">
            <header className="encabezado-admin">
                <h1 className="letra-titulos">{actual ? "Editar producto" : "Nuevo producto"}</h1>
                <p className="texto-general">{actual ? "Actualiza los datos del producto." : "Agrega un producto al catálogo."}</p>
            </header>
            <form className="texto-general" onSubmit={guardarProducto}>
                <div className="row g-4">
                    <div className="col-12">
                        <label htmlFor="imagen" className="form-label">Imagen (ruta o enlace)</label>
                        <input id="imagen" name="imagen" className="form-control" placeholder="/img/nombre.png" value={formulario.imagen} onChange={cambiarCampo} required />
                    </div>
                    <div className="col-12 col-md-6">
                        <label htmlFor="nombre" className="form-label">Nombre</label>
                        <input id="nombre" name="nombre" type="text" className="form-control" value={formulario.nombre} onChange={cambiarCampo} />
                    </div>
                    <div className="col-12 col-md-6">
                        <label htmlFor="precio" className="form-label">Precio</label>
                        <input id="precio" name="precio" type="number" className="form-control" value={formulario.precio} onChange={cambiarCampo} />
                    </div>
                    <div className="col-12 col-md-6">
                        <label htmlFor="stock" className="form-label">Stock</label>
                        <input id="stock" name="stock" min="0" step="1" required type="number" className="form-control" value={formulario.stock} onChange={cambiarCampo} />
                    </div>
                    <div className="col-12 col-md-6">
                        <label htmlFor="categoria" className="form-label">Categoría</label>
                        <select id="categoria" name="categoria" className="form-select" value={formulario.categoria} onChange={cambiarCampo}>
                            <option value="">Selecciona una categoría</option>
                            {categorias.map((categoria) => <option key={categoria.id} value={categoria.valor}>{categoria.nombre}</option>)}
                        </select>
                    </div>

                    <div className="col-12 col-md-6">
                        <label htmlFor="tamano" className="form-label">Tamaño</label>
                        <input id="tamano" name="tamano" type="text" className="form-control" value={formulario.tamano} onChange={cambiarCampo} />
                    </div>
                    <div className="col-12 col-md-6">
                        <label htmlFor="descripcion" className="form-label">Descripción</label>
                        <textarea id="descripcion" name="descripcion" className="form-control" rows={4} value={formulario.descripcion} onChange={cambiarCampo} />
                    </div>
                </div>
                <p role="status" className="mt-3">{mensaje}</p>
                <div className="acciones-formulario-admin mt-4">
                    <Link to="/admin/productos" className="boton-admin">Volver</Link>
                    <button type="submit" className="boton-admin">Guardar</button>
                </div>
            </form>
        </section>
    );
}

export default NuevoProducto;
