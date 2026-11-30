import { useState } from "react";
import { obtenerSesion } from "../assets/js/usuarios";
import { NavLink, useNavigate } from "react-router-dom";

function Cabecera() {
    const [busqueda, setBusqueda] = useState("");
    const navigate = useNavigate();
    const sesion = obtenerSesion();
    function buscar(evento) {
        evento.preventDefault();
        navigate(busqueda.trim() ? `/productos?buscar=${encodeURIComponent(busqueda.trim())}` : "/productos");
    }
    return (
        <header>
            <nav className="menu" aria-label="Navegación principal">
                <ul>
                    <li>
                        <img
                            src="/img/logoLetra.png"
                            className="menu-logo"
                            alt="Pastelería Mil Sabores"
                        />
                    </li>

                    <li>
                        <NavLink to="/" end className="texto-general">
                            Inicio
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/productos" className="texto-general">
                            Productos
                        </NavLink>
                    </li>

                    <li><NavLink to="/ofertas" className="texto-general">Ofertas</NavLink></li>
                    <li>
                        <NavLink to="/contacto" className="texto-general">
                            Contacto
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/blog" className="texto-general">
                            Blog
                        </NavLink>
                    </li>

                    <li>
                        <NavLink
                            to={sesion ? (sesion.rol === "admin" ? "/admin" : "/mi-cuenta") : "/login"}
                            className="texto-general"
                            aria-label="Mi cuenta"
                        >
                            <img
                                src="/img/icono-perfil.png"
                                className="img-iconos"
                                alt=""
                            />
                        </NavLink>
                    </li>

                    <li>
                        <NavLink
                            to="/carrito"
                            className="texto-general"
                            aria-label="Carrito de compras"
                        >
                            <img
                                src="/img/icono-carro.png"
                                className="img-iconos"
                                alt=""
                            />
                        </NavLink>
                    </li>
                </ul>

                <form className="buscador" role="search" onSubmit={buscar}>
                    <input
                        type="search"
                        placeholder="Buscar productos..."
                        aria-label="Buscar productos"
                        value={busqueda}
                        onChange={(evento) => setBusqueda(evento.target.value)}
                    />
                </form>
            </nav>
        </header>
    );
}

export default Cabecera;
