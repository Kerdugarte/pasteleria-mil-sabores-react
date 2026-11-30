import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { obtenerProductos } from "../assets/js/Datos";

function Categorias() {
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

    const destacados = productos.slice(0, 6);

    return (
        <>
        {errorCarga && <p className="alert alert-danger" role="alert">{errorCarga}</p>}
        <section className="categorias">
            <h2 className="letra-titulos">Productos destacados</h2>
            <div className="container">
                <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-4">
                    {destacados.map((item) => (
                        <div className="col" key={item.id}>
                            <Link to={`/productos/${item.id}`} className="card h-100 enlace-destacado">
                                <img src={item.imagen} className="card-img-top" alt={item.nombre} />
                                <div className="card-body texto-general">
                                    <p className="card-title texto-general">{item.nombre}</p>
                                </div>
                            </Link>
                        </div>
                    ))}
                </div>
                <div className="text-center mt-4">
                    <Link to="/productos" className="boton-ver-mas">Ver mas</Link>
                </div>
            </div>
        </section>
        </>
    );
}

export default Categorias;
