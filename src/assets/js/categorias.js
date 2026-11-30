import api from "../../api";
export async function obtenerCategorias() { return (await api.get("/categorias")).data; }
export async function guardarCategoria(datos, id) {
    return (id ? await api.put(`/categorias/${id}`, datos) : await api.post("/categorias", datos)).data;
}
export async function eliminarCategoria(id) { await api.delete(`/categorias/${id}`); }
