import { useEffect, useRef, useState } from "react";

function ConfirmarAccion({ mensaje, alConfirmar, alCancelar }) {
    const ventana = useRef(null);
    const [guardando, setGuardando] = useState(false);

    useEffect(() => {
        const dialogo = ventana.current;
        dialogo.showModal();
        return () => dialogo.close();
    }, []);

    async function confirmar() {
        setGuardando(true);
        try {
            await alConfirmar();
        } finally {
            setGuardando(false);
            alCancelar();
        }
    }

    return (
        <dialog ref={ventana} className="confirmacion-sabores texto-general" aria-labelledby="titulo-confirmacion" aria-describedby="mensaje-confirmacion"
            onCancel={(evento) => { evento.preventDefault(); if (!guardando) alCancelar(); }}>
            <h2 id="titulo-confirmacion" className="letra-titulos">Confirmar eliminación</h2>
            <p id="mensaje-confirmacion">{mensaje}</p>
            <div className="confirmacion-acciones">
                <button type="button" className="boton-cliente boton-cliente-secundario" disabled={guardando} onClick={alCancelar} autoFocus>Cancelar</button>
                <button type="button" className="boton-cliente" disabled={guardando} onClick={confirmar}>{guardando ? "Eliminando..." : "Eliminar"}</button>
            </div>
        </dialog>
    );
}

export default ConfirmarAccion;
