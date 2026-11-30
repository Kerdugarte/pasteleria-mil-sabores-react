import { useOutletContext } from "react-router-dom";
import MetodosPagoCliente from "../components/MetodosPagoCliente";

function MisMetodosPago() {
    const usuario = useOutletContext();
    return <MetodosPagoCliente email={usuario.email} />;
}

export default MisMetodosPago;
