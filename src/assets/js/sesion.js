export function guardarSesion(usuario, token, expiraEn) {
    const anterior = localStorage.getItem("usuarioActivo");
    if (anterior) {
        try {
            if (JSON.parse(anterior).email !== usuario.email) localStorage.removeItem("carrito");
        } catch {
            localStorage.removeItem("carrito");
        }
    }
    const sesion = {
        id: usuario.id,
        nombre: usuario.nombre,
        email: usuario.email,
        rol: usuario.rol.toLowerCase(),
    };

    localStorage.setItem("usuarioActivo", JSON.stringify(sesion));
    if (token) {
        localStorage.setItem("token", token);
        localStorage.setItem("sesionExpira", String(Date.now() + expiraEn * 1000));
    }
    window.dispatchEvent(new Event("sesionActualizada"));
}

export function obtenerSesion() {
    try {
        const token = localStorage.getItem("token");
        const expira = Number(localStorage.getItem("sesionExpira"));
        if (!token || !expira || Date.now() >= expira) {
            cerrarSesion();
            return null;
        }
        return JSON.parse(localStorage.getItem("usuarioActivo"));
    } catch {
        return null;
    }
}

export function cerrarSesion() {
    if (localStorage.getItem("usuarioActivo")) localStorage.removeItem("carrito");
    localStorage.removeItem("usuarioActivo");
    localStorage.removeItem("token");
    localStorage.removeItem("sesionExpira");
}


