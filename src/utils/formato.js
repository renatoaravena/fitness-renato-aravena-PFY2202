// 30 -> "30 min", 60 -> "1 h", 75 -> "1 h 15 min"
export function formatearDuracion(minutos) {
  const horas = Math.floor(minutos / 60);
  const resto = minutos % 60;

  if (horas === 0) return `${resto} min`;
  if (resto === 0) return `${horas} h`;
  return `${horas} h ${resto} min`;
}

// Categorías sin repetir, en el orden en que aparecen
export function obtenerCategorias(entrenamientos) {
  return [...new Set(entrenamientos.map((e) => e.categoria))];
}

export function filtrarPorCategoria(entrenamientos, categoria) {
  if (categoria === 'Todas') return entrenamientos;
  return entrenamientos.filter((e) => e.categoria === categoria);
}

// Porcentaje entero de entrenamientos completados
export function calcularProgreso(plan) {
  if (plan.length === 0) return 0;
  const completados = plan.filter((e) => e.completado).length;
  return Math.round((completados / plan.length) * 100);
}
