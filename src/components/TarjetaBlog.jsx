import { useState } from "react";
function TarjetaBlog({ publicacion }) {
    const [abierta, setAbierta] = useState(false);
    return (
        <div className="col-12 col-md-6 col-lg-4">
            <article className="blog-tarjeta">
                <img
                    src={publicacion.imagen}
                    alt={publicacion.titulo}
                    className="blog-imagen"
                />

                <div className="blog-contenido texto-general">
                    <span className="blog-categoria">
                        {publicacion.categoria}
                    </span>

                    <h3 className="texto-general">{publicacion.titulo}</h3>

                    <p>{publicacion.descripcion}</p>

                    {abierta && <p id={`publicacion-${publicacion.id}`} className="blog-preparacion">{publicacion.contenido}</p>}
                    <button
                        type="button"
                        className="blog-boton"
                        aria-expanded={abierta}
                        aria-controls={`publicacion-${publicacion.id}`}
                        onClick={() => setAbierta(!abierta)}
                    >
                        {abierta ? "Leer menos" : "Leer más"}
                    </button>
                </div>
            </article>
        </div>
    );
}

export default TarjetaBlog;
