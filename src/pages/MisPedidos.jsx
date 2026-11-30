import { useOutletContext } from "react-router-dom";
import PedidosCliente from "../components/PedidosCliente";

function MisPedidos() {
    const usuario = useOutletContext();
    return <PedidosCliente email={usuario.email} />;
}

export default MisPedidos;
