import { useState } from "react";
import RecetasComunidad from "../components/RecetasComunidad";
import TarjetaBlog from "../components/TarjetaBlog";
import "../assets/css/blog.css";

const publicaciones = [
    {
        id: 1,
        tipo: "Blog",
        titulo: "Secretos para una torta perfecta",
        categoria: "Consejos",
        descripcion:
            "Descubre algunos consejos para preparar tortas suaves, esponjosas y deliciosas.",
        contenido: "Pesa los ingredientes antes de comenzar y utiliza huevos y mantequilla a temperatura ambiente. Precalienta el horno y prepara el molde. Mezcla la harina suavemente para no perder el aire del batido. Evita abrir el horno durante los primeros minutos y comprueba la cocción con un palillo. Deja enfriar la torta antes de rellenarla para que la crema mantenga su textura.",
        imagen: "/img/torta.jpg"
    },
    {
        id: 2,
        tipo: "Blog",
        titulo: "Postres sin azúcar",
        categoria: "Vida saludable",
        descripcion:
            "Conoce alternativas para disfrutar de deliciosos postres sin azúcar añadida.",
        contenido: "Preparar un postre sin azúcar añadida comienza por elegir ingredientes adecuados y revisar sus etiquetas. Puedes aprovechar el sabor de la fruta, la vainilla y la canela. Si utilizas un endulzante, sigue las indicaciones del fabricante: no todos reemplazan al azúcar en la misma proporción ni se comportan igual al hornear. Sin azúcar añadida no significa que el postre no contenga carbohidratos o azúcares propios de los ingredientes.",
        imagen: "/img/sin-azucar.jpg"
    },
    {
        id: 3,
        tipo: "Blog",
        titulo: "El arte de decorar cupcakes",
        categoria: "Repostería",
        descripcion:
            "Aprende ideas sencillas para decorar cupcakes y sorprender en tus celebraciones.",
        contenido: "Espera a que los cupcakes estén completamente fríos antes de decorarlos. Llena una manga hasta la mitad para manejarla con comodidad y practica sobre un plato. Con una boquilla de estrella puedes formar rosetones desde el centro hacia afuera. Termina con fruta o pequeñas decoraciones y conserva los cupcakes refrigerados si llevan una crema que lo requiere.",
        imagen: "/img/cupcakes.jpg"
    },
    {
        id: 4,
        tipo: "Noticias",
        titulo: "¡Mil Sabores llega a un nuevo lugar!",
        categoria: "Nueva sucursal",
        descripcion:
            "Estamos preparando una nueva sucursal para estar más cerca de ti y compartir nuestros dulces favoritos.",
        contenido: "Estamos preparando una nueva sucursal de Mil Sabores. Queremos ofrecer un espacio acogedor para disfrutar de nuestras tortas y postres. Compartiremos por este medio la dirección, los horarios y la fecha de apertura cuando estén confirmados. Mientras tanto, puedes consultar nuestros productos y novedades en la tienda.",
        imagen: "/img/pasteleria2.png",
    }
];

function Blog() {
    const [filtro, setFiltro] = useState("Todos");
    const publicacionesFiltradas = publicaciones.filter(
        (publicacion) =>
            filtro === "Todos" || publicacion.tipo === filtro
    );

    return (
        <main className="pagina-blog container py-5">
            <header className="encabezado-productos">
                <h1 className="letra-titulos">El rincon dulce</h1>
                <p className="texto-general">
                    Bienvenidos al blog de Pastelería Mil Sabores.
                    Descubre recetas, consejos de repostería
                    y novedades preparadas con mucho cariño.
                </p>
            </header>

            <section>

                <div className="blog-filtros">
                    {["Todos", "Blog", "Noticias"].map((tipo) => (
                        <button
                            key={tipo}
                            type="button"
                            className={filtro === tipo ? "blog-filtro activo" : "blog-filtro"}
                            aria-pressed={filtro === tipo}
                            onClick={() => setFiltro(tipo)}
                        >
                            {tipo}
                        </button>
                    ))}
                </div>

                <div className="row g-4">
                    {publicacionesFiltradas.map((publicacion) => (
                        <TarjetaBlog
                            key={publicacion.id}
                            publicacion={publicacion}
                        />
                    ))}
                </div>

                {publicacionesFiltradas.length === 0 && (
                    <p className="text-center mt-4">
                        Próximamente compartiremos nuevas publicaciones.
                    </p>
                )}

            </section>

            <RecetasComunidad />

        </main>
    );
}

export default Blog;
