import { useState, useEffect } from "react";
import api from "../api";
import { useNavigate, Navigate, Outlet, useLocation } from "react-router-dom";
import { obtenerSesion, cerrarSesion } from "../assets/js/usuarios";
import MenuAdmin from "../components/MenuAdmin";
function LayoutAdmin() {
  const usuario = obtenerSesion();
  const email = usuario?.email;
  const rol = usuario?.rol;
  const navigate = useNavigate();
  const location = useLocation();
  const [verificado, setVerificado] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    let activo = true;
    if (!email) return;
    api.get("/usuarios/mi-perfil").then(({ data }) => {
      if (!activo) return;
      if (data.rol.toLowerCase() !== rol) { cerrarSesion(); navigate("/login", { replace: true }); return; }
      setVerificado(true);
    }).catch((error) => { if (activo) setError(error.message); });
    return () => { activo = false; };
  }, [rol, email, navigate]);

  function salir() {
      cerrarSesion();
      navigate("/login", { replace: true });
  }

  if (!usuario || !["admin", "vendedor"].includes(usuario.rol)) {
    return <Navigate to="/login" replace />;
  }

  if (error) return <p role="alert">{error}</p>;
  if (!verificado) return <p role="status">Verificando sesión...</p>;
  if (usuario.rol === "vendedor" && !/^\/admin\/(productos(\/\d+)?|pedidos(\/nuevo|\/\d+\/boleta)?)\/?$/.test(location.pathname)) {
    return <Navigate to="/admin/productos" replace />;
  }
  return (
    <div className="container-fluid p-3 p-lg-4 layout-admin">
      <div className="row g-4">
        <div className="col-12 col-lg-3 col-xl-2 columna-menu-admin">
          <MenuAdmin alCerrarSesion={salir} soloLectura={usuario.rol === "vendedor"} />
        </div>

        <main className="col-12 col-lg-9 col-xl-10">
          <div className="contenido-admin">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}

export default LayoutAdmin;
