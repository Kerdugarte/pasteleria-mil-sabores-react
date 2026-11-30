import api from "../../api";
let catalogo = [];
export async function obtenerProductos() {
    const respuesta = await api.get("/productos");
    catalogo = respuesta.data.map((producto) => ({
        ...producto, categoriaId: producto.categoria.id, categoria: producto.categoria.valor
    }));
    return catalogo;
}
export function productosDelCatalogo() { return catalogo; }
export async function guardarProducto(datos, id) {
    const { nombre, descripcion, tamano, imagen, precio, stock, categoriaId } = datos;
    const producto = { nombre, descripcion, tamano, imagen, precio: Number(precio), stock: Number(stock), categoria: { id: Number(categoriaId) } };
    const respuesta = id ? await api.put(`/productos/${id}`, producto) : await api.post("/productos", producto);
    return respuesta.data;
}
export async function eliminarProducto(id) { await api.delete(`/productos/${id}`); }
