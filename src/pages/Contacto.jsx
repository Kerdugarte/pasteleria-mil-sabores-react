import { useState } from "react";
import { enviarMensaje as enviarConsulta } from "../assets/js/contacto";
function Contacto() {
    const [resultado, setResultado] = useState("");
    const [formulario, setFormulario] = useState({ nombre: "", correo: "", telefono: "", asunto: "", mensaje: "" });

    function cambiarCampo(evento) {
        const { name, value } = evento.target;
        setFormulario({ ...formulario, [name]: value });
    }

    async function enviarMensaje(evento) {
        evento.preventDefault();
        const nombre = formulario.nombre.trim();
        const correo = formulario.correo.trim();
        const mensaje = formulario.mensaje.trim();
        const telefono = formulario.telefono.trim();
        if (!nombre || !mensaje || !formulario.asunto || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
            setResultado("Completa los campos obligatorios y escribe un correo válido.");
            return;
        }
        if (telefono && !/^\+?[\d\s()-]{8,20}$/.test(telefono)) {
            setResultado("Revisa el número de teléfono o deja ese campo vacío.");
            return;
        }
        try {
            await enviarConsulta({ nombre, correo, telefono, asunto: formulario.asunto, mensaje });
            setFormulario({ nombre: "", correo: "", telefono: "", asunto: "", mensaje: "" });
            setResultado("Tu consulta quedó registrada. Gracias por escribirnos.");
        } catch {
            setResultado("No se pudo registrar la consulta. Inténtalo nuevamente.");
        }
    }

    return (
        <main className="pagina-contacto container py-5">
            <header className="encabezado-productos">
                <h1 className="letra-titulos">Contáctanos</h1>
                <p className="texto-general">
                    ¿Tienes alguna duda o un pedido especial?
                    Estamos felices de ayudarte.
                </p>
            </header>

            <div className="row justify-content-center">
                <div className="col-12 col-lg-10">
                    <section className="formulario-contacto">
                        <h2 className="letra-titulos mb-4">Envíanos un mensaje</h2>
                        <p className="texto-general">Completa tus datos y cuéntanos cómo podemos ayudarte.</p>

                        <form className="texto-general" onSubmit={enviarMensaje}>
                            <div className="mb-3">
                                <label htmlFor="nombre" className="form-label">
                                    Nombre completo *
                                </label>
                                <input
                                    type="text"
                                    id="nombre"
                                    name="nombre"
                                    value={formulario.nombre}
                                    onChange={cambiarCampo}
                                    className="form-control"
                                    placeholder="Ingresa tu nombre"
                                    required
                                />
                            </div>

                            <div className="mb-3">
                                <label htmlFor="correo" className="form-label">
                                    Correo electrónico *
                                </label>
                                <input
                                    type="email"
                                    id="correo"
                                    name="correo"
                                    value={formulario.correo}
                                    onChange={cambiarCampo}
                                    className="form-control"
                                    placeholder="ejemplo@correo.cl"
                                    required
                                />
                            </div>

                            <div className="mb-3">
                                <label htmlFor="telefono" className="form-label">
                                    Teléfono (opcional)
                                </label>
                                <input
                                    type="tel"
                                    id="telefono"
                                    name="telefono"
                                    value={formulario.telefono}
                                    onChange={cambiarCampo}
                                    className="form-control"
                                    placeholder="+56 9 1234 5678"
                                />
                            </div>

                            <div className="mb-3">
                                <label htmlFor="asunto" className="form-label">
                                    Asunto *
                                </label>
                                <select
                                    id="asunto"
                                    name="asunto"
                                    value={formulario.asunto}
                                    onChange={cambiarCampo}
                                    className="form-select"
                                    required
                                >
                                    <option value="" disabled>
                                        Selecciona una opción
                                    </option>
                                    <option value="consulta">
                                        Consulta general
                                    </option>
                                    <option value="pedido">
                                        Pedido especial
                                    </option>
                                    <option value="producto">
                                        Información de productos
                                    </option>
                                    <option value="otro">
                                        Otro motivo
                                    </option>
                                </select>
                            </div>

                            <div className="mb-4">
                                <label htmlFor="mensaje" className="form-label">
                                    Mensaje *
                                </label>
                                <textarea
                                    id="mensaje"
                                    name="mensaje"
                                    value={formulario.mensaje}
                                    onChange={cambiarCampo}
                                    className="form-control"
                                    rows="5"
                                    placeholder="Escribe aquí tu mensaje..."
                                    required
                                />
                            </div>

                            <p role="status">{resultado}</p>
                            <div className="text-center">
                                <button
                                    type="submit"
                                    className="contacto-boton"
                                >
                                    Enviar mensaje
                                </button>
                            </div>
                        </form>
                    </section>
                </div>
            </div>

        </main>
    );
}

export default Contacto;
