// GET /api/entrenamientos
export async function obtenerEntrenamientos() {
  const respuesta = await fetch('/api/entrenamientos');
  if (!respuesta.ok) {
    throw new Error(`Error ${respuesta.status} al obtener los entrenamientos`);
  }
  return respuesta.json();
}
