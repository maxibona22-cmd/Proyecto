
const API_URL = "http://localhost:3000/api";

export async function buscarProductos(nombre) {
    const respuesta = await fetch(`${API_URL}/productos?nombre=${encodeURIComponent(nombre)}`, {
       method: "GET",
       headers: { "Content-Type": "application/json" }
    }) 
    const data = await respuesta.json();
    if (!respuesta.ok) 
        throw new Error(data.error || 'Error al obtener los productos');
    return data;
}