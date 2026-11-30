import { useState, useEffect } from "react";
import { obtenerRecetas, publicarReceta as enviarReceta } from "../assets/js/comunidad";
function RecetasComunidad() {
    const [recetas, setRecetas] = useState([]);
    const [errorCarga, setErrorCarga] = useState("");
    useEffect(() => {
        let activo = true;
        async function cargar() {
            try {
                const datos = await obtenerRecetas(); if (activo) setRecetas(datos);
            } catch (error) { if (activo) setErrorCarga(error.message); }
        }
        cargar();
        return () => { activo = false; };
    }, []);

    const [mensaje, setMensaje] = useState("");
    const [formulario, setFormulario] = useState({ autor: "", titulo: "", dificultad: "Fácil", contenido: "" });

    function cambiarCampo(evento) {
        const { name, value } = evento.target;
        setFormulario({ ...formulario, [name]: value });
    }

    async function publicarReceta(evento) {
        evento.preventDefault();
        const autor = formulario.autor.trim();
        const titulo = formulario.titulo.trim();
        const contenido = formulario.contenido.trim();
        if (!autor || !titulo || !contenido) {
            setMensaje("Completa los campos sin dejar solo espacios.");
            return;
        }
        try {
            await enviarReceta({ autor, titulo, contenido, dificultad: formulario.dificultad });
            setRecetas(await obtenerRecetas());
            setFormulario({ autor: "", titulo: "", dificultad: "Fácil", contenido: "" });
            setMensaje("¡Gracias! Tu receta se agregó a la comunidad.");
        } catch {
            setMensaje("No se pudo guardar la receta. Inténtalo nuevamente.");
        }
    }

    return (
        <>
        {errorCarga && <p className="alert alert-danger" role="alert">{errorCarga}</p>}
        <section className="blog-comunidad mt-5" aria-labelledby="titulo-comunidad">
            <h2 id="titulo-comunidad" className="letra-titulos">Recetas de nuestra comunidad</h2>
            <div className="row g-4">
                <div className="col-12 col-lg-6">
                    <form className="blog-formulario texto-general" onSubmit={publicarReceta}>
                        <h3 className="texto-general">Comparte tu receta o consejo</h3>
                        <label htmlFor="receta-autor">Tu nombre</label>
                        <input id="receta-autor" name="autor" value={formulario.autor} onChange={cambiarCampo} required maxLength={80} />
                        <label htmlFor="receta-titulo">Título de la receta</label>
                        <input id="receta-titulo" name="titulo" value={formulario.titulo} onChange={cambiarCampo} required maxLength={120} />
                        <label htmlFor="receta-dificultad">Dificultad</label>
                        <select id="receta-dificultad" name="dificultad" value={formulario.dificultad} onChange={cambiarCampo}>
                            <option>Fácil</option>
                            <option>Media</option>
                            <option>Avanzada</option>
                        </select>
                        <label htmlFor="receta-contenido">Preparación o consejo</label>
                        <textarea id="receta-contenido" name="contenido" value={formulario.contenido} onChange={cambiarCampo} rows={5} required maxLength={3000} />
                        <p role="status">{mensaje}</p>
                        <button type="submit" className="blog-boton">Publicar receta</button>
                    </form>
                </div>
                <div className="col-12 col-lg-6">
                    <div className="blog-lista-recetas" aria-live="polite">
                        {recetas.map((receta) => (
                            <article key={receta.id} className="blog-receta">
                                <span className="blog-categoria">{receta.dificultad}</span>
                                <h3>{receta.titulo}</h3>
                                <p className="blog-preparacion">{receta.contenido}</p>
                                <p className="blog-datos">Aporte de: {receta.autor}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </div>
        </section>
        </>
    );
}

export default RecetasComunidad;
