import { useOutletContext } from "react-router-dom";
import DireccionesCliente from "../components/DireccionesCliente";

function MisDirecciones() {
    const usuario = useOutletContext();
    return <DireccionesCliente email={usuario.email} />;
}

export default MisDirecciones;
