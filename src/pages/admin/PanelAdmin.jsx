import { useState, useEffect } from "react";
import StockCritico from "../../components/StockCritico";
import { Link } from "react-router-dom";
import { obtenerPedidos } from "../../assets/js/pedidos";
import { obtenerProductos } from "../../assets/js/Datos";
import { obtenerCategorias } from "../../assets/js/categorias";
import { obtenerUsuarios, obtenerSesion } from "../../assets/js/usuarios";

function PanelAdmin() {
    const [producto, setProductos] = useState([]);
    const [categorias, setCategorias] = useState([]);
    const [usuarios, setUsuarios] = useState([]);
    const [pedidos, setPedidos] = useState([]);
    const [error, setError] = useState("");
    const usuario = obtenerSesion();
    useEffect(() => {
        let activo = true;
        Promise.all([obtenerProductos(), obtenerCategorias(), obtenerUsuarios(), obtenerPedidos()]).then(([productos, categorias, usuarios, pedidos]) => {
            if (!activo) return;
            setProductos(productos); setCategorias(categorias); setUsuarios(usuarios); setPedidos(pedidos);
        }).catch((error) => { if (activo) setError(error.message); });
        return () => { activo = false; };
    }, []);
    const pedidosNuevos = pedidos.filter((pedido) => pedido.estado === "pendiente");
    const administradores = usuarios.filter((item) => item.rol === "admin");

    const resumen = [
        { nombre: "Productos", cantidad: producto.length, ruta: "/admin/productos" },
        { nombre: "Categorías", cantidad: categorias.length, ruta: "/admin/categorias" },
        { nombre: "Administradores", cantidad: administradores.length, ruta: "/admin/usuarios" },
    ];


    return (
        <section className="inicio-admin">
            {error && <p role="alert">{error}</p>}
            <header className="bienvenida-inicio-admin">
                <div className="row g-0 align-items-center">
                    <div className="col-12 col-lg-6">
                        <div className="texto-inicio-admin">
                            <h1 className="saludo-inicio-admin">
                                Hola, {usuario?.nombre || "Administrador"}.
                            </h1>
                            <p className="descripcion-inicio-admin">
                                Tu pastelería, organizada en un solo lugar.
                                Gestiona el catálogo y encuentra lo que necesitas para comenzar.
                            </p>
                            <Link to="/admin/productos/nuevo" className="boton-admin">
                                + Nuevo producto
                            </Link>
                        </div>
                    </div>
                    <div className="col-12 col-lg-6">
                        <div className="logo-bienvenida-inicio-admin">
                            <img src="/img/logoLetra.png" alt="Pastelería Mil Sabores" />
                        </div>
                    </div>
                </div>
            </header>

            <div className="titulo-seccion-inicio-admin">
                <h2>Resumen general</h2>
            </div>

            <div className="row g-4">
                {resumen.map((item) => (
                    <div className="col-12 col-md-6 col-xl-4" key={item.nombre}>
                        <Link to={item.ruta} className="numero-inicio-admin h-100">
                            <div className="d-flex justify-content-between align-items-start gap-3">
                                <h3>{item.nombre}</h3>
                                <span className="flecha-inicio-admin" aria-hidden="true">↗</span>
                            </div>
                            <p className="cantidad-inicio-admin">{item.cantidad}</p>
                        </Link>
                    </div>
                ))}
            </div>


            <StockCritico />

            <div className="aviso-inicio-admin">
                <div role="status">
                    <h2>Pedidos nuevos</h2>
                    <p>
                        {pedidosNuevos.length > 0
                            ? `Tienes ${pedidosNuevos.length} pedido(s) pendiente(s) por atender.`
                            : "No tienes pedidos nuevos."}
                    </p>
                </div>
                <Link to="/admin/pedidos" className="boton-admin">
                    Ver pedidos
                </Link>
            </div>


            <div className="aviso-inicio-admin">
                <div>
                    <h2>Ventas</h2>
                    <p>Accede a los reportes de la pastelería.</p>
                </div>
                <Link to="/admin/reportes" className="boton-admin">
                    Ver ventas
                </Link>
            </div>
        </section>
    );
}

export default PanelAdmin;
