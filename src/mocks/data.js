// Datos de prueba que responde el backend mock

export const entrenamientos = [
  { id: '1', titulo: 'Carrera continua', duracion: 30, categoria: 'Cardio', nivel: 'Principiante' },
  { id: '2', titulo: 'Fuerza tren superior', duracion: 45, categoria: 'Fuerza', nivel: 'Intermedio' },
  { id: '3', titulo: 'Yoga para principiantes', duracion: 40, categoria: 'Flexibilidad', nivel: 'Principiante' },
  { id: '4', titulo: 'HIIT express', duracion: 20, categoria: 'HIIT', nivel: 'Avanzado' },
  { id: '5', titulo: 'Fuerza tren inferior', duracion: 50, categoria: 'Fuerza', nivel: 'Intermedio' },
  { id: '6', titulo: 'Bicicleta estática', duracion: 60, categoria: 'Cardio', nivel: 'Intermedio' },
];

// Información extra que entrega la API GraphQL, usando el id como clave
export const detalles = {
  1: {
    descripcion: 'Trote suave a ritmo constante para mejorar la resistencia.',
    calorias: 300,
    ejercicios: [
      { nombre: 'Calentamiento caminando', series: 1, repeticiones: '5 min' },
      { nombre: 'Trote continuo', series: 1, repeticiones: '20 min' },
      { nombre: 'Elongación', series: 1, repeticiones: '5 min' },
    ],
  },
  2: {
    descripcion: 'Rutina para pecho, espalda y brazos con peso corporal y mancuernas.',
    calorias: 350,
    ejercicios: [
      { nombre: 'Flexiones de brazos', series: 4, repeticiones: '12' },
      { nombre: 'Remo con mancuerna', series: 4, repeticiones: '10' },
      { nombre: 'Press de hombros', series: 3, repeticiones: '12' },
      { nombre: 'Curl de bíceps', series: 3, repeticiones: '15' },
    ],
  },
  3: {
    descripcion: 'Posturas básicas para ganar movilidad y relajar el cuerpo.',
    calorias: 150,
    ejercicios: [
      { nombre: 'Saludo al sol', series: 3, repeticiones: '1 ciclo' },
      { nombre: 'Perro boca abajo', series: 3, repeticiones: '30 seg' },
      { nombre: 'Postura del niño', series: 2, repeticiones: '1 min' },
    ],
  },
  4: {
    descripcion: 'Intervalos cortos de alta intensidad con descansos breves.',
    calorias: 280,
    ejercicios: [
      { nombre: 'Burpees', series: 4, repeticiones: '40 seg' },
      { nombre: 'Saltos de tijera', series: 4, repeticiones: '40 seg' },
      { nombre: 'Escaladores', series: 4, repeticiones: '40 seg' },
    ],
  },
  5: {
    descripcion: 'Trabajo de piernas y glúteos para ganar fuerza y estabilidad.',
    calorias: 400,
    ejercicios: [
      { nombre: 'Sentadillas', series: 4, repeticiones: '15' },
      { nombre: 'Zancadas', series: 3, repeticiones: '12 por pierna' },
      { nombre: 'Peso muerto', series: 4, repeticiones: '10' },
      { nombre: 'Elevación de talones', series: 3, repeticiones: '20' },
    ],
  },
  6: {
    descripcion: 'Pedaleo con cambios de resistencia para trabajar el corazón.',
    calorias: 500,
    ejercicios: [
      { nombre: 'Pedaleo suave', series: 1, repeticiones: '10 min' },
      { nombre: 'Intervalos de subida', series: 6, repeticiones: '3 min' },
      { nombre: 'Vuelta a la calma', series: 1, repeticiones: '10 min' },
    ],
  },
};
