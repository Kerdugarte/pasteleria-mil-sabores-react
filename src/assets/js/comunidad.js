import api from "../../api";
export async function obtenerRecetas() { return (await api.get("/recetas")).data; }
export async function publicarReceta(datos) { return (await api.post("/recetas", datos)).data; }
