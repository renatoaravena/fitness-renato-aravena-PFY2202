import {
  formatearDuracion,
  obtenerCategorias,
  filtrarPorCategoria,
  calcularProgreso,
} from './formato';

const lista = [
  { id: '1', categoria: 'Cardio' },
  { id: '2', categoria: 'Fuerza' },
  { id: '3', categoria: 'Cardio' },
];

describe('formatearDuracion', () => {
  test('muestra solo minutos cuando es menos de una hora', () => {
    expect(formatearDuracion(30)).toBe('30 min');
  });

  test('muestra solo horas cuando no sobran minutos', () => {
    expect(formatearDuracion(60)).toBe('1 h');
  });

  test('muestra horas y minutos', () => {
    expect(formatearDuracion(75)).toBe('1 h 15 min');
  });
});

describe('obtenerCategorias', () => {
  test('devuelve las categorías sin repetir', () => {
    expect(obtenerCategorias(lista)).toEqual(['Cardio', 'Fuerza']);
  });
});

describe('filtrarPorCategoria', () => {
  test('con "Todas" devuelve la lista completa', () => {
    expect(filtrarPorCategoria(lista, 'Todas')).toHaveLength(3);
  });

  test('devuelve solo los de la categoría elegida', () => {
    const resultado = filtrarPorCategoria(lista, 'Cardio');
    expect(resultado.map((e) => e.id)).toEqual(['1', '3']);
  });
});

describe('calcularProgreso', () => {
  test('es 0 cuando el plan está vacío', () => {
    expect(calcularProgreso([])).toBe(0);
  });

  test('calcula el porcentaje de completados', () => {
    const plan = [{ completado: true }, { completado: false }, { completado: false }];
    expect(calcularProgreso(plan)).toBe(33);
  });
});
